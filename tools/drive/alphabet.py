"""Uzbek text in any of its alphabets -> the new Latin alphabet of the site (ş, ç, ö, ğ).

Cyrillic is turned letter by letter, by the spelling rules. In the old Latin one thing can't be told from the letters:
whether "sh" is one sound (boshqa -> boşqa) or two (Ishoq). Such words are kept in the table's Istisnolar tab."""
import re

MARKS = "'’‘ʻʼ`´′"
CYR = dict(zip("абвгджзийклмнопрстуфхчшыэғқҳўъ", "abvgdjziyklmnoprstufxçşieğqhöʼ"))
CYR.update({"ю": "yu", "я": "ya", "ё": "yo", "щ": "şç", "ь": ""})
VOWELS = "аеёиоуўэюяы"
LETTER = "[^\\W\\d_]"
KEEP = re.compile(r"https?://\S+|www\.\S+|[\w.+-]+@[\w-]+\.\w[\w.-]*|@\w+|\b[\w-]+\.(?:com|uz|net|org|ru|tr)\b\S*", re.I)

# written form -> how it stands on the site; endings may follow. The table's Istisnolar tab starts with these.
WORDS = [
    ("sentyabr", "sentabir"), ("oktyabr", "öktabir"), ("noyabr", "nöyabir"), ("dekabr", "dekabir"),
    ("ssenariy", "senariy"), ("stsenariy", "senariy"), ("kinossenariy", "kinosenariy"), ("roman", "röman"),
    ("ob'yekt", "obyekt"), ("sub'yekt", "subyekt"), ("p'yesa", "pyesa"), ("inter'yer", "interyer"),
    ("Ishoq", "Ishoq"), ("As'hob", "Ashob"), ("Ashob", "Ashob"), ("Mushaf", "Mushaf"), ("Tashih", "Tashih"),
    ("Obro'", "Obrö"), ("Romantik", "Romantik"), ("Romanov", "Romanov"),
]


def russian(text):
    """Cyrillic text that is Russian, not Uzbek: it stays as it is"""
    low = text.lower()
    own, rus = len(re.findall("[ўқғҳ]", low)), len(re.findall("[ыщ]", low))
    return bool(rus) and rus > own


def cyrillic(word):
    out, low = "", "".join(c.lower() if len(c.lower()) == 1 else c for c in word)
    for i, c in enumerate(low):
        before = low[i - 1] if i else ""
        after = low[i + 1] if i + 1 < len(low) else ""
        if c == "е":
            new = "ye" if not before.isalpha() or before in VOWELS + "ъь" else "e"
        elif c == "ц":
            new = "ts" if before and before in VOWELS else "s"
        elif c == "ь" and after == "о":
            new = "y"
        else:
            new = CYR.get(c, c)
        if word[i] != c and new:
            near = word[i + 1:i + 2] or word[i - 1:i] if i else word[i + 1:i + 2]
            new = new.upper() if len(new) > 1 and near.isupper() else new[0].upper() + new[1:]
        out += new
    return out


def like(sample, word):
    if sample.isupper() and len(sample) > 1:
        return word.upper()
    return word[0].upper() + word[1:] if sample[0].isupper() else word[0].lower() + word[1:]


def norm(w):
    return re.sub("[%s]" % MARKS, "", cyrillic(w)).lower().replace("ş", "sh").replace("ç", "ch").replace("ö", "o").replace("ğ", "g")


class Alphabet:
    def __init__(self, words=None):
        """words: [(written, wanted)]; the longest that fits the beginning of a word wins"""
        self.words = sorted(((norm(a), b) for a, b in (WORDS if words is None else words) if a and b), key=lambda x: -len(x[0]))

    def word(self, w, pairs):
        """pairs: is `sh` one letter here (not in a text that already uses ş)"""
        plain = norm(w)
        for start, wanted in self.words:
            if plain.startswith(start):
                # the ending is what is left after as many letters as `start` has
                k = 1
                while len(norm(w[:k])) < len(start):
                    k += 1
                while k < len(w) and w[k] in MARKS + "ь":
                    k += 1
                end = self.letters(w[k:], pairs) if w[k:k + 1].lower() != "е" else self.letters(w[k - 1:], pairs)[1:]
                return like(w, wanted) + end
        return self.letters(w, pairs)

    @staticmethod
    def letters(w, pairs):
        if re.search("[а-яёўқғҳ]", w, re.I):
            return cyrillic(w)
        w = re.sub("([sS])[%s]([hH])" % MARKS, "\\1\x00\\2", w)
        w = re.sub("([oO])(?:[ʻ‘`]|[%s](?=%s))" % (MARKS, LETTER), lambda m: "ö" if m[1] == "o" else "Ö", w)
        w = re.sub("([gG])[%s]" % MARKS, lambda m: "ğ" if m[1] == "g" else "Ğ", w)
        w = re.sub("(%s)[%s](?=%s)" % (LETTER, MARKS, LETTER), "\\1ʼ", w)
        if pairs:
            for two, one in (("sh", "ş"), ("ch", "ç")):
                w = re.sub(two[0].upper() + "[hH]", one.upper(), w)
                w = re.sub(two, one, w)
        return w.replace("\x00", "")

    def __call__(self, text, whole=None):
        """whole: the text that `text` is a piece of; it tells which alphabet the writer uses"""
        whole = whole or text
        if not text or russian(whole):
            return text
        new = len(re.findall("[şçŞÇ]", whole))
        pairs = not new or new < len(re.findall("[sc]h", whole, re.I))
        out, at = [], 0
        for m in KEEP.finditer(text):
            out += [self.part(text[at:m.start()], pairs), m.group()]
            at = m.end()
        return "".join(out) + self.part(text[at:], pairs)

    def part(self, text, pairs):
        # a mark belongs to the word only between letters, or after g and o
        return re.sub("%s(?:%s|[%s](?=%s)|(?<=[gG])[%s]|(?<=[oO])[ʻ‘`])*" % (LETTER, LETTER, MARKS, LETTER, MARKS), lambda m: self.word(m.group(), pairs), text)
