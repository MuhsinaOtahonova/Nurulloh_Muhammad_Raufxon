"""Runs the whole sync on a copy of the site with a pretend Drive.   python3 -m unittest discover tools/drive"""
import io
import json
import pathlib
import shutil
import subprocess
import tempfile
import unittest

import docx
import openpyxl
from PIL import Image

import make_table
import schema
import sync

REAL = schema.ROOT
LINK = "https://drive.google.com/file/d/%s/view"
A, B, C, D, E = ("%s%s" % (x, "x" * 24) for x in "ABCDE")

SHOW = r"""
const fs = require("fs"), vm = require("vm"), box = { window: {} };
vm.createContext(box);
process.argv.slice(1).forEach(f => vm.runInContext(fs.readFileSync(f, "utf8"), box));
process.stdout.write(JSON.stringify(box.window.SITE));
"""


class FakeDrive(sync.Drive):
    def __init__(self, book, files=None):
        self.book, self.files = book, files or {}

    def table(self):
        out = io.BytesIO()
        self.book.save(out)
        return out.getvalue()

    def file(self, i):
        if i not in self.files:
            raise sync.Bad("fayl oçilmadi")
        return self.files[i]

    word = file

    def size(self, i):
        return len(self.file(i))


def tidy(x):
    """empty values don't show on the site, so they don't count as a difference"""
    if isinstance(x, dict):
        return {k: v for k, v in ((k, tidy(v)) for k, v in x.items()) if v not in ("", None, [], {}, False)}
    return [tidy(v) for v in x] if isinstance(x, list) else x


class SyncTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self.tmp.name)
        for d in ("js", "texts"):
            shutil.copytree(REAL / d, self.root / d)
        (self.root / "js/drive.js").unlink(missing_ok=True)
        shutil.copy(REAL / "index.html", self.root)
        sync.ROOT = self.root
        self.book = make_table.build(schema.base_site())

    def tearDown(self):
        sync.ROOT = REAL
        self.tmp.cleanup()

    def site(self, *names):
        files = [str(self.root / "js" / n) for n in names or ("content.js", "archive.js", "drive.js")]
        return json.loads(subprocess.run(["node", "-e", SHOW] + files, capture_output=True, check=True).stdout)

    def run_sync(self, **files):
        return sync.run(FakeDrive(self.book, files), now="x")

    def add(self, tab, **cells):
        """fills in the first empty row; _ stands for a space in a header"""
        ws = self.book[tab]
        heads = [c.value for c in ws[1]]
        r = next(r for r in range(2, ws.max_row + 1) if not ws.cell(r, heads.index(schema.KEY) + 1).value and not ws.cell(r, 3).value)
        for head, v in cells.items():
            ws.cell(r, heads.index(head.replace("_", " ")) + 1, v)
        return r

    def put(self, tab, row, head, v):
        ws = self.book[tab]
        ws.cell(row, [c.value for c in ws[1]].index(head) + 1, v)

    def test_first_table_changes_nothing(self):
        self.assertEqual(self.run_sync(), [])
        self.assertEqual(tidy(self.site()), tidy(self.site("content.js", "archive.js")))

    def test_second_run_writes_nothing(self):
        self.run_sync()
        before = {f: f.stat().st_mtime_ns for f in self.root.rglob("*") if f.is_file()}
        self.run_sync()
        self.assertEqual(before, {f: f.stat().st_mtime_ns for f in self.root.rglob("*") if f.is_file()})

    def test_new_book(self):
        pic = io.BytesIO()
        Image.new("RGBA", (3000, 4000), (200, 10, 10, 128)).save(pic, "PNG")
        self.add("Kitoblar", Nomi="Yangi kitob", Çiqqan_sanasi="05.03.2026", Janr="Kitob", Tavsif="Tavsif", Muqova=LINK % A, Yuklab_oliş_fayli=LINK % B, **{"Nomi_(tr)": "Yeni kitap"})
        self.assertEqual(self.run_sync(**{A: pic.getvalue()}), [])
        b = self.site()["books"][-1]
        self.assertEqual((b["title"], b["sub"], b["genre"]["uz"], b["flat"], b["year"]), ("Yangi kitob", {"uz": "", "tr": "Yeni kitap"}, "Kitob", True, "2026"))
        self.assertEqual(b["download"], "https://drive.google.com/uc?export=download&id=" + B)
        self.assertLessEqual(max(Image.open(self.root / b["image"]).size), 1600)

    def test_new_article_from_a_document(self):
        d = docx.Document()
        p = d.add_paragraph("Birinçi <abzas> ")
        p.add_run("qalin").bold = True
        d.add_paragraph("bir", style="List Bullet")
        d.add_paragraph("ikki", style="List Bullet")
        out = io.BytesIO()
        d.save(out)
        self.add("Maqolalar", Sana="24.12.2026", Bölim="Maqola", Sarlavha="Şahar", Matn="https://docs.google.com/document/d/%s/edit" % C)
        self.assertEqual(self.run_sync(**{C: out.getvalue()}), [])
        a = self.site()["articles"][0]       # the newest one comes first though its row is the last
        self.assertEqual((a["date"], a["title"]["uz"], a["cat"]["en"], a["excerpt"]["uz"]), ("2026-12-24", "Şahar", "Essay", "Birinçi <abzas> qalin bir ikki"))
        text = (self.root / "texts" / (a["file"] + ".js")).read_text()
        self.assertIn("<p>Birinçi &lt;abzas&gt; <strong>qalin<\\/strong><\\/p>\\n<ul><li>bir<\\/li><li>ikki<\\/li><\\/ul>", text)

    def test_recording(self):
        wav = self.root / "a.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "sine=d=2", str(wav)], check=True)
        self.add("Audiolar", Sana="2026", Nomi="Suhbat", Manba="Audio", Bölim="Muallif suhbatlari", Audio_fayl=LINK % D)
        self.assertEqual(self.run_sync(**{D: wav.read_bytes()}), [])
        x = next(x for x in self.site()["audios"] if x["title"] == "Suhbat")
        self.assertTrue((self.root / x["mp3"]).stat().st_size > 5000)

    def test_event(self):
        pic = io.BytesIO()
        Image.new("RGB", (100, 80)).save(pic, "JPEG")
        self.add("Tadbirlar", Sana="01.02.2027", Nomi="Uçraşuv", Şahar="Toşkent", Joyi="Kutubxona", Suratlar=LINK % A + "\n" + LINK % B)
        self.assertEqual(self.run_sync(**{A: pic.getvalue(), B: pic.getvalue()}), [])
        self.assertEqual(len(self.site()["events"][0]["photos"]), 2)

    def test_a_date_and_one_more_thing_are_enough(self):
        pic = io.BytesIO()
        Image.new("RGB", (100, 80)).save(pic, "JPEG")
        self.add("Tadbirlar", Sana="2027-02-01", Matn="Birinçi gap. Ikkinçi gap.")
        self.add("Tadbirlar", Sana="2027-02-03", Suratlar=LINK % A)
        self.add("Tadbirlar", Sana="2027-02-04")
        self.add("Tadbirlar", Nomi="Sanasiz")
        self.add("Videolar", Sana="2027", Video_fayl=LINK % B)
        problems = self.run_sync(**{A: pic.getvalue()})
        self.assertEqual([p[3].split(":")[0] for p in problems], ["sanadan boşqa hali heç narsa yöq", "„Sana“ töldirilmagan"])
        s = self.site()
        self.assertEqual([e["title"]["uz"] for e in s["events"][:2]], ["Tadbir", "Birinçi gap."])
        self.assertEqual((s["events"][0]["title"]["ru"], s["videos"][0]["title"], s["videos"][0]["file"]), ("Событие", "Video", B))

    def test_text_from_another_site_is_read_here_and_names_its_source(self):
        d = docx.Document()
        d.add_paragraph("Matn")
        out = io.BytesIO()
        d.save(out)
        from_ = "https://www.example.uz/a"
        self.add("Maqolalar", Sana="2027", Sarlavha="Yangi", Matn=LINK % C, Manba_havolasi=from_)
        self.add("U haqida", Sana="2027", Sarlavha="Haqida", Kim_yozgan="Kimdir", Matn=LINK % D, Manba_havolasi=from_)
        row = next(r for r in range(2, 99) if self.book["Hikoyalar"].cell(r, 3).value == "Qiyomat")
        self.put("Hikoyalar", row, "Matn", LINK % E)
        self.assertEqual(self.run_sync(**{C: out.getvalue(), D: out.getvalue(), E: out.getvalue()}), [])
        s = self.site()
        a, about = s["articles"][0], s["about"]["aboutHim"][-1]
        story = next(x for x in s["stories"] if x["title"] == "Qiyomat")
        works = {"#article-" + w["id"]: w for w in s["works"]}
        self.assertEqual((a["title"]["uz"], a["src"], a["extUrl"], bool(a["file"]), a["cat"]["uz"]), ("Yangi", "example.uz", from_, True, "Maqola"))
        self.assertEqual((works[about["url"]]["kind"], works[about["url"]]["by"], works[about["url"]]["src"]), ("about", "Kimdir", "example.uz"))
        self.assertEqual(works[story["url"]]["src"], "ziyouz.uz")
        self.assertFalse([x for x in s["articles"] + s["stories"] + s["about"]["aboutHim"] if str(x.get("url", "")).startswith("http")])

    def test_pictures_of_an_event_take_the_place_of_the_album(self):
        pic = io.BytesIO()
        Image.new("RGB", (100, 80)).save(pic, "JPEG")
        self.put("Tadbirlar", 2, "Suratlar", LINK % A)
        self.assertEqual(self.run_sync(**{A: pic.getvalue()}), [])
        e = self.site()["events"][0]
        self.assertEqual((len(e["photos"]), "tg" in e, "thumbs" in e, e["links"]), (1, False, False, []))

    def test_bad_rows_are_left_out_and_named(self):
        was = len(self.site("content.js", "archive.js")["videos"])
        good = "https://youtu.be/abcdefghijk?t=5"
        for date, link in (("32.12.2026", good), ("qaçondir", good), ("2026", "javascript:alert(1)"), ("2026", ""), ("2026", good)):
            self.add("Videolar", Sana=date, Nomi="V", Kanal="K", YouTube_havolasi=link)
        self.add("Kitoblar", Nomi="K", Çiqqan_sanasi="2020", Muqova=LINK % E)
        self.add("U haqida", Sarlavha="S", Sana="2020", Manba_havolasi="javascript:alert(1)//a.b")
        self.assertEqual(len(self.run_sync()), 6)
        s = self.site()
        self.assertEqual((len(s["videos"]), s["videos"][0]["yt"], len(s["books"])), (was + 1, "abcdefghijk", 6))
        self.assertIn("32.12.2026", (self.root / "drive-holat.html").read_text())

    def test_hidden_row_and_changed_cell(self):
        self.put("Yangiliklar", 2, schema.SHOW, "Yöq")
        self.put("Yangiliklar", 3, "Matn", "Özgardi </script>")
        self.assertEqual(self.run_sync(), [])
        s, old = self.site(), self.site("content.js", "archive.js")
        self.assertEqual(len(s["news"]), len(old["news"]) - 1)
        self.assertEqual((s["news"][0]["text"]["uz"], s["news"][0]["text"]["tr"]), ("Özgardi </script>", old["news"][1]["text"]["tr"]))

    def test_broken_tabs_keep_what_the_site_had(self):
        self.put("Yangiliklar", 2, "Matn", "Birinçi")
        self.run_sync()
        self.book["Yangiliklar"]["C1"] = "Kun"
        self.book.remove(self.book["Videolar"])
        self.book["Kitoblar"].delete_rows(2, 400)
        self.assertEqual(len(self.run_sync()), 3)
        s = self.site()
        self.assertEqual((s["news"][0]["text"]["uz"], len(s["videos"]), len(s["books"])), ("Birinçi", 8, 6))

    def test_real_dates_and_numbers(self):
        import datetime
        r = self.add("Yangiliklar", Sana=datetime.datetime(2026, 12, 25), Matn="M")
        self.assertTrue(r)
        self.run_sync()
        self.assertEqual(self.site()["news"][0]["date"], "2026-12-25")


if __name__ == "__main__":
    unittest.main()
