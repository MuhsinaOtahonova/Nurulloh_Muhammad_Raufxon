"""Makes the first version of the Drive table (an .xlsx) from what the site shows today.
Used once to set the table up; the tests use it too.   python3 tools/drive/make_table.py out.xlsx"""
import sys

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as letter
from openpyxl.worksheet.datavalidation import DataValidation

from alphabet import WORDS
from schema import EXCEPTIONS, GONE, KEY, NO, ON_SITE, SHOW, SOURCE, STATUS, YES, base_site, columns, items, key, tabs

# folders made by hand before the script; every other row finds its folder or document by its title
FOLDERS = {
    "Kitoblar": {"Beş kun": "1FDQeF1VRVAloYgWRXGbUy5zJWAFemJeS", "Bu kunlar": "1-Q0DaOk2q_j5wad3Dgb-QWlReEZgTqg9", "Etakdagi kulba": "1RUKalo376wACGdd0amQKBGO6v_znavp5",
                 "Şu yerlik kişi": "1A3Wi-L8Srkqj1BAZfKin1os8HSX_TaJg", "Dunyo keng": "1Z5HC5NJA6kGnuUuXp4vbbKQcugSg8Ey7", "Yöl boşida": "1D79EPvGSa4jIYIblxi_AHCT-mZwhYqZ4"},
    "Tadbirlar": {"2026-10-20": "1GV1BdoRZH3buib5en7I_t_mD6hnSEtOk", "2016-03-12": "1uuUOr2yNU1p5LWophbLY6jL6iG2LnptG"},
}
SPARE = 200     # empty rows that are ready to be filled in
INK, PAPER, RED = "3A2A20", "F4EEE4", "7A1F2B"

GUIDE = [
    ("h", "Saytga yangi narsa qöşiş"),
    ("", "Yuqoridagi „NMR sayt“ menyusidan keraklisini tanlang: Yangi kitob, tadbir, video, audio, maqola, hikoya, yangilik yoki „Boşqa saytdan maqola“. Forma oçiladi, bilganingizni yozib „Saqlaş“ni bosing. Papka özi tayyor böladi, fayllarni (PDF, surat, ovoz, video) şu papkaga qöyasiz."),
    ("", "Papkani Drive’da özingiz oçsangiz ham böladi: Kitoblar, Tadbirlar, Videolar, Audiolar yoki Maqolalar içida, nomi — sarlavhasi. 10 daqiqada içida „Maʼlumot“ degan forma-hujjat paydo böladi, uni töldiring."),
    ("h", "Nima şart?"),
    ("", "1. Sana hamma narsada şart. Tadbirda — tadbir bölgan kun. Kitobda — kitob çiqqan sana. Videoda — video eʼlon qilingan kun. Audioda — suhbat yozilgan kun. Maqolada — maqola birinçi çiqqan kun. Kuni esda bölmasa, faqat yilini yozing."),
    ("", "2. Sanadan taşqari kamida bittasi: sarlavha, matn yoki surat (fayl). Qolganini böş qoldiravering."),
    ("h", "Boşqa saytda çiqqan maqola"),
    ("", "„Boşqa saytdan maqola“ formasiga sahifa havolasini, saytimizda körinadigan matnni va özingiz yozgan yangi sarlavhani kiriting. Öquvçi maqolani bizning saytda öqiydi, oxirida „Manba“ bölib öşa saytning nomi turadi. Boşqa odamning maqolasini töliq qöyiş uçun uning ruxsati kerak."),
    ("h", "Tekşiriş"),
    ("", "Har bir varaqning birinçi ustuni — „Holat“. ✓ bölsa hammasi joyida, ⚠ bölsa nima yetişmayotgani yozilgan. „nusxasi bizda yöq“ degani: fayl hali boşqa saytda turibdi, u yerdan öçsa bizda ham yöqoladi. Faylni şu narsaning papkasiga qöying."),
    ("h", "Özgartiriş va olib taşlaş"),
    ("", "Özgartiriş uçun katakdagi yozuvni özgartiring. Tarjima yoqmasa, tuzating: siz yozgani qoladi."),
    ("", "Drive’da qolsin-u, saytda körinmasin desangiz, „Saytda körinsin“ ustunida Yöq ni tanlang. Papkani yoki faylni öçirsangiz ham saytdan ketadi; bitta suratni öçirsangiz, faqat öşa surat ketadi."),
    ("h", "Bilib qöying"),
    ("", "Hammasi turkça, inglizça va rusçaga özi tarjima böladi va odatda 15–30 daqiqada saytga çiqadi."),
    ("", "Kirill yoki eski lotin yozuvida yozsangiz ham bölaveradi: saytda özi yangi harflarga ötadi (ş, ç, ö, ğ). Notöğri ötgan sözni Istisnolar varağiga qöşing."),
    ("", "„saytda“ deb yozilgan katak: u fayl yoki matn saytning özida bor. Varaqlarning va ustunlarning nomini özgartirmang."),
    ("", "Xato qator saytni buzmaydi, u şunçaki saytga çiqmaydi. Sababi şu yerda yoziladi: https://muhsinaotahonova.github.io/Nurulloh_Muhammad_Raufxon/drive-holat.html"),
    ("", "NMR papkasidagi hamma narsani havolasi bor odam körişi mumkin. Şaxsiy narsalarni bu yerga qöymang."),
]


def cell(col, lang, item):
    v = item.get(col.field)
    if col.kind == "text":
        return ON_SITE if item.get("file") or str(v or "").startswith("#") else ""
    if col.kind == "image":
        return ON_SITE if v else ""
    if col.kind == "images":
        return ON_SITE if v or item.get("thumbs") or item.get("tg") else ""
    if col.kind in ("links", "videos", "audios"):
        return ON_SITE if v else ""
    if v is None:
        return ""
    if col.kind == "lang":
        return v.get(lang) or ""
    if col.kind == "choice":
        code = v
        return next(name for name, c in col.choices.items() if c == code)
    if col.kind == "flag":
        return YES if v else ""
    if col.kind == "youtube":
        return "https://www.youtube.com/watch?v=" + v
    return str(v)


def status(tab, cols, r):
    """the formula of the first column: what is missing, or whether the content still lives only on another site"""
    at = {head: "%s%d" % (letter(i + 1), r) for i, (head, c, lang) in enumerate(cols)}
    of = {c.field: at[head] for head, c, lang in cols if c and lang in (None, "uz")}
    out = '"✓"'
    if tab.copy:
        x = of[tab.copy]
        lives = '%s="",%s<>""' % (x, of["extUrl"] if "extUrl" in of else of.get("yt", x)) if tab.copy != "mp3" and tab.copy != "download" else '%s<>"",%s<>"%s",ISERROR(SEARCH("google.com",%s))' % (x, x, ON_SITE, x)
        out = 'IF(AND(%s),"✓ saytda, lekin nusxasi bizda yöq",%s)' % (lives, out)
        if tab.copy in ("mp3", "download"):
            out = 'IF(%s="","✓ saytda, lekin fayli hali yöq",%s)' % (x, out)
    if tab.some:
        out = 'IF(AND(%s="",%s),"⚠ hali böş",%s)' % (at[KEY], ",".join('%s=""' % of[f] for f in tab.some), out)
    for head, c, lang in reversed(cols):
        if c and c.need and lang in (None, "uz"):
            empty = '%s=""' % at[head]
            if c.need == "new":
                empty = 'AND(%s="",%s)' % (at[KEY], empty)
            out = 'IF(%s,"⚠ %s yöq",%s)' % (empty, head, out)
    out = 'IF(%s="%s","öçirilgan",IF(%s="%s","yaşirin",%s))' % (at[SHOW], GONE, at[SHOW], NO, out)
    return '=IF(COUNTA(C%d:%s%d)=0,"",%s)' % (r, letter(len(cols) - 2), r, out)


def build(site):
    wb = Workbook()
    ws = wb.active
    ws.title = "Qöllanma"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 110
    for i, (kind, text) in enumerate(GUIDE, 1):
        c = ws.cell(i, 1, text)
        c.font = Font(size=15 if kind else 11, bold=bool(kind), color=RED if kind else INK)
        c.alignment = Alignment(wrap_text=True, vertical="bottom" if kind else "top")
        ws.row_dimensions[i].height = 34 if kind else 17 * (1 + len(text) // 105) + 4
    line = Border(bottom=Side(style="thin", color="D9CFC0"))
    for n, tab in enumerate(tabs(site)):
        ws = wb.create_sheet(tab.name)
        ws.sheet_properties.tabColor = RED if n < 6 else "B9AB93"
        cols, rows = columns(tab), items(site, tab.path)
        last = len(rows) + 1 + SPARE
        for i, (head, c, lang) in enumerate(cols, 1):
            h = ws.cell(1, i, head)
            must = bool(c and c.need and lang in (None, "uz"))
            h.font = Font(bold=True, color="FFFFFF" if must else INK)
            h.fill = PatternFill("solid", fgColor=RED if must else "E3D8C6")
            h.alignment = Alignment(vertical="center", wrap_text=True)
            if c and c.note and lang in (None, "uz"):
                h.comment = Comment(c.note, "NMR sayt")
            d = ws.column_dimensions[letter(i)]
            d.width = c.wide if c else 26 if head == STATUS else 12
            d.hidden = head in (KEY, SOURCE)
            names = [YES, NO, GONE] if head == SHOW else [YES] if c and c.kind == "flag" else list(c.choices) if c and c.choices else None
            if names:
                lists = wb["_"] if "_" in wb.sheetnames else wb.create_sheet("_")
                at = 1 if lists.max_column == 1 and lists["A1"].value is None else lists.max_column + 1
                for k, name in enumerate(names, 1):
                    lists.cell(k, at, name)
                # a category that isn't in the list may be typed in by hand
                dv = DataValidation(type="list", formula1="'_'!$%s$1:$%s$%d" % (letter(at), letter(at), len(names)), allow_blank=True,
                                    errorStyle="warning" if tab.path == "articles" else "stop")
                ws.add_data_validation(dv)
                dv.add("%s2:%s%d" % (letter(i), letter(i), last))
        ws.row_dimensions[1].height = 32
        ws.freeze_panes = "C2"
        for r in range(2, last + 1):
            item = rows[r - 2] if r - 2 < len(rows) else None
            for i, (head, c, lang) in enumerate(cols, 1):
                x = ws.cell(r, i)
                x.border = line
                x.alignment = Alignment(vertical="top", wrap_text=True)
                if head == STATUS:
                    x.value = status(tab, cols, r)
                    x.fill = PatternFill("solid", fgColor=PAPER)
                    continue
                x.number_format = "@"       # otherwise 2016 or 2016-05 would turn into something else
                if item:
                    x.value = (YES if head == SHOW else key(item) if head == KEY else FOLDERS.get(tab.name, {}).get(str(item.get("date") or item.get("title"))) if head == SOURCE else cell(c, lang, item)) or None
            if item:
                ws.row_dimensions[r].height = 48
        ws.conditional_formatting.add("A2:A%d" % last, FormulaRule(formula=['LEFT($A2,1)="⚠"'], font=Font(color="C00000", bold=True)))
    ws = wb.create_sheet(EXCEPTIONS)
    ws.column_dimensions["A"].width = ws.column_dimensions["B"].width = 34
    for r, pair in enumerate([("Yozilişi", "Saytda şunday çiqsin")] + WORDS, 1):
        for i, v in enumerate(pair, 1):
            x = ws.cell(r, i, v)
            x.number_format = "@"
            x.font = Font(bold=r == 1, color=INK)
    ws["A1"].comment = Comment("Kirill yoki eski lotin yozuvi saytda özi yangi harflarga ötadi (boshqa — boşqa). Qoidaga tuşmaydigan sözlarni şu yerga yozing: Ishoq — Ishoq.", "NMR")
    wb["_"].sheet_state = "hidden"
    wb.move_sheet("_", len(wb.sheetnames))
    return wb


if __name__ == "__main__":
    build(base_site()).save(sys.argv[1])
