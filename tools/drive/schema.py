"""The tabs and columns of the Drive table, shared by sync.py (reads it) and make_table.py (first fill)."""
import hashlib
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
LANGS = ["uz", "tr", "en", "ru"]
ON_SITE = "saytda"          # cell text for a file or text that is already part of the site
STATUS, SHOW, KEY, SOURCE = "Holat", "Saytda körinsin", "Kod (tegmang)", "Papka kodi (tegmang)"
YES, NO, GONE = "Ha", "Yöq", "Öçirilgan"    # Öçirilgan: written by the script when the folder or file is deleted

EXCEPTIONS = "Istisnolar"    # the tab with words that don't follow the spelling rules


class Col:
    """kind: str, lang (one column per language; with uz=False only the translations), date, year, choice, flag, youtube, video, audio, pdf, image, images, audios, videos, text, link, links"""

    # need: True, or "new" for a row added from now on (what the site already has may lack it)
    def __init__(self, head, field, kind="str", need=False, wide=24, note="", choices=None, uz=True):
        self.head, self.field, self.kind, self.need = head, field, kind, need
        self.wide, self.note, self.choices, self.uz = wide, note, choices, uz

    def heads(self):
        """(header, language) of each column; translations come after all the main columns"""
        if self.kind != "lang":
            return [(self.head, None)]
        return [(self.head if l == "uz" else "%s (%s)" % (self.head, l), l) for l in LANGS if l != "uz" or self.uz]


class Tab:
    """by_date: a new row takes its place by its date, wherever in the table it was written
    some: a new row needs at least one of these fields; copy: the field that holds our own copy of the content"""

    def __init__(self, name, path, cols, by_date=False, some=(), copy=None):
        self.name, self.path, self.cols, self.by_date, self.some, self.copy = name, path, cols, by_date, some, copy


def DATE(what):
    return "%s Masalan: 24.12.2026. Kuni nomaʼlum bölsa 2026 yoki 2026-12 ham böladi." % what


ORIGIN = "Boşqa saytdan olingan bölsa: öşa sahifaning havolasi. Saytda matn oxirida „Manba“ bölib turadi."
AUTO = "Papkaga yuklangan fayl bu yerga özi yoziladi. "
TEXT = "Google Doc yoki Word faylining havolasi. „saytda“ deb turgan bölsa, matn saytda bor."


def tabs(site):
    ui = site["ui"]["uz"]
    groups = {ui["au_" + g]: g for g in ("talk", "about", "book", "tr")}
    genres = {v["uz"]: k for k, v in site["storyGenres"].items()}
    cats = {a["cat"]["uz"]: a["cat"] for a in site["articles"]}
    return [
        Tab("Kitoblar", "books", [
            Col("Nomi", "title"),
            Col("Çiqqan sanasi", "year", "year", need="new", wide=14, note=DATE("Kitob çop etilgan sana yoki yil.")),
            Col("Yil örniga yozuv", "label", wide=16, note="Kitob nomi ustida yil va janr örniga çiqadigan yozuv. Şart emas."),
            Col("Janr", "genre", "lang"),
            Col("Tavsif", "desc", "lang", wide=60),
            Col("Muqova", "image", "image", note=AUTO + "Rasmni kitobning papkasiga qöying."),
            Col("Yuklab oliş fayli", "download", "pdf", wide=34, note=AUTO + "„Yuklab oliş“ tugmasi şundan çiqadi."),
            Col("Öqiş matni", "read", "text", note=TEXT),
            Col("Boş sahifada", "featured", "flag", wide=14, note="Boş sahifadagi „Sönggi kitob“. Faqat bitta kitobda Ha bölsin."),
            Col("Nomi", "sub", "lang", uz=False),
        ], some=("title", "desc", "image", "download", "read"), copy="download"),
        Tab("Audiolar", "audios", [
            Col("Sana", "date", "date", need=True, wide=14, note=DATE("Suhbat yozib olingan yoki efirga çiqqan kun.")),
            Col("Nomi", "title", wide=52),
            Col("Manba", "ch", wide=30, note="Radio, kanal yoki dastur nomi."),
            Col("Bölim", "g", "choice", need=True, choices=groups),
            Col("Audio fayl", "mp3", "audio", wide=34, note=AUTO + "Böş bölsa saytda „tez orada“ deb turadi."),
            Col("Izoh", "note", "lang", wide=50),
        ], by_date=True, some=("title", "mp3", "note"), copy="mp3"),
        Tab("Videolar", "videos", [
            Col("Sana", "date", "date", need=True, wide=14, note=DATE("Video eʼlon qilingan kun.")),
            Col("Nomi", "title", wide=52),
            Col("Kanal", "ch", wide=30),
            Col("Video fayl", "file", "video", wide=34, note=AUTO + "Bizdagi nusxasi: saytda avval şu öynaydi, YouTube’dagi öçsa ham qoladi."),
            Col("YouTube havolasi", "yt", "youtube", wide=44),
            Col("Muqova", "poster", "image", wide=34, note=AUTO + "Videoning rasmi. Böş bölsa YouTube’dagi rasm körinadi."),
            Col("Izoh", "note", "lang", wide=50),
        ], by_date=True, some=("file", "yt"), copy="file"),
        Tab("Maqolalar", "articles", [
            Col("Sana", "date", "date", need="new", wide=14, note=DATE("Maqola birinçi marta çiqqan kun.")),
            Col("Bölim", "cat", "choice", choices=cats),
            Col("Sarlavha", "title", "lang", wide=52),
            Col("Matn", "text", "text", wide=34, note=AUTO + TEXT),
            Col("Qisqaça", "excerpt", "lang", wide=60, note="Röyxatda körinadigan bir-ikki gap. Böş bölsa matnning boşidan olinadi."),
            Col("Qayerda çiqqan", "src", wide=30),
            Col("Manba havolasi", "extUrl", "link", wide=44, note=ORIGIN),
        ], by_date=True, some=("title", "text", "excerpt"), copy="text"),
        Tab("Tadbirlar", "events", [
            Col("Sana", "date", "date", need=True, wide=14, note=DATE("Tadbir bölgan yoki böladigan kun.") + " Kelajakdagi tadbir „Yaqindagi“ bölimida çiqadi."),
            Col("Nomi", "title", "lang", wide=52),
            Col("Şahar", "city", "lang", wide=18),
            Col("Joyi", "venue", "lang", wide=30),
            Col("Matn", "text", "lang", wide=60),
            Col("Suratlar", "photos", "images", wide=34, note=AUTO + "Suratlarni tadbirning papkasiga qöying."),
            Col("Videolar", "videos", "videos", wide=34, note=AUTO + "YouTube havolasini şu yerga qöysa ham böladi."),
            Col("Audiolar", "audios", "audios", wide=34, note=AUTO + "Ovozni tadbirning papkasiga qöying."),
            Col("Havola", "links", "links", wide=34),
        ], by_date=True, some=("title", "text", "photos", "videos", "audios")),
        Tab("Yangiliklar", "news", [
            Col("Sana", "date", "date", need=True, wide=14, note=DATE("Voqea bölgan kun.")),
            Col("Matn", "text", "lang", need=True, wide=80),
        ], by_date=True),
        Tab("Hikoyalar", "stories", [
            Col("Nomi", "title", need=True, wide=40),
            Col("Turi", "g", "choice", need=True, choices=genres),
            Col("Matn", "url", "text", wide=44, note=AUTO + TEXT),
            Col("Çiqqan sanasi", "date", "date", need="new", wide=14, note=DATE("Birinçi marta çop etilgan sana yoki yil.")),
            Col("Qayerda çiqqan", "src", wide=30),
            Col("Manba havolasi", "extUrl", "link", wide=44, note=ORIGIN),
        ], some=("url", "extUrl"), copy="url"),
        Tab("Tarjimalar", "translations", [
            Col("Nomi", "title", need=True, wide=40),
            Col("Muallifi, tili", "by", "lang", need=True, wide=44),
            Col("Izoh", "note", "lang", wide=60),
            Col("Çiqqan sanasi", "date", "date", need="new", wide=14, note=DATE("Çop etilgan yoki ekranga çiqqan sana yoki yil.")),
        ]),
        Tab("Senariylar", "screenplays", [
            Col("Nomi", "title", need=True, wide=40),
            Col("Nima asosida", "by", "lang", need=True, wide=44),
            Col("Izoh", "note", "lang", wide=60),
            Col("Çiqqan sanasi", "date", "date", need="new", wide=14, note=DATE("Çop etilgan yoki ekranga çiqqan sana yoki yil.")),
        ]),
        Tab("Muallif", "author", [
            Col("Qayerda", "part", "choice", need=True, choices={"Boş sahifa": "hero", "Tarjimai hol": "bio", "Qisqaça": "fact"},
                note="Tarjimai hol: har bir qator bitta abzas. Qisqaça: „Ilk hikoyasi: Yutuq“ kabi, ikki nuqta bilan."),
            Col("Matn", "text", "lang", need=True, wide=100),
        ]),
        Tab("Hayot yöli", "about.timeline", [
            Col("Yil", "y", "year", need=True, wide=14),
            Col("Voqea", "text", "lang", need=True, wide=80),
        ]),
        Tab("U haqida", "about.aboutHim", [
            Col("Sarlavha", "title", need=True, wide=44),
            Col("Kim yozgan", "by", wide=30),
            Col("Sana", "date", "date", need="new", wide=14, note=DATE("Maqola birinçi marta çiqqan kun.")),
            Col("Matn", "url", "text", wide=34, note=AUTO + TEXT + " Boşqa odamning maqolasini töliq qöyiş uçun uning ruxsati kerak."),
            Col("Qayerda çiqqan", "src", wide=30),
            Col("Manba havolasi", "extUrl", "link", wide=44, note=ORIGIN),
        ], some=("url", "extUrl"), copy="url"),
        Tab("Manbalar", "about.sources", [
            Col("Nomi", "name", need=True, wide=40),
            Col("Havola", "url", "link", need=True, wide=70),
        ]),
        Tab("Ijtimoiy tarmoqlar", "author.socials", [
            Col("Tarmoq", "name", "choice", need=True, choices={n: n for n in ("Instagram", "YouTube", "Facebook", "Telegram")}),
            Col("Nomi", "handle", wide=34),
            Col("Havola", "href", "link", need=True, wide=60),
        ]),
    ]


def base_site():
    out = subprocess.run(["node", str(pathlib.Path(__file__).with_name("base.js"))], capture_output=True, check=True)
    return json.loads(out.stdout)


def items(site, path):
    """the site's list for a tab, as flat rows"""
    if path == "author":
        ui, about = site["ui"], site["about"]
        rows = [{"part": "hero", "text": {l: ui[l]["heroIntro"] for l in LANGS}}]
        for i in range(len(about["bio"]["uz"])):
            rows.append({"part": "bio", "text": {l: about["bio"][l][i] for l in LANGS}})
        for i in range(len(about["facts"]["uz"])):
            rows.append({"part": "fact", "text": {l: ": ".join(about["facts"][l][i]) for l in LANGS}})
        return rows
    if path == "about.timeline":
        return [{"y": x["y"], "text": {l: x[l] for l in LANGS if l in x}} for x in site["about"]["timeline"]]
    got = site
    for part in path.split("."):
        got = got[part]
    return got


def key(item):
    """a lasting code of a row that was on the site from the start; it ties the row to details the table doesn't show"""
    known = item.get("id") or item.get("yt")
    if known:
        return known
    seed = json.dumps([item.get(k) for k in ("part", "y", "date", "title", "name", "text", "url", "href")], ensure_ascii=False, sort_keys=True)
    return "k" + hashlib.sha1(seed.encode()).hexdigest()[:10]


def columns(tab):
    """every header of a tab in order: status, shown or not, main columns, translations, codes. -> (header, col, lang)"""
    first, rest = [], []
    for c in tab.cols:
        for head, lang in c.heads():
            (first if lang in (None, "uz") else rest).append((head, c, lang))
    rest.sort(key=lambda x: LANGS.index(x[2]))
    return [(STATUS, None, None), (SHOW, None, None)] + first + rest + [(KEY, None, None), (SOURCE, None, None)]
