"""Brings what the Drive folder and its table hold to the site.

Reads the table and the files as any visitor with the link could, so there is no password or key anywhere.
Writes js/drive.js (loaded after content.js and archive.js), texts/d-*.js, images/drive/, media/ and drive-holat.html.

A row that can't be used is left out and named on drive-holat.html. A tab that is missing, renamed or empty
leaves that part of the site as it was. If Drive doesn't answer, the run stops and nothing changes."""
import datetime
import hashlib
import html
import io
import json
import re
import subprocess
import tempfile
import time
import unicodedata
import urllib.parse
import zipfile

import docx
import openpyxl
import requests
from PIL import Image, ImageCms, ImageOps

try:
    import pillow_heif      # photos of iPhones
    pillow_heif.register_heif_opener()
except ImportError:
    pass

from alphabet import Alphabet, russian
from schema import EXCEPTIONS, KEY, LANGS, NO, ON_SITE, ROOT, SHOW, YES, base_site, columns, items, key, tabs

CONFIG = json.loads((ROOT / "tools/drive/config.json").read_text())
MEDIA_FILE, MEDIA_ALL = 95 << 20, 800 << 20     # GitHub takes files up to 100 MB, and a site up to 1 GB
HEAD, TAIL = "window.SITE_DRIVE = ", ";\n"


class Bad(Exception):
    """a problem in a row, in words for the person who fills in the table"""


# ---------- Drive ----------
class Drive:
    def get(self, url, **kw):
        for wait in (3, 10, 30, None):
            try:
                r = requests.get(url, timeout=120, **kw)
                if r.status_code < 500 and r.status_code != 429:
                    return r
                why = "HTTP %d" % r.status_code
            except requests.RequestException as e:
                why = type(e).__name__
            if wait is None:
                raise SystemExit("Drive did not answer (%s); the site stays as it is" % why)
            time.sleep(wait)

    def table(self):
        r = self.get("https://docs.google.com/spreadsheets/d/%s/export?format=xlsx" % CONFIG["table"])
        if r.status_code != 200 or r.content[:2] != b"PK":
            raise SystemExit("The table can't be read (HTTP %d); is it still shared by link?" % r.status_code)
        return r.content

    def file(self, i):
        r = self.get("https://drive.usercontent.google.com/download?id=%s&export=download&confirm=t" % i)
        if r.status_code != 200 or r.headers.get("Content-Type", "").startswith("text/html"):
            raise Bad("fayl oçilmadi (oçirilgan yoki ulaşilmaydi)")
        return r.content

    def size(self, i):
        r = self.get("https://drive.usercontent.google.com/download?id=%s&export=download&confirm=t" % i, stream=True)
        r.close()
        if r.status_code != 200 or r.headers.get("Content-Type", "").startswith("text/html"):
            raise Bad("fayl oçilmadi (oçirilgan yoki ulaşilmaydi)")
        return int(r.headers.get("Content-Length", 0))

    def word(self, i):
        """a Google Doc as a Word file, or a Word file as it is"""
        r = self.get("https://docs.google.com/document/d/%s/export?format=docx" % i)
        return r.content if r.status_code == 200 and r.content[:2] == b"PK" else self.file(i)


# ---------- cells ----------
def plain(v):
    if v is None:
        return ""
    if isinstance(v, (datetime.datetime, datetime.date)):
        return v.strftime("%Y-%m-%d")
    if isinstance(v, float) and v == int(v):
        v = int(v)
    return str(v).replace("\r\n", "\n").strip()


def a_date(v):
    m = re.fullmatch(r"(\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?", v)
    y, mo, d = m.groups() if m else (None,) * 3
    if not m:
        m = re.fullmatch(r"(\d{1,2})[./-](\d{1,2})[./-](\d{4})", v)
        if not m:
            raise Bad("sana tuşunarsiz: „%s“ (24.12.2026 kabi yozing)" % v)
        d, mo, y = m.groups()
    try:
        datetime.date(int(y), int(mo or 1), int(d or 1))
    except ValueError:
        raise Bad("bunday sana yöq: „%s“" % v)
    return "-".join([y] + [x.zfill(2) for x in (mo, d) if x])


def a_link(v):
    if re.match(r"(?i)www\.", v):
        v = "https://" + v
    if not re.fullmatch(r"(?i)https?://[^\s\"'<>]+\.[^\s\"'<>]+", v):
        raise Bad("havola notöğri: „%s“" % v[:60])
    return v


def youtube(v):
    m = re.search(r"(?:v=|youtu\.be/|/shorts/|/live/|/embed/)([\w-]{11})(?![\w-])", v) or re.fullmatch(r"([\w-]{11})", v)
    if not m:
        raise Bad("YouTube havolasi notöğri: „%s“" % v[:60])
    return m.group(1)


def drive_id(v):
    m = re.search(r"(?:drive|docs)\.google\.com/.*?(?:/d/|[?&]id=)([\w-]{20,})", v)
    return m and m.group(1)


def version(v):
    """the script adds ?v=<time of the last change> to its links; with it, an unchanged file isn't fetched again"""
    m = re.search(r"[?&]v=(\d+)", v)
    return m and m.group(1)


def slug(s):
    s = s.lower().translate(str.maketrans("şçöğıʼ’", "scogi  "))
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:40].strip("-")


# ---------- files ----------
class Files:
    def __init__(self, drive, latin):
        self.drive, self.latin, self.made = drive, latin, {}

    def stamp(self, v, i):
        return "%s-%s" % (i, version(v) or self.drive.size(i))

    def find(self, v):
        if not drive_id(v):
            raise Bad("„%s“ örniga faylning Drive havolasi kerak" % v[:60])
        return drive_id(v)

    def image(self, v):
        i = self.find(v)
        name = "images/drive/%s.jpg" % self.stamp(v, i)
        if not (ROOT / name).exists():
            self.picture(self.drive.file(i), name, v)
        return name

    def picture(self, data, name, v):
        try:
            im = Image.open(io.BytesIO(data))
            icc = im.info.get("icc_profile")
            im = ImageOps.exif_transpose(im)
            if icc and im.mode in ("RGB", "CMYK"):
                im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"), outputMode="RGB")
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA")
                im = Image.alpha_composite(Image.new("RGBA", im.size, "white"), im)
            im = im.convert("RGB")
        except (OSError, ValueError, Image.DecompressionBombError, ImageCms.PyCMSError):
            raise Bad("„%s“ rasm emas yoki oçilmaydi" % v[:60])
        im.thumbnail((1600, 1600))
        (ROOT / name).parent.mkdir(parents=True, exist_ok=True)
        im.save(ROOT / name, quality=86)

    def audio(self, v):
        """The recording is kept with the site: players in browsers can't rely on Drive itself.
        Files above 64 kbit/s are made smaller, which is enough for speech."""
        i = self.find(v)
        name = "media/%s.mp3" % self.stamp(v, i)
        out = ROOT / name
        if out.exists():
            return name
        out.parent.mkdir(exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            src, new = tmp + "/in", tmp + "/out.mp3"
            with open(src, "wb") as f:
                f.write(self.drive.file(i))
            info = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=codec_name,bit_rate", "-of", "json", src], capture_output=True, text=True)
            streams = json.loads(info.stdout or "{}").get("streams") if info.returncode == 0 else None
            if not streams:
                raise Bad("„%s“ audio fayl emas" % v[:60])
            small = streams[0]["codec_name"] == "mp3" and int(streams[0].get("bit_rate", 1 << 30)) <= 64000
            how = ["-c:a", "copy"] if small else ["-ac", "1", "-b:a", "64k"]
            done = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-map", "0:a:0", "-map_metadata", "-1"] + how + [new], capture_output=True)
            if done.returncode:
                raise Bad("„%s“ audio faylini öqib bölmadi" % v[:60])
            with open(new, "rb") as f:
                data = f.read()
        if len(data) > MEDIA_FILE:
            raise Bad("„%s“ juda uzun, uni ikki qismga böling" % v[:60])
        if len(data) + sum(f.stat().st_size for f in out.parent.iterdir()) > MEDIA_ALL:
            raise Bad("saytda audio uçun joy qolmadi")
        out.write_bytes(data)
        return name

    def text(self, v, title):
        """a Google Doc or Word file -> {name of the text on the site, its beginning, its language}"""
        i = self.find(v)
        if i in self.made:
            return self.made[i]
        name = "d-%s-%s" % (slug(self.latin(title)) or "matn", hashlib.sha1(i.encode()).hexdigest()[:8])
        out, ver = ROOT / "texts" / (name + ".js"), version(v)
        try:
            old = json.loads(out.read_text(encoding="utf-8").split(NOTE, 1)[1]) if out.exists() else {}
        except (IndexError, ValueError):
            old = {}
        if not ver or old.get("v") != ver:
            data, pictures = self.drive.word(i), []

            def keep(blob):
                pic = "images/drive/%s-%s.jpg" % (name, hashlib.sha1(blob).hexdigest()[:8])
                if not (ROOT / pic).exists():
                    self.picture(blob, pic, "")
                pictures.append(pic)
                return pic
            try:
                paras = word_html(data, keep, self.latin)
            except (zipfile.BadZipFile, KeyError, ValueError):
                raise Bad("„%s“ Google Doc yoki Word fayli emas" % v[:60])
            if not paras:
                raise Bad("hujjatning içida matn yöq")
            start = " ".join(t for _, t in paras if t)
            whole = " ".join(t for _, t in paras)
            old = {"v": ver, "start": start if len(start) < 190 else start[:180].rsplit(" ", 1)[0] + "…", "lang": "ru" if russian(whole) else "uz", "pictures": pictures}
            body = json.dumps({"html": "\n".join(p for p, _ in paras)}, ensure_ascii=False)
            out.write_text("SITE_TEXT(%s,%s);\n%s%s" % (json.dumps(name), js(body), NOTE, json.dumps(old, ensure_ascii=False)), encoding="utf-8")
        self.made[i] = dict(old, name=name)
        return self.made[i]


NOTE = "// from Drive: "


def word_html(data, keep, latin):
    """[(html, plain text)] of the paragraphs of a Word file: bold, italic, headings, lists, links and pictures.
    keep(bytes) -> address of a picture; latin(text) -> the same text in the site's alphabet"""
    book = docx.Document(io.BytesIO(data))
    raw = "\n".join(p.text for p in book.paragraphs)
    turn = (lambda s: s) if russian(raw) else lambda s: latin(s, raw)
    out, kind = [], None
    for p in book.paragraphs:
        # neighbouring runs of the same look are one piece, so that no word is cut in two
        parts = []
        for r in p.iter_inner_content():
            href = getattr(r, "url", "") if type(r).__name__ == "Hyperlink" else ""
            for run in getattr(r, "runs", None) or [r]:
                look = (bool(run.italic), bool(run.bold), href if re.match(r"https?://", href or "") else "")
                for blip in run._r.xpath(".//a:blip/@r:embed"):
                    parts.append((None, '<img src="%s" alt="" loading="lazy">' % keep(p.part.related_parts[blip].blob)))
                if run.text and parts and parts[-1][0] == look:
                    parts[-1] = (look, parts[-1][1] + run.text)
                elif run.text:
                    parts.append((look, run.text))
        bits = ""
        for look, s in parts:
            if look is None:
                bits += s
                continue
            s = html.escape(turn(s), quote=False).replace("\n", "<br>")
            if s.strip():
                s = "<em>%s</em>" % s if look[0] else s
                s = "<strong>%s</strong>" % s if look[1] else s
                s = '<a href="%s" target="_blank" rel="noopener">%s</a>' % (html.escape(look[2]), s) if look[2] else s
            bits += s
        bits, words = bits.strip(), turn(p.text.strip())
        if bits == "* * *":
            bits, words = "<hr>", ""
        if not bits:
            kind = None
            continue
        if bits == "<hr>":
            out.append((bits, words))
            kind = None
            continue
        style = p.style.name if p.style is not None else ""
        listed = style.startswith("List") or (p._p.pPr is not None and p._p.pPr.numPr is not None)
        if listed and kind == "ul":
            out[-1] = (out[-1][0][:-5] + "<li>%s</li></ul>" % bits, out[-1][1] + " " + words)
        elif listed:
            out.append(("<ul><li>%s</li></ul>" % bits, words))
        else:
            tag = "h3" if style.startswith(("Heading", "Title", "Subtitle")) else "p"
            out.append(("<%s>%s</%s>" % (tag, bits, tag), words))
        kind = "ul" if listed else None
    return out


def js(text):
    return text.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029").replace("</", "<\\/")


# ---------- rows ----------
def work(files, v, title, kind):
    got = files.text(v, title)
    name = got["name"]
    return "#article-" + name, {"id": name, "file": name, "kind": kind, "lang": got["lang"], "title": {"uz": files.latin(title)}}


WHAT = {"books": ("Kitob", "Kitap", "Book", "Книга"), "audios": ("Audio yozuv",), "videos": ("Video",), "articles": ("Maqola", "Makale", "Article", "Статья"),
        "events": ("Tadbir", "Etkinlik", "Event", "Событие")}


def named(tab, item):
    """a new row may have no title; it then goes by the first words of its text, or by what it is"""
    if tab.path not in WHAT or item.get("title"):
        return
    text = next((x for x in (item.get(f) for f in ("text", "desc", "note", "excerpt")) if x), None)
    name = dict(text) if isinstance(text, dict) else {"uz": item.get("_start") or ""}
    name = {l: re.split(r"(?<=[.!?…])\s|\n", t, maxsplit=1)[0] for l, t in name.items()}
    name = {l: t if len(t) < 90 else t[:80].rsplit(" ", 1)[0] + "…" for l, t in name.items()}
    if not name.get("uz"):
        name = dict(zip(LANGS, WHAT[tab.path] if len(WHAT[tab.path]) > 1 else WHAT[tab.path] * 4))
    item["title"] = name if tab.path in ("articles", "events") else name["uz"]


def host(url):
    return re.sub(r"^www\.", "", urllib.parse.urlsplit(url).netloc)


def fill(tab, col, get, item, files, site, works, known):
    """puts the value of one column of a row into `item`"""
    f, v = col.field, get(None)
    if col.kind == "lang":
        got = {l: get(l) for l in LANGS if get(l)}
        old = item.get(f) or {}
        if got.get("uz") and got["uz"] != old.get("uz"):
            got["uz"] = files.latin(got["uz"])
        if got and "uz" not in got:
            got = dict({"uz": "" if not col.uz else next(iter(got.values()))}, **got)
        v = got
    if not v:
        if col.need is True or col.need and not known:
            raise Bad("„%s“ töldirilmagan" % col.head)
        for x in {"images": ["photos", "thumbs", "tg"], "videos": ["videos", "yt"], "image": [f, "flat"], "links": ["links"]}.get(col.kind, [f] if f != "text" or col.kind == "lang" else ["file"]):
            item.pop(x, None)
        if col.kind == "date" and known:
            item[f] = ""
        return
    if f in ("title", "genre") and col.kind == "str" and v != item.get(f):
        v = files.latin(v)
    if col.kind != "lang" and isinstance(v, str) and v.casefold() == ON_SITE:
        have = {"images": item.get("thumbs") or item.get("photos"), "text": item.get("file") or str(item.get(f, "")).startswith("#")}.get(col.kind, item.get(f))
        if not have and not (known and col.kind == "links"):
            raise Bad("„%s“ ustunida „saytda“ deyilgan, lekin saytda bunday narsa yöq" % col.head)
        return
    if col.kind == "date":
        v = a_date(v)
    elif col.kind == "year" and tab.path == "books":
        v = a_date(v)[:4]
    elif col.kind == "choice":
        name = next((n for n in col.choices if n.casefold() == v.casefold()), None)
        if name is None and tab.path != "articles":
            raise Bad("„%s“ ustunida „%s“ degan tanlov yöq" % (col.head, v[:40]))
        v = {"uz": files.latin(v)} if name is None else col.choices[name]
    elif col.kind == "flag":
        v = v.casefold() != NO.casefold()
    elif col.kind == "youtube":
        v = youtube(v)
    elif col.kind == "video":
        v = files.find(v)
    elif col.kind == "link":
        v = a_link(v)
    elif col.kind == "links":
        v = [{"url": a_link(v), "label": {l: site["ui"][l]["readMore"] for l in LANGS}}]
    elif col.kind == "audio":
        v = v if re.match(r"https?://", v) and not drive_id(v) else files.audio(v)
        if v.startswith("http") and not re.search(r"\.(mp3|m4a|ogg)(\?|$)", a_link(v), re.I):
            raise Bad("bu havola audio fayl emas; faylni Audiolar papkasiga yuklang")
    elif col.kind == "pdf":
        if re.match(r"https?://", v) and not drive_id(v):
            v = a_link(v)
        else:
            v = "https://drive.google.com/uc?export=download&id=" + files.find(v)
    elif col.kind == "image":
        v = files.image(v)
        if f == "image":
            item["flat"] = True     # a scan of the cover: the site draws the spine
    elif col.kind == "images":
        v = [files.image(x) for x in v.split()]
        item.pop("thumbs", None), item.pop("tg", None)      # our own pictures take the place of the album on Telegram
        item["links"] = [x for x in item.get("links") or [] if "//t.me/" not in x["url"]]
    elif col.kind == "videos":
        v = [{"file": files.find(x)} if drive_id(x) else {"yt": youtube(x)} for x in v.split()]
        item.pop("yt", None)
    elif col.kind == "audios":
        v = [files.audio(x) for x in v.split()]
    elif col.kind == "text":
        title = item.get("title") or ""
        title = title["uz"] if isinstance(title, dict) else title
        if f == "text":         # articles
            got = files.text(v, title)
            for x in ("file", "auto", "sub"):
                item.pop(x, None)
            item["file"], item["lang"], item["_start"] = got["name"], got["lang"], got["start"]
            return
        v, w = work(files, v, title, "about" if tab.path == "about.aboutHim" else "work")
        works.append(w)
    item[f] = v


def read_tab(tab, ws, base, files, site, problems):
    """-> {"items": [...], "works": [...]} or None when the tab can't be used at all"""
    rows = ws.iter_rows()
    heads = [plain(c.value).casefold() for c in next(rows, [])]
    at = {}
    for head, col, lang in columns(tab):
        if head.casefold() in heads:
            at[(col.field if col else head, lang if lang != "uz" else None)] = heads.index(head.casefold())
        elif col and col.need and lang in (None, "uz"):
            problems.append((tab.name, 1, "", "„%s“ ustuni topilmadi, bu varaq hozirça öqilmadi" % head))
            return None
    out, works, used = [], [], set()
    for row in rows:
        def get(field, lang=None):
            i = at.get((field, None if lang == "uz" else lang))
            return plain(row[i].value) if i is not None and i < len(row) else ""

        def value(col, lang):
            i, v = at.get((col.field, None)), get(col.field, lang)
            if col.kind in ("youtube", "link", "links", "audio", "video", "pdf", "text", "image") and v and v.casefold() != ON_SITE and not re.match(r"https?://", v):
                target = row[i].hyperlink and row[i].hyperlink.target     # a link behind other words
                return target or v
            return v
        if not any(value(c, l) for c in tab.cols for l in (LANGS if c.kind == "lang" else [None])):
            continue
        if get(SHOW).casefold() not in ("", YES.casefold()):
            continue
        k = get(KEY)
        known = k in base and k not in used
        used.add(k)
        item = json.loads(json.dumps(base[k])) if known else {}
        extra = []
        try:
            for col in tab.cols:
                fill(tab, col, lambda l, col=col: value(col, l), item, files, site, extra, known)
            if tab.some and not known and not any(item.get("file" if tab.path == "articles" and f == "text" else f) for f in tab.some):
                raise Bad("sanadan boşqa hali heç narsa yöq: %s" % ", ".join("„%s“" % c.head for c in tab.cols if c.field in tab.some and c.head != "Nomi" or c.field == "title" and "title" in tab.some))
            if not known:
                named(tab, item)
            if item.get("extUrl") and not item.get("src"):
                item["src"] = host(item["extUrl"])
            if tab.path in ("stories", "about.aboutHim") and not item.get("url") and not item.get("id"):
                item["id"] = "x-" + slug(item["title"])
            for w in extra:
                w.update({x: item[x] for x in ("by", "date", "src", "extUrl") if item.get(x)})
            if tab.path == "books" and not known:
                item.setdefault("genre", dict(zip(LANGS, WHAT["books"])))
            if tab.path == "audios":
                item.setdefault("g", "talk")
            if tab.path == "articles" and not known:
                item.setdefault("cat", next(c.choices for c in tab.cols if c.field == "cat").get("Maqola"))
            if tab.path == "articles":
                start = item.pop("_start", None)
                if not item.get("excerpt"):
                    item["excerpt"], item["auto"] = {"uz": start or ""}, True
                item["id"] = k if known else item.get("file") or "x-" + slug(item["title"]["uz"])
            if tab.path == "books" and not known:
                item["id"] = "d-" + hashlib.sha1((k or item["title"]).encode()).hexdigest()[:8]
            if tab.path == "author" and item["part"] == "fact" and any(":" not in t for t in item["text"].values()):
                raise Bad("„Qisqaça“ uçun „nomi: qiymati“ kabi yozing")
        except Bad as e:
            name = next((value(c, None) for c in tab.cols if c.field in ("title", "name", "text") and value(c, None)), "")
            problems.append((tab.name, row[0].row, name[:70], str(e)))
            continue
        works += extra
        if tab.by_date and not known:
            item["_new"] = True
        out.append(item)
    if not out:
        problems.append((tab.name, 1, "", "varaq böş, saytdagi eski holati qoldirildi"))
        return None
    return {"items": in_order(out), "works": works}


def in_order(rows):
    """known rows keep the table's order; each new row goes before the first one that isn't newer than it"""
    out = [x for x in rows if not x.get("_new")]
    for x in [x for x in rows if x.pop("_new", False)]:
        d = x.get("date") or ""
        n = next((n for n, y in enumerate(out) if (y.get("date") or "") <= d), len(out)) if d else len(out)
        out.insert(n, x)
    return out


# ---------- the site ----------
def shape(tab, rows):
    """the rows of a tab in the form the site uses"""
    if tab.path == "about.timeline":
        return [dict(x["text"], y=x["y"]) for x in rows]
    if tab.path != "author":
        return rows
    def texts(part, l):
        return [x["text"].get(l) or x["text"]["uz"] for x in rows if x["part"] == part]
    return {
        "hero": {l: "\n".join(texts("hero", l)) for l in LANGS} if texts("hero", "uz") else None,
        "bio": {l: texts("bio", l) for l in LANGS} if texts("bio", "uz") else None,
        "facts": {l: [[p.strip() for p in t.split(":", 1)] for t in texts("fact", l)] for l in LANGS} if texts("fact", "uz") else None,
    }


def previous():
    try:
        text = (ROOT / "js/drive.js").read_text(encoding="utf-8")
        return json.loads(text[text.index(HEAD) + len(HEAD):text.index(TAIL, text.index(HEAD))])
    except (OSError, ValueError):
        return {}


def status_page(problems, now):
    rows = "".join("<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>" % (html.escape(t), r, html.escape(n), html.escape(p)) for t, r, n, p in problems)
    body = "<p>Hammasi joyida: jadvaldagi hamma tayyor qator saytda.</p>" if not problems else \
        "<p>Quyidagi qatorlar saytga çiqmadi. Jadvalda tuzating, 15–30 daqiqada çiqadi.</p><table><tr><th>Varaq</th><th>Qator</th><th>Nomi</th><th>Sababi</th></tr>%s</table>" % rows
    return """<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Jadval holati</title><style>body{font:17px/1.6 Georgia,serif;color:#3a2a20;background:#faf7f1;max-width:900px;margin:40px auto;padding:0 20px}h1{font-size:28px}table{border-collapse:collapse;width:100%%}td,th{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid #d9cfc0}.muted{color:#6b6058}</style></head>
<body><h1>Jadval holati</h1>%s<p class="muted">Sönggi özgariş: %s (Istanbul vaqti)</p></body></html>
""" % (body, now)


def run(drive, now=None):
    site = base_site()
    problems, old, new = [], previous(), {}
    book = openpyxl.load_workbook(io.BytesIO(drive.table()), data_only=True)
    sheets = {ws.title.strip().casefold(): ws for ws in book.worksheets}
    words = sheets.get(EXCEPTIONS.casefold())
    files = Files(drive, Alphabet([(plain(a.value), plain(b.value)) for a, b in words.iter_rows(min_row=2, max_col=2)] if words else None))
    for tab in tabs(site):
        ws, got = sheets.get(tab.name.casefold()), None
        if ws is None:
            problems.append((tab.name, 1, "", "bu nomli varaq topilmadi, saytdagi eski holati qoldirildi"))
        else:
            base = {key(x): x for x in items(site, tab.path)}
            got = read_tab(tab, ws, base, files, site, problems)
        if got:
            new[tab.path] = {"items": shape(tab, got["items"]), "works": got["works"]}
        elif tab.path in old:
            new[tab.path] = old[tab.path]
    data = json.dumps(new, ensure_ascii=False, indent=0)
    target, page = ROOT / "js/drive.js", ROOT / "drive-holat.html"
    text = "/* Made by tools/drive/sync.py from the table in Google Drive. Don't edit: the next run replaces it. */\n" + HEAD + js(data) + TAIL + APPLY
    tidy(text)
    stamp = now or (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=3)).strftime("%d.%m.%Y %H:%M")
    fresh = status_page(problems, stamp)
    was = page.read_text(encoding="utf-8") if page.exists() else ""
    if (target.read_text(encoding="utf-8") if target.exists() else "") != text or was.split("Sönggi")[0] != fresh.split("Sönggi")[0]:
        target.write_text(text, encoding="utf-8")
        page.write_text(fresh, encoding="utf-8")
    index = ROOT / "index.html"
    was = index.read_text(encoding="utf-8")
    now_ = re.sub(r"js/drive\.js\?v=\w*", "js/drive.js?v=" + hashlib.sha1(text.encode()).hexdigest()[:8], was)
    if now_ != was:
        index.write_text(now_, encoding="utf-8")
    for p in problems:
        print("%s, %s-qator %s: %s" % p)
    print("%d problem(s)" % len(problems))
    return problems


def tidy(text):
    """removes files brought from Drive that the site no longer uses"""
    for folder, form in (("texts", "d-*.js"), ("images/drive", "*.jpg"), ("media", "*.mp3")):
        for f in (ROOT / folder).glob(form):
            if (f.stem if folder == "texts" else f.name) not in text:
                f.unlink()


APPLY = """(function (S, D) {
  "use strict";
  Object.keys(D).forEach(function (path) {
    var got = D[path].items, at = path.split("."), last = at.pop(), box = at.reduce(function (o, k) { return o[k]; }, S);
    S.works = S.works.concat(D[path].works);
    if (path !== "author") { box[last] = got; return; }
    if (got.hero) S.langs.forEach(function (l) { S.ui[l].heroIntro = got.hero[l]; });
    if (got.bio) S.about.bio = got.bio;
    if (got.facts) S.about.facts = got.facts;
  });
})(window.SITE, window.SITE_DRIVE);
"""

if __name__ == "__main__":
    run(Drive())
