/*
  SAYTNING BARCHA MATNLARI / SİTENİN TÜM METİNLERİ
  ------------------------------------------------
  Bu dosyadaki metinleri değiştirerek siteyi güncelleyebilirsiniz.
  Her metin 4 dilde: uz (Oʻzbekcha), tr (Türkçe), en (English), ru (Русский).
  sample: true  → sitede "Örnek metin" etiketiyle gösterilir (gerçek bilgi gelince false yapın).
  Bilgi kaynağı: uz.wikipedia.org/wiki/Nurulloh_Muhammad_Raufxon
*/
window.SITE = {
  defaultLang: "uz",
  langs: ["uz", "tr", "en", "ru"],

  author: {
    name: "Nurulloh Muhammad Raufxon",
    // Gerçek fotoğraf için: dosyayı images/ klasörüne koyun ve buraya yazın, ör. "images/author.jpg"
    photo: "images/author.jpg",
    cutout: "images/author-cutout.png", // arka planı silinmiş fotoğraf (ana sayfadaki büyük görsel)
    email: "info@example.com", // Gerçek e-posta adresi gelince değiştirin
    socials: [
      { name: "Instagram", handle: "@nurulloh_mr", href: "https://www.instagram.com/nurulloh_mr/" },
      { name: "YouTube", handle: "@nurulloh_mr", href: "https://www.youtube.com/@nurulloh_mr" },
      { name: "Facebook", handle: "Bu kunlar", href: "https://www.facebook.com/bukunlar/" },
      { name: "Telegram", handle: "@nurulloh_muhammad_raufxon", href: "https://t.me/nurulloh_muhammad_raufxon" }
    ]
  },

  months: {
    uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
    tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
  },

  monthsNom: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],

  ui: {
    uz: {
      langName: "Oʻzbekcha", langShort: "OʻZ", langLabel: "Til",
      nav_home: "Bosh sahifa", nav_about: "Muallif haqida", nav_books: "Kitoblar", nav_articles: "Maqolalar", nav_events: "Tadbirlar", nav_contact: "Aloqa",
      notice: "Saytning sinov versiyasi. Ayrim matn va rasmlar vaqtinchalik, ular „Namuna“ belgisi bilan koʻrsatilgan.",
      sample: "Namuna",
      roles: "Yozuvchi · Jurnalist · Muharrir · Ssenariychi · Tarjimon",
      heroIntro: "Oʻzbek yozuvchisi. „Dunyo keng“, „Shu yerlik kishi“, „Etakdagi kulba“ va „Bu kunlar“ kitoblari muallifi, „Saodat asri qissalari“ tarjimoni. Bu sahifada kitoblar, maqolalar va uchrashuvlar haqida yangiliklar boʻladi.",
      photoCaption: "Muallif surati (namuna)",
      latestBook: "Soʻnggi kitob", readMore: "Batafsil", allBooks: "Barcha kitoblar",
      fromJournal: "Maqolalardan", allArticles: "Barcha maqolalar",
      upcoming: "Yaqindagi tadbirlar", allEvents: "Barcha tadbirlar",
      newsTitle: "Yangiliklar",
      nlTitle: "Yangiliklarga obuna boʻling",
      nlText: "Yangi kitoblar, maqolalar va uchrashuvlar haqida birinchilardan boʻlib xabar oling.",
      nlPlaceholder: "Elektron pochtangiz", nlButton: "Obuna boʻlish",
      nlDone: "Rahmat! (Sinov rejimi: obuna xizmati sayt ishga tushganda ulanadi.)",
      aboutTitle: "Muallif haqida", factsTitle: "Qisqacha", timelineTitle: "Hayot yoʻli",
      booksTitle: "Kitoblar", booksIntro: "Muallifning nashr etilgan kitoblari, tarjimalari va ssenariylari.",
      ownBooks: "Kitoblar", translations: "Tarjimalar", screenplays: "Ssenariylar",
      buy: "Sotib olish", coverNote: "Muqova — namuna",
      articlesTitle: "Maqolalar", articlesIntro: "Muallifning fikrlari, esselari va kundalik qaydlari.",
      all: "Hammasi", read: "Oʻqish", back: "← Barcha maqolalar",
      eventsTitle: "Tadbirlar va yangiliklar",
      contactTitle: "Aloqa",
      contactIntro: "Matbuot, tadbirlar, tarjima va hamkorlik boʻyicha murojaatlar uchun quyidagi manzilga yozing yoki shaklni toʻldiring.",
      emailLabel: "Elektron pochta", copy: "Nusxa olish", copied: "Nusxa olindi",
      follow: "Kuzating", socialTitle: "Ijtimoiy tarmoqlar", soon: "tez orada",
      fName: "Ismingiz", fEmail: "Elektron pochta", fMsg: "Xabar", fSend: "Yuborish",
      fDone: "Rahmat! (Sinov rejimi: xabarlar sayt ishga tushganda yuboriladi.)",
      linkLater: "Bu havola keyinroq qoʻshiladi.",
      rights: "Barcha huquqlar himoyalangan.",
      nav_media: "Media", mediaTitle: "Video va audio", mediaIntro: "Muallif bilan suhbatlar, koʻrsatuvlar va „Bu kunlar“ asari asosidagi video turkum.", videos: "Videolar", audio: "Audio yozuvlar", watch: "Koʻrish", listen: "Tinglash", stories: "Hikoyalar", storiesIntro: "Muallifning hikoya va hangomalari. Matnlarni ziyouz.uz kutubxonasida oʻqish mumkin.", aboutHim: "Muallif haqida yozishdi", sources: "Boshqa manbalar", pastEvents: "Oʻtgan tadbirlar", readSource: "Manbada oʻqish", download: "Yuklab olish", srcLabel: "Manba"
    },
    tr: {
      langName: "Türkçe", langShort: "TR", langLabel: "Dil",
      nav_home: "Ana Sayfa", nav_about: "Hakkında", nav_books: "Kitaplar", nav_articles: "Yazılar", nav_events: "Etkinlikler", nav_contact: "İletişim",
      notice: "Sitenin deneme sürümü. Bazı metin ve görseller geçicidir; bunlar «Örnek» etiketiyle gösterilir.",
      sample: "Örnek",
      roles: "Yazar · Gazeteci · Editör · Senarist · Çevirmen",
      heroIntro: "Özbek yazar. «Dunyo keng», «Shu yerlik kishi», «Etakdagi kulba» ve «Bu kunlar» kitaplarının yazarı, «Saadet Devrinden» kitabının Özbekçe çevirmeni. Bu sayfada kitaplar, yazılar ve buluşmalarla ilgili haberler yer alacak.",
      photoCaption: "Yazar fotoğrafı (örnek)",
      latestBook: "Son kitap", readMore: "Devamı", allBooks: "Tüm kitaplar",
      fromJournal: "Yazılardan", allArticles: "Tüm yazılar",
      upcoming: "Yaklaşan etkinlikler", allEvents: "Tüm etkinlikler",
      newsTitle: "Haberler",
      nlTitle: "Bültene abone olun",
      nlText: "Yeni kitaplar, yazılar ve buluşmalardan ilk siz haberdar olun.",
      nlPlaceholder: "E-posta adresiniz", nlButton: "Abone ol",
      nlDone: "Teşekkürler! (Deneme modu: bülten servisi site yayına girince bağlanacak.)",
      aboutTitle: "Hakkında", factsTitle: "Kısaca", timelineTitle: "Hayatı",
      booksTitle: "Kitaplar", booksIntro: "Yazarın yayımlanmış kitapları, çevirileri ve senaryoları.",
      ownBooks: "Kitaplar", translations: "Çeviriler", screenplays: "Senaryolar",
      buy: "Satın al", coverNote: "Kapak — örnek",
      articlesTitle: "Yazılar", articlesIntro: "Yazarın düşünceleri, denemeleri ve günlük notları.",
      all: "Tümü", read: "Oku", back: "← Tüm yazılar",
      eventsTitle: "Etkinlikler ve haberler",
      contactTitle: "İletişim",
      contactIntro: "Basın, etkinlik, çeviri ve iş birliği talepleri için aşağıdaki adrese yazabilir ya da formu doldurabilirsiniz.",
      emailLabel: "E-posta", copy: "Kopyala", copied: "Kopyalandı",
      follow: "Takip et", socialTitle: "Sosyal medya", soon: "yakında",
      fName: "Adınız", fEmail: "E-posta", fMsg: "Mesajınız", fSend: "Gönder",
      fDone: "Teşekkürler! (Deneme modu: mesajlar site yayına girince iletilecek.)",
      linkLater: "Bu bağlantı daha sonra eklenecek.",
      rights: "Tüm hakları saklıdır.",
      nav_media: "Medya", mediaTitle: "Video ve ses", mediaIntro: "Yazarla yapılan söyleşiler, programlar ve «Bu kunlar» kitabına dayanan video dizisi.", videos: "Videolar", audio: "Ses kayıtları", watch: "İzle", listen: "Dinle", stories: "Öyküler", storiesIntro: "Yazarın öyküleri ve mizahi hikâyeleri. Metinler ziyouz.uz kütüphanesinde okunabilir (Özbekçe).", aboutHim: "Yazar hakkında yazılanlar", sources: "Diğer kaynaklar", pastEvents: "Geçmiş etkinlikler", readSource: "Kaynağında oku", download: "İndir", srcLabel: "Kaynak"
    },
    en: {
      langName: "English", langShort: "EN", langLabel: "Language",
      nav_home: "Home", nav_about: "About", nav_books: "Books", nav_articles: "Articles", nav_events: "Events", nav_contact: "Contact",
      notice: "Preview version of the site. Some texts and images are placeholders and are marked “Sample”.",
      sample: "Sample",
      roles: "Writer · Journalist · Editor · Screenwriter · Translator",
      heroIntro: "Uzbek writer, author of Dunyo keng, Shu yerlik kishi, Etakdagi kulba and Bu kunlar, and translator of Saodat asri qissalari into Uzbek. News about books, articles and readings will appear here.",
      photoCaption: "Author photo (placeholder)",
      latestBook: "Latest book", readMore: "Read more", allBooks: "All books",
      fromJournal: "From the articles", allArticles: "All articles",
      upcoming: "Upcoming events", allEvents: "All events",
      newsTitle: "News",
      nlTitle: "Join the newsletter",
      nlText: "Be the first to hear about new books, articles and readings.",
      nlPlaceholder: "Your email", nlButton: "Subscribe",
      nlDone: "Thank you! (Preview mode: the newsletter service will be connected when the site goes live.)",
      aboutTitle: "About", factsTitle: "At a glance", timelineTitle: "Life and work",
      booksTitle: "Books", booksIntro: "The author's published books, translations and screenplays.",
      ownBooks: "Books", translations: "Translations", screenplays: "Screenplays",
      buy: "Buy", coverNote: "Cover — placeholder",
      articlesTitle: "Articles", articlesIntro: "The author's thoughts, essays and notes.",
      all: "All", read: "Read", back: "← All articles",
      eventsTitle: "Events and news",
      contactTitle: "Contact",
      contactIntro: "For press, events, translation and other enquiries, write to the address below or use the form.",
      emailLabel: "Email", copy: "Copy", copied: "Copied",
      follow: "Follow", socialTitle: "Elsewhere", soon: "coming soon",
      fName: "Your name", fEmail: "Email", fMsg: "Message", fSend: "Send",
      fDone: "Thank you! (Preview mode: messages will be delivered once the site goes live.)",
      linkLater: "This link will be added later.",
      rights: "All rights reserved.",
      nav_media: "Media", mediaTitle: "Video and audio", mediaIntro: "Interviews, broadcasts and a video series based on the book Bu kunlar.", videos: "Videos", audio: "Audio", watch: "Watch", listen: "Listen", stories: "Short stories", storiesIntro: "The author's stories and humorous tales. The texts can be read (in Uzbek) in the ziyouz.uz library.", aboutHim: "Written about the author", sources: "Other sources", pastEvents: "Past events", readSource: "Read at source", download: "Download", srcLabel: "Source"
    },
    ru: {
      langName: "Русский", langShort: "RU", langLabel: "Язык",
      nav_home: "Главная", nav_about: "Об авторе", nav_books: "Книги", nav_articles: "Статьи", nav_events: "События", nav_contact: "Контакты",
      notice: "Пробная версия сайта. Некоторые тексты и изображения временные, они отмечены «Пример».",
      sample: "Пример",
      roles: "Писатель · Журналист · Редактор · Сценарист · Переводчик",
      heroIntro: "Узбекский писатель, автор книг «Dunyo keng», «Shu yerlik kishi», «Etakdagi kulba» и «Bu kunlar», переводчик «Saodat asri qissalari» на узбекский язык. Здесь будут новости о книгах, статьях и встречах.",
      photoCaption: "Фото автора (пример)",
      latestBook: "Последняя книга", readMore: "Подробнее", allBooks: "Все книги",
      fromJournal: "Из статей", allArticles: "Все статьи",
      upcoming: "Ближайшие события", allEvents: "Все события",
      newsTitle: "Новости",
      nlTitle: "Подпишитесь на рассылку",
      nlText: "Первыми узнавайте о новых книгах, статьях и встречах.",
      nlPlaceholder: "Ваш e-mail", nlButton: "Подписаться",
      nlDone: "Спасибо! (Пробный режим: рассылка будет подключена после запуска сайта.)",
      aboutTitle: "Об авторе", factsTitle: "Коротко", timelineTitle: "Жизнь и творчество",
      booksTitle: "Книги", booksIntro: "Изданные книги, переводы и сценарии автора.",
      ownBooks: "Книги", translations: "Переводы", screenplays: "Сценарии",
      buy: "Купить", coverNote: "Обложка — пример",
      articlesTitle: "Статьи", articlesIntro: "Мысли, эссе и заметки автора.",
      all: "Все", read: "Читать", back: "← Все статьи",
      eventsTitle: "События и новости",
      contactTitle: "Контакты",
      contactIntro: "По вопросам прессы, мероприятий, переводов и сотрудничества пишите на адрес ниже или заполните форму.",
      emailLabel: "Эл. почта", copy: "Копировать", copied: "Скопировано",
      follow: "Мы в сетях", socialTitle: "Соцсети", soon: "скоро",
      fName: "Ваше имя", fEmail: "Эл. почта", fMsg: "Сообщение", fSend: "Отправить",
      fDone: "Спасибо! (Пробный режим: сообщения будут доставляться после запуска сайта.)",
      linkLater: "Ссылка будет добавлена позже.",
      rights: "Все права защищены.",
      nav_media: "Медиа", mediaTitle: "Видео и аудио", mediaIntro: "Беседы с автором, передачи и видеоцикл по книге «Bu kunlar».", videos: "Видео", audio: "Аудио", watch: "Смотреть", listen: "Слушать", stories: "Рассказы", storiesIntro: "Рассказы и юмористические истории автора. Тексты можно прочитать (на узбекском) в библиотеке ziyouz.uz.", aboutHim: "Об авторе писали", sources: "Другие источники", pastEvents: "Прошедшие события", readSource: "Читать в источнике", download: "Скачать", srcLabel: "Источник"
    }
  },

  /* ---------- MUALLIF HAQIDA / HAKKINDA ---------- */
  about: {
    bio: {
      uz: [
        "Nurulloh Muhammad Raufxon (asl ismi Nurullo Otaxonov) — oʻzbek yozuvchisi, jurnalist, muharrir, ssenariychi va tarjimon. 1955-yil 14-fevralda Fargʻona viloyati Oʻzbekiston tumanidagi Oyimcha Qaqir qishlogʻida tugʻilgan. 1981-yilda Toshkent davlat universitetining oʻzbek filologiyasi fakultetini tamomlagan.",
        "Mehnat faoliyatini Surxondaryoning Lenin yoʻli (hozirgi Qiziriq) tumanidagi qishloq maktabida oʻqituvchi sifatida boshlagan. Ilk hikoyasi 1982-yilda „Yoshlik“ jurnalida chop etilgan. Soʻng „Yoshlik“ jurnalida muharrir va boʻlim mudiri, „Oʻzbekiston adabiyoti va sanʼati“ gazetasida muxbir, „Mushtum“ jurnalida masʼul kotib boʻlib ishlagan. 1991–2013-yillarda „Movarounnahr“ nashriyotida bosh muharrir, 2010-yildan bosh direktor, „Sharq yulduzi“ jurnalida boʻlim mudiri va „Hidoyat“ jurnalida bosh muharrir lavozimlarida faoliyat yuritgan. „Sharq yulduzi“ tahririyatida Oʻtkir Hoshimov bilan birga ishlagan, shoir Ikrom Otamurod bilan olti yil bir xonada oʻtirgan.",
        "Uning „Dunyo keng“, „Shu yerlik kishi“, „Etakdagi kulba“ kitoblari va „Bu kunlar“ asari nashr etilgan. Sevgi haqidagi „Oq bino oqshomlari“ hikoyasi „Yilning eng yaxshi hikoyasi“ deb topilgan, shu hikoya asosidagi badiiy film ssenariysini muallifning oʻzi yozgan. Turk, gurji, xitoy va rus adabiyotidan tarjimalar qilgan; Ahmad Lutfiy Qozonchining „Saodat asri qissalari“ asari tarjimasi kitob holida 8 marta qayta nashr etilgan.",
        "Muallif adabiyotni inson oʻzini va Yaratganni tanish yoʻli deb biladi. Uning fikricha, asarni samimiyat yashovchan qiladi: muallifning yuragi bilan asarning yuragi bir xil urishi kerak. Til masalasini millatning oʻzagi deb hisoblaydi. Ustozi sifatida Erkin Aʼzamni tilga oladi. „Etakdagi kulba“ kitobi Şirzad Atamurad tarjimasida „Kuytudaki Kulübe“ nomi bilan turk tilida ham chiqqan. Bugun u Telegram kanali va YouTube sahifasida til, adabiyot va jamiyat haqidagi fikrlarini oʻquvchilar bilan baham koʻradi va kitobxonlar bilan uchrashuvlar oʻtkazadi."
      ],
      tr: [
        "Nurulloh Muhammad Raufxon (asıl adı Nurullo Otaxonov) Özbek yazar, gazeteci, editör, senarist ve çevirmendir. 14 Şubat 1955'te Fergana vilayetinin Özbekistan ilçesine bağlı Oyimcha Qaqir köyünde doğdu. 1981'de Taşkent Devlet Üniversitesi Özbek Filolojisi Fakültesi'nden mezun oldu.",
        "Çalışma hayatına Surhanderya'nın Lenin yoʻli (bugünkü Qiziriq) ilçesinde bir köy okulunda öğretmen olarak başladı. İlk öyküsü 1982'de «Yoshlik» dergisinde yayımlandı. Ardından «Yoshlik» dergisinde editör ve bölüm şefi, «Oʻzbekiston adabiyoti va sanʼati» gazetesinde muhabir, «Mushtum» dergisinde yazı işleri sorumlusu olarak çalıştı. 1991–2013 yılları arasında «Movarounnahr» yayınevinde genel yayın yönetmeni, 2010'dan itibaren genel müdür; «Sharq yulduzi» dergisinde bölüm şefi ve «Hidoyat» dergisinde genel yayın yönetmeni olarak görev yaptı. «Sharq yulduzi»nda Oʻtkir Hoshimov ile birlikte çalıştı, şair Ikrom Otamurod ile altı yıl aynı odayı paylaştı.",
        "«Dunyo keng», «Shu yerlik kishi», «Etakdagi kulba» kitapları ve «Bu kunlar» adlı eseri yayımlandı. Aşk üzerine yazdığı «Oq bino oqshomlari» öyküsü «Yılın en iyi öyküsü» seçildi; bu öyküden uyarlanan sinema filminin senaryosunu da kendisi yazdı. Türk, Gürcü, Çin ve Rus edebiyatından çeviriler yaptı; Ahmet Lütfi Kazancı'nın «Saadet Devrinden» kitabının Özbekçe çevirisi 8 kez yeniden basıldı.",
        "Yazar edebiyatı insanın kendini ve Yaradan'ı tanıma yolu olarak görür. Ona göre bir eseri yaşatan samimiyettir: yazarın yüreğiyle eserin yüreği aynı atmalıdır. Dili milletin özü sayar. Hocası olarak Erkin Aʼzam'ı anar. «Etakdagi kulba» kitabı Şirzad Atamurad çevirisiyle «Kuytudaki Kulübe» adıyla Türkçe de yayımlandı. Bugün Telegram kanalında ve YouTube sayfasında dil, edebiyat ve toplum üzerine düşüncelerini okurlarıyla paylaşıyor, okur buluşmaları yapıyor."
      ],
      en: [
        "Nurulloh Muhammad Raufxon (born Nurullo Otaxonov) is an Uzbek writer, journalist, editor, screenwriter and translator. He was born on 14 February 1955 in the village of Oyimcha Qaqir, in the Oʻzbekiston district of Fergana region, and graduated from the Faculty of Uzbek Philology at Tashkent State University in 1981.",
        "He began his working life as a teacher at a village school in the Lenin yoʻli (now Qiziriq) district of Surkhandarya. His first story appeared in Yoshlik magazine in 1982. He went on to work as an editor and head of department at Yoshlik magazine, a correspondent for the newspaper Oʻzbekiston adabiyoti va sanʼati, and executive secretary of Mushtum magazine. From 1991 to 2013 he was editor-in-chief of the Movarounnahr publishing house (its director general from 2010), head of department at Sharq yulduzi magazine and editor-in-chief of Hidoyat magazine. At Sharq yulduzi he worked alongside Oʻtkir Hoshimov and shared an office with the poet Ikrom Otamurod for six years.",
        "His books include Dunyo keng, Shu yerlik kishi, Etakdagi kulba and Bu kunlar. His love story Oq bino oqshomlari was named story of the year, and he wrote the screenplay for the feature film based on it. He has translated works from Turkish, Georgian, Chinese and Russian literature; his Uzbek translation of Ahmet Lütfi Kazancı's Saadet Devrinden has been reprinted eight times.",
        "He sees literature as a way for people to know themselves and their Creator. For him, what keeps a work alive is sincerity: the author's heart and the book's heart must beat as one. He calls language the core of a nation, and names Erkin Aʼzam as his mentor. Etakdagi kulba has also appeared in Turkish as Kuytudaki Kulübe, translated by Şirzad Atamurad. Today he shares his thoughts on language, literature and society on his Telegram channel and YouTube page, and meets readers in person."
      ],
      ru: [
        "Нуруллох Мухаммад Рауфхон (настоящее имя Нурулло Отахонов) — узбекский писатель, журналист, редактор, сценарист и переводчик. Родился 14 февраля 1955 года в селе Ойимча Какир Узбекистанского района Ферганской области. В 1981 году окончил факультет узбекской филологии Ташкентского государственного университета.",
        "Трудовую деятельность начал учителем сельской школы в Ленинйульском (ныне Кизирикском) районе Сурхандарьи. Первый рассказ опубликовал в 1982 году в журнале «Yoshlik». Затем работал редактором и заведующим отделом журнала «Yoshlik», корреспондентом газеты «Oʻzbekiston adabiyoti va sanʼati», ответственным секретарём журнала «Mushtum». В 1991–2013 годах был главным редактором издательства «Movarounnahr» (с 2010 года — генеральным директором), заведующим отделом журнала «Sharq yulduzi» и главным редактором журнала «Hidoyat». В редакции «Sharq yulduzi» работал вместе с Уткиром Хашимовым, шесть лет делил кабинет с поэтом Икромом Отамуродом.",
        "Автор книг «Dunyo keng», «Shu yerlik kishi», «Etakdagi kulba» и произведения «Bu kunlar». Его рассказ о любви «Oq bino oqshomlari» был признан лучшим рассказом года, а сценарий художественного фильма по нему автор написал сам. Переводил произведения турецкой, грузинской, китайской и русской литературы; его перевод книги Ахмеда Лютфи Казанджи «Saadet Devrinden» выдержал восемь переизданий.",
        "Автор видит в литературе путь к познанию себя и Создателя. По его мнению, произведение делает живым искренность: сердце автора и сердце книги должны биться в унисон. Язык он называет стержнем нации, своим наставником считает Эркина Аъзама. Книга «Etakdagi kulba» вышла и на турецком под названием «Kuytudaki Kulübe» в переводе Ширзада Атамурада. Сегодня он делится мыслями о языке, литературе и обществе в Telegram-канале и на YouTube и встречается с читателями."
      ]
    },
    facts: {
      uz: [["Asl ismi", "Nurullo Otaxonov"], ["Tavalludi", "14-fevral, 1955-yil, Fargʻona viloyati"], ["Taʼlimi", "Toshkent davlat universiteti, oʻzbek filologiyasi (1981)"], ["Ilk hikoyasi", "1982, „Yoshlik“ jurnali"], ["Ijod tili", "Oʻzbek tili"], ["Faoliyati", "Yozuvchi, jurnalist, muharrir, ssenariychi, tarjimon"]],
      tr: [["Asıl adı", "Nurullo Otaxonov"], ["Doğum", "14 Şubat 1955, Fergana vilayeti"], ["Eğitim", "Taşkent Devlet Üniversitesi, Özbek Filolojisi (1981)"], ["İlk öyküsü", "1982, «Yoshlik» dergisi"], ["Eser dili", "Özbekçe"], ["Meslek", "Yazar, gazeteci, editör, senarist, çevirmen"]],
      en: [["Born as", "Nurullo Otaxonov"], ["Born", "14 February 1955, Fergana region"], ["Education", "Tashkent State University, Uzbek Philology (1981)"], ["First story", "1982, Yoshlik magazine"], ["Writes in", "Uzbek"], ["Work", "Writer, journalist, editor, screenwriter, translator"]],
      ru: [["Настоящее имя", "Нурулло Отахонов"], ["Родился", "14 февраля 1955 г., Ферганская область"], ["Образование", "Ташкентский государственный университет, узбекская филология (1981)"], ["Первый рассказ", "1982, журнал «Yoshlik»"], ["Язык творчества", "Узбекский"], ["Деятельность", "Писатель, журналист, редактор, сценарист, переводчик"]]
    },
    timeline: [
      { y: "1955", uz: "Fargʻona viloyatidagi Oyimcha Qaqir qishlogʻida tugʻildi.", tr: "Fergana vilayetindeki Oyimcha Qaqir köyünde doğdu.", en: "Born in the village of Oyimcha Qaqir, Fergana region.", ru: "Родился в селе Ойимча Какир Ферганской области." },
      { y: "1981", uz: "Toshkent davlat universitetining oʻzbek filologiyasi fakultetini tamomladi.", tr: "Taşkent Devlet Üniversitesi Özbek Filolojisi Fakültesi'nden mezun oldu.", en: "Graduated in Uzbek Philology from Tashkent State University.", ru: "Окончил факультет узбекской филологии Ташкентского госуниверситета." },
      { y: "1982", uz: "Ilk hikoyasi „Yoshlik“ jurnalida chop etildi.", tr: "İlk öyküsü «Yoshlik» dergisinde yayımlandı.", en: "His first story was published in Yoshlik magazine.", ru: "Первый рассказ опубликован в журнале «Yoshlik»." },
      { y: "1981–1991", uz: "„Yoshlik“ jurnali, „Oʻzbekiston adabiyoti va sanʼati“ gazetasi va „Mushtum“ jurnalida ishladi.", tr: "«Yoshlik» dergisi, «Oʻzbekiston adabiyoti va sanʼati» gazetesi ve «Mushtum» dergisinde çalıştı.", en: "Worked at Yoshlik magazine, the newspaper Oʻzbekiston adabiyoti va sanʼati and Mushtum magazine.", ru: "Работал в журнале «Yoshlik», газете «Oʻzbekiston adabiyoti va sanʼati» и журнале «Mushtum»." },
      { y: "1984", uz: "Hammualliflikda „Yoʻl boshida“ toʻplami nashr etildi.", tr: "Ortak yazarlı «Yoʻl boshida» derlemesi yayımlandı.", en: "The co-authored collection Yoʻl boshida was published.", ru: "Вышел сборник «Yoʻl boshida» (в соавторстве)." },
      { y: "1985", uz: "„Dunyo keng“ hikoyalar toʻplami chiqdi.", tr: "«Dunyo keng» öykü kitabı çıktı.", en: "The story collection Dunyo keng appeared.", ru: "Вышел сборник рассказов «Dunyo keng»." },
      { y: "1987", uz: "„Shu yerlik kishi“ qissa va hikoyalar kitobi nashr etildi.", tr: "«Shu yerlik kishi» uzun öykü ve öyküler kitabı yayımlandı.", en: "Shu yerlik kishi, a book of novellas and stories, was published.", ru: "Вышла книга повестей и рассказов «Shu yerlik kishi»." },
      { y: "1991", uz: "Navoiyning „Layli va Majnun“ dostoni asosidagi kinoqissasi „Sharq yulduzi“da chop etildi.", tr: "Nevâî'nin «Leylâ ile Mecnun» mesnevisine dayanan film öyküsü «Sharq yulduzi»nda yayımlandı.", en: "His film story based on Navoi's Layli and Majnun was published in Sharq yulduzi.", ru: "В «Sharq yulduzi» опубликована его киноповесть по поэме Навои «Лейли и Меджнун»." },
      { y: "1991–2013", uz: "„Movarounnahr“ nashriyoti bosh muharriri, 2010-yildan bosh direktori; „Hidoyat“ jurnali bosh muharriri.", tr: "«Movarounnahr» yayınevinin genel yayın yönetmeni, 2010'dan itibaren genel müdürü; «Hidoyat» dergisinin genel yayın yönetmeni.", en: "Editor-in-chief, and from 2010 director general, of Movarounnahr publishing house; editor-in-chief of Hidoyat.", ru: "Главный редактор, с 2010 года гендиректор издательства «Movarounnahr»; главный редактор журнала «Hidoyat»." },
      { y: "2014", uz: "„Etakdagi kulba“ toʻplami nashr etildi.", tr: "«Etakdagi kulba» derlemesi yayımlandı.", en: "The collection Etakdagi kulba was published.", ru: "Вышел сборник «Etakdagi kulba»." },
      { y: "2015", uz: "„Bu kunlar“ asari Istanbulda nashr etildi.", tr: "«Bu kunlar» adlı eseri İstanbul'da yayımlandı.", en: "Bu kunlar was published in Istanbul.", ru: "В Стамбуле издано произведение «Bu kunlar»." },
      { y: "2016", uz: "Turkiyadagi kitob koʻrgazmasida asarlarining turkcha tarjimalari taqdim etildi; „Ozodlik“ radiosining „Qurultoy“ dasturida „Bu kunlar“ haqida soʻzladi.", tr: "Türkiye'deki bir kitap fuarında eserlerinin Türkçe çevirileri tanıtıldı; Ozodlik radyosunun «Qurultoy» programında «Bu kunlar»ı anlattı.", en: "Turkish translations of his works were presented at a book fair in Turkey; he spoke about Bu kunlar on Radio Ozodlik's Qurultoy programme.", ru: "На книжной ярмарке в Турции представлены турецкие переводы его произведений; рассказал о «Bu kunlar» в программе «Qurultoy» радио «Озодлик»." },
      { y: "2018–2019", uz: "„Registon TV“ga til va Turkiya–Oʻzbekiston aloqalari haqida intervyular berdi.", tr: "Registon TV'ye dil ve Türkiye–Özbekistan ilişkileri üzerine röportajlar verdi.", en: "Gave interviews to Registon TV on language and on Turkey–Uzbekistan ties.", ru: "Дал интервью Registon TV о языке и турецко-узбекских связях." },
      { y: "2019", uz: "„Qiyomat“ („Jarchi“) hikoyasi Mahmud Qoshgʻariy nomidagi xalqaro tanlovning Oʻzbekiston bosqichida 1-oʻrinni oldi.", tr: "«Qiyomat» («Jarchi») öyküsü Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci oldu.", en: "His story Qiyomat (Jarchi) won first place in the Uzbekistan round of the Mahmud Kashgari International Competition.", ru: "Рассказ «Qiyomat» («Jarchi») занял 1-е место в узбекистанском этапе международного конкурса имени Махмуда Кашгари." },
      { y: "2022", uz: "„Amerika Ovozi“ning „Vashington choyxonasi“ koʻrsatuvida din, davlat, oʻtmish va bugun haqida suhbatlashdi.", tr: "Amerika'nın Sesi'nin «Vashington choyxonasi» programında din, devlet, geçmiş ve bugün üzerine konuştu.", en: "Discussed religion, the state, the past and the present on Voice of America's Vashington choyxonasi.", ru: "Беседовал о религии, государстве, прошлом и настоящем в программе «Голоса Америки» «Vashington choyxonasi»." },
      { y: "2024", uz: "YouTube sahifasida „Bu kunlar“ asari asosidagi video suhbatlar turkumini boshladi.", tr: "YouTube sayfasında «Bu kunlar»a dayanan video söyleşi dizisine başladı.", en: "Began a series of video talks based on Bu kunlar on his YouTube page.", ru: "Начал на YouTube цикл видеобесед по книге «Bu kunlar»." }
    ],
    aboutHim: [
      { title: "Yoniq deraza", by: "Erkin Aʼzam", date: "2019", url: "https://kh-davron.uz/yangiliklar/muborak-kin/erkin-azam-nurulloh-muhammad-raufxon.html" },
      { title: "Tahlika", by: "Ilhom Hasan", date: "2019", url: "https://kh-davron.uz/kutubxona/uzbek/memuarlar/ilhom-hasan-tahlika.html" },
      { title: "„Etakdagi kulba“ shukuhi", by: "Dono Bekchanova", date: "2015", url: "https://kh-davron.uz/kutubxona/uzbek/dono-bekchanova-etakdagi-kulba-shukuhi.html" },
      { title: "Haqiqiy Boysun", by: "Murtazo Qarshiboy", date: "2015", url: "https://kh-davron.uz/yangiliklar/muborak-kin/nurulloh-muhammad-raufxon-ustoz-murtazo-qarshiboy-haqiqiy-boysun.html" }
    ],
    sources: [
      { name: "Vikipediya", url: "https://uz.wikipedia.org/wiki/Nurulloh_Muhammad_Raufxon" },
      { name: "Ziyouz.uz", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/" },
      { name: "Xurshid Davron kutubxonasi", url: "https://kh-davron.uz/tag/nurulloh-muhammad-raufxon" },
      { name: "Tafakkur.net", url: "https://tafakkur.net/nurulloh-muhammad-raufxon.haqida" },
      { name: "Asarlar.uz", url: "https://asarlar.uz/muallif/nurulloh-muhammad-raufxon" },
      { name: "Kitobim.uz", url: "https://kitobim.uz/authors/202" }
    ]
  },

  /* ---------- KITOBLAR / KİTAPLAR ----------
     image: "images/kitap.jpg" gibi gerçek kapak eklenebilir. Boşsa otomatik örnek kapak çizilir. */
  books: [
    {
      id: "bu-kunlar", year: "2015", featured: true, image: "", color: "#1c3a63",
      title: "Bu kunlar",
      sub: { uz: "", tr: "Bu Günler", en: "These Days", ru: "Эти дни" },
      genre: { uz: "Nasriy asar", tr: "Düzyazı", en: "Prose", ru: "Проза" },
      desc: {
        uz: "Muallifning 2015-yilda Istanbulda nashr etilgan asari. Unda jamiyat, din va yoshlar taqdiri haqida soʻz boradi. 2016-yilda muallifning veb-sahifasida ham eʼlon qilingan.",
        tr: "Yazarın 2015'te İstanbul'da yayımlanan eseri. Toplum, din ve gençlerin yazgısı üzerine yazılmıştır. 2016'da yazarın internet sitesinde de yayımlandı.",
        en: "Published in Istanbul in 2015, the book is about society, religion and the fate of young people. In 2016 it was also published on the author's website.",
        ru: "Произведение, изданное в Стамбуле в 2015 году, — об обществе, религии и судьбах молодёжи. В 2016 году оно также было опубликовано на сайте автора."
      },
      link: "https://disk.yandex.com.tr/d/Jymot9Vc3NJatJ", linkLabel: "download"
    },
    {
      id: "besh-kun", year: "", image: "", color: "#3d4a2a",
      title: "Besh kun",
      sub: { uz: "", tr: "Beş Gün", en: "Five Days", ru: "Пять дней" },
      genre: { uz: "Kitob", tr: "Kitap", en: "Book", ru: "Книга" },
      desc: { uz: "Muallifning Telegram kanali orqali tarqatilayotgan kitobi. Annotatsiya keyinroq qoʻshiladi.", tr: "Yazarın Telegram kanalı üzerinden paylaşılan kitabı. Tanıtım yazısı daha sonra eklenecek.", en: "A book the author shares through his Telegram channel. A description will be added later.", ru: "Книга, которую автор распространяет через свой Telegram-канал. Аннотация будет добавлена позже." },
      link: "https://disk.yandex.com.tr/i/xNbcZSdGePd65A", linkLabel: "download"
    },
    {
      id: "etakdagi-kulba", year: "2014", image: "", color: "#4a2f5e",
      title: "Etakdagi kulba",
      sub: { uz: "", tr: "Etekteki Kulübe", en: "The Hut at the Foothills", ru: "Хижина у подножия" },
      genre: { uz: "Hikoyalar toʻplami", tr: "Öykü derlemesi", en: "Story collection", ru: "Сборник рассказов" },
      desc: { uz: "2014-yilda „Akademnashr“ nashriyotida chop etilgan hikoyalar toʻplami. Turk tilida Şirzad Atamurad tarjimasida „Kuytudaki Kulübe“ nomi bilan nashr etilgan.", tr: "2014'te Akademnashr yayınevinden çıkan öykü derlemesi. Şirzad Atamurad çevirisiyle «Kuytudaki Kulübe» adıyla Türkçe de yayımlandı.", en: "A collection of stories published by Akademnashr in 2014. It has appeared in Turkish as Kuytudaki Kulübe, translated by Şirzad Atamurad.", ru: "Сборник рассказов, изданный «Akademnashr» в 2014 году. На турецком вышел под названием «Kuytudaki Kulübe» в переводе Ширзада Атамурада." },
      link: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-etakdagi-kulba.html", linkLabel: "readSource"
    },
    {
      id: "shu-yerlik-kishi", year: "1987", image: "", color: "#25524a",
      title: "Shu yerlik kishi",
      sub: { uz: "", tr: "Buralı Bir Adam", en: "A Man from These Parts", ru: "Здешний человек" },
      genre: { uz: "Qissa va hikoyalar", tr: "Uzun öykü ve öyküler", en: "Novellas and stories", ru: "Повести и рассказы" },
      desc: { uz: "Muallifning ikkinchi kitobi. Unga nom bergan „Shu yerlik kishi“ qissasini ziyouz.uz kutubxonasida oʻqish mumkin.", tr: "Yazarın ikinci kitabı. Kitaba adını veren «Shu yerlik kishi» uzun öyküsü ziyouz.uz kütüphanesinde okunabilir.", en: "The author's second book. Its title novella, Shu yerlik kishi, can be read in the ziyouz.uz library.", ru: "Вторая книга автора. Заглавную повесть «Shu yerlik kishi» можно прочитать в библиотеке ziyouz.uz." },
      link: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-shu-erlik-ki/", linkLabel: "readSource"
    },
    {
      id: "dunyo-keng", year: "1985", image: "", color: "#6b3a26",
      title: "Dunyo keng",
      sub: { uz: "", tr: "Dünya Geniş", en: "The World Is Wide", ru: "Мир широк" },
      genre: { uz: "Hikoyalar", tr: "Öyküler", en: "Short stories", ru: "Рассказы" },
      desc: { uz: "Muallifning ilk mustaqil kitobi. Unga nom bergan „Dunyo keng“ hikoyasini ziyouz.uz kutubxonasida oʻqish mumkin.", tr: "Yazarın ilk kendi kitabı. Kitaba adını veren «Dunyo keng» öyküsü ziyouz.uz kütüphanesinde okunabilir.", en: "The author's first solo book. Its title story, Dunyo keng, can be read in the ziyouz.uz library.", ru: "Первая самостоятельная книга автора. Заглавный рассказ «Dunyo keng» можно прочитать в библиотеке ziyouz.uz." },
      link: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-dunyo-keng/", linkLabel: "readSource"
    },
    {
      id: "yol-boshida", year: "1984", image: "", color: "#2f3e57",
      title: "Yoʻl boshida",
      sub: { uz: "", tr: "Yolun Başında", en: "At the Start of the Road", ru: "В начале пути" },
      genre: { uz: "Toʻplam (hammualliflikda)", tr: "Derleme (ortak yazarlı)", en: "Collection (co-authored)", ru: "Сборник (в соавторстве)" },
      desc: { uz: "Muallifning ilk hikoyalari boshqa yosh yozuvchilar bilan birga chop etilgan toʻplam.", tr: "Yazarın ilk öykülerinin başka genç yazarlarla birlikte yayımlandığı derleme.", en: "A collection in which the author's first stories appeared alongside other young writers.", ru: "Сборник, в котором первые рассказы автора вышли вместе с произведениями других молодых писателей." }
    }
  ],

  /* ---------- HIKOYALAR / ÖYKÜLER (ziyouz.uz) ---------- */
  stories: [
    { title: "Oq bino oqshomlari", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurulloh-muhammad-raufxon-oq-bino-oqshomlari-hikoya/" },
    { title: "Qiyomat", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurulloh-muhammad-raufhon-qiyomat-hikoya/" },
    { title: "Etakdagi kulba", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurulloh-muhammad-raufxon-etakdagi-kulba-hikoya/" },
    { title: "Shu yerlik kishi", g: "q", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-shu-erlik-ki/" },
    { title: "Dunyo keng", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-dunyo-keng/" },
    { title: "Chilla", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-chilla-iko/" },
    { title: "Uy", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-uj-ikoya/" },
    { title: "Koʻzgu", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-kuzgu-iko/" },
    { title: "Kunlardan bir kun", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-kunlardan/" },
    { title: "Yutuq", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-yutu-ikoya/" },
    { title: "Oddiy haqiqat", g: "x", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-oddij-a-i/" },
    { title: "Pufak", g: "x", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-pufak-ang/" }
  ],
  storyGenres: {
    h: { uz: "Hikoya", tr: "Öykü", en: "Story", ru: "Рассказ" },
    q: { uz: "Qissa", tr: "Uzun öykü", en: "Novella", ru: "Повесть" },
    x: { uz: "Hangoma", tr: "Mizahi öykü", en: "Humorous tale", ru: "Юмореска" }
  },

  translations: [
    {
      title: "Saodat asri qissalari",
      by: { uz: "Ahmad Lutfiy Qozonchi · turk tilidan", tr: "Ahmet Lütfi Kazancı, «Saadet Devrinden» · Türkçeden", en: "Ahmet Lütfi Kazancı, Saadet Devrinden · from Turkish", ru: "Ахмед Лютфи Казанджи, «Saadet Devrinden» · с турецкого" },
      note: { uz: "Avval „Sharq yulduzi“ jurnalida toʻliq chop etilgan, keyin kitob holida 8 marta qayta nashr qilingan.", tr: "Önce «Sharq yulduzi» dergisinde tam olarak yayımlandı, ardından kitap olarak 8 kez yeniden basıldı.", en: "First published in full in Sharq yulduzi magazine, then reprinted eight times as a book.", ru: "Сначала полностью опубликован в журнале «Sharq yulduzi», затем восемь раз переиздавался отдельной книгой." }
    },
    {
      title: "Toroziy toshbaqasi",
      by: { uz: "Temur Poʻlatov · roman, rus tilidan", tr: "Timur Pulatov, «Çerepaha Tarazi» · roman, Rusçadan", en: "Timur Pulatov, Cherepakha Tarazi · novel, from Russian", ru: "Тимур Пулатов, «Черепаха Тарази» · роман, с русского" },
      note: null
    },
    {
      title: "Shinavanda",
      by: { uz: "Temur Poʻlatov · qissa, rus tilidan", tr: "Timur Pulatov, «Zavsegdatay» · uzun öykü, Rusçadan", en: "Timur Pulatov, Zavsegdatay · novella, from Russian", ru: "Тимур Пулатов, «Завсегдатай» · повесть, с русского" },
      note: null
    }
  ],

  screenplays: [
    {
      title: "Oq bino oqshomlari",
      by: { uz: "Badiiy film ssenariysi, muallifning oʻz hikoyasi asosida", tr: "Yazarın kendi öyküsünden uyarlanan sinema filmi senaryosu", en: "Feature film screenplay, based on the author's own story", ru: "Сценарий художественного фильма по собственному рассказу автора" },
      note: { uz: "Hikoya „Yilning eng yaxshi hikoyasi“ deb topilgan va 2019-yilda Veli Savaş Yelok tarjimasida turk tilida chop etilgan.", tr: "Öykü «Yılın en iyi öyküsü» seçildi ve 2019'da Veli Savaş Yelok çevirisiyle Türkçe yayımlandı.", en: "The story was named story of the year and appeared in Turkish in 2019, translated by Veli Savaş Yelok.", ru: "Рассказ признан лучшим рассказом года и в 2019 году вышел на турецком в переводе Вели Саваша Йелока." }
    },
    {
      title: "Layli va Majnun",
      by: { uz: "Alisher Navoiy dostoni asosida, ikki qismli badiiy film", tr: "Ali Şîr Nevâî'nin mesnevisinden, iki bölümlük sinema filmi", en: "Two-part feature film based on Alisher Navoi's poem", ru: "Двухсерийный художественный фильм по поэме Алишера Навои" },
      note: { uz: "1991-yilda kinoqissa sifatida „Sharq yulduzi“ jurnalida chop etilgan.", tr: "1991'de film öyküsü olarak «Sharq yulduzi» dergisinde yayımlandı.", en: "Published as a film story in Sharq yulduzi magazine in 1991.", ru: "В 1991 году опубликован как киноповесть в журнале «Sharq yulduzi»." }
    }
  ],

  /* ---------- MAQOLALAR / YAZILAR ----------
     Haqiqiy suhbat va maqolalar. url: asl manbaga havola (yangi oynada ochiladi).
     date: "YYYY-MM-DD", "YYYY-MM" yoki "YYYY". */
  articles: [
    {
      id: "shoirni-tanish", date: "2025-12-14", src: "kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-shoirni-tanish-yolida.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Shoirni tanish yoʻlida", tr: "Şairi tanıma yolunda", en: "On the way to knowing a poet", ru: "На пути к познанию поэта" },
      excerpt: { uz: "Shoir Sulaymon Rahmon ijodi haqida 2015-yilda yozilgan maqola.", tr: "Şair Sulaymon Rahmon'un şiiri üzerine 2015'te yazılmış bir deneme.", en: "An essay on the poetry of Sulaymon Rahmon, written in 2015.", ru: "Статья о творчестве поэта Сулаймона Рахмона, написанная в 2015 году." }
    },
    {
      id: "ziyoli", date: "2019-03-15", src: "kh-davron.uz",
      url: "https://kh-davron.uz/yangiliklar/muborak-kin/erkin-azam-nurulloh-muhammad-raufxon.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Ziyoli", tr: "Aydın", en: "The intellectual", ru: "Интеллигент" },
      excerpt: { uz: "Ustozi, yozuvchi Erkin Aʼzam haqida. Erkin Aʼzamning „Yoniq deraza“ maqolasi bilan birga chop etilgan.", tr: "Hocası, yazar Erkin Aʼzam üzerine. Erkin Aʼzam'ın «Yoniq deraza» yazısıyla birlikte yayımlandı.", en: "On his mentor, the writer Erkin Aʼzam. Published together with Erkin Aʼzam's piece Yoniq deraza.", ru: "О наставнике, писателе Эркине Аъзаме. Опубликовано вместе со статьёй Эркина Аъзама «Yoniq deraza»." }
    },
    {
      id: "samimiyat", date: "2016-01-14", src: "„Bekajon“ gazetasi · kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-samimiyat-muallif-yuragi-bilan-asari-yuragi-bir-xil-tepishidir.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Samimiyat — muallif yuragi bilan asari yuragi bir xil tepishidir", tr: "Samimiyet, yazarın yüreğiyle eserinin yüreğinin aynı atmasıdır", en: "Sincerity is when the author's heart and the book's heart beat as one", ru: "Искренность — когда сердце автора и сердце книги бьются в унисон" },
      excerpt: { uz: "Umid Ali bilan suhbat: asarni nima yashovchan qiladi, mutolaa odatlari, bolalikdagi kitoblar va qayta-qayta yozish haqida.", tr: "Umid Ali ile söyleşi: bir eseri ne yaşatır, okuma alışkanlıkları, çocukluk kitapları ve yeniden yeniden yazmak üzerine.", en: "A conversation with Umid Ali on what makes a book last, reading habits, childhood books and rewriting.", ru: "Беседа с Умидом Али о том, что делает книгу долговечной, о чтении, книгах детства и многократном переписывании." }
    },
    {
      id: "kongildagi-gaplar", date: "2015-12-06", src: "kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-hamza.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Koʻngildagi gaplar", tr: "Gönüldeki sözler", en: "Words from the heart", ru: "Слова от сердца" },
      excerpt: { uz: "Hamza Hakimzoda Niyoziy sheʼrlari haqida mulohazalar.", tr: "Hamza Hakimzoda Niyoziy'nin şiirleri üzerine düşünceler.", en: "Reflections on the poems of Hamza Hakimzoda Niyoziy.", ru: "Размышления о стихах Хамзы Хакимзаде Ниязи." }
    },
    {
      id: "til-millatning-ozagi", date: "2015-10-15", src: "„Sharq yulduzi“ · kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-til-millatning-ozagi.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Til millatning oʻzagi", tr: "Dil milletin özüdür", en: "Language is the core of a nation", ru: "Язык — стержень нации" },
      excerpt: { uz: "„Sharq yulduzi“ jurnali savollariga javoblar: til, adabiyot va milliy oʻzlik haqida.", tr: "«Sharq yulduzi» dergisinin sorularına cevaplar: dil, edebiyat ve millî kimlik üzerine.", en: "Answers to Sharq yulduzi magazine's questions on language, literature and national identity.", ru: "Ответы на вопросы журнала «Sharq yulduzi» о языке, литературе и национальной идентичности." }
    },
    {
      id: "ustoz", date: "2015-08-09", src: "kh-davron.uz",
      url: "https://kh-davron.uz/yangiliklar/muborak-kin/nurulloh-muhammad-raufxon-ustoz-murtazo-qarshiboy-haqiqiy-boysun.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Ustoz", tr: "Hoca", en: "The teacher", ru: "Учитель" },
      excerpt: { uz: "Erkin Aʼzam tavalludiga bagʻishlangan xotira-maqola. Murtazo Qarshiboyning „Haqiqiy Boysun“ maqolasi bilan birga.", tr: "Erkin Aʼzam'ın doğum gününe adanmış anı yazısı. Murtazo Qarshiboy'un «Haqiqiy Boysun» yazısıyla birlikte.", en: "A memoir piece for Erkin Aʼzam's birthday, published with Murtazo Qarshiboy's Haqiqiy Boysun.", ru: "Очерк-воспоминание ко дню рождения Эркина Аъзама, вместе со статьёй Муртазо Каршибоя «Haqiqiy Boysun»." }
    },
    {
      id: "adabiyot-axloqi", date: "2015", src: "„Sharq yulduzi“, 2015, 3-son · ziyouz.uz",
      url: "https://ziyouz.uz/suhbatlar/nurulloh-muhammad-raufhon-adabiyot-ahloqi-mezon-2015/",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Adabiyot axloqi — mezon", tr: "Ölçü, edebiyatın ahlakıdır", en: "The ethics of literature is the measure", ru: "Мерило — нравственность литературы" },
      excerpt: { uz: "Adabiyot tarbiyachi ekani, asarning qiymati muallifning eʼtiqodi va xulqiga bogʻliqligi haqida.", tr: "Edebiyatın eğitici olduğu ve bir eserin değerinin yazarın inancına ve ahlakına bağlı olduğu üzerine.", en: "On literature as an educator, and on how a work's worth depends on the author's faith and conduct.", ru: "О литературе как воспитателе и о том, что ценность произведения зависит от веры и поведения автора." }
    },
    {
      id: "istedod-sotilmaydi", date: "2014-12-18", src: "kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-istedod-sotilmaydi.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Isteʼdod sotilmaydi", tr: "Yetenek satılmaz", en: "Talent is not for sale", ru: "Талант не продаётся" },
      excerpt: { uz: "Ijodkor va isteʼdodning qadri haqida maqola.", tr: "Sanatçının ve yeteneğin değeri üzerine bir deneme.", en: "An essay on the worth of the artist and of talent.", ru: "Статья о ценности творца и таланта." }
    },
    {
      id: "adabiyot-qadim-ozanlarga", date: "2014-02-18", src: "kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-adabiyot-qadim-ozanlarga-qaytadi.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Adabiyot qadim oʻzanlarga qaytadi", tr: "Edebiyat eski yataklarına dönecek", en: "Literature will return to its ancient channels", ru: "Литература вернётся в древнее русло" },
      excerpt: { uz: "Sirojiddin Ibrohim bilan suhbat: Surxondaryodagi oʻqituvchilik yillari, ilk hikoya va adabiyot — oʻzini va Yaratganni tanish yoʻli.", tr: "Sirojiddin Ibrohim ile söyleşi: Surhanderya'daki öğretmenlik yılları, ilk öykü ve kendini ve Yaradan'ı tanıma yolu olarak edebiyat.", en: "A conversation with Sirojiddin Ibrohim on his teaching years in Surkhandarya, his first story, and literature as a way to know oneself and the Creator.", ru: "Беседа с Сироджиддином Иброхимом: годы учительства в Сурхандарье, первый рассказ и литература как путь к познанию себя и Создателя." }
    },
    {
      id: "kitob-haqida-10-savol", date: "2011", src: "„Gulxan“ jurnali, 2011, 4-son · kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulluh-muhammad-raufxon-kitob-haqida-10-savolga-10-javob.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Kitob haqida 10 savolga 10 javob", tr: "Kitap üzerine 10 soruya 10 cevap", en: "Ten answers to ten questions about books", ru: "10 ответов на 10 вопросов о книге" },
      excerpt: { uz: "Mutolaa, kitob madaniyati va tavsiya etiladigan asarlar haqida: „Masnaviy“, „Mantiq ut-tayr“, Rauf Parfi va Shavkat Rahmon sheʼrlari.", tr: "Okuma, kitap kültürü ve önerdiği eserler üzerine: Mesnevî, Mantıku't-Tayr, Rauf Parfi ve Şevket Rahman'ın şiirleri.", en: "On reading, book culture and the works he recommends: the Masnavi, The Conference of the Birds, and the poetry of Rauf Parfi and Shavkat Rahmon.", ru: "О чтении, книжной культуре и рекомендуемых книгах: «Маснави», «Беседа птиц», стихи Рауфа Парфи и Шавката Рахмона." }
    }
  ],

  /* ---------- MEDIA ---------- */
  videos: [
    { yt: "XJfzpR_49_I", date: "2024-07-22", ch: "Nurulloh Muhammad Raufxon", title: "Diniy taʼlimsiz tarbiya yoʻq! 16-qism",
      note: { uz: "„Bu kunlar“ asari asosidagi suhbatlar turkumidan.", tr: "«Bu kunlar»a dayanan söyleşi dizisinden.", en: "From the series of talks based on Bu kunlar.", ru: "Из цикла бесед по книге «Bu kunlar»." } },
    { yt: "fC0ikOYtNOc", date: "2022-01-17", ch: "Karimberdi Toʻramurod", title: "Ustoz Nurulloh Muhammad Raufxon bilan suhbat",
      note: { uz: "Jasorat va qoʻrqoqlik haqida suhbat.", tr: "Cesaret ve korkaklık üzerine söyleşi.", en: "A conversation about courage and cowardice.", ru: "Беседа о смелости и трусости." } },
    { yt: "BCedAJSHU7I", date: "2022-01-15", ch: "Amerika Ovozi", title: "Vashington choyxonasi: din, davlat, oʻtmish va bugun haqida",
      note: { uz: "„Bu kunlar“ asari, Oʻzbekistonning oʻtmishi va bugungi kuni haqida.", tr: "«Bu kunlar», Özbekistan'ın dünü ve bugünü üzerine.", en: "On Bu kunlar and Uzbekistan's past and present.", ru: "О книге «Bu kunlar», прошлом и настоящем Узбекистана." } },
    { yt: "_SZFQgcuEYM", date: "2019-08-08", ch: "Registon TV", title: "Intervyu: „Turkiya Oʻzbekistonni dinning markazi deb biladi“",
      note: { uz: "Turkiya va Oʻzbekiston aloqalari, taʼlim tizimi va xorijdagi oʻzbeklar hayoti haqida.", tr: "Türkiye–Özbekistan ilişkileri, eğitim sistemi ve yurt dışındaki Özbekler üzerine.", en: "On Turkey–Uzbekistan ties, the education system and Uzbeks abroad.", ru: "О турецко-узбекских связях, системе образования и жизни узбеков за рубежом." } },
    { yt: "WdUD5kwcswU", date: "2018-11-02", ch: "Registon TV", title: "Tilning yoʻqolishi — eng katta fojia",
      note: { uz: "Oʻzbek tilining bugungi muammolari haqida.", tr: "Özbek dilinin bugünkü sorunları üzerine.", en: "On the problems facing the Uzbek language today.", ru: "О сегодняшних проблемах узбекского языка." } },
    { yt: "OoaT4D_ouc8", date: "2017-12-17", ch: "Bu kunlar", title: "Bu kunlar — 7. Muxolifat",
      note: { uz: "„Bu kunlar“ asarining audio-video talqini.", tr: "«Bu kunlar»ın sesli-görüntülü okuması.", en: "Audio-visual reading of Bu kunlar.", ru: "Аудиовизуальное чтение «Bu kunlar»." } },
    { yt: "Sfcnx_YCiKg", date: "2017-12-17", ch: "Bu kunlar", title: "Bu kunlar — 8. Demokratiya nima?",
      note: { uz: "„Bu kunlar“ asarining audio-video talqini.", tr: "«Bu kunlar»ın sesli-görüntülü okuması.", en: "Audio-visual reading of Bu kunlar.", ru: "Аудиовизуальное чтение «Bu kunlar»." } },
    { yt: "SRWZYqrVO7Q", date: "2017-12-17", ch: "Bu kunlar", title: "Bu kunlar — 9. Men tushunmagan ishlar (1-qism)",
      note: { uz: "„Bu kunlar“ asarining audio-video talqini.", tr: "«Bu kunlar»ın sesli-görüntülü okuması.", en: "Audio-visual reading of Bu kunlar.", ru: "Аудиовизуальное чтение «Bu kunlar»." } }
  ],
  audios: [
    { date: "2016-05-06", ch: "Ozodlik radiosi · „Qurultoy“", title: "Oʻzbek yozuvchisi „Bu kunlar“ni kitob qildi",
      mp3: "https://rfe-audio.rferl.org/uz/2016/05/06/f4f61393-3da9-44b7-9516-ba05a725851d.mp3",
      url: "https://www.ozodlik.org/a/qurultoy-bu-kunlar-kitobi-20-yillik-tarix/27719523.html",
      note: { uz: "Muallif Turkiyadagi kitob koʻrgazmasi kunlarida „Bu kunlar“ kitobi haqida oʻquvchilar bilan suhbatlashdi.", tr: "Yazar, Türkiye'deki kitap fuarı günlerinde «Bu kunlar» kitabını dinleyicilerle konuştu.", en: "During a book fair in Turkey, the author talked with listeners about Bu kunlar.", ru: "Во время книжной ярмарки в Турции автор рассказал слушателям о книге «Bu kunlar»." } }
  ],

  /* ---------- TADBIRLAR / ETKİNLİKLER ----------
     Kelajakdagi tadbirlar „Yaqindagi“, oʻtganlari „Oʻtgan tadbirlar“ boʻlimida avtomatik chiqadi. */
  events: [
    { date: "2026-10-20", city: { uz: "Toshkent", tr: "Taşkent", en: "Tashkent", ru: "Ташкент" }, venue: { uz: "„Qamar“ kitob doʻkoni", tr: "«Qamar» kitapevi", en: "Qamar bookshop", ru: "Книжный магазин «Qamar»" }, title: { uz: "Kitobxonlar bilan uchrashuv: „Hozirgi oʻzbek tili: yutuqlar va muammolar“", tr: "Okur buluşması: «Günümüz Özbek dili: başarılar ve sorunlar»", en: "Meeting with readers: “The Uzbek language today: achievements and problems”", ru: "Встреча с читателями: «Современный узбекский язык: достижения и проблемы»" } },
    { date: "2016-05", city: { uz: "Turkiya", tr: "Türkiye", en: "Turkey", ru: "Турция" }, venue: { uz: "Kitob koʻrgazmasi", tr: "Kitap fuarı", en: "Book fair", ru: "Книжная ярмарка" }, title: { uz: "Asarlarining turkcha tarjimalari taqdimoti", tr: "Eserlerinin Türkçe çevirilerinin tanıtımı", en: "Presentation of his works in Turkish translation", ru: "Презентация турецких переводов его произведений" } }
  ],

  /* ---------- YANGILIKLAR / HABERLER (gerçek) ---------- */
  news: [
    { date: "2026-10-20", text: { uz: "„Qamar“ kitob doʻkonida kitobxonlar bilan uchrashuv boʻlib oʻtdi. Suhbat hozirgi oʻzbek tilining yutuq va muammolari haqida boʻldi.", tr: "«Qamar» kitapevinde okurlarla buluşma yapıldı. Söyleşinin konusu günümüz Özbek dilinin başarıları ve sorunlarıydı.", en: "A meeting with readers took place at the Qamar bookshop, on the achievements and problems of the Uzbek language today.", ru: "В книжном магазине «Qamar» прошла встреча с читателями о достижениях и проблемах современного узбекского языка." } },
    { date: "2025-12-14", text: { uz: "Shoir Sulaymon Rahmon haqidagi „Shoirni tanish yoʻlida“ maqolasi Xurshid Davron kutubxonasida eʼlon qilindi.", tr: "Şair Sulaymon Rahmon üzerine yazdığı «Shoirni tanish yoʻlida» denemesi Xurshid Davron kütüphanesinde yayımlandı.", en: "His essay on the poet Sulaymon Rahmon, Shoirni tanish yoʻlida, was published in the Khurshid Davron library.", ru: "В библиотеке Хуршида Даврона опубликована его статья о поэте Сулаймоне Рахмоне «Shoirni tanish yoʻlida»." } },
    { date: "2024-07-22", text: { uz: "YouTube sahifasida „Bu kunlar“ asari asosidagi suhbatlar turkumi davom etmoqda.", tr: "YouTube sayfasında «Bu kunlar»a dayanan söyleşi dizisi sürüyor.", en: "The series of talks based on Bu kunlar continues on his YouTube page.", ru: "На YouTube продолжается цикл бесед по книге «Bu kunlar»." } },
    { date: "2019-09-01", text: { uz: "„Oq bino oqshomlari“ hikoyasi Turkiyada „Kardeş Kalemler“ jurnalining 153-sonida Veli Savaş Yelok tarjimasida chop etildi.", tr: "«Oq bino oqshomlari» öyküsü, Veli Savaş Yelok çevirisiyle «Ak Bina Akşamları» adıyla Kardeş Kalemler dergisinin 153. sayısında yayımlandı.", en: "The story Oq bino oqshomlari appeared in Turkish as Ak Bina Akşamları in issue 153 of Kardeş Kalemler, translated by Veli Savaş Yelok.", ru: "Рассказ «Oq bino oqshomlari» вышел на турецком языке в 153-м номере журнала Kardeş Kalemler в переводе Вели Саваша Йелока." } },
    { date: "2019-05-24", text: { uz: "„Qiyomat“ („Jarchi“) hikoyasi Mahmud Qoshgʻariy nomidagi xalqaro tanlovning Oʻzbekiston bosqichida 1-oʻrinni egalladi.", tr: "«Qiyomat» («Jarchi») öyküsü, Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci oldu.", en: "The story Qiyomat (Jarchi) took first place in the Uzbekistan round of the Mahmud Kashgari International Competition.", ru: "Рассказ «Qiyomat» («Jarchi») занял первое место в узбекистанском этапе международного конкурса имени Махмуда Кашгари." } },
    { date: "2019-03-15", text: { uz: "Erkin Aʼzam „Yoniq deraza“ maqolasida muallif haqida yozdi.", tr: "Erkin Aʼzam «Yoniq deraza» yazısında yazar hakkında yazdı.", en: "Erkin Aʼzam wrote about the author in his piece Yoniq deraza.", ru: "Эркин Аъзам написал об авторе в статье «Yoniq deraza»." } },
    { date: "2015-03-23", text: { uz: "Dono Bekchanovaning „Etakdagi kulba“ kitobi haqidagi „„Etakdagi kulba“ shukuhi“ taqrizi chop etildi.", tr: "Dono Bekchanova'nın «Etakdagi kulba» üzerine yazdığı eleştiri yazısı yayımlandı.", en: "Dono Bekchanova published a review of Etakdagi kulba.", ru: "Опубликована рецензия Доно Бекчановой на книгу «Etakdagi kulba»." } },
    { date: "2014-11-11", text: { uz: "„Akademnashr“ nashriyotida „Etakdagi kulba“ toʻplami chiqdi.", tr: "«Etakdagi kulba» derlemesi Akademnashr yayınevinden çıktı.", en: "The collection Etakdagi kulba was published by Akademnashr.", ru: "В издательстве «Akademnashr» вышел сборник «Etakdagi kulba»." } }
  ]
};
