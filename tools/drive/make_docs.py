"""Writes every text of the site as a Word file, to be put in Drive. Used once.   python3 tools/drive/make_docs.py out_folder"""
import html.parser
import json
import pathlib
import re
import sys

import docx
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches

from schema import ROOT, base_site

FOLDER = {"work": "Hikoyalar", "about": "U haqida"}


class Page(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.book, self.p, self.look, self.lists, self.quote = docx.Document(), None, [], [], False
        self.book.styles["Normal"].font.name = "Georgia"

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            self.p = self.book.add_paragraph(style="Quote" if self.quote else None)
        elif tag == "h3":
            self.p = self.book.add_paragraph(style="Heading 3")
        elif tag in ("ul", "ol"):
            self.lists.append("List Bullet" if tag == "ul" else "List Number")
        elif tag == "li":
            self.p = self.book.add_paragraph(style=self.lists[-1])
        elif tag == "blockquote":
            self.quote = True
        elif tag == "hr":
            self.p = self.book.add_paragraph("* * *")
            self.p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        elif tag == "br":
            self.p.add_run().add_break()
        elif tag == "img":
            (self.p or self.book.add_paragraph()).add_run().add_picture(str(ROOT / dict(attrs)["src"]), width=Inches(4))
        else:
            self.look.append(tag)

    def handle_endtag(self, tag):
        if tag in ("ul", "ol"):
            self.lists.pop()
        elif tag == "blockquote":
            self.quote = False
        elif tag in ("p", "h3", "li"):
            self.p = None
        elif tag in self.look:
            self.look.remove(tag)

    def handle_data(self, s):
        if self.p is None:
            if s.strip():
                raise ValueError("text outside a paragraph: " + s[:60])
            return
        r = self.p.add_run(s.replace("\n", " "))
        r.italic, r.bold, r.font.superscript = "em" in self.look or None, "strong" in self.look or None, "sup" in self.look or None


def text(name):
    s = (ROOT / "texts" / (name + ".js")).read_text(encoding="utf-8")
    return json.loads(s[s.index(",") + 1:s.rindex(")")])["html"]


def docs(site):
    """(folder, title, name of the text) of every text"""
    for a in site["articles"] + site["works"]:
        if a.get("file"):
            yield FOLDER.get(a.get("kind"), "Maqolalar"), a["title"]["uz"], a["file"]


if __name__ == "__main__":
    out = pathlib.Path(sys.argv[1])
    for folder, title, name in docs(base_site()):
        page = Page()
        page.feed(text(name))
        (out / folder).mkdir(parents=True, exist_ok=True)
        page.book.save(out / folder / (name + ".docx"))
