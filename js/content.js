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
      { name: "Facebook", handle: "", href: "" },  // adres gelince doldurun
      { name: "Telegram", handle: "", href: "" }   // adres gelince doldurun
    ]
  },

  months: {
    uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
    tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
  },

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
      rights: "Barcha huquqlar himoyalangan."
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
      rights: "Tüm hakları saklıdır."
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
      rights: "All rights reserved."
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
      rights: "Все права защищены."
    }
  },

  /* ---------- MUALLIF HAQIDA / HAKKINDA ---------- */
  about: {
    bio: {
      uz: [
        "Nurulloh Muhammad Raufxon (asl ismi Nurullo Otaxonov) — oʻzbek yozuvchisi, jurnalist, muharrir, ssenariychi va tarjimon. 1955-yil 14-fevralda Fargʻona viloyati Oʻzbekiston tumanidagi Oyimcha Qaqir qishlogʻida tugʻilgan. 1981-yilda Toshkent davlat universitetining oʻzbek filologiyasi fakultetini tamomlagan.",
        "Mehnat faoliyatini Surxondaryoda maktab oʻqituvchisi sifatida boshlagan. Soʻng „Yoshlik“ jurnalida muharrir va boʻlim mudiri, „Oʻzbekiston adabiyoti va sanʼati“ gazetasida muxbir, „Mushtum“ jurnalida masʼul kotib boʻlib ishlagan. 1991–2013-yillarda „Movarounnahr“ nashriyotida bosh muharrir, 2010-yildan bosh direktor, „Sharq yulduzi“ jurnalida boʻlim mudiri va „Hidoyat“ jurnalida bosh muharrir lavozimlarida faoliyat yuritgan.",
        "Uning „Dunyo keng“, „Shu yerlik kishi“, „Etakdagi kulba“ kitoblari va „Bu kunlar“ asari nashr etilgan. Sevgi haqidagi „Oq bino oqshomlari“ hikoyasi „Yilning eng yaxshi hikoyasi“ deb topilgan, shu hikoya asosidagi badiiy film ssenariysini muallifning oʻzi yozgan. Turk, gurji, xitoy va rus adabiyotidan tarjimalar qilgan; Ahmad Lutfiy Qozonchining „Saodat asri qissalari“ asari tarjimasi kitob holida 8 marta qayta nashr etilgan."
      ],
      tr: [
        "Nurulloh Muhammad Raufxon (asıl adı Nurullo Otaxonov) Özbek yazar, gazeteci, editör, senarist ve çevirmendir. 14 Şubat 1955'te Fergana vilayetinin Özbekistan ilçesine bağlı Oyimcha Qaqir köyünde doğdu. 1981'de Taşkent Devlet Üniversitesi Özbek Filolojisi Fakültesi'nden mezun oldu.",
        "Çalışma hayatına Surhanderya'da öğretmen olarak başladı. Ardından «Yoshlik» dergisinde editör ve bölüm şefi, «Oʻzbekiston adabiyoti va sanʼati» gazetesinde muhabir, «Mushtum» dergisinde yazı işleri sorumlusu olarak çalıştı. 1991–2013 yılları arasında «Movarounnahr» yayınevinde genel yayın yönetmeni, 2010'dan itibaren genel müdür; «Sharq yulduzi» dergisinde bölüm şefi ve «Hidoyat» dergisinde genel yayın yönetmeni olarak görev yaptı.",
        "«Dunyo keng», «Shu yerlik kishi», «Etakdagi kulba» kitapları ve «Bu kunlar» adlı eseri yayımlandı. Aşk üzerine yazdığı «Oq bino oqshomlari» öyküsü «Yılın en iyi öyküsü» seçildi; bu öyküden uyarlanan sinema filminin senaryosunu da kendisi yazdı. Türk, Gürcü, Çin ve Rus edebiyatından çeviriler yaptı; Ahmet Lütfi Kazancı'nın «Saadet Devrinden» kitabının Özbekçe çevirisi 8 kez yeniden basıldı."
      ],
      en: [
        "Nurulloh Muhammad Raufxon (born Nurullo Otaxonov) is an Uzbek writer, journalist, editor, screenwriter and translator. He was born on 14 February 1955 in the village of Oyimcha Qaqir, in the Oʻzbekiston district of Fergana region, and graduated from the Faculty of Uzbek Philology at Tashkent State University in 1981.",
        "He began his working life as a schoolteacher in Surkhandarya. He went on to work as an editor and head of department at Yoshlik magazine, a correspondent for the newspaper Oʻzbekiston adabiyoti va sanʼati, and executive secretary of Mushtum magazine. From 1991 to 2013 he was editor-in-chief of the Movarounnahr publishing house (its director general from 2010), head of department at Sharq yulduzi magazine and editor-in-chief of Hidoyat magazine.",
        "His books include Dunyo keng, Shu yerlik kishi, Etakdagi kulba and Bu kunlar. His love story Oq bino oqshomlari was named story of the year, and he wrote the screenplay for the feature film based on it. He has translated works from Turkish, Georgian, Chinese and Russian literature; his Uzbek translation of Ahmet Lütfi Kazancı's Saadet Devrinden has been reprinted eight times."
      ],
      ru: [
        "Нуруллох Мухаммад Рауфхон (настоящее имя Нурулло Отахонов) — узбекский писатель, журналист, редактор, сценарист и переводчик. Родился 14 февраля 1955 года в селе Ойимча Какир Узбекистанского района Ферганской области. В 1981 году окончил факультет узбекской филологии Ташкентского государственного университета.",
        "Трудовую деятельность начал учителем в Сурхандарье. Затем работал редактором и заведующим отделом журнала «Yoshlik», корреспондентом газеты «Oʻzbekiston adabiyoti va sanʼati», ответственным секретарём журнала «Mushtum». В 1991–2013 годах был главным редактором издательства «Movarounnahr» (с 2010 года — генеральным директором), заведующим отделом журнала «Sharq yulduzi» и главным редактором журнала «Hidoyat».",
        "Автор книг «Dunyo keng», «Shu yerlik kishi», «Etakdagi kulba» и произведения «Bu kunlar». Его рассказ о любви «Oq bino oqshomlari» был признан лучшим рассказом года, а сценарий художественного фильма по нему автор написал сам. Переводил произведения турецкой, грузинской, китайской и русской литературы; его перевод книги Ахмеда Лютфи Казанджи «Saadet Devrinden» выдержал восемь переизданий."
      ]
    },
    facts: {
      uz: [["Asl ismi", "Nurullo Otaxonov"], ["Tavalludi", "14-fevral, 1955-yil, Fargʻona viloyati"], ["Taʼlimi", "Toshkent davlat universiteti, oʻzbek filologiyasi (1981)"], ["Ijod tili", "Oʻzbek tili"], ["Faoliyati", "Yozuvchi, jurnalist, muharrir, ssenariychi, tarjimon"]],
      tr: [["Asıl adı", "Nurullo Otaxonov"], ["Doğum", "14 Şubat 1955, Fergana vilayeti"], ["Eğitim", "Taşkent Devlet Üniversitesi, Özbek Filolojisi (1981)"], ["Eser dili", "Özbekçe"], ["Meslek", "Yazar, gazeteci, editör, senarist, çevirmen"]],
      en: [["Born as", "Nurullo Otaxonov"], ["Born", "14 February 1955, Fergana region"], ["Education", "Tashkent State University, Uzbek Philology (1981)"], ["Writes in", "Uzbek"], ["Work", "Writer, journalist, editor, screenwriter, translator"]],
      ru: [["Настоящее имя", "Нурулло Отахонов"], ["Родился", "14 февраля 1955 г., Ферганская область"], ["Образование", "Ташкентский государственный университет, узбекская филология (1981)"], ["Язык творчества", "Узбекский"], ["Деятельность", "Писатель, журналист, редактор, сценарист, переводчик"]]
    },
    timeline: [
      { y: "1955", uz: "Fargʻona viloyatidagi Oyimcha Qaqir qishlogʻida tugʻildi.", tr: "Fergana vilayetindeki Oyimcha Qaqir köyünde doğdu.", en: "Born in the village of Oyimcha Qaqir, Fergana region.", ru: "Родился в селе Ойимча Какир Ферганской области." },
      { y: "1981", uz: "Toshkent davlat universitetining oʻzbek filologiyasi fakultetini tamomladi.", tr: "Taşkent Devlet Üniversitesi Özbek Filolojisi Fakültesi'nden mezun oldu.", en: "Graduated in Uzbek Philology from Tashkent State University.", ru: "Окончил факультет узбекской филологии Ташкентского госуниверситета." },
      { y: "1981–1991", uz: "„Yoshlik“ jurnali, „Oʻzbekiston adabiyoti va sanʼati“ gazetasi va „Mushtum“ jurnalida ishladi.", tr: "«Yoshlik» dergisi, «Oʻzbekiston adabiyoti va sanʼati» gazetesi ve «Mushtum» dergisinde çalıştı.", en: "Worked at Yoshlik magazine, the newspaper Oʻzbekiston adabiyoti va sanʼati and Mushtum magazine.", ru: "Работал в журнале «Yoshlik», газете «Oʻzbekiston adabiyoti va sanʼati» и журнале «Mushtum»." },
      { y: "1984", uz: "Hammualliflikda „Yoʻl boshida“ toʻplami nashr etildi.", tr: "Ortak yazarlı «Yoʻl boshida» derlemesi yayımlandı.", en: "The co-authored collection Yoʻl boshida was published.", ru: "Вышел сборник «Yoʻl boshida» (в соавторстве)." },
      { y: "1985", uz: "„Dunyo keng“ hikoyalar toʻplami chiqdi.", tr: "«Dunyo keng» öykü kitabı çıktı.", en: "The story collection Dunyo keng appeared.", ru: "Вышел сборник рассказов «Dunyo keng»." },
      { y: "1987", uz: "„Shu yerlik kishi“ qissa va hikoyalar kitobi nashr etildi.", tr: "«Shu yerlik kishi» uzun öykü ve öyküler kitabı yayımlandı.", en: "Shu yerlik kishi, a book of novellas and stories, was published.", ru: "Вышла книга повестей и рассказов «Shu yerlik kishi»." },
      { y: "1991", uz: "Navoiyning „Layli va Majnun“ dostoni asosidagi kinoqissasi „Sharq yulduzi“da chop etildi.", tr: "Nevâî'nin «Leylâ ile Mecnun» mesnevisine dayanan film öyküsü «Sharq yulduzi»nda yayımlandı.", en: "His film story based on Navoi's Layli and Majnun was published in Sharq yulduzi.", ru: "В «Sharq yulduzi» опубликована его киноповесть по поэме Навои «Лейли и Меджнун»." },
      { y: "1991–2013", uz: "„Movarounnahr“ nashriyoti bosh muharriri, 2010-yildan bosh direktori; „Hidoyat“ jurnali bosh muharriri.", tr: "«Movarounnahr» yayınevinin genel yayın yönetmeni, 2010'dan itibaren genel müdürü; «Hidoyat» dergisinin genel yayın yönetmeni.", en: "Editor-in-chief, and from 2010 director general, of Movarounnahr publishing house; editor-in-chief of Hidoyat.", ru: "Главный редактор, с 2010 года гендиректор издательства «Movarounnahr»; главный редактор журнала «Hidoyat»." },
      { y: "2014", uz: "„Etakdagi kulba“ toʻplami nashr etildi.", tr: "«Etakdagi kulba» derlemesi yayımlandı.", en: "The collection Etakdagi kulba was published.", ru: "Вышел сборник «Etakdagi kulba»." },
      { y: "2015", uz: "„Bu kunlar“ asari Istanbulda nashr etildi.", tr: "«Bu kunlar» adlı eseri İstanbul'da yayımlandı.", en: "Bu kunlar was published in Istanbul.", ru: "В Стамбуле издано произведение «Bu kunlar»." },
      { y: "2019", uz: "„Qiyomat“ („Jarchi“) hikoyasi Mahmud Qoshgʻariy nomidagi xalqaro tanlovning Oʻzbekiston bosqichida 1-oʻrinni oldi.", tr: "«Qiyomat» («Jarchi») öyküsü Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci oldu.", en: "His story Qiyomat (Jarchi) won first place in the Uzbekistan round of the Mahmud Kashgari International Competition.", ru: "Рассказ «Qiyomat» («Jarchi») занял 1-е место в узбекистанском этапе международного конкурса имени Махмуда Кашгари." }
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
      }
    },
    {
      id: "etakdagi-kulba", year: "2014", image: "", color: "#4a2f5e",
      title: "Etakdagi kulba",
      sub: { uz: "", tr: "Etekteki Kulübe", en: "The Hut at the Foothills", ru: "Хижина у подножия" },
      genre: { uz: "Toʻplam", tr: "Derleme", en: "Collection", ru: "Сборник" },
      desc: { uz: "Annotatsiya keyinroq qoʻshiladi.", tr: "Tanıtım yazısı daha sonra eklenecek.", en: "A description will be added later.", ru: "Аннотация будет добавлена позже." },
      sample: true
    },
    {
      id: "shu-yerlik-kishi", year: "1987", image: "", color: "#25524a",
      title: "Shu yerlik kishi",
      sub: { uz: "", tr: "Buralı Bir Adam", en: "A Man from These Parts", ru: "Здешний человек" },
      genre: { uz: "Qissa va hikoyalar", tr: "Uzun öykü ve öyküler", en: "Novellas and stories", ru: "Повести и рассказы" },
      desc: { uz: "Annotatsiya keyinroq qoʻshiladi.", tr: "Tanıtım yazısı daha sonra eklenecek.", en: "A description will be added later.", ru: "Аннотация будет добавлена позже." },
      sample: true
    },
    {
      id: "dunyo-keng", year: "1985", image: "", color: "#6b3a26",
      title: "Dunyo keng",
      sub: { uz: "", tr: "Dünya Geniş", en: "The World Is Wide", ru: "Мир широк" },
      genre: { uz: "Hikoyalar", tr: "Öyküler", en: "Short stories", ru: "Рассказы" },
      desc: { uz: "Annotatsiya keyinroq qoʻshiladi.", tr: "Tanıtım yazısı daha sonra eklenecek.", en: "A description will be added later.", ru: "Аннотация будет добавлена позже." },
      sample: true
    },
    {
      id: "yol-boshida", year: "1984", image: "", color: "#2f3e57",
      title: "Yoʻl boshida",
      sub: { uz: "", tr: "Yolun Başında", en: "At the Start of the Road", ru: "В начале пути" },
      genre: { uz: "Toʻplam (hammualliflikda)", tr: "Derleme (ortak yazarlı)", en: "Collection (co-authored)", ru: "Сборник (в соавторстве)" },
      desc: { uz: "Annotatsiya keyinroq qoʻshiladi.", tr: "Tanıtım yazısı daha sonra eklenecek.", en: "A description will be added later.", ru: "Аннотация будет добавлена позже." },
      sample: true
    }
  ],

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

  /* ---------- MAQOLALAR / YAZILAR (hepsi örnek) ---------- */
  articleBody: {
    uz: ["Bu maqolaning namunaviy matni. Muallif haqiqiy matnni yuborgach, ushbu paragraflar almashtiriladi. Maqolalar boʻlimi muallifning fikrlari, kundalik qaydlari va esselari uchun moʻljallangan.", "Har bir maqolada sarlavha, sana, turkum va asosiy matn boʻladi. Matn ichida iqtiboslar, rasmlar va havolalar ham joylashtirilishi mumkin.", "Oʻquvchilar maqolani oʻqib boʻlgach, boshqa maqolalarga oʻtishlari yoki yangiliklarga obuna boʻlishlari mumkin."],
    tr: ["Bu yazının örnek metnidir. Yazar gerçek metni gönderdiğinde bu paragraflar değiştirilecek. Yazılar bölümü yazarın düşünceleri, günlük notları ve denemeleri içindir.", "Her yazıda bir başlık, tarih, kategori ve ana metin bulunur. Metnin içine alıntılar, görseller ve bağlantılar da eklenebilir.", "Okurlar yazıyı bitirdikten sonra diğer yazılara geçebilir ya da bültene abone olabilir."],
    en: ["This is sample text for the article. These paragraphs will be replaced once the author sends the real text. The articles section is meant for the author's thoughts, notes and essays.", "Each article has a title, a date, a category and the main text. Quotes, images and links can also go inside the text.", "After reading, visitors can move on to other articles or join the newsletter."],
    ru: ["Это пример текста статьи. Эти абзацы будут заменены, когда автор пришлёт настоящий текст. Раздел статей предназначен для мыслей, заметок и эссе автора.", "В каждой статье есть заголовок, дата, рубрика и основной текст. В текст также можно добавлять цитаты, изображения и ссылки.", "Дочитав статью, посетители могут перейти к другим статьям или подписаться на рассылку."]
  },
  articles: [
    {
      id: "a1", date: "2026-11-20", sample: true,
      cat: { uz: "Yozish haqida", tr: "Yazmak üzerine", en: "On writing", ru: "О письме" },
      title: { uz: "Birinchi jumla", tr: "İlk cümle", en: "The first sentence", ru: "Первая фраза" },
      excerpt: { uz: "Birinchi jumla nega eng qiyin? Yozish jarayoni haqida qisqa mulohaza.", tr: "İlk cümle neden en zorudur? Yazma süreci üzerine kısa bir düşünce.", en: "Why is the first sentence the hardest? A short reflection on the writing process.", ru: "Почему первая фраза самая трудная? Короткое размышление о процессе письма." }
    },
    {
      id: "a2", date: "2026-10-02", sample: true,
      cat: { uz: "Xotiralar", tr: "Anılar", en: "Memories", ru: "Воспоминания" },
      title: { uz: "Bolalikdagi kutubxona", tr: "Çocukluğumun kütüphanesi", en: "The library of my childhood", ru: "Библиотека моего детства" },
      excerpt: { uz: "Kitoblarga boʻlgan mehr qayerdan boshlangani haqida xotiralar.", tr: "Kitap sevgisinin nerede başladığına dair anılar.", en: "Memories of where a love of books began.", ru: "Воспоминания о том, с чего началась любовь к книгам." }
    },
    {
      id: "a3", date: "2026-08-15", sample: true,
      cat: { uz: "Tarjima", tr: "Çeviri", en: "Translation", ru: "Перевод" },
      title: { uz: "Tarjima va til chegaralari", tr: "Çeviri ve dilin sınırları", en: "Translation and the borders of language", ru: "Перевод и границы языка" },
      excerpt: { uz: "Asar boshqa tilga oʻtganda nima saqlanadi va nima yoʻqoladi.", tr: "Bir eser başka bir dile geçtiğinde ne korunur, ne kaybolur.", en: "What survives and what is lost when a book crosses into another language.", ru: "Что сохраняется и что теряется, когда книга переходит в другой язык." }
    },
    {
      id: "a4", date: "2026-06-01", sample: true,
      cat: { uz: "Kundalik", tr: "Günlük", en: "Notes", ru: "Дневник" },
      title: { uz: "Oʻquvchilarga maktub", tr: "Okurlara mektup", en: "A letter to readers", ru: "Письмо читателям" },
      excerpt: { uz: "Oʻquvchilarga minnatdorlik va yangi rejalar haqida qisqa maktub.", tr: "Okurlara teşekkür ve yeni planlar üzerine kısa bir mektup.", en: "A short note of thanks to readers, and a word about new plans.", ru: "Короткое письмо с благодарностью читателям и о новых планах." }
    }
  ],

  /* ---------- TADBIRLAR / ETKİNLİKLER (örnek) ---------- */
  events: [
    { date: "2026-12-14", sample: true, city: { uz: "Toshkent", tr: "Taşkent", en: "Tashkent", ru: "Ташкент" }, venue: { uz: "[Joy nomi]", tr: "[Mekân adı]", en: "[Venue name]", ru: "[Название места]" }, title: { uz: "Kitobxonlar bilan uchrashuv", tr: "Okur buluşması", en: "Meeting with readers", ru: "Встреча с читателями" } },
    { date: "2027-01-22", sample: true, city: { uz: "Istanbul", tr: "İstanbul", en: "Istanbul", ru: "Стамбул" }, venue: { uz: "[Joy nomi]", tr: "[Mekân adı]", en: "[Venue name]", ru: "[Название места]" }, title: { uz: "Adabiy suhbat", tr: "Edebiyat söyleşisi", en: "Literary talk", ru: "Литературная беседа" } },
    { date: "2027-03-05", sample: true, city: { uz: "Fargʻona", tr: "Fergana", en: "Fergana", ru: "Фергана" }, venue: { uz: "[Joy nomi]", tr: "[Mekân adı]", en: "[Venue name]", ru: "[Название места]" }, title: { uz: "Adabiy kecha", tr: "Edebiyat akşamı", en: "Literary evening", ru: "Литературный вечер" } }
  ],

  /* ---------- YANGILIKLAR / HABERLER (gerçek) ---------- */
  news: [
    { date: "2019-09-01", text: { uz: "„Oq bino oqshomlari“ hikoyasi Turkiyada „Kardeş Kalemler“ jurnalining 153-sonida Veli Savaş Yelok tarjimasida chop etildi.", tr: "«Oq bino oqshomlari» öyküsü, Veli Savaş Yelok çevirisiyle «Ak Bina Akşamları» adıyla Kardeş Kalemler dergisinin 153. sayısında yayımlandı.", en: "The story Oq bino oqshomlari appeared in Turkish as Ak Bina Akşamları in issue 153 of Kardeş Kalemler, translated by Veli Savaş Yelok.", ru: "Рассказ «Oq bino oqshomlari» вышел на турецком языке в 153-м номере журнала Kardeş Kalemler в переводе Вели Саваша Йелока." } },
    { date: "2019-05-24", text: { uz: "„Qiyomat“ („Jarchi“) hikoyasi Mahmud Qoshgʻariy nomidagi xalqaro tanlovning Oʻzbekiston bosqichida 1-oʻrinni egalladi.", tr: "«Qiyomat» («Jarchi») öyküsü, Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci oldu.", en: "The story Qiyomat (Jarchi) took first place in the Uzbekistan round of the Mahmud Kashgari International Competition.", ru: "Рассказ «Qiyomat» («Jarchi») занял первое место в узбекистанском этапе международного конкурса имени Махмуда Кашгари." } }
  ]
};
