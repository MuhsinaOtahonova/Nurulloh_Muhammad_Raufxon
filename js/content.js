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
    photoHome: "images/author-home.jpg?v=2", // ana sayfadaki fotoğraf
    email: "nurulloh.uzb@gmail.com",
    socials: [
      { name: "Instagram", handle: "@nurulloh_mr", href: "https://www.instagram.com/nurulloh_mr/" },
      { name: "YouTube", handle: "@nurulloh_mr", href: "https://www.youtube.com/@nurulloh_mr" },
      { name: "Facebook", handle: "Bu kunlar", href: "https://www.facebook.com/bukunlar/" },
      { name: "Telegram", handle: "@nurulloh_muhammad_raufxon", href: "https://t.me/nurulloh_muhammad_raufxon" }
    ]
  },

  months: {
    uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabir", "öktabir", "nöyabir", "dekabir"],
    tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
  },

  monthsNom: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],

  ui: {
    uz: {
      langName: "Özbekça", langShort: "ÖZ", langLabel: "Til",
      nav_home: "Boş sahifa", nav_about: "Muallif haqida", nav_books: "Kitoblar", nav_articles: "Maqolalar", nav_events: "Tadbirlar", nav_contact: "Aloqa",
      notice: "Saytning sinov versiyasi. Ayrim matn va rasmlar vaqtinçalik, ular „Namuna“ belgisi bilan körsatilgan.",
      sample: "Namuna",
      roles: "Yozuvçi · Jurnalist · Muharrir · Senariyçi · Tarjimon",
      heroIntro: "Özbek yozuvçisi. „Dunyo keng“, „Şu yerlik kişi“, „Etakdagi kulba“, „Bu kunlar“ va „Beş kun“ kitoblari muallifi, „Saodat asri qissalari“ tarjimoni. 1955-yilda Farğona viloyatida tuğilgan. „Yoşlik“ va „Şarq yulduzi“ jurnallarida işlagan, „Hidoyat“ jurnalining boş muharriri bölgan.",
      photoCaption: "Muallif surati (namuna)",
      latestBook: "Sönggi kitob", readMore: "Batafsil", allBooks: "Barça kitoblar",
      fromJournal: "Maqolalardan", allArticles: "Barça maqolalar",
      upcoming: "Yaqindagi tadbirlar", page: "Sahifa", menu: "Menyu", close: "Yopiş", pagePrev: "Oldingi sahifa", pageNext: "Keyingi sahifa", opening: "Oçilmoqda…", showAll: "Barçasini körsatiş", showLess: "Yiğiş", seeMore: "Davomini köriş", allEvents: "Barça tadbirlar",
      newsTitle: "Yangiliklar",
      nlTitle: "Yangiliklarga obuna böling",
      nlText: "Yangi kitoblar, maqolalar va uçraşuvlar haqida birinçilardan bölib xabar oling.",
      nlPlaceholder: "Elektron poçtangiz", nlButton: "Obuna böliş",
      nlDone: "Rahmat! Obuna sörovingiz yuborildi.",
      aboutTitle: "Muallif haqida", factsTitle: "Qisqaça", timelineTitle: "Hayot yöli",
      booksTitle: "Kitoblar", booksIntro: "Muallifning naşr etilgan kitoblari, tarjimalari va senariylari.",
      ownBooks: "Kitoblar", translations: "Tarjimalar", screenplays: "Senariylar",
      buy: "Sotib oliş", coverNote: "Muqova — namuna",
      articlesTitle: "Maqolalar", articlesIntro: "Muallifning fikrlari, esselari va kundalik qaydlari.",
      all: "Hammasi", read: "Öqiş", back: "← Barça maqolalar",
      eventsTitle: "Tadbirlar va yangiliklar",
      contactTitle: "Aloqa",
      contactIntro: "Matbuot, tadbirlar, tarjima va hamkorlik böyiça murojaatlar uçun quyidagi manzilga yozing yoki şaklni töldiring.",
      emailLabel: "Elektron poçta", copy: "Nusxa oliş", copied: "Nusxa olindi",
      follow: "Kuzating", socialTitle: "Ijtimoiy tarmoqlar", soon: "tez orada",
      fName: "Ismingiz", fEmail: "Elektron poçta", fMsg: "Xabar", fSend: "Yuboriş",
      fEmpty: "Iltimos, barça maydonlarni töldiring.", fBadMail: "Xabar yuborilmadi: elektron poçta manzili notöğri yozilgan.", fNoMail: "Xabar yuborilmadi: bunday poçta manzili yöq. Manzilni tekşiring.", fFail: "Xabar yuborilmadi. Birozdan söng qayta urinib köring yoki şu manzilga yozing:", fSending: "Yuborilmoqda…", fDone: "Rahmat! Xabaringiz yuborildi.", fMatch: "Elektron poçta manzili ismingizga öxşamayapti. Uni tekşiring; töğri bölsa, „Yuboriş“ni yana bir marta bosing.", nlBad: "Obuna amalga oşmadi: elektron poçta manzilini tekşiring.", nlFail: "Obuna amalga oşmadi. Birozdan söng qayta urinib köring.",
      linkLater: "Bu havola keyinroq qöşiladi.",
      rights: "Barça huquqlar himoyalangan.",
      nav_videos: "Videolar", au_talk: "Muallif suhbatlari", au_about: "Muallif haqida", au_book: "Asarlari audio talqinda", au_tr: "Tarjimalari audio talqinda", listenOn: "Tinglaş", nav_audios: "Audiolar", videosTitle: "Videolar", videosIntro: "Muallif bilan suhbatlar, körsatuvlar va „Bu kunlar“ asari asosidagi video turkum.", audiosTitle: "Audiolar", audiosIntro: "Radio suhbatlari, audio kitoblar va muallif ovozidagi yozuvlar.", allRec: "Barça yozuvlar", auSoon: "Tez orada", textSoon: "Kitob matni tez orada qöşiladi.", fileSoon: "Bu kitobning fayli tez orada qöşiladi.", auPause: "Töxtatiş", auBack: "15 soniya orqaga", auFwd: "15 soniya oldinga", auSeek: "Yozuvdagi örin", auFail: "Yozuv oçilmadi. Internet aloqasini tekşirib, qayta urinib köring.", videos: "Videolar", audio: "Audio yozuvlar", watch: "Köriş", photo: "Surat", close: "Yopiş", listen: "Tinglaş", stories: "Hikoyalar", storiesIntro: "Muallifning hikoya va qissalari. Matnlarni şu yerda öqiş mumkin, ayrimlarining turkça (TR) va rusça (RU) tarjimalari ham bor.", backBooks: "← Kitoblar", backAbout: "← Muallif haqida", loading: "Matn yuklanmoqda…", loadFail: "Matnni yuklab bölmadi. Sahifani yangilang.", textIn_uz: "Bu matn özbek tilida.", textIn_tr: "Bu matn turk tilida.", textIn_ru: "Bu matn rus tilida.", readAlt: "Tarjimasini öqiş", aboutHim: "Muallif haqida yozişdi", sources: "Boşqa manbalar", pastEvents: "Tadbirlar", readSource: "Manbada öqiş", download: "Yuklab oliş", srcLabel: "Manba"
    },
    tr: {
      langName: "Türkçe", langShort: "TR", langLabel: "Dil",
      nav_home: "Ana Sayfa", nav_about: "Hakkında", nav_books: "Kitaplar", nav_articles: "Yazılar", nav_events: "Etkinlikler", nav_contact: "İletişim",
      notice: "Sitenin deneme sürümü. Bazı metin ve görseller geçicidir; bunlar «Örnek» etiketiyle gösterilir.",
      sample: "Örnek",
      roles: "Yazar · Gazeteci · Editör · Senarist · Çevirmen",
      heroIntro: "Özbek yazar. «Dunyo keng», «Şu yerlik kişi», «Etakdagi kulba», «Bu kunlar» ve «Beş kun» kitaplarının yazarı, «Saadet Devrinden» kitabının Özbekçe çevirmeni. 1955'te Fergana vilayetinde doğdu. «Yoshlik» ve «Sharq yulduzi» dergilerinde çalıştı, «Hidoyat» dergisinin genel yayın yönetmenliğini yaptı.",
      photoCaption: "Yazar fotoğrafı (örnek)",
      latestBook: "Son kitap", readMore: "Devamı", allBooks: "Tüm kitaplar",
      fromJournal: "Yazılardan", allArticles: "Tüm yazılar",
      upcoming: "Yaklaşan etkinlikler", page: "Sayfa", menu: "Menü", close: "Kapat", pagePrev: "Önceki sayfa", pageNext: "Sonraki sayfa", opening: "Açılıyor…", showAll: "Hepsini göster", showLess: "Daralt", seeMore: "Devamını gör", allEvents: "Tüm etkinlikler",
      newsTitle: "Haberler",
      nlTitle: "Bültene abone olun",
      nlText: "Yeni kitaplar, yazılar ve buluşmalardan ilk siz haberdar olun.",
      nlPlaceholder: "E-posta adresiniz", nlButton: "Abone ol",
      nlDone: "Teşekkürler! Abonelik isteğiniz gönderildi.",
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
      fEmpty: "Lütfen bütün alanları doldurun.", fBadMail: "Mesaj gönderilmedi: e-posta adresi hatalı yazılmış.", fNoMail: "Mesaj gönderilmedi: böyle bir e-posta adresi yok. Adresi kontrol edin.", fFail: "Mesaj gönderilemedi. Biraz sonra yeniden deneyin ya da şu adrese yazın:", fSending: "Gönderiliyor…", fDone: "Teşekkürler! Mesajınız gönderildi.", fMatch: "E-posta adresi adınıza benzemiyor. Kontrol edin; doğruysa „Gönder“e bir kez daha basın.", nlBad: "Abonelik tamamlanmadı: e-posta adresini kontrol edin.", nlFail: "Abonelik tamamlanamadı. Biraz sonra yeniden deneyin.",
      linkLater: "Bu bağlantı daha sonra eklenecek.",
      rights: "Tüm hakları saklıdır.",
      nav_videos: "Videolar", au_talk: "Yazarla söyleşiler", au_about: "Yazar hakkında", au_book: "Eserleri sesli", au_tr: "Çevirileri sesli", listenOn: "Dinle", nav_audios: "Ses kayıtları", videosTitle: "Videolar", videosIntro: "Yazarla yapılan söyleşiler, programlar ve «Bu kunlar» kitabına dayanan video dizisi.", audiosTitle: "Ses kayıtları", audiosIntro: "Radyo söyleşileri, sesli kitaplar ve yazarın sesinden kayıtlar.", allRec: "Bütün kayıtlar", auSoon: "Yakında", textSoon: "Kitabın metni yakında eklenecek.", fileSoon: "Bu kitabın dosyası yakında eklenecek.", auPause: "Duraklat", auBack: "15 saniye geri", auFwd: "15 saniye ileri", auSeek: "Kayıttaki yer", auFail: "Kayıt açılamadı. İnternet bağlantınızı kontrol edip yeniden deneyin.", videos: "Videolar", audio: "Ses kayıtları", watch: "İzle", photo: "Fotoğraf", close: "Kapat", listen: "Dinle", stories: "Öyküler", storiesIntro: "Yazarın öyküleri ve uzun öyküleri. Metinler bu sitede okunabilir (Özbekçe); bazılarının Türkçe (TR) ve Rusça (RU) çevirileri de var.", backBooks: "← Kitaplar", backAbout: "← Hakkında", loading: "Metin yükleniyor…", loadFail: "Metin yüklenemedi. Sayfayı yenileyin.", textIn_uz: "Bu metin Özbekçedir.", textIn_tr: "Bu metin Türkçedir.", textIn_ru: "Bu metin Rusçadır.", readAlt: "Türkçe çevirisini okuyun", aboutHim: "Yazar hakkında yazılanlar", sources: "Diğer kaynaklar", pastEvents: "Etkinlikler", readSource: "Kaynağında oku", download: "İndir", srcLabel: "Kaynak"
    },
    en: {
      langName: "English", langShort: "EN", langLabel: "Language",
      nav_home: "Home", nav_about: "About", nav_books: "Books", nav_articles: "Articles", nav_events: "Events", nav_contact: "Contact",
      notice: "Preview version of the site. Some texts and images are placeholders and are marked “Sample”.",
      sample: "Sample",
      roles: "Writer · Journalist · Editor · Screenwriter · Translator",
      heroIntro: "Uzbek writer, author of Dunyo keng, Şu yerlik kişi, Etakdagi kulba, Bu kunlar and Beş kun, and translator of Saodat asri qissalari into Uzbek. Born in 1955 in the Fergana region, he worked at the Yoshlik and Sharq yulduzi magazines and was editor-in-chief of Hidoyat.",
      photoCaption: "Author photo (placeholder)",
      latestBook: "Latest book", readMore: "Read more", allBooks: "All books",
      fromJournal: "From the articles", allArticles: "All articles",
      upcoming: "Upcoming events", page: "Page", menu: "Menu", close: "Close", pagePrev: "Previous page", pageNext: "Next page", opening: "Opening…", showAll: "Show all", showLess: "Show less", seeMore: "See more", allEvents: "All events",
      newsTitle: "News",
      nlTitle: "Join the newsletter",
      nlText: "Be the first to hear about new books, articles and readings.",
      nlPlaceholder: "Your email", nlButton: "Subscribe",
      nlDone: "Thank you! Your subscription request has been sent.",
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
      follow: "Follow", socialTitle: "Social media", soon: "coming soon",
      fName: "Your name", fEmail: "Email", fMsg: "Message", fSend: "Send",
      fEmpty: "Please fill in all the fields.", fBadMail: "Not sent: the email address is not written correctly.", fNoMail: "Not sent: this email address does not exist. Please check it.", fFail: "Your message was not sent. Please try again later or write to:", fSending: "Sending…", fDone: "Thank you! Your message has been sent.", fMatch: "The email address does not look like your name. Please check it; if it is right, press “Send” once more.", nlBad: "Not subscribed: please check the email address.", nlFail: "Not subscribed. Please try again later.",
      linkLater: "This link will be added later.",
      rights: "All rights reserved.",
      nav_videos: "Videos", au_talk: "Interviews with the author", au_about: "About the author", au_book: "His works in audio", au_tr: "His translations in audio", listenOn: "Listen", nav_audios: "Audio", videosTitle: "Videos", videosIntro: "Interviews, broadcasts and a video series based on the book Bu kunlar.", audiosTitle: "Audio", audiosIntro: "Radio interviews, audiobooks and recordings in the author's own voice.", allRec: "All recordings", auSoon: "Coming soon", textSoon: "The text of this book will be added soon.", fileSoon: "The file of this book will be added soon.", auPause: "Pause", auBack: "Back 15 seconds", auFwd: "Forward 15 seconds", auSeek: "Position in the recording", auFail: "The recording could not be opened. Check your connection and try again.", videos: "Videos", audio: "Audio", watch: "Watch", photo: "Photo", close: "Close", listen: "Listen", stories: "Short stories", storiesIntro: "The author's stories and novellas. The texts can be read here (in Uzbek); some also have Turkish (TR) and Russian (RU) translations.", backBooks: "← Books", backAbout: "← About", loading: "Loading the text…", loadFail: "The text could not be loaded. Please refresh the page.", textIn_uz: "This text is in Uzbek.", textIn_tr: "This text is in Turkish.", textIn_ru: "This text is in Russian.", readAlt: "Read the translation", aboutHim: "Written about the author", sources: "Other sources", pastEvents: "Events", readSource: "Read at source", download: "Download", srcLabel: "Source"
    },
    ru: {
      langName: "Русский", langShort: "RU", langLabel: "Язык",
      nav_home: "Главная", nav_about: "Об авторе", nav_books: "Книги", nav_articles: "Статьи", nav_events: "События", nav_contact: "Контакты",
      notice: "Пробная версия сайта. Некоторые тексты и изображения временные, они отмечены «Пример».",
      sample: "Пример",
      roles: "Писатель · Журналист · Редактор · Сценарист · Переводчик",
      heroIntro: "Узбекский писатель, автор книг «Dunyo keng», «Şu yerlik kişi», «Etakdagi kulba», «Bu kunlar» и «Beş kun», переводчик «Saodat asri qissalari» на узбекский язык. Родился в 1955 году в Ферганской области. Работал в журналах «Yoshlik» и «Sharq yulduzi», был главным редактором журнала «Hidoyat».",
      photoCaption: "Фото автора (пример)",
      latestBook: "Последняя книга", readMore: "Подробнее", allBooks: "Все книги",
      fromJournal: "Из статей", allArticles: "Все статьи",
      upcoming: "Ближайшие события", page: "Страница", menu: "Меню", close: "Закрыть", pagePrev: "Предыдущая страница", pageNext: "Следующая страница", opening: "Открывается…", showAll: "Показать все", showLess: "Свернуть", seeMore: "Смотреть дальше", allEvents: "Все события",
      newsTitle: "Новости",
      nlTitle: "Подпишитесь на рассылку",
      nlText: "Первыми узнавайте о новых книгах, статьях и встречах.",
      nlPlaceholder: "Ваш e-mail", nlButton: "Подписаться",
      nlDone: "Спасибо! Запрос на подписку отправлен.",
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
      fEmpty: "Пожалуйста, заполните все поля.", fBadMail: "Сообщение не отправлено: адрес эл. почты написан неверно.", fNoMail: "Сообщение не отправлено: такого адреса эл. почты нет. Проверьте его.", fFail: "Сообщение не отправлено. Попробуйте позже или напишите на адрес:", fSending: "Отправляется…", fDone: "Спасибо! Ваше сообщение отправлено.", fMatch: "Адрес эл. почты не похож на ваше имя. Проверьте его; если он верный, нажмите «Отправить» ещё раз.", nlBad: "Подписка не оформлена: проверьте адрес эл. почты.", nlFail: "Подписка не оформлена. Попробуйте позже.",
      linkLater: "Ссылка будет добавлена позже.",
      rights: "Все права защищены.",
      nav_videos: "Видео", au_talk: "Беседы с автором", au_about: "Об авторе", au_book: "Произведения в аудио", au_tr: "Переводы в аудио", listenOn: "Слушать", nav_audios: "Аудио", videosTitle: "Видео", videosIntro: "Беседы с автором, передачи и видеоцикл по книге «Bu kunlar».", audiosTitle: "Аудио", audiosIntro: "Радиобеседы, аудиокниги и записи голосом автора.", allRec: "Все записи", auSoon: "Скоро", textSoon: "Текст книги скоро появится.", fileSoon: "Файл этой книги скоро появится.", auPause: "Пауза", auBack: "Назад на 15 секунд", auFwd: "Вперёд на 15 секунд", auSeek: "Место в записи", auFail: "Не удалось открыть запись. Проверьте соединение и попробуйте ещё раз.", videos: "Видео", audio: "Аудио", watch: "Смотреть", photo: "Фото", close: "Закрыть", listen: "Слушать", stories: "Рассказы", storiesIntro: "Рассказы и повести автора. Тексты можно прочитать здесь (на узбекском); у некоторых есть переводы на турецкий (TR) и русский (RU).", backBooks: "← Книги", backAbout: "← Об авторе", loading: "Текст загружается…", loadFail: "Не удалось загрузить текст. Обновите страницу.", textIn_uz: "Этот текст на узбекском языке.", textIn_tr: "Этот текст на турецком языке.", textIn_ru: "Этот текст на русском языке.", readAlt: "Читать перевод на русский", aboutHim: "Об авторе писали", sources: "Другие источники", pastEvents: "События", readSource: "Читать в источнике", download: "Скачать", srcLabel: "Источник"
    }
  },

  /* ---------- MUALLIF HAQIDA / HAKKINDA ---------- */
  about: {
    bio: {
      uz: [
        "Nurulloh Muhammad Raufxon (asl ismi Nurullo Otaxonov) — özbek yozuvçisi, jurnalist, muharrir, senariyçi va tarjimon. 1955-yil 14-fevralda Farğona viloyati Özbekiston tumanidagi Oyimça Qaqir qişloğida tuğilgan. Maşhur kitobdorlar avlodidan bölgan Muhammad Raufxon (Otaxon) Valiyev xonadonida voyaga yetgan. 1972-yilda maktabni aʼlo baholarga bitirib, Toşkent politexnika institutida öqigan va samolyotsozlik zavodida işlagan. Adabiyotga mehri uni filologiyaga yetaklagan: Nijnekamskda qurilişda işlab, ikki yil harbiy xizmatni ötab, 1976-yilda Toşkent davlat universitetining filologiya bölimiga kirgan va 1981-yilda uni qizil diplom bilan tamomlagan. Ozod Şarafiddinov, Umarali Normatov, Begali Qosimov kabi ustozlardan taʼlim olgan.",
        "Mehnat faoliyatini 1981-yilda Surxondaryoning Lenin yöli (hozirgi Qiziriq) tumanidagi çekka qişloq maktabida öqituvçi sifatida boşlagan. Ilk hikoyasi „Yutuq“ Şukur Xolmirzayevning eʼtiboriga tuşgan va 1982-yilda „Yoşlik“ jurnalida Ötkir Hoşimovning oq yöli bilan çop etilgan. 1982–1989-yillarda „Yoşlik“ jurnalida xatlar bölimi xodimi, nasr bölimi muharriri va adabiy tanqid bölimi mudiri, söng „Özbekiston adabiyoti va sanʼati“ gazetasida muxbir (1989), „Muştum“ jurnalida masʼul kotib (1989–1991), „Movarounnahr“ naşriyotida boş muharrir (1991–1993), „Şarq yulduzi“ jurnalida bölim mudiri (1993–1999), „Hidoyat“ jurnalida boş muharrir (1999–2010) bölib işlagan. 2010–2013-yillarda „Movarounnahr“ naşriyoti boş direktori bölgan va „Hidoyat“ni ham boşqargan. Uning rahbarligida „Hidoyat“ning adadi bir yarim mingdan öttiz sakkiz mingdan oşgan. „Şarq yulduzi“ tahririyatida Ötkir Hoşimov bilan birga işlagan, şoir Ikrom Otamurod bilan olti yil bir xonada ötirgan.",
        "Uning „Dunyo keng“, „Şu yerlik kişi“, „Etakdagi kulba“ kitoblari va „Bu kunlar“ römani naşr etilgan. Sevgi haqidagi „Oq bino oqşomlari“ hikoyasi 1989-yilda „Şarq yulduzi“da çop etilib, „Yilning eng yaxşi hikoyasi“ deb topilgan va „Surxon“ mukofotiga sazovor bölgan; muallif senariysi asosida rejissyor Hotam Fayziyev şu nomdagi qisqametrajli badiiy film suratga olgan. Turk, gurji, xitoy va rus adabiyotidan tarjimalar qilgan; Ahmad Lutfiy Qozonçining „Saodat asri qissalari“ asari tarjimasi kitob holida 8 marta qayta naşr etilgan.",
        "Muallif adabiyotni inson özini va Yaratganni taniş yöli deb biladi. Uning fikriça, asarni samimiyat yaşovçan qiladi: muallifning yuragi bilan asarning yuragi bir xil urişi kerak. Til masalasini millatning özagi deb hisoblaydi. Ustozi sifatida Erkin Aʼzamni tilga oladi. „Etakdagi kulba“ kitobi Şirzad Atamurad tarjimasida „Kuytudaki Kulübe“ nomi bilan turk tilida ham çiqqan. Bugun u Telegram kanali va YouTube sahifasida til, adabiyot va jamiyat haqidagi fikrlarini öquvçilar bilan baham köradi va kitobxonlar bilan uçraşuvlar ötkazadi."
      ],
      tr: [
        "Nurulloh Muhammad Raufxon (asıl adı Nurullo Otaxonov) Özbek yazar, gazeteci, editör, senarist ve çevirmendir. 14 Şubat 1955'te Fergana vilayetinin Özbekistan ilçesine bağlı Oyimcha Qaqir köyünde doğdu. Ünlü kitapçılar soyundan gelen Muhammad Raufxon (Otaxon) Valiyev'in evinde büyüdü. 1972'de okulu derece ile bitirdi, Taşkent Politeknik Enstitüsü'nde okurken bir uçak fabrikasında çalıştı. Edebiyat sevgisi onu filolojiye yöneltti: Nijnekamsk'ta bir inşaatta çalışıp iki yıl askerlik yaptıktan sonra 1976'da Taşkent Devlet Üniversitesi filoloji bölümüne girdi ve 1981'de birincilikle (kırmızı diploma) mezun oldu. Ozod Sharafiddinov, Umarali Normatov, Begali Qosimov gibi hocalardan ders aldı.",
        "Çalışma hayatına 1981'de Surhanderya'nın Lenin yoʻli (bugünkü Qiziriq) ilçesinde uzak bir köy okulunda öğretmen olarak başladı. İlk öyküsü «Yutuq» Shukur Xolmirzayev'in dikkatini çekti ve 1982'de Oʻtkir Hoshimov'un takdimiyle «Yoshlik» dergisinde yayımlandı. 1982–1989'da «Yoshlik» dergisinde editör ve edebî eleştiri bölümü şefi; ardından «Oʻzbekiston adabiyoti va sanʼati» gazetesinde muhabir (1989), «Mushtum» dergisinde yazı işleri sorumlusu (1989–1991), «Movarounnahr» yayınevinde genel yayın yönetmeni (1991–1993), «Sharq yulduzi» dergisinde bölüm şefi (1993–1999) ve «Hidoyat» dergisinde genel yayın yönetmeni (1999–2010) oldu. 2010–2013'te «Movarounnahr» yayınevinin genel müdürüydü ve «Hidoyat»ı da yönetti. Onun döneminde «Hidoyat»ın tirajı bin beş yüzden otuz sekiz bini aştı. «Sharq yulduzi»nda Oʻtkir Hoshimov ile birlikte çalıştı, şair Ikrom Otamurod ile altı yıl aynı odayı paylaştı.",
        "«Dunyo keng», «Şu yerlik kişi», «Etakdagi kulba» kitapları ve «Bu kunlar» adlı eseri yayımlandı. Aşk üzerine yazdığı «Oq bino oqşomlari» öyküsü 1989'da «Sharq yulduzi»nda yayımlandı, «Yılın en iyi öyküsü» seçildi ve «Surxon» ödülünü aldı; yazarın senaryosundan yönetmen Hotam Fayziyev aynı adlı kısa metrajlı bir film çekti. Türk, Gürcü, Çin ve Rus edebiyatından çeviriler yaptı; Ahmet Lütfi Kazancı'nın «Saadet Devrinden» kitabının Özbekçe çevirisi 8 kez yeniden basıldı.",
        "Yazar edebiyatı insanın kendini ve Yaradan'ı tanıma yolu olarak görür. Ona göre bir eseri yaşatan samimiyettir: yazarın yüreğiyle eserin yüreği aynı atmalıdır. Dili milletin özü sayar. Hocası olarak Erkin Aʼzam'ı anar. «Etakdagi kulba» kitabı Şirzad Atamurad çevirisiyle «Kuytudaki Kulübe» adıyla Türkçe de yayımlandı. Bugün Telegram kanalında ve YouTube sayfasında dil, edebiyat ve toplum üzerine düşüncelerini okurlarıyla paylaşıyor, okur buluşmaları yapıyor."
      ],
      en: [
        "Nurulloh Muhammad Raufxon (born Nurullo Otaxonov) is an Uzbek writer, journalist, editor, screenwriter and translator. He was born on 14 February 1955 in the village of Oyimcha Qaqir, in the Oʻzbekiston district of Fergana region, and grew up in the home of Muhammad Raufxon (Otaxon) Valiyev, from a well-known family of bookmen. After finishing school with top marks in 1972 he studied at the Tashkent Polytechnic Institute and worked at an aircraft factory. His love of literature led him to philology: after working on a construction site in Nizhnekamsk and two years of military service, he entered the philology department of Tashkent State University in 1976 and graduated with honours in 1981. His teachers included Ozod Sharafiddinov, Umarali Normatov and Begali Qosimov.",
        "He began his working life in 1981 as a teacher at a remote village school in the Lenin yoʻli (now Qiziriq) district of Surkhandarya. His first story, Yutuq, caught the eye of Shukur Xolmirzayev and was published in Yoshlik magazine in 1982 with a foreword by Oʻtkir Hoshimov. From 1982 to 1989 he was an editor and head of the criticism department at Yoshlik; he then worked as a correspondent for Oʻzbekiston adabiyoti va sanʼati (1989), executive secretary of Mushtum (1989–1991), editor-in-chief of the Movarounnahr publishing house (1991–1993), head of department at Sharq yulduzi (1993–1999) and editor-in-chief of Hidoyat (1999–2010). From 2010 to 2013 he was director general of Movarounnahr while still running Hidoyat, whose print run grew from 1,500 to over 38,000 under his leadership. At Sharq yulduzi he worked alongside Oʻtkir Hoshimov and shared an office with the poet Ikrom Otamurod for six years.",
        "His books include Dunyo keng, Şu yerlik kişi, Etakdagi kulba and Bu kunlar. His love story Oq bino oqşomlari, published in Sharq yulduzi in 1989, was named story of the year and won the Surxon prize; director Hotam Fayziyev made a short feature film of it from the author's own screenplay. He has translated works from Turkish, Georgian, Chinese and Russian literature; his Uzbek translation of Ahmet Lütfi Kazancı's Saadet Devrinden has been reprinted eight times.",
        "He sees literature as a way for people to know themselves and their Creator. For him, what keeps a work alive is sincerity: the author's heart and the book's heart must beat as one. He calls language the core of a nation, and names Erkin Aʼzam as his mentor. Etakdagi kulba has also appeared in Turkish as Kuytudaki Kulübe, translated by Şirzad Atamurad. Today he shares his thoughts on language, literature and society on his Telegram channel and YouTube page, and meets readers in person."
      ],
      ru: [
        "Нуруллох Мухаммад Рауфхон (настоящее имя Нурулло Отахонов) — узбекский писатель, журналист, редактор, сценарист и переводчик. Родился 14 февраля 1955 года в селе Ойимча Какир Узбекистанского района Ферганской области. Вырос в семье Мухаммада Рауфхона (Отахона) Валиева, из известного рода книжников. В 1972 году с отличием окончил школу, учился в Ташкентском политехническом институте и работал на авиационном заводе. Любовь к литературе привела его в филологию: поработав на стройке в Нижнекамске и отслужив два года в армии, в 1976 году он поступил на филологический факультет Ташкентского госуниверситета и в 1981 году окончил его с красным дипломом. Учился у Озода Шарафиддинова, Умарали Норматова, Бегали Касымова.",
        "Трудовую деятельность начал в 1981 году учителем в отдалённой сельской школе Ленинйульского (ныне Кизирикского) района Сурхандарьи. Его первый рассказ «Yutuq» заметил Шукур Холмирзаев, а в 1982 году он вышел в журнале «Yoshlik» с напутствием Уткира Хашимова. В 1982–1989 годах работал в «Yoshlik» редактором и заведующим отделом критики, затем корреспондентом газеты «Oʻzbekiston adabiyoti va sanʼati» (1989), ответственным секретарём журнала «Mushtum» (1989–1991), главным редактором издательства «Movarounnahr» (1991–1993), заведующим отделом журнала «Sharq yulduzi» (1993–1999) и главным редактором журнала «Hidoyat» (1999–2010). В 2010–2013 годах — генеральный директор «Movarounnahr», одновременно руководил «Hidoyat», тираж которого при нём вырос с полутора до более чем тридцати восьми тысяч. В редакции «Sharq yulduzi» работал вместе с Уткиром Хашимовым, шесть лет делил кабинет с поэтом Икромом Отамуродом.",
        "Автор книг «Dunyo keng», «Şu yerlik kişi», «Etakdagi kulba» и произведения «Bu kunlar». Его рассказ о любви «Oq bino oqşomlari», опубликованный в «Sharq yulduzi» в 1989 году, признан лучшим рассказом года и удостоен премии «Surxon»; по сценарию автора режиссёр Хотам Файзиев снял одноимённый короткометражный фильм. Переводил произведения турецкой, грузинской, китайской и русской литературы; его перевод книги Ахмеда Лютфи Казанджи «Saadet Devrinden» выдержал восемь переизданий.",
        "Автор видит в литературе путь к познанию себя и Создателя. По его мнению, произведение делает живым искренность: сердце автора и сердце книги должны биться в унисон. Язык он называет стержнем нации, своим наставником считает Эркина Аъзама. Книга «Etakdagi kulba» вышла и на турецком под названием «Kuytudaki Kulübe» в переводе Ширзада Атамурада. Сегодня он делится мыслями о языке, литературе и обществе в Telegram-канале и на YouTube и встречается с читателями."
      ]
    },
    facts: {
      uz: [["Asl ismi", "Nurullo Otaxonov"], ["Tavalludi", "14-fevral, 1955-yil, Farğona viloyati"], ["Taʼlimi", "Toşkent davlat universiteti, özbek filologiyasi (1976–1981, qizil diplom)"], ["Ilk hikoyasi", "„Yutuq“, 1982, „Yoşlik“ jurnali"], ["Mukofoti", "„Surxon“ mukofoti (1989)"], ["Ijod tili", "Özbek tili"], ["Faoliyati", "Yozuvçi, jurnalist, muharrir, senariyçi, tarjimon"]],
      tr: [["Asıl adı", "Nurullo Otaxonov"], ["Doğum", "14 Şubat 1955, Fergana vilayeti"], ["Eğitim", "Taşkent Devlet Üniversitesi, Özbek Filolojisi (1976–1981, birincilikle)"], ["İlk öyküsü", "«Yutuq», 1982, «Yoshlik» dergisi"], ["Ödül", "«Surxon» ödülü (1989)"], ["Eser dili", "Özbekçe"], ["Meslek", "Yazar, gazeteci, editör, senarist, çevirmen"]],
      en: [["Born as", "Nurullo Otaxonov"], ["Born", "14 February 1955, Fergana region"], ["Education", "Tashkent State University, Uzbek Philology (1976–1981, with honours)"], ["First story", "Yutuq, 1982, Yoshlik magazine"], ["Award", "Surxon prize (1989)"], ["Writes in", "Uzbek"], ["Work", "Writer, journalist, editor, screenwriter, translator"]],
      ru: [["Настоящее имя", "Нурулло Отахонов"], ["Родился", "14 февраля 1955 г., Ферганская область"], ["Образование", "Ташкентский государственный университет, узбекская филология (1976–1981, красный диплом)"], ["Первый рассказ", "«Yutuq», 1982, журнал «Yoshlik»"], ["Премия", "Премия «Surxon» (1989)"], ["Язык творчества", "Узбекский"], ["Деятельность", "Писатель, журналист, редактор, сценарист, переводчик"]]
    },
    timeline: [
      { y: "1955", uz: "Farğona viloyatidagi Oyimça Qaqir qişloğida tuğildi.", tr: "Fergana vilayetindeki Oyimcha Qaqir köyünde doğdu.", en: "Born in the village of Oyimcha Qaqir, Fergana region.", ru: "Родился в селе Ойимча Какир Ферганской области." },
      { y: "1972", uz: "Maktabni aʼlo baholarga bitirdi; Toşkent politexnika institutida öqib, samolyotsozlik zavodida işladi.", tr: "Okulu derece ile bitirdi; Taşkent Politeknik Enstitüsü'nde okurken uçak fabrikasında çalıştı.", en: "Finished school with top marks; studied at the Tashkent Polytechnic Institute while working at an aircraft factory.", ru: "С отличием окончил школу; учился в Ташкентском политехническом институте и работал на авиазаводе." },
      { y: "1976", uz: "Toşkent davlat universitetining filologiya bölimiga öqişga kirdi.", tr: "Taşkent Devlet Üniversitesi filoloji bölümüne girdi.", en: "Entered the philology department of Tashkent State University.", ru: "Поступил на филологический факультет Ташкентского госуниверситета." },
      { y: "1981", uz: "Universitetni qizil diplom bilan tamomlab, Surxondaryodagi qişloq maktabida öqituvçilik qildi.", tr: "Üniversiteyi birincilikle bitirdi ve Surhanderya'da bir köy okulunda öğretmenlik yaptı.", en: "Graduated from university with honours and taught at a village school in Surkhandarya.", ru: "Окончил университет с красным дипломом и преподавал в сельской школе Сурхандарьи." },
      { y: "1982", uz: "Ilk hikoyasi „Yutuq“ „Yoşlik“ jurnalida çop etildi.", tr: "İlk öyküsü «Yutuq» «Yoshlik» dergisinde yayımlandı.", en: "His first story, Yutuq, was published in Yoshlik magazine.", ru: "Первый рассказ «Yutuq» опубликован в журнале «Yoshlik»." },
      { y: "1982–1991", uz: "„Yoşlik“ jurnali (1982–1989), „Özbekiston adabiyoti va sanʼati“ gazetasi va „Muştum“ jurnalida (1989–1991) işladi.", tr: "«Yoshlik» dergisi (1982–1989), «Oʻzbekiston adabiyoti va sanʼati» gazetesi ve «Mushtum» dergisinde (1989–1991) çalıştı.", en: "Worked at Yoshlik magazine (1982–1989), the newspaper Oʻzbekiston adabiyoti va sanʼati and Mushtum magazine (1989–1991).", ru: "Работал в журнале «Yoshlik» (1982–1989), газете «Oʻzbekiston adabiyoti va sanʼati» и журнале «Mushtum» (1989–1991)." },
      { y: "1984", uz: "Hammualliflikda „Yöl boşida“ töplami naşr etildi.", tr: "Ortak yazarlı «Yöl boşida» derlemesi yayımlandı.", en: "The co-authored collection Yöl boşida was published.", ru: "Вышел сборник «Yöl boşida» (в соавторстве)." },
      { y: "1986", uz: "„Dunyo keng“ hikoyalar töplami çiqdi.", tr: "«Dunyo keng» öykü kitabı çıktı.", en: "The story collection Dunyo keng appeared.", ru: "Вышел сборник рассказов «Dunyo keng»." },
      { y: "1988", uz: "„Şu yerlik kişi“ qissa va hikoyalar kitobi naşr etildi.", tr: "«Şu yerlik kişi» uzun öykü ve öyküler kitabı yayımlandı.", en: "Şu yerlik kişi, a book of novellas and stories, was published.", ru: "Вышла книга повестей и рассказов «Şu yerlik kişi»." },
      { y: "1989", uz: "„Oq bino oqşomlari“ hikoyasi „Yilning eng yaxşi hikoyasi“ deb topilib, „Surxon“ mukofotini oldi.", tr: "«Oq bino oqşomlari» öyküsü «Yılın en iyi öyküsü» seçildi ve «Surxon» ödülünü aldı.", en: "Oq bino oqşomlari was named story of the year and won the Surxon prize.", ru: "Рассказ «Oq bino oqşomlari» признан лучшим рассказом года и получил премию «Surxon»." },
      { y: "1991", uz: "Navoiyning „Layli va Majnun“ dostoni asosidagi kinoqissasi „Şarq yulduzi“da çop etildi.", tr: "Nevâî'nin «Leylâ ile Mecnun» mesnevisine dayanan film öyküsü «Sharq yulduzi»nda yayımlandı.", en: "His film story based on Navoi's Layli and Majnun was published in Sharq yulduzi.", ru: "В «Sharq yulduzi» опубликована его киноповесть по поэме Навои «Лейли и Меджнун»." },
      { y: "1991–1993", uz: "„Movarounnahr“ naşriyoti boş muharriri.", tr: "«Movarounnahr» yayınevinin genel yayın yönetmeni.", en: "Editor-in-chief of Movarounnahr publishing house.", ru: "Главный редактор издательства «Movarounnahr»." },
      { y: "1993–1999", uz: "„Şarq yulduzi“ jurnalida bölim mudiri.", tr: "«Sharq yulduzi» dergisinde bölüm şefi.", en: "Head of department at Sharq yulduzi magazine.", ru: "Заведующий отделом журнала «Sharq yulduzi»." },
      { y: "1999–2010", uz: "„Hidoyat“ jurnali boş muharriri.", tr: "«Hidoyat» dergisinin genel yayın yönetmeni.", en: "Editor-in-chief of Hidoyat magazine.", ru: "Главный редактор журнала «Hidoyat»." },
      { y: "2010–2013", uz: "„Movarounnahr“ naşriyoti boş direktori va „Hidoyat“ boş muharriri.", tr: "«Movarounnahr» yayınevinin genel müdürü ve «Hidoyat»ın genel yayın yönetmeni.", en: "Director general of Movarounnahr and editor-in-chief of Hidoyat.", ru: "Генеральный директор «Movarounnahr» и главный редактор «Hidoyat»." },
      { y: "2014", uz: "„Etakdagi kulba“ töplami naşr etildi.", tr: "«Etakdagi kulba» derlemesi yayımlandı.", en: "The collection Etakdagi kulba was published.", ru: "Вышел сборник «Etakdagi kulba»." },
      { y: "2016", uz: "„Bu kunlar“ römani Istanbulda çop etildi.", tr: "«Bu kunlar» adlı romanı İstanbul'da yayımlandı.", en: "The novel Bu kunlar was published in Istanbul.", ru: "В Стамбуле издан роман «Bu kunlar»." },
      { y: "2016", uz: "nurullohuz.com sayti oçildi; „Kuytudaki Kulübe“ Turkiyada naşr etildi. Turkiyadagi kitob körgazmasida asarlarining turkça tarjimalari taqdim etildi; „Ozodlik“ radiosining „Qurultoy“ dasturida „Bu kunlar“ haqida sözladi.", tr: "nurullohuz.com sitesi açıldı; «Kuytudaki Kulübe» Türkiye'de yayımlandı. Türkiye'deki bir kitap fuarında eserlerinin Türkçe çevirileri tanıtıldı; Ozodlik radyosunun «Qurultoy» programında «Bu kunlar»ı anlattı.", en: "The website nurullohuz.com was launched and Kuytudaki Kulübe was published in Turkey. Turkish translations of his works were presented at a book fair in Turkey; he spoke about Bu kunlar on Radio Ozodlik's Qurultoy programme.", ru: "Открылся сайт nurullohuz.com, в Турции вышла книга «Kuytudaki Kulübe». На книжной ярмарке в Турции представлены турецкие переводы его произведений; рассказал о «Bu kunlar» в программе «Qurultoy» радио «Озодлик»." },
      { y: "2018–2019", uz: "„Registon TV“ga til va Turkiya–Özbekiston aloqalari haqida intervyular berdi.", tr: "Registon TV'ye dil ve Türkiye–Özbekistan ilişkileri üzerine röportajlar verdi.", en: "Gave interviews to Registon TV on language and on Turkey–Uzbekistan ties.", ru: "Дал интервью Registon TV о языке и турецко-узбекских связях." },
      { y: "2019", uz: "„Qiyomat“ („Jarçi“) hikoyasi Mahmud Qoşğariy nomidagi xalqaro tanlovning Özbekiston bosqiçida 1-örinni oldi.", tr: "«Qiyomat» («Jarchi») öyküsü Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci oldu.", en: "His story Qiyomat (Jarchi) won first place in the Uzbekistan round of the Mahmud Kashgari International Competition.", ru: "Рассказ «Qiyomat» («Jarchi») занял 1-е место в узбекистанском этапе международного конкурса имени Махмуда Кашгари." },
      { y: "2022", uz: "„Amerika Ovozi“ning „Vaşington çoyxonasi“ körsatuvida din, davlat, ötmiş va bugun haqida suhbatlaşdi.", tr: "Amerika'nın Sesi'nin «Vashington choyxonasi» programında din, devlet, geçmiş ve bugün üzerine konuştu.", en: "Discussed religion, the state, the past and the present on Voice of America's Vashington choyxonasi.", ru: "Беседовал о религии, государстве, прошлом и настоящем в программе «Голоса Америки» «Vashington choyxonasi»." },
      { y: "2024", uz: "YouTube sahifasida „Bu kunlar“ asari asosidagi video suhbatlar turkumini boşladi.", tr: "YouTube sayfasında «Bu kunlar»a dayanan video söyleşi dizisine başladı.", en: "Began a series of video talks based on Bu kunlar on his YouTube page.", ru: "Начал на YouTube цикл видеобесед по книге «Bu kunlar»." }
    ],
    aboutHim: [
      { title: "Yoniq deraza", by: "Erkin Aʼzam", date: "2019", url: "https://kh-davron.uz/yangiliklar/muborak-kin/erkin-azam-nurulloh-muhammad-raufxon.html" },
      { title: "Tahlika", by: "Ilhom Hasan", date: "2019", url: "https://kh-davron.uz/kutubxona/uzbek/memuarlar/ilhom-hasan-tahlika.html" },
      { title: "„Etakdagi kulba“ şukuhi", by: "Dono Bekçanova", date: "2015", url: "https://kh-davron.uz/kutubxona/uzbek/dono-bekchanova-etakdagi-kulba-shukuhi.html" },
      { title: "Haqiqiy Boysun", by: "Murtazo Qarşiboy", date: "2015", url: "https://kh-davron.uz/yangiliklar/muborak-kin/nurulloh-muhammad-raufxon-ustoz-murtazo-qarshiboy-haqiqiy-boysun.html" }
    ],
    sources: [
      { name: "Vikipediya", url: "https://uz.wikipedia.org/wiki/Nurulloh_Muhammad_Raufxon" },
      { name: "Ziyouz.uz", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/" },
      { name: "Xurşid Davron kutubxonasi", url: "https://kh-davron.uz/tag/nurulloh-muhammad-raufxon" },
      { name: "Tafakkur.net", url: "https://tafakkur.net/nurulloh-muhammad-raufxon.haqida" },
      { name: "Asarlar.uz", url: "https://asarlar.uz/muallif/nurulloh-muhammad-raufxon" },
      { name: "Kitobim.uz", url: "https://kitobim.uz/authors/202" }
    ]
  },

  /* ---------- KITOBLAR / KİTAPLAR ----------
     image: "images/kitap.jpg" gibi gerçek kapak eklenebilir. Boşsa otomatik örnek kapak çizilir.
     flat: true — kapak düz bir görselse (kitabın fotoğrafı değilse) sırt kıvrımı ve sayfa kenarı eklenir. */
  /* download: the whole book as a file; source: the title piece on another site, used only while there is no download.
     The "read" link comes from archive.js for books whose text is on this site. */
  books: [
    {
      id: "bu-kunlar", year: "2016", label: "2011–2013", featured: true, image: "images/covers/bu-kunlar.jpg", color: "#1c3a63",
      title: "Bu kunlar",
      sub: { uz: "", tr: "Bu Günler", en: "These Days", ru: "Эти дни" },
      genre: { uz: "Röman", tr: "Roman", en: "Novel", ru: "Роман" },
      desc: {
        uz: "Bir inson, bir xalq va bir mamlakat qismati haqida hujjatli siyosiy-ijtimoiy röman.\n2016-yili Istanbulda çop etilgan.",
        tr: "Bir insanın, bir halkın ve bir ülkenin kaderi üzerine belgesel nitelikte siyasi-toplumsal bir roman.\n2016'da İstanbul'da yayımlandı.",
        en: "A documentary political and social novel about the fate of one person, one people and one country.\nPublished in Istanbul in 2016.",
        ru: "Документальный социально-политический роман о судьбе одного человека, одного народа и одной страны.\nИздан в Стамбуле в 2016 году."
      },
      download: "https://t.me/nurulloh_muhammad_raufxon/256"
    },
    {
      id: "besh-kun", year: "", image: "images/covers/besh-kun.jpg", flat: true, color: "#3d4a2a",
      title: "Beş kun",
      sub: { uz: "", tr: "Beş Gün", en: "Five Days", ru: "Пять дней" },
      genre: { uz: "Kitob", tr: "Kitap", en: "Book", ru: "Книга" },
      desc: { uz: "Muallifning Telegram kanali orqali tarqatilayotgan kitobi. Annotatsiya keyinroq qöşiladi.", tr: "Yazarın Telegram kanalı üzerinden paylaşılan kitabı. Tanıtım yazısı daha sonra eklenecek.", en: "A book the author shares through his Telegram channel. A description will be added later.", ru: "Книга, которую автор распространяет через свой Telegram-канал. Аннотация будет добавлена позже." },
      download: "https://disk.yandex.com.tr/i/xNbcZSdGePd65A"
    },
    {
      id: "etakdagi-kulba", year: "2014", image: "images/covers/etakdagi-kulba.jpg", color: "#4a2f5e",
      title: "Etakdagi kulba",
      sub: { uz: "", tr: "Etekteki Kulübe", en: "The Hut at the Foothills", ru: "Хижина у подножия" },
      genre: { uz: "Hikoyalar töplami", tr: "Öykü derlemesi", en: "Story collection", ru: "Сборник рассказов" },
      desc: { uz: "2014-yilda „Akademnaşr“ naşriyotida çop etilgan hikoyalar töplami. Turk tilida Şirzad Atamurad tarjimasida „Kuytudaki Kulübe“ nomi bilan naşr etilgan.", tr: "2014'te Akademnashr yayınevinden çıkan öykü derlemesi. Şirzad Atamurad çevirisiyle «Kuytudaki Kulübe» adıyla Türkçe de yayımlandı.", en: "A collection of stories published by Akademnashr in 2014. It has appeared in Turkish as Kuytudaki Kulübe, translated by Şirzad Atamurad.", ru: "Сборник рассказов, изданный «Akademnashr» в 2014 году. На турецком вышел под названием «Kuytudaki Kulübe» в переводе Ширзада Атамурада." },
      source: "https://www.ziyouz.com/portal-haqida/xarita/uzbek-nasri/nurulloh-muhammad-raufxon-1955/nurulloh-muhammad-raufxon-etakdagi-kulba-hikoya"
    },
    {
      id: "shu-yerlik-kishi", year: "1988", image: "images/archive/shu-yerlik-kishi-muqova.jpg", flat: true, color: "#25524a",
      title: "Şu yerlik kişi",
      sub: { uz: "", tr: "Buralı Bir Adam", en: "A Man from These Parts", ru: "Здешний человек" },
      genre: { uz: "Qissa va hikoyalar", tr: "Uzun öykü ve öyküler", en: "Novellas and stories", ru: "Повести и рассказы" },
      desc: { uz: "Muallifning ikkinçi kitobi (Nurullo Otaxonov nomi bilan çiqqan). Unga nom bergan „Şu yerlik kişi“ qissasini şu saytda töliq öqiş mumkin.", tr: "Yazarın Nurullo Otaxonov adıyla çıkan ikinci kitabı. Kitaba adını veren «Şu yerlik kişi» uzun öyküsünün tamamı bu sitede okunabilir (Özbekçe).", en: "The author's second book, published under the name Nurullo Otaxonov. Its title novella, Şu yerlik kişi, can be read in full on this site (in Uzbek).", ru: "Вторая книга автора, вышедшая под именем Нурулло Отахонов. Заглавную повесть «Şu yerlik kişi» можно целиком прочитать на этом сайте (на узбекском)." },
      source: "https://www.ziyouz.com/portal-haqida/xarita/uzbek-nasri/nurulloh-muhammad-raufxon-1955/nurulloh-muhammad-raufxon-shu-yerlik-kishi-qissa"
    },
    {
      id: "dunyo-keng", year: "1986", image: "", color: "#6b3a26",
      title: "Dunyo keng",
      sub: { uz: "", tr: "Dünya Geniş", en: "The World Is Wide", ru: "Мир широк" },
      genre: { uz: "Hikoyalar", tr: "Öyküler", en: "Short stories", ru: "Рассказы" },
      desc: { uz: "Muallifning ilk mustaqil kitobi. Unga nom bergan „Dunyo keng“ hikoyasini şu saytda öqiş mumkin.", tr: "Yazarın ilk kendi kitabı. Kitaba adını veren «Dunyo keng» öyküsü bu sitede okunabilir (Özbekçe).", en: "The author's first solo book. Its title story, Dunyo keng, can be read on this site (in Uzbek).", ru: "Первая самостоятельная книга автора. Заглавный рассказ «Dunyo keng» можно прочитать на этом сайте (на узбекском)." },
      source: "https://www.ziyouz.com/portal-haqida/xarita/uzbek-nasri/nurulloh-muhammad-raufxon-1955/nurulloh-muhammad-raufxon-dunyo-keng-hikoya"
    },
    {
      id: "yol-boshida", year: "1984", image: "", color: "#2f3e57",
      title: "Yöl boşida",
      sub: { uz: "", tr: "Yolun Başında", en: "At the Start of the Road", ru: "В начале пути" },
      genre: { uz: "Töplam (hammualliflikda)", tr: "Derleme (ortak yazarlı)", en: "Collection (co-authored)", ru: "Сборник (в соавторстве)" },
      desc: { uz: "Muallifning ilk hikoyalari boşqa yoş yozuvçilar bilan birga çop etilgan töplam.", tr: "Yazarın ilk öykülerinin başka genç yazarlarla birlikte yayımlandığı derleme.", en: "A collection in which the author's first stories appeared alongside other young writers.", ru: "Сборник, в котором первые рассказы автора вышли вместе с произведениями других молодых писателей." }
    }
  ],

  /* ---------- HIKOYALAR / ÖYKÜLER (ziyouz.uz) ---------- */
  stories: [
    { title: "Oq bino oqşomlari", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurulloh-muhammad-raufxon-oq-bino-oqshomlari-hikoya/" },
    { title: "Qiyomat", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurulloh-muhammad-raufhon-qiyomat-hikoya/" },
    { title: "Etakdagi kulba", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurulloh-muhammad-raufxon-etakdagi-kulba-hikoya/" },
    { title: "Şu yerlik kişi", g: "q", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-shu-erlik-ki/" },
    { title: "Dunyo keng", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-dunyo-keng/" },
    { title: "Çilla", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-chilla-iko/" },
    { title: "Uy", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-uj-ikoya/" },
    { title: "Közgu", g: "h", url: "https://ziyouz.uz/ozbek-nasri/nurulloh-muhammad-raufxon/nurullo-mu-ammad-raufhon-kuzgu-iko/" },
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
      by: { uz: "Ahmad Lutfiy Qozonçi · turk tilidan", tr: "Ahmet Lütfi Kazancı, «Saadet Devrinden» · Türkçeden", en: "Ahmet Lütfi Kazancı, Saadet Devrinden · from Turkish", ru: "Ахмед Лютфи Казанджи, «Saadet Devrinden» · с турецкого" },
      note: { uz: "Avval „Şarq yulduzi“ jurnalida töliq çop etilgan, keyin kitob holida 8 marta qayta naşr qilingan.", tr: "Önce «Sharq yulduzi» dergisinde tam olarak yayımlandı, ardından kitap olarak 8 kez yeniden basıldı.", en: "First published in full in Sharq yulduzi magazine, then reprinted eight times as a book.", ru: "Сначала полностью опубликован в журнале «Sharq yulduzi», затем восемь раз переиздавался отдельной книгой." }
    },
    {
      title: "Toroziy toşbaqasi",
      by: { uz: "Temur Pölatov · röman, rus tilidan", tr: "Timur Pulatov, «Çerepaha Tarazi» · roman, Rusçadan", en: "Timur Pulatov, Cherepakha Tarazi · novel, from Russian", ru: "Тимур Пулатов, «Черепаха Тарази» · роман, с русского" },
      note: null
    },
    {
      title: "Şinavanda",
      by: { uz: "Temur Pölatov · qissa, rus tilidan", tr: "Timur Pulatov, «Zavsegdatay» · uzun öykü, Rusçadan", en: "Timur Pulatov, Zavsegdatay · novella, from Russian", ru: "Тимур Пулатов, «Завсегдатай» · повесть, с русского" },
      note: null
    }
  ],

  screenplays: [
    {
      title: "Oq bino oqşomlari",
      by: { uz: "Badiiy film senariysi, muallifning öz hikoyasi asosida", tr: "Yazarın kendi öyküsünden uyarlanan sinema filmi senaryosu", en: "Feature film screenplay, based on the author's own story", ru: "Сценарий художественного фильма по собственному рассказу автора" },
      note: { uz: "Hikoya „Yilning eng yaxşi hikoyasi“ deb topilgan va 2019-yilda Veli Savaş Yelok tarjimasida turk tilida çop etilgan.", tr: "Öykü «Yılın en iyi öyküsü» seçildi ve 2019'da Veli Savaş Yelok çevirisiyle Türkçe yayımlandı.", en: "The story was named story of the year and appeared in Turkish in 2019, translated by Veli Savaş Yelok.", ru: "Рассказ признан лучшим рассказом года и в 2019 году вышел на турецком в переводе Вели Саваша Йелока." }
    },
    {
      title: "Layli va Majnun",
      by: { uz: "Alişer Navoiy dostoni asosida, ikki qismli badiiy film", tr: "Ali Şîr Nevâî'nin mesnevisinden, iki bölümlük sinema filmi", en: "Two-part feature film based on Alisher Navoi's poem", ru: "Двухсерийный художественный фильм по поэме Алишера Навои" },
      note: { uz: "1991-yilda kinoqissa sifatida „Şarq yulduzi“ jurnalida çop etilgan.", tr: "1991'de film öyküsü olarak «Sharq yulduzi» dergisinde yayımlandı.", en: "Published as a film story in Sharq yulduzi magazine in 1991.", ru: "В 1991 году опубликован как киноповесть в журнале «Sharq yulduzi»." }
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
      title: { uz: "Şoirni taniş yölida", tr: "Şairi tanıma yolunda", en: "On the way to knowing a poet", ru: "На пути к познанию поэта" },
      excerpt: { uz: "Şoir Sulaymon Rahmon ijodi haqida 2015-yilda yozilgan maqola.", tr: "Şair Sulaymon Rahmon'un şiiri üzerine 2015'te yazılmış bir deneme.", en: "An essay on the poetry of Sulaymon Rahmon, written in 2015.", ru: "Статья о творчестве поэта Сулаймона Рахмона, написанная в 2015 году." }
    },
    {
      id: "ziyoli", date: "2019-03-15", src: "kh-davron.uz",
      url: "https://kh-davron.uz/yangiliklar/muborak-kin/erkin-azam-nurulloh-muhammad-raufxon.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Ziyoli", tr: "Aydın", en: "The intellectual", ru: "Интеллигент" },
      excerpt: { uz: "Ustozi, yozuvçi Erkin Aʼzam haqida. Erkin Aʼzamning „Yoniq deraza“ maqolasi bilan birga çop etilgan.", tr: "Hocası, yazar Erkin Aʼzam üzerine. Erkin Aʼzam'ın «Yoniq deraza» yazısıyla birlikte yayımlandı.", en: "On his mentor, the writer Erkin Aʼzam. Published together with Erkin Aʼzam's piece Yoniq deraza.", ru: "О наставнике, писателе Эркине Аъзаме. Опубликовано вместе со статьёй Эркина Аъзама «Yoniq deraza»." }
    },
    {
      id: "samimiyat", date: "2016-01-14", src: "„Bekajon“ gazetasi · kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-samimiyat-muallif-yuragi-bilan-asari-yuragi-bir-xil-tepishidir.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Samimiyat — muallif yuragi bilan asari yuragi bir xil tepişidir", tr: "Samimiyet, yazarın yüreğiyle eserinin yüreğinin aynı atmasıdır", en: "Sincerity is when the author's heart and the book's heart beat as one", ru: "Искренность — когда сердце автора и сердце книги бьются в унисон" },
      excerpt: { uz: "Umid Ali bilan suhbat: asarni nima yaşovçan qiladi, mutolaa odatlari, bolalikdagi kitoblar va qayta-qayta yoziş haqida.", tr: "Umid Ali ile söyleşi: bir eseri ne yaşatır, okuma alışkanlıkları, çocukluk kitapları ve yeniden yeniden yazmak üzerine.", en: "A conversation with Umid Ali on what makes a book last, reading habits, childhood books and rewriting.", ru: "Беседа с Умидом Али о том, что делает книгу долговечной, о чтении, книгах детства и многократном переписывании." }
    },
    {
      id: "kongildagi-gaplar", date: "2015-12-06", src: "kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-hamza.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Köngildagi gaplar", tr: "Gönüldeki sözler", en: "Words from the heart", ru: "Слова от сердца" },
      excerpt: { uz: "Hamza Hakimzoda Niyoziy şeʼrlari haqida mulohazalar.", tr: "Hamza Hakimzoda Niyoziy'nin şiirleri üzerine düşünceler.", en: "Reflections on the poems of Hamza Hakimzoda Niyoziy.", ru: "Размышления о стихах Хамзы Хакимзаде Ниязи." }
    },
    {
      id: "til-millatning-ozagi", date: "2015-10-15", src: "„Şarq yulduzi“ · kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulloh-muhammad-raufxon-til-millatning-ozagi.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Til millatning özagi", tr: "Dil milletin özüdür", en: "Language is the core of a nation", ru: "Язык — стержень нации" },
      excerpt: { uz: "„Şarq yulduzi“ jurnali savollariga javoblar: til, adabiyot va milliy özlik haqida.", tr: "«Sharq yulduzi» dergisinin sorularına cevaplar: dil, edebiyat ve millî kimlik üzerine.", en: "Answers to Sharq yulduzi magazine's questions on language, literature and national identity.", ru: "Ответы на вопросы журнала «Sharq yulduzi» о языке, литературе и национальной идентичности." }
    },
    {
      id: "ustoz", date: "2015-08-09", src: "kh-davron.uz",
      url: "https://kh-davron.uz/yangiliklar/muborak-kin/nurulloh-muhammad-raufxon-ustoz-murtazo-qarshiboy-haqiqiy-boysun.html",
      cat: { uz: "Maqola", tr: "Deneme", en: "Essay", ru: "Статья" },
      title: { uz: "Ustoz", tr: "Hoca", en: "The teacher", ru: "Учитель" },
      excerpt: { uz: "Erkin Aʼzam tavalludiga bağişlangan xotira-maqola. Murtazo Qarşiboyning „Haqiqiy Boysun“ maqolasi bilan birga.", tr: "Erkin Aʼzam'ın doğum gününe adanmış anı yazısı. Murtazo Qarshiboy'un «Haqiqiy Boysun» yazısıyla birlikte.", en: "A memoir piece for Erkin Aʼzam's birthday, published with Murtazo Qarshiboy's Haqiqiy Boysun.", ru: "Очерк-воспоминание ко дню рождения Эркина Аъзама, вместе со статьёй Муртазо Каршибоя «Haqiqiy Boysun»." }
    },
    {
      id: "adabiyot-axloqi", date: "2015", src: "„Şarq yulduzi“, 2015, 3-son · ziyouz.uz",
      url: "https://ziyouz.uz/suhbatlar/nurulloh-muhammad-raufhon-adabiyot-ahloqi-mezon-2015/",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Adabiyot axloqi — mezon", tr: "Ölçü, edebiyatın ahlakıdır", en: "The ethics of literature is the measure", ru: "Мерило — нравственность литературы" },
      excerpt: { uz: "Adabiyot tarbiyaçi ekani, asarning qiymati muallifning eʼtiqodi va xulqiga boğliqligi haqida.", tr: "Edebiyatın eğitici olduğu ve bir eserin değerinin yazarın inancına ve ahlakına bağlı olduğu üzerine.", en: "On literature as an educator, and on how a work's worth depends on the author's faith and conduct.", ru: "О литературе как воспитателе и о том, что ценность произведения зависит от веры и поведения автора." }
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
      title: { uz: "Adabiyot qadim özanlarga qaytadi", tr: "Edebiyat eski yataklarına dönecek", en: "Literature will return to its ancient channels", ru: "Литература вернётся в древнее русло" },
      excerpt: { uz: "Sirojiddin Ibrohim bilan suhbat: Surxondaryodagi öqituvçilik yillari, ilk hikoya va adabiyot — özini va Yaratganni taniş yöli.", tr: "Sirojiddin Ibrohim ile söyleşi: Surhanderya'daki öğretmenlik yılları, ilk öykü ve kendini ve Yaradan'ı tanıma yolu olarak edebiyat.", en: "A conversation with Sirojiddin Ibrohim on his teaching years in Surkhandarya, his first story, and literature as a way to know oneself and the Creator.", ru: "Беседа с Сироджиддином Иброхимом: годы учительства в Сурхандарье, первый рассказ и литература как путь к познанию себя и Создателя." }
    },
    {
      id: "kitob-haqida-10-savol", date: "2011", src: "„Gulxan“ jurnali, 2011, 4-son · kh-davron.uz",
      url: "https://kh-davron.uz/kutubxona/uzbek/nurulluh-muhammad-raufxon-kitob-haqida-10-savolga-10-javob.html",
      cat: { uz: "Suhbat", tr: "Söyleşi", en: "Interview", ru: "Интервью" },
      title: { uz: "Kitob haqida 10 savolga 10 javob", tr: "Kitap üzerine 10 soruya 10 cevap", en: "Ten answers to ten questions about books", ru: "10 ответов на 10 вопросов о книге" },
      excerpt: { uz: "Mutolaa, kitob madaniyati va tavsiya etiladigan asarlar haqida: „Masnaviy“, „Mantiq ut-tayr“, Rauf Parfi va Şavkat Rahmon şeʼrlari.", tr: "Okuma, kitap kültürü ve önerdiği eserler üzerine: Mesnevî, Mantıku't-Tayr, Rauf Parfi ve Şevket Rahman'ın şiirleri.", en: "On reading, book culture and the works he recommends: the Masnavi, The Conference of the Birds, and the poetry of Rauf Parfi and Shavkat Rahmon.", ru: "О чтении, книжной культуре и рекомендуемых книгах: «Маснави», «Беседа птиц», стихи Рауфа Парфи и Шавката Рахмона." }
    }
  ],

  /* ---------- MEDIA ---------- */
  videos: [
    { yt: "XJfzpR_49_I", date: "2024-07-22", ch: "Nurulloh Muhammad Raufxon", title: "Diniy taʼlimsiz tarbiya yöq! 16-qism",
      note: { uz: "„Bu kunlar“ asari asosidagi suhbatlar turkumidan.", tr: "«Bu kunlar»a dayanan söyleşi dizisinden.", en: "From the series of talks based on Bu kunlar.", ru: "Из цикла бесед по книге «Bu kunlar»." } },
    { yt: "fC0ikOYtNOc", date: "2022-01-17", ch: "Karimberdi Töramurod", title: "Ustoz Nurulloh Muhammad Raufxon bilan suhbat",
      note: { uz: "Jasorat va qörqoqlik haqida suhbat.", tr: "Cesaret ve korkaklık üzerine söyleşi.", en: "A conversation about courage and cowardice.", ru: "Беседа о смелости и трусости." } },
    { yt: "BCedAJSHU7I", date: "2022-01-15", ch: "Amerika Ovozi", title: "Vaşington çoyxonasi: din, davlat, ötmiş va bugun haqida",
      note: { uz: "„Bu kunlar“ asari, Özbekistonning ötmişi va bugungi kuni haqida.", tr: "«Bu kunlar», Özbekistan'ın dünü ve bugünü üzerine.", en: "On Bu kunlar and Uzbekistan's past and present.", ru: "О книге «Bu kunlar», прошлом и настоящем Узбекистана." } },
    { yt: "_SZFQgcuEYM", date: "2019-08-08", ch: "Registon TV", title: "Intervyu: „Turkiya Özbekistonni dinning markazi deb biladi“",
      note: { uz: "Turkiya va Özbekiston aloqalari, taʼlim tizimi va xorijdagi özbeklar hayoti haqida.", tr: "Türkiye–Özbekistan ilişkileri, eğitim sistemi ve yurt dışındaki Özbekler üzerine.", en: "On Turkey–Uzbekistan ties, the education system and Uzbeks abroad.", ru: "О турецко-узбекских связях, системе образования и жизни узбеков за рубежом." } },
    { yt: "WdUD5kwcswU", date: "2018-11-02", ch: "Registon TV", title: "Tilning yöqolişi — eng katta fojia",
      note: { uz: "Özbek tilining bugungi muammolari haqida.", tr: "Özbek dilinin bugünkü sorunları üzerine.", en: "On the problems facing the Uzbek language today.", ru: "О сегодняшних проблемах узбекского языка." } },
    { yt: "OoaT4D_ouc8", date: "2017-12-17", ch: "Bu kunlar", title: "Bu kunlar — 7. Muxolifat",
      note: { uz: "„Bu kunlar“ asarining audio-video talqini.", tr: "«Bu kunlar»ın sesli-görüntülü okuması.", en: "Audio-visual reading of Bu kunlar.", ru: "Аудиовизуальное чтение «Bu kunlar»." } },
    { yt: "Sfcnx_YCiKg", date: "2017-12-17", ch: "Bu kunlar", title: "Bu kunlar — 8. Demokratiya nima?",
      note: { uz: "„Bu kunlar“ asarining audio-video talqini.", tr: "«Bu kunlar»ın sesli-görüntülü okuması.", en: "Audio-visual reading of Bu kunlar.", ru: "Аудиовизуальное чтение «Bu kunlar»." } },
    { yt: "SRWZYqrVO7Q", date: "2017-12-17", ch: "Bu kunlar", title: "Bu kunlar — 9. Men tuşunmagan işlar (1-qism)",
      note: { uz: "„Bu kunlar“ asarining audio-video talqini.", tr: "«Bu kunlar»ın sesli-görüntülü okuması.", en: "Audio-visual reading of Bu kunlar.", ru: "Аудиовизуальное чтение «Bu kunlar»." } }
  ],
  audios: [
    /* a recording without `mp3` is shown as "coming soon"; give it an mp3 address and it plays */
    /* g: talk = muallif suhbatlari · about = muallif haqida · book = asarlari audio · tr = tarjimalari audio */
    { g: "talk", date: "2016-05-06", ch: "Ozodlik radiosi · „Qurultoy“", title: "Özbek yozuvçisi „Bu kunlar“ni kitob qildi",
      mp3: "https://rfe-audio.rferl.org/uz/2016/05/06/f4f61393-3da9-44b7-9516-ba05a725851d.mp3",
      url: "https://www.ozodlik.org/a/qurultoy-bu-kunlar-kitobi-20-yillik-tarix/27719523.html",
      note: { uz: "Muallif Turkiyadagi kitob körgazmasi kunlarida „Bu kunlar“ kitobi haqida öquvçilar bilan suhbatlaşdi.", tr: "Yazar, Türkiye'deki kitap fuarı günlerinde «Bu kunlar» kitabını dinleyicilerle konuştu.", en: "During a book fair in Turkey, the author talked with listeners about Bu kunlar.", ru: "Во время книжной ярмарки в Турции автор рассказал слушателям о книге «Bu kunlar»." } },
    { g: "talk", date: "2016-05-06", ch: "BBC Özbek", title: "„Bu kunlar“ haqida suhbat",
      url: "https://www.youtube.com/watch?v=EZvmsc4ZX_M", via: "YouTube",
      note: { uz: "BBC özbek xizmati muxbiri bilan „Bu kunlar“ kitobi haqida suhbat (38 daqiqa).", tr: "BBC Özbek muhabiriyle «Bu kunlar» üzerine söyleşi (38 dk.).", en: "Interview with a BBC Uzbek reporter about Bu kunlar (38 min).", ru: "Беседа с корреспондентом BBC Uzbek о книге «Bu kunlar» (38 мин)." } },
    { g: "talk", date: "2016-05-16", ch: "Ozodlik radiosi", title: "Nurulloh Muhammad Raufxon bilan suhbat",
      mp3: "https://rfe-audio.rferl.org/uz/2016/05/16/7754940d-ed5b-4a48-bb4f-8776799656e8.mp3",
      url: "https://www.ozodlik.org/a/27739060.html" },
    { g: "talk", date: "2016-08-02", ch: "Ozodlik radiosi", title: "Nurilla Otaxonov bilan suhbat",
      mp3: "https://rfe-audio.rferl.org/uz/2016/08/02/a9aab9e2-d207-4428-accd-39ae0a0932c7.mp3",
      url: "https://www.ozodlik.org/a/27896104.html" },
    { g: "talk", date: "2018-02-12", ch: "Amerika Ovozi", title: "Muhojirotdagilarga munosabat özgarişi kerak",
      mp3: "https://voa-audio.voanews.eu/vuz/2018/02/12/4dfb1e6f-fd0a-46de-8254-d374291f8dc7_hq.mp3",
      url: "https://www.youtube.com/watch?v=JfD-lN92PL8",
      note: { uz: "Xorijdagi özbeklarga munosabat haqida intervyu.", tr: "Yurt dışındaki Özbeklere yaklaşım üzerine söyleşi.", en: "Interview on attitudes towards Uzbeks living abroad.", ru: "Интервью об отношении к узбекам, живущим за рубежом." } },
    { g: "talk", date: "2018-08-23", ch: "Ozodlik radiosi", title: "Yozuvçi Nurilla Otaxonov bilan suhbat",
      mp3: "https://rfe-audio.rferl.org/uz/2018/08/23/bd638be3-16f3-4e01-a3fc-bc8a6ce35922.mp3",
      url: "https://www.ozodlik.org/a/29449702.html" },
    { g: "talk", date: "2019-06-20", ch: "Ozodlik radiosi", title: "Nurulloh Muhammadxon Raufxon bilan suhbat",
      mp3: "https://rfe-audio.rferl.org/uz/2019/06/20/8c1d26c3-3587-4604-b18e-498e6b6d232c.mp3",
      url: "https://www.ozodlik.org/a/30010663.html" },
    { g: "talk", date: "2021-03-21", ch: "Telegram", title: "Jonli suhbat: ona tilimizni asraş haqida",
      url: "https://t.me/nurulloh_muhammad_raufxon/146", via: "Telegram",
      note: { uz: "Çetdan kirgan sözlar, özbekona talaffuz, yöqolib borayotgan sözlarni asraş yöllari; savol-javoblar.", tr: "Yabancı kelimeler, Özbekçe telaffuz, kaybolan kelimeleri koruma yolları; soru-cevap.", en: "Loanwords, Uzbek pronunciation, saving disappearing words; Q&A.", ru: "Заимствования, узбекское произношение, сохранение исчезающих слов; вопросы и ответы." } },
    { g: "talk", date: "2021-04-03", ch: "Telegram · „Tarix omonatdir“", title: "Millat va davlatning şakllanişida ziyolilarning roli",
      url: "https://t.me/nurulloh_muhammad_raufxon/163", via: "Telegram" },
    { g: "talk", date: "2023-07-11", ch: "Ozodlik radiosi · OzodNazar", title: "Oşkora saylov qissasi. Yozuvçi Nurulloh Muhammad Raufxon bilan suhbat",
      url: "https://www.ozodlik.org/a/32497519.html", via: "Ozodlik" },

    { g: "about", date: "2019-05-14", ch: "Amerika Ovozi", title: "Özbekistonda endi Til kengaşi bor",
      mp3: "https://voa-audio.voanews.eu/vuz/2019/05/14/8191430c-2af2-4415-b1d6-2f20816abccd_hq.mp3",
      url: "https://www.amerikaovozi.com/a/4916788.html",
      note: { uz: "Muallif ham aʼzo bölgan jamoatçilik Til kengaşi haqida radio lavha.", tr: "Yazarın da üyesi olduğu gönüllü Dil Kurulu üzerine radyo haberi.", en: "Radio report on the public Language Council, of which the author is a member.", ru: "Радиосюжет об общественном Совете по языку, в который входит и автор." } },

    { g: "book", date: "2018-02-22", ch: "Telegram", title: "„Bu kunlar“ — audio turkum (20 qism)",
      url: "https://t.me/nurulloh_muhammad_raufxon/68", via: "Telegram",
      note: { uz: "Kitobning audio talqini: Kiriş va 1–8-köçatlar. 2018-yil 22-fevral – 3-mart.", tr: "Kitabın sesli okuması: Giriş ve 1–8. bölümler. 22 Şubat – 3 Mart 2018.", en: "Audio reading of the book: introduction and chapters 1–8, 22 Feb – 3 Mar 2018.", ru: "Аудиочтение книги: вступление и главы 1–8, 22 февраля – 3 марта 2018." } },
    { g: "book", date: "2026-10-07", ch: "Xurşid Davron kutubxonasi", title: "„Qiyomat“ hikoyasi — audio",
      url: "https://www.youtube.com/watch?v=biahfZDLZi8", via: "YouTube",
      note: { uz: "Mahmud Qoşğariy nomidagi xalqaro tanlovning Özbekiston bosqiçida 1-örinni olgan hikoya (1 soat 11 daqiqa).", tr: "Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci olan öykü (1 sa. 11 dk.).", en: "The story that won the Uzbekistan round of the Mahmud Kashgari International Competition (1 h 11 min).", ru: "Рассказ, победивший в узбекистанском этапе конкурса имени Махмуда Кашгари (1 ч 11 мин)." } },
    { g: "book", date: "2024-12-13", ch: "Audio Kitob", title: "„Qiyomat“ — audio kitob",
      url: "https://www.youtube.com/watch?v=fBC3zOxMxZQ", via: "YouTube" },
    { g: "book", date: "2022-08-15", ch: "Özbek tilida audio kitoblar", title: "„Qiyomat“ — audio kitob",
      url: "https://www.youtube.com/watch?v=D-4mTG6fKz4", via: "YouTube" },

    { g: "tr", date: "2023-03-23", ch: "Telegram · Sanjar Sadullayev ijrosida", title: "„Saodat asri qissalari“ — töliq audio (204 qism)",
      url: "https://t.me/nurulloh_muhammad_raufxon/572", via: "Telegram",
      note: { uz: "Muallif tarjimasidagi kitobning audio ijrosi, muallifning Telegram kanalida. 2023-yil 23-mart – 11-aprel.", tr: "Yazarın çevirisiyle kitabın sesli okuması, yazarın Telegram kanalında. 23 Mart – 11 Nisan 2023.", en: "Audio reading of the book in the author's translation, on his Telegram channel, 23 Mar – 11 Apr 2023.", ru: "Аудиочтение книги в переводе автора на его Telegram-канале, 23 марта – 11 апреля 2023." } },
    { g: "tr", date: "2022-03-24", ch: "YouTube · Sanjar Sadullayev ijrosida", title: "„Saodat asri qissalari“ — audio turkum",
      url: "https://www.youtube.com/watch?v=sCxhfAETWgA", via: "YouTube" },
    { g: "tr", date: "2026-02-17", ch: "Tasniym · Hadiça ijrosida", title: "„Saodat asri qissalari“ — 1-kitob, töliq audio",
      url: "https://www.youtube.com/watch?v=C7wYwaXEa1w", via: "YouTube" },
    { g: "tr", date: "2026-08-05", ch: "Tasniym · Hadiça ijrosida", title: "„Saodat asri qissalari“ — 2-kitob, töliq audio",
      url: "https://www.youtube.com/watch?v=CQF2YYWu-pc", via: "YouTube" },
    { g: "tr", date: "2022-04-17", ch: "FAQAT BIZDA", title: "„Saodat asri qissalari“ — 1-kitob, töliq audio",
      url: "https://www.youtube.com/watch?v=xmnmLtfn3EE", via: "YouTube" },
    { g: "tr", date: "2020-02-28", ch: "Baxtiyor Möminov", title: "„Saodat asri qissalari“ — audio turkum",
      url: "https://www.youtube.com/watch?v=GE6cefwVJdI", via: "YouTube" }
  ],

  /* ---------- TADBIRLAR / ETKİNLİKLER ----------
     Kelajakdagi tadbirlar „Yaqindagi“, oʻtganlari „Oʻtgan tadbirlar“ boʻlimida avtomatik chiqadi. */
  events: [
    { date: "2026-10-20", city: { uz: "Toşkent", tr: "Taşkent", en: "Tashkent", ru: "Ташкент" }, venue: { uz: "„Qamar“ kitoblar dökoni", tr: "«Qamar» kitapevi", en: "Qamar bookshop", ru: "Книжный магазин «Qamar»" }, title: { uz: "Kitobxonlar bilan uçraşuv: „Hozirgi özbek tili: yutuqlar va muammolar“", tr: "Okur buluşması: «Günümüz Özbek dili: başarılar ve sorunlar»", en: "Meeting with readers: “The Uzbek language today: achievements and problems”", ru: "Встреча с читателями: «Современный узбекский язык: достижения и проблемы»" } ,
      tg: "nurulloh_muhammad_raufxon/1739",
      thumbs: ["images/events/qamar-2026-1.jpg", "images/events/qamar-2026-2.jpg", "images/events/qamar-2026-3.jpg", "images/events/qamar-2026-4.jpg"],
      links: [{ url: "https://t.me/nurulloh_muhammad_raufxon/1739", label: { uz: "Barça suratlar Telegramda", tr: "Tüm fotoğraflar Telegram'da", en: "All photos on Telegram", ru: "Все фото в Telegram" } }] },
    { date: "2016-03-12", city: { uz: "Istanbul", tr: "İstanbul", en: "Istanbul", ru: "Стамбул" }, venue: { uz: "CNR kitob körgazmasi", tr: "CNR Kitap Fuarı", en: "CNR Book Fair", ru: "Книжная ярмарка CNR" }, title: { uz: "„Kuytudaki kulübe“ kitobining imzo kuni", tr: "«Kuytudaki Kulübe» imza günü", en: "Book signing for Kuytudaki Kulübe", ru: "Автограф-сессия книги «Kuytudaki Kulübe»" },
      text: { uz: "„Etakdagi kulba“ kitobining turkça tarjimasi „Kuytudaki kulübe“ körgazmada taqdim etildi va muallif kitobxonlarga dastxat yozib berdi.", tr: "«Etakdagi kulba»nın Türkçe çevirisi «Kuytudaki Kulübe» fuarda tanıtıldı, yazar okurlar için kitaplarını imzaladı.", en: "The Turkish translation of Etakdagi kulba, Kuytudaki Kulübe, was presented at the fair and the author signed copies for readers.", ru: "На ярмарке представили турецкий перевод «Etakdagi kulba» — «Kuytudaki Kulübe», автор подписывал книги читателям." },
      links: [{ url: "#article-imzo-kuni", label: { uz: "Muallifning „Imzo kuni“ yozuvi", tr: "Yazarın «Imzo kuni» notu (Özbekçe)", en: "The author's note “Imzo kuni” (Uzbek)", ru: "Заметка автора «Imzo kuni» (на узбекском)" } }, { url: "#article-1-fuar-kitob-korgazmasi", label: { uz: "„Fuar — kitob körgazmasi“", tr: "«Fuar — kitob körgazmasi» (Özbekçe)", en: "“Fuar — kitob körgazmasi” (Uzbek)", ru: "«Fuar — kitob körgazmasi» (на узбекском)" } }] }
  ],

  /* ---------- YANGILIKLAR / HABERLER (gerçek) ---------- */
  news: [
    { date: "2026-10-20", text: { uz: "„Qamar“ kitoblar dökonida kitobxonlar bilan uçraşuv bölib ötdi. Suhbat hozirgi özbek tilining yutuq va muammolari haqida böldi.", tr: "«Qamar» kitapevinde okurlarla buluşma yapıldı. Söyleşinin konusu günümüz Özbek dilinin başarıları ve sorunlarıydı.", en: "A meeting with readers took place at the Qamar bookshop, on the achievements and problems of the Uzbek language today.", ru: "В книжном магазине «Qamar» прошла встреча с читателями о достижениях и проблемах современного узбекского языка." } },
    { date: "2025-12-14", text: { uz: "Şoir Sulaymon Rahmon haqidagi „Şoirni taniş yölida“ maqolasi Xurşid Davron kutubxonasida eʼlon qilindi.", tr: "Şair Sulaymon Rahmon üzerine yazdığı «Shoirni tanish yoʻlida» denemesi Xurshid Davron kütüphanesinde yayımlandı.", en: "His essay on the poet Sulaymon Rahmon, Shoirni tanish yoʻlida, was published in the Khurshid Davron library.", ru: "В библиотеке Хуршида Даврона опубликована его статья о поэте Сулаймоне Рахмоне «Shoirni tanish yoʻlida»." } },
    { date: "2024-07-22", text: { uz: "YouTube sahifasida „Bu kunlar“ asari asosidagi turkum suhbatlar.", tr: "YouTube sayfasında «Bu kunlar» kitabına dayanan söyleşi dizisi.", en: "A series of talks based on Bu kunlar on his YouTube page.", ru: "Цикл бесед по книге «Bu kunlar» на YouTube." } },
    { date: "2019-09-01", text: { uz: "„Oq bino oqşomlari“ hikoyasi Turkiyada „Kardeş Kalemler“ jurnalining 153-sonida Veli Savaş Yelok tarjimasida çop etildi.", tr: "«Oq bino oqşomlari» öyküsü, Veli Savaş Yelok çevirisiyle «Ak Bina Akşamları» adıyla Kardeş Kalemler dergisinin 153. sayısında yayımlandı.", en: "The story Oq bino oqşomlari appeared in Turkish as Ak Bina Akşamları in issue 153 of Kardeş Kalemler, translated by Veli Savaş Yelok.", ru: "Рассказ «Oq bino oqşomlari» вышел на турецком языке в 153-м номере журнала Kardeş Kalemler в переводе Вели Саваша Йелока." } },
    { date: "2019-05-24", text: { uz: "„Qiyomat“ („Jarçi“) hikoyasi Mahmud Qoşğariy nomidagi xalqaro tanlovning Özbekiston bosqiçida 1-örinni egalladi.", tr: "«Qiyomat» («Jarchi») öyküsü, Kaşgarlı Mahmud Uluslararası Yarışması'nın Özbekistan aşamasında birinci oldu.", en: "The story Qiyomat (Jarchi) took first place in the Uzbekistan round of the Mahmud Kashgari International Competition.", ru: "Рассказ «Qiyomat» («Jarchi») занял первое место в узбекистанском этапе международного конкурса имени Махмуда Кашгари." } },
    { date: "2019-03-15", text: { uz: "Erkin Aʼzam „Yoniq deraza“ maqolasida muallif haqida yozdi.", tr: "Erkin Aʼzam «Yoniq deraza» yazısında yazar hakkında yazdı.", en: "Erkin Aʼzam wrote about the author in his piece Yoniq deraza.", ru: "Эркин Аъзам написал об авторе в статье «Yoniq deraza»." } },
    { date: "2015-03-23", text: { uz: "Dono Bekçanovaning „Etakdagi kulba“ kitobi haqidagi „Etakdagi kulba şukuhi“ taqrizi çop etildi.", tr: "Dono Bekchanova'nın «Etakdagi kulba» üzerine yazdığı eleştiri yazısı yayımlandı.", en: "Dono Bekchanova published a review of Etakdagi kulba.", ru: "Опубликована рецензия Доно Бекчановой на книгу «Etakdagi kulba»." } },
    { date: "2014-11-11", text: { uz: "„Akademnaşr“ naşriyotida „Etakdagi kulba“ töplami çiqdi.", tr: "«Etakdagi kulba» derlemesi Akademnashr yayınevinden çıktı.", en: "The collection Etakdagi kulba was published by Akademnashr.", ru: "В издательстве «Akademnashr» вышел сборник «Etakdagi kulba»." } }
  ]
};
