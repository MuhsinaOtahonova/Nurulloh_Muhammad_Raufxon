import unittest

from alphabet import Alphabet, russian


class AlphabetTest(unittest.TestCase):
    def check(self, *pairs):
        for a, b in pairs:
            self.assertEqual(Alphabet()(a), b)

    def test_cyrillic(self):
        self.check(("Беш кун", "Beş kun"), ("Шу ерлик киши", "Şu yerlik kişi"), ("Йўл бошида", "Yöl boşida"), ("Ўзбекистон", "Özbekiston"),
                   ("Нуруллоҳ Муҳаммад Рауфхон", "Nurulloh Muhammad Raufxon"), ("ЧЎЛ, Ёш ЁШ", "ÇÖL, Yoş YOŞ"), ("маъно, шеър, қатъий", "maʼno, şeʼr, qatʼiy"),
                   ("объект субъект меъёр маъюс", "obyekt subyekt meʼyor maʼyus"), ("киносценарий", "kinosenariy"), ("цирк, милиция, концерт", "sirk, militsiya, konsert"), ("Исҳоқ", "Ishoq"),
                   ("поэзия, бульон, альбом", "poeziya, bulyon, albom"), ("24 декабрь ва октябрда", "24 dekabir va öktabirda"), ("романлари, сценарий", "römanlari, senariy"))

    def test_old_latin(self):
        self.check(("Yo'l boshida", "Yöl boşida"), ("Oʻzbekiston choyxonasi", "Özbekiston çoyxonasi"), ("tog’ bog‘", "toğ boğ"), ("ma'no, qat’iy", "maʼno, qatʼiy"),
                   ("Is'hoq, Ishoqov va as'hob", "Ishoq, Ishoqov va ashob"), ("SHAHAR Shahar CHO‘L", "ŞAHAR Şahar ÇÖL"), ("'kino' va “radio’", "'kino' va “radio’"),
                   ("roman", "röman"), ("romantika", "romantika"))

    def test_left_alone(self):
        self.check(("https://example.com/shu-yerlik chiroyli", "https://example.com/shu-yerlik çiroyli"), ("shoh@mail.ru @choy_uz", "shoh@mail.ru @choy_uz"),
                   ("Мы были в Ташкенте", "Мы были в Ташкенте"), ("", ""), ("Işlar mushkul emas, Ashob, şu", "Işlar mushkul emas, Ashob, şu"))
        self.assertTrue(russian("Вечера, которые мы помним"))

    def test_twice_is_the_same_as_once(self):
        text = "Йўл бошида, Is'hoq, sho'rva, октябрь, роман, mo'jiza, ma'no"
        self.assertEqual(Alphabet()(Alphabet()(text)), Alphabet()(text))

    def test_words_from_the_table(self):
        self.assertEqual(Alphabet([("Washington", "Vaşington")])("Washingtonda shoshma"), "Vaşingtonda şoşma")


if __name__ == "__main__":
    unittest.main()
