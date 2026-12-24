/* The script of the "NMR sayt" table in the Kitobdor Drive (Kengaytmalar → Apps Script).
   It ties the folders to the rows of the table, so that the admin only works with folders and forms:
   a new folder or document gets a row, its files are written into the row, a deleted one leaves the site,
   and the Uzbek text is translated into Turkish, English and Russian. The site then reads the table (tools/drive/sync.py).
   Set up once: run `ornatish`. Every message and name here is Uzbek because the admin sees it. */

var ILDIZ = "1yOMmPf1E9DKs-ALlLdFgAV-gea3M8FZS";
var HOLAT = "Holat", KORINSIN = "Saytda körinsin", KOD = "Kod (tegmang)", PAPKA = "Papka kodi (tegmang)";
var HA = "Ha", OCHGAN = "Öçirilgan", SAYTDA = "saytda", MALUMOT = "Maʼlumot", ARXIV = "NMR arxiv";
var TILLAR = ["tr", "en", "ru"];
var GDOC = "application/vnd.google-apps.document";
var NOMSIZ = /^(yangi (papka|jild)|new folder|untitled( folder| document)?|новая папка|без названия|adsız( klasör| doküman)?|yeni klasör|nomsiz.*|sarlavhasiz.*)( ?\(?\d+\)?)?$/i;
var VAQT = 4.5 * 60 * 1000;     // a run may last 6 minutes; the rest is left for the next one

/* [column, what to write, what it means, "sana" | "matn" | "tanlov" | ""] */
var MANBA = ["Manba havolasi", "Boşqa saytda çiqqan bölsa, öşa sahifaning havolasi", "", ""];
var QAYERDA = ["Qayerda çiqqan", "Sayt, gazeta yoki jurnal nomi", "", ""];
var BOLIMLAR = [
  { varaq: "Kitoblar", nom: "Nomi", fayllar: [["Muqova", "rasm"], ["Yuklab oliş fayli", "pdf"], ["Öqiş matni", "matn"]], bittasi: ["Nomi", "Tavsif"],
    maydon: [["Çiqqan sanasi", "Sana", "Kitob çop etilgan sana yoki yil. Masalan: 24.12.2026 yoki 2026", "sana"], ["Nomi", "Kitobning nomi", "", ""], ["Tavsif", "Kitob haqida bir-ikki gap", "", "matn"], ["Janr", "Janri", "Röman, qissa, hikoyalar töplami…", ""]] },
  { varaq: "Tadbirlar", nom: "Nomi", ichki: ["Rasmlar", "Videolar", "Audiolar"], bittasi: ["Nomi", "Matn"],
    fayllar: [["Suratlar", "rasm", true], ["Videolar", "video", true], ["Audiolar", "ovoz", true]],
    maydon: [["Sana", "Sana", "Tadbir bölgan yoki böladigan kun. Masalan: 24.12.2026", "sana"], ["Nomi", "Tadbirning nomi", "", ""], ["Matn", "Tadbir haqida", "Nima böldi, kim keldi", "matn"], ["Şahar", "Şahar", "", ""], ["Joyi", "Joyi", "Bino, kitob dökoni, körgazma…", ""], ["Havola", "Havola", "Boşqa sahifa bölsa, uning havolasi", ""]] },
  { varaq: "Videolar", nom: "Nomi", fayllar: [["Video fayl", "video"], ["Muqova", "rasm"]], bittasi: ["Nomi", "YouTube havolasi"],
    maydon: [["Sana", "Sana", "Video eʼlon qilingan kun. Masalan: 24.12.2026", "sana"], ["Nomi", "Videoning nomi", "", ""], ["YouTube havolasi", "YouTube havolasi", "YouTube’da bölsa", ""], ["Kanal", "Kanal", "Kim eʼlon qilgan", ""], ["Izoh", "Izoh", "Video nima haqida", "matn"]] },
  { varaq: "Audiolar", nom: "Nomi", fayllar: [["Audio fayl", "ovoz"]], bittasi: ["Nomi", "Izoh"], odatda: ["Bölim", "Muallif suhbatlari"],
    maydon: [["Sana", "Sana", "Suhbat yozib olingan yoki efirga çiqqan kun. Masalan: 24.12.2026", "sana"], ["Nomi", "Yozuvning nomi", "", ""], ["Bölim", "Bölim", "", "tanlov"], ["Manba", "Radio, kanal yoki dastur", "", ""], ["Izoh", "Izoh", "Yozuv nima haqida", "matn"]] },
  { varaq: "Maqolalar", nom: "Sarlavha", hujjat: "Matn", bittasi: ["Sarlavha"],
    maydon: [["Sana", "Sana", "Maqola birinçi marta çiqqan kun. Masalan: 24.12.2026", "sana"], ["Sarlavha", "Sarlavha", "", ""], ["Bölim", "Bölim", "", "tanlov"], ["Qisqaça", "Qisqaça", "Röyxatda körinadigan bir-ikki gap. Böş bölsa, matnning boşidan olinadi", "matn"], QAYERDA, MANBA] },
  { varaq: "Hikoyalar", nom: "Nomi", hujjat: "Matn", bittasi: ["Nomi"], odatda: ["Turi", "Hikoya"],
    maydon: [["Çiqqan sanasi", "Sana", "Birinçi marta çop etilgan sana yoki yil", "sana"], ["Nomi", "Hikoyaning nomi", "", ""], ["Turi", "Turi", "", "tanlov"], QAYERDA, MANBA] },
  { varaq: "U haqida", nom: "Sarlavha", hujjat: "Matn", bittasi: ["Sarlavha"],
    maydon: [["Sana", "Sana", "Maqola birinçi marta çiqqan kun. Masalan: 24.12.2026", "sana"], ["Sarlavha", "Sarlavha", "", ""], ["Kim yozgan", "Kim yozgan", "", ""], QAYERDA, MANBA] }
];
var YANGILIK = { varaq: "Yangiliklar", nom: "Matn", qator: true, bittasi: ["Matn"], maydon: [["Sana", "Sana", "Voqea bölgan kun. Masalan: 24.12.2026", "sana"], ["Matn", "Yangilik matni", "", "matn"]] };
var FORMALAR = {
  kitob: ["Yangi kitob", "Kitoblar"], tadbir: ["Yangi tadbir", "Tadbirlar"], video: ["Yangi video", "Videolar"], audio: ["Yangi audio", "Audiolar"],
  maqola: ["Yangi maqola", "Maqolalar"], hikoya: ["Yangi hikoya", "Hikoyalar"], yangilik: ["Yangilik", "Yangiliklar"], boshqa: ["Boşqa saytdan maqola", "U haqida"]
};

/* ---------- menu ---------- */
function onOpen() {
  var menu = SpreadsheetApp.getUi().createMenu("NMR sayt");
  ["kitob", "tadbir", "video", "audio", "maqola", "hikoya", "yangilik"].forEach(function (t) { menu.addItem(FORMALAR[t][0], t + "Forma"); });
  menu.addSeparator().addItem(FORMALAR.boshqa[0], "boshqaForma").addSeparator().addItem("Hozir yangilaş", "hozir").addItem("Birinçi sozlaş", "ornatish").addToUi();
}
function kitobForma() { forma("kitob"); }
function tadbirForma() { forma("tadbir"); }
function videoForma() { forma("video"); }
function audioForma() { forma("audio"); }
function maqolaForma() { forma("maqola"); }
function hikoyaForma() { forma("hikoya"); }
function yangilikForma() { forma("yangilik"); }
function boshqaForma() { forma("boshqa"); }

function hozir() {
  var xato = yangilash();
  SpreadsheetApp.getActive().toast(xato || "Tayyor. Özgarişlar 15–30 daqiqada saytda körinadi.", "NMR sayt", 8);
}

/* run once by the owner of the Drive */
function ornatish() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "yangilash") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("yangilash").timeBased().everyMinutes(10).create();
  arxiv();
  hozir();
}

/* a changed Uzbek text is translated again, unless only a few words were corrected */
function onEdit(e) {
  if (!e || !e.range || e.range.getNumRows() > 1 || e.range.getNumColumns() > 1 || e.range.getRow() < 2) return;
  var v = new Varaq(e.range.getSheet().getName()), bosh = v.boshlar[e.range.getColumn() - 1], r = e.range.getRow();
  if (!v.bor(bosh + " (tr)") || !e.value || v.ol(r, bosh) === "" || oxshash(e.oldValue || "", String(e.value))) return;
  tarjima(v, r, bosh, true);
}

/* ---------- the table ---------- */
function Varaq(nom) {
  this.sh = SpreadsheetApp.getActive().getSheetByName(nom);
  if (!this.sh) throw new Error("„" + nom + "“ varaği topilmadi");
  this.qatorlar = this.sh.getDataRange().getValues();
  this.boshlar = this.qatorlar[0].map(function (x) { return String(x).trim(); });
}
Varaq.prototype = {
  bor: function (bosh) { return this.boshlar.indexOf(bosh) >= 0; },
  ol: function (r, bosh) {
    var i = this.boshlar.indexOf(bosh), x = i < 0 || !this.qatorlar[r - 1] ? "" : this.qatorlar[r - 1][i];
    return x instanceof Date ? Utilities.formatDate(x, "Europe/Istanbul", "yyyy-MM-dd") : String(x === null || x === undefined ? "" : x).trim();
  },
  yoz: function (r, bosh, x) {
    var i = this.boshlar.indexOf(bosh);
    if (i < 0) throw new Error("„" + bosh + "“ ustuni topilmadi");
    x = String(x);
    this.sh.getRange(r, i + 1).setNumberFormat("@").setValue(/^[=+]/.test(x) ? "'" + x : x);
    this.qatorlar[r - 1][i] = x;
  },
  bosh: function (r) {
    var o = this;
    return this.boshlar.every(function (b) { return !b || b === HOLAT || b === KORINSIN || o.ol(r, b) === ""; });
  },
  yangi: function () {
    for (var r = 2; r <= this.qatorlar.length; r++) if (this.bosh(r)) break;
    if (r > this.qatorlar.length) {
      this.sh.insertRowAfter(r - 1);
      var n = this.boshlar.length;
      this.sh.getRange(r - 1, 1, 1, n).copyTo(this.sh.getRange(r, 1, 1, n));
      this.sh.getRange(r, 2, 1, n - 1).clearContent();
      this.qatorlar.push(this.boshlar.map(function () { return ""; }));
    }
    this.yoz(r, KORINSIN, HA);
    return r;
  },
  tanlov: function (bosh) {
    var q = this.sh.getRange(2, this.boshlar.indexOf(bosh) + 1).getDataValidation(), a = q && q.getCriteriaValues()[0];
    if (!a) return [];
    return (a.getValues ? a.getValues().map(function (x) { return x[0]; }) : a).filter(String);
  }
};

/* ---------- memory: what was seen in a folder last time ---------- */
var XOTIRA = null;
function xotira(id, yangi) {
  var p = PropertiesService.getDocumentProperties();
  XOTIRA = XOTIRA || p.getProperties();
  if (yangi) p.setProperty(id, XOTIRA[id] = JSON.stringify(yangi));
  return XOTIRA[id] ? JSON.parse(XOTIRA[id]) : null;
}

/* ---------- the run every 10 minutes ---------- */
function yangilash() {
  var qulf = LockService.getDocumentLock();
  if (!qulf.tryLock(5000)) return "Hozir yangilanyapti, bir daqiqadan keyin qarang.";
  var tugaydi = Date.now() + VAQT, xatolar = [];
  XOTIRA = null;
  try {
    BOLIMLAR.forEach(function (b) {
      try { bolim(b, tugaydi, xatolar); } catch (e) { xatolar.push(b.varaq + ": " + e.message); }
    });
    [kochir, albom].forEach(function (f) {
      try { if (Date.now() < tugaydi) f(); } catch (e) { xatolar.push(e.message); }
    });
  } finally { qulf.releaseLock(); }
  xatolar.forEach(function (x) { console.error(x); });
  return xatolar.length ? "Ayrim narsalar yangilanmadi: " + xatolar.slice(0, 3).join("; ") : "";
}

function hammasi(it) { var a = []; while (it.hasNext()) a.push(it.next()); return a; }
function kalit(s) { return String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim(); }
function yashirin(x) { return /^[_.~]/.test(x.getName()); }
function kengaytmasiz(s) { return s.replace(/\.(pdf|docx?|jpe?g|png|heic|webp|mp3|m4a|wav|ogg|mp4|mov|epub)$/i, ""); }
function papkaOl(ota, nom) { var it = ota.getFoldersByName(nom); return it.hasNext() ? it.next() : ota.createFolder(nom); }
function hujjatmi(f) { return f.getMimeType() === GDOC || /wordprocessingml|msword/.test(f.getMimeType()); }

function bolim(b, tugaydi, xatolar) {
  var v = new Varaq(b.varaq), ota = papkaOl(DriveApp.getFolderById(ILDIZ), b.varaq);
  var papkalar = hammasi(ota.getFolders()).filter(function (x) { return !yashirin(x); });
  hammasi(ota.getFiles()).forEach(function (f) {
    if (yashirin(f) || (b.hujjat && hujjatmi(f))) return void (b.hujjat && !yashirin(f) && papkalar.push(f));
    if (b.hujjat) return;
    // a file left beside the folders gets a folder of its own, shared by files of the same name
    var nom = kengaytmasiz(f.getName()), uy = papkalar.filter(function (p) { return kalit(p.getName()) === kalit(nom); })[0];
    if (!uy) papkalar.push(uy = ota.createFolder(nom));
    f.moveTo(uy);
  });
  papkalar.sort(function (x, y) { return x.getDateCreated() - y.getDateCreated(); });

  var bor = {}, qator = {};
  for (var r = 2; r <= v.qatorlar.length; r++) if (v.ol(r, PAPKA)) qator[v.ol(r, PAPKA)] = r;
  papkalar.forEach(function (x) { bor[x.getId()] = true; });
  Object.keys(qator).forEach(function (id) {
    var r = qator[id], k = v.ol(r, KORINSIN);
    if (!bor[id] && k !== OCHGAN) v.yoz(r, KORINSIN, OCHGAN);
    if (bor[id] && k === OCHGAN) v.yoz(r, KORINSIN, HA);
  });

  papkalar.forEach(function (x) {
    if (Date.now() > tugaydi) return;
    try {
      var id = x.getId(), eski = xotira(id), r = qator[id], yangi = false;
      if (!r && eski) return;       // its row was deleted on purpose
      if (!r) {
        r = qidir(v, b, x.getName());
        yangi = !r;
        if (yangi) {
          r = v.yangi();
          if (b.odatda) v.yoz(r, b.odatda[0], b.odatda[1]);
        }
        v.yoz(r, PAPKA, id);
      }
      ichi(b, v, r, x, eski, yangi);
    } catch (e) { xatolar.push(b.varaq + ", " + x.getName() + ": " + e.message); }
  });

  for (r = 2; r <= v.qatorlar.length && Date.now() < tugaydi; r++) {
    if (v.bosh(r) || v.ol(r, KORINSIN) === OCHGAN) continue;
    try {
      if (!v.ol(r, PAPKA)) joy(b, v, r, ota);
      if (b.varaq === "Videolar") youtube(v, r);
      if (!v.ol(r, KOD)) tarjimalar(v, r);
    } catch (e) { xatolar.push(b.varaq + ", " + r + "-qator: " + e.message); }
  }
}

/* the row of a folder that was made by hand: same title, no folder yet */
function qidir(v, b, nom) {
  for (var r = 2; r <= v.qatorlar.length; r++) if (!v.ol(r, PAPKA) && v.ol(r, b.nom) && kalit(v.ol(r, b.nom)) === kalit(kengaytmasiz(nom))) return r;
  return 0;
}

/* a row that has no folder or document yet gets one, ready for its files */
function joy(b, v, r, ota) {
  if (b.hujjat && v.ol(r, b.hujjat)) return;
  var nom = v.ol(r, b.nom);
  if (!nom) return;
  var x = b.hujjat ? hujjat(ota, nom, "") : ota.createFolder(nom);
  v.yoz(r, PAPKA, x.getId());
  (b.ichki || []).forEach(function (n) { x.createFolder(n); });
  xotira(x.getId(), { n: nom, f: {} });
}

function hujjat(ota, nom, matn) {
  var d = DocumentApp.create(nom), body = d.getBody();
  String(matn).split(/\n+/).forEach(function (p) { if (p.trim()) body.appendParagraph(p.trim()); });
  d.saveAndClose();
  var f = DriveApp.getFileById(d.getId());
  f.moveTo(ota);
  return f;
}

/* ---------- one folder or document ---------- */
function ichi(b, v, r, x, eski, yangi) {
  var h = eski || { f: {} }, oldin = JSON.stringify(h), nom = kengaytmasiz(x.getName());
  // the title follows the name of the folder until somebody writes another title
  if (!NOMSIZ.test(nom) && (v.ol(r, b.nom) === "" || (h.n && h.n !== nom && v.ol(r, b.nom) === h.n))) v.yoz(r, b.nom, nom);
  h.n = nom;
  if (b.hujjat && x.getMimeType) {
    yozFayl(v, r, b.hujjat, [x], h, false);
  } else {
    if (!eski) (b.ichki || []).forEach(function (n) { papkaOl(x, n); });
    var fayllar = ich(x, 0), anketa = fayllar.filter(function (f) { return kalit(f.getName()) === kalit(MALUMOT) && f.getMimeType() === GDOC; })[0];
    if (!anketa && yangi) {
      anketaYoz(b, v, r, x);
      if (b.hujjat) hujjat(x, "Matn", "");
    }
    if (anketa && h.j !== anketa.getLastUpdated().getTime()) {
      anketaOqi(b, v, r, anketa);
      h.j = anketa.getLastUpdated().getTime();
    }
    fayllar = fayllar.filter(function (f) { return f !== anketa; });
    (b.hujjat ? [[b.hujjat, "matn"]] : b.fayllar).forEach(function (c) {
      yozFayl(v, r, c[0], fayllar.filter(TUR[c[1]]), h, c[2]);
    });
  }
  if (JSON.stringify(h) !== oldin || !eski) xotira(x.getId(), h);
}

var TUR = {
  rasm: function (f) { return /^image\//.test(f.getMimeType()); },
  video: function (f) { return /^video\//.test(f.getMimeType()); },
  ovoz: function (f) { return /^audio\//.test(f.getMimeType()); },
  pdf: function (f) { return /pdf|epub/.test(f.getMimeType()); },
  matn: hujjatmi
};

function ich(papka, chuqur) {
  var a = hammasi(papka.getFiles()).filter(function (f) { return !yashirin(f); });
  a.sort(function (x, y) { return x.getName().localeCompare(y.getName(), "en", { numeric: true }); });
  if (chuqur < 2) hammasi(papka.getFolders()).forEach(function (p) { if (!yashirin(p)) a = a.concat(ich(p, chuqur + 1)); });
  return a;
}

function havola(f) {
  return (f.getMimeType() === GDOC ? "https://docs.google.com/document/d/" + f.getId() + "/edit" : "https://drive.google.com/file/d/" + f.getId() + "/view") + "?v=" + f.getLastUpdated().getTime();
}

/* writes the links of the files into a cell when they changed since the last run */
function yozFayl(v, r, bosh, fayllar, h, kop) {
  if (!kop && fayllar.length > 1) fayllar = fayllar.filter(function (f) { return /muqova|cover|kapak|облож/i.test(f.getName()); }).concat(fayllar).slice(0, 1);
  var katak = v.ol(r, bosh), belgi = fayllar.map(havola).join("\n"), birinchi = !(bosh in h.f);
  if (h.f[bosh] === imzo(belgi)) return;
  // what the site already shows stays as it is until its file is changed in Drive
  if (birinchi && (katak === SAYTDA || !belgi)) { h.f[bosh] = imzo(belgi); return; }
  if (belgi && h.b === belgi) return;
  if (fayllar.length && fayllar.every(bosmi)) { h.b = belgi; return; }      // an empty document isn't linked
  var eskilari = katak.split(/\s+/).filter(function (x) { return /^https?:/.test(x) && !/\/\/(drive|docs)\.google\.com\//.test(x); });
  if (belgi || !eskilari.length) v.yoz(r, bosh, (kop ? eskilari : []).concat(belgi ? [belgi] : []).join("\n"));
  h.f[bosh] = imzo(belgi);
}
function bosmi(f) {
  var body = f.getMimeType() === GDOC && DocumentApp.openById(f.getId()).getBody();
  return !!body && !body.getText().trim() && !body.getImages().length;
}
function imzo(s) {
  return s && Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, s)).slice(0, 12);
}

/* ---------- the form document in a folder that was opened by hand ---------- */
function anketaYoz(b, v, r, papka) {
  var d = DocumentApp.create(MALUMOT), body = d.getBody();
  body.appendParagraph("Öng tomondagi böş kataklarni töldiring. Sana şart. Undan taşqari kamida bittasi bölsin: nomi, matni yoki fayl (surat, PDF, ovoz, video). Qolganini böş qoldirsangiz böladi.");
  var t = body.appendTable(b.maydon.map(function (m) {
    var izoh = m[3] === "tanlov" ? "Bittasini yozing: " + v.tanlov(m[0]).join(", ") : m[2];
    return [m[1] + (m[3] === "sana" ? " (şart)" : "") + (izoh ? "\n" + izoh : ""), v.ol(r, m[0])];
  }));
  t.setColumnWidth(0, 200);
  d.saveAndClose();
  DriveApp.getFileById(d.getId()).moveTo(papka);
}
function anketaOqi(b, v, r, f) {
  var t = DocumentApp.openById(f.getId()).getBody().getTables()[0];
  if (!t) return;
  for (var i = 0; i < t.getNumRows(); i++) {
    var nom = kalit(t.getCell(i, 0).getText().split("\n")[0].replace("(şart)", "")), x = t.getCell(i, 1).getText().trim();
    var m = b.maydon.filter(function (m) { return kalit(m[1]) === nom; })[0];
    if (m && x && x !== v.ol(r, m[0])) v.yoz(r, m[0], x);
  }
}

/* ---------- translation ---------- */
function eskiLotin(s) {     // the translator knows the older Uzbek spelling
  var h = { "ş": "sh", "ç": "ch", "ö": "oʻ", "ğ": "gʻ", "Ş": "Sh", "Ç": "Ch", "Ö": "Oʻ", "Ğ": "Gʻ" };
  return s.replace(/[şçöğŞÇÖĞ]/g, function (x) { return h[x]; });
}
function tarjima(v, r, bosh, qayta) {
  var matn = v.ol(r, bosh), til = /[а-яё]/i.test(matn) ? "" : "uz";
  if (!matn || matn === SAYTDA) return;
  TILLAR.forEach(function (l) {
    var b = bosh + " (" + l + ")";
    if (!v.bor(b) || (!qayta && v.ol(r, b))) return;
    v.yoz(r, b, eskiLotin(matn).split("\n").map(function (p) { return p.trim() ? LanguageApp.translate(p, til, l) : ""; }).join("\n"));
  });
}
function tarjimalar(v, r) {
  v.boshlar.forEach(function (b) { if (v.bor(b + " (tr)")) tarjima(v, r, b, false); });
}
function oxshash(a, b) {
  var x = kalit(a).split(" "), y = kalit(b).split(" "), n = y.filter(function (s) { return x.indexOf(s) >= 0; }).length;
  return n / Math.max(x.length, y.length) >= 0.8;
}

/* ---------- things that live on other sites ---------- */
function youtube(v, r) {
  var u = v.ol(r, "YouTube havolasi");
  if (!/^https?:/.test(u) || (v.ol(r, "Nomi") && v.ol(r, "Kanal"))) return;
  var j = UrlFetchApp.fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(u), { muteHttpExceptions: true });
  if (j.getResponseCode() !== 200) return;
  j = JSON.parse(j.getContentText());
  if (!v.ol(r, "Nomi")) v.yoz(r, "Nomi", j.title);
  if (!v.ol(r, "Kanal")) v.yoz(r, "Kanal", j.author_name);
}

function urin(nom) {        // a download that keeps failing is given up after three runs
  var n = xotira(nom) || 0;
  if (n > 2) return false;
  xotira(nom, n + 1);
  return true;
}

/* recordings of Amerika Ovozi are in the public domain, so our folder keeps a copy */
function kochir() {
  var v = new Varaq("Audiolar");
  for (var r = 2; r <= v.qatorlar.length; r++) {
    var u = v.ol(r, "Audio fayl"), id = v.ol(r, PAPKA);
    if (!id || !/^https:\/\/voa-audio\.voanews\.eu\/\S+\.mp3/.test(u) || !urin("k:" + id)) continue;
    var papka = DriveApp.getFolderById(id);
    if (ich(papka, 0).some(TUR.ovoz)) continue;
    var j = UrlFetchApp.fetch(u, { muteHttpExceptions: true });
    if (j.getResponseCode() !== 200) throw new Error("Amerika Ovozi yozuvi olinmadi: " + v.ol(r, "Nomi"));
    papka.createFile(j.getBlob().setContentType("audio/mpeg").setName(v.ol(r, "Nomi").slice(0, 80) + " (Amerika Ovozi).mp3"));
  }
}

/* the whole Qamar album from the author's own Telegram channel, in place of the four small pictures */
var ALBOM = { papka: "1GV1BdoRZH3buib5en7I_t_mD6hnSEtOk", post: "https://t.me/nurulloh_muhammad_raufxon/1739?embed=1&mode=tme" };
function albom() {
  if (xotira("albom") === "tayyor" || !urin("k:albom")) return;
  var j = UrlFetchApp.fetch(ALBOM.post, { muteHttpExceptions: true }), re = /tgme_widget_message_photo_wrap[^>]*background-image:\s*url\('([^']+)'\)/g, m, a = [];
  while ((m = re.exec(j.getContentText()))) if (a.indexOf(m[1]) < 0) a.push(m[1]);
  if (a.length < 4) throw new Error("Qamar albomi Telegramdan olinmadi");
  var suratlar = a.map(function (u, i) { return UrlFetchApp.fetch(u).getBlob().setContentType("image/jpeg").setName("Qamar " + ("0" + (i + 1)).slice(-2) + ".jpg"); });
  var papka = DriveApp.getFolderById(ALBOM.papka), kichik = hammasi(papka.getFiles()).filter(function (f) { return /^Surat \d\.jpg$/.test(f.getName()); }), uy = papkaOl(papka, "Rasmlar");
  suratlar.forEach(function (s) { uy.createFile(s); });
  kichik.forEach(function (f) { f.moveTo(arxiv()); });
  xotira("albom", "tayyor");
}

/* copies that must not be public; it stays outside the shared NMR folder */
function arxiv() { return papkaOl(DriveApp.getRootFolder(), ARXIV); }

/* ---------- the forms of the menu ---------- */
function bolimi(tur) {
  var nom = FORMALAR[tur][1];
  return nom === YANGILIK.varaq ? YANGILIK : BOLIMLAR.filter(function (b) { return b.varaq === nom; })[0];
}
function forma(tur) {
  var b = bolimi(tur), v = new Varaq(b.varaq);
  var m = b.maydon.map(function (x) { return { b: x[0], nom: x[1], izoh: x[2], tur: x[3], tanlov: x[3] === "tanlov" ? v.tanlov(x[0]) : null }; });
  if (tur === "boshqa") {
    m = m.map(function (x) {
      return x.b === "Kim yozgan" ? { b: x.b, nom: x.nom, izoh: "Böş qoldirsangiz, muallifning öz maqolasi deb Maqolalarga qöyiladi", tur: "" } :
        x.b === "Sarlavha" ? { b: x.b, nom: "Yangi sarlavha", izoh: "Saytimizda şu sarlavha körinadi", tur: "" } :
        x.b === MANBA[0] ? { b: x.b, nom: "Sahifaning havolasi (şart)", izoh: "Maqola çiqqan sahifa. Saytda oxirida „Manba“ bölib turadi", tur: "" } : x;
    });
    m.unshift(m.pop());
  }
  if (b.hujjat) m.push({ b: "_matn", nom: "Matn", izoh: tur === "boshqa" ? "Saytimizda körinadigan matn. Boşqa odamning maqolasini töliq qöyiş uçun uning ruxsati kerak" : "Hozir qöymasangiz ham böladi, keyin hujjatga yozasiz", tur: "matn" });
  var html = SAHIFA.replace("/*M*/", function () { return JSON.stringify({ tur: tur, m: m }).replace(/</g, "\\u003c"); });
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(560).setHeight(620), FORMALAR[tur][0]);
}

/* called by the form; an error message goes back to it. -> what to do next */
function saqlash(tur, q) {
  var b = bolimi(tur);
  Object.keys(q).forEach(function (k) { q[k] = String(q[k]).trim(); });
  if (tur === "boshqa" && !/^https?:\/\/\S+\.\S+/.test(q[MANBA[0]] || "")) throw new Error("Sahifaning havolasini qöying.");
  if (tur === "boshqa" && !q["Kim yozgan"]) b = bolimi("maqola");
  var sana = b.maydon[0][0], kerak = q[b.varaq === "Kitoblar" ? "Çiqqan sanasi" : sana] || q.Sana || "";
  if (!sanami(kerak)) throw new Error("Sanani 24.12.2026 kabi yozing. Kuni nomaʼlum bölsa, faqat yilini yozing.");
  if (!b.bittasi.some(function (x) { return q[x]; }) && !q._matn) throw new Error("Sanadan taşqari kamida nomini yoki matnini yozing.");
  var qulf = LockService.getDocumentLock();
  qulf.waitLock(30000);
  try {
    var v = new Varaq(b.varaq), nom = (q[b.nom] || FORMALAR[tur][0] + " " + kerak).slice(0, 120), x = null;
    if (!b.qator) {
      var ota = papkaOl(DriveApp.getFolderById(ILDIZ), b.varaq);
      x = b.hujjat ? hujjat(ota, nom, q._matn || "") : ota.createFolder(nom);
      (b.ichki || []).forEach(function (n) { x.createFolder(n); });
    }
    var r = v.yangi();
    if (b.odatda) v.yoz(r, b.odatda[0], b.odatda[1]);
    b.maydon.forEach(function (m) { if (q[m[0]]) v.yoz(r, m[0], q[m[0]]); });
    if (x) {
      v.yoz(r, PAPKA, x.getId());
      var h = { n: nom, f: {} };
      if (b.hujjat) yozFayl(v, r, b.hujjat, [x], h, false);
      xotira(x.getId(), h);
    }
    if (b.varaq === "Videolar") youtube(v, r);
    tarjimalar(v, r);
  } finally { qulf.releaseLock(); }
  return { havola: x ? x.getUrl() : "", gap: !x ? "Saqlandi." : !b.hujjat ? "Saqlandi. Endi fayllarni (surat, PDF, ovoz, video) şu papkaga qöying:" : q._matn ? "Saqlandi. Matnni keyin şu yerda özgartirsangiz böladi:" : "Saqlandi. Matnni şu hujjatga yozing:" };
}
function sanami(s) {
  var m = /^(\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/.exec(s), k = /^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/.exec(s);
  if (!m && !k) return false;
  var y = +(m ? m[1] : k[3]), o = +(m ? m[2] || 1 : k[2]), d = +(m ? m[3] || 1 : k[1]), t = new Date(y, o - 1, d);
  return t.getMonth() === o - 1 && t.getDate() === d;
}

var SAHIFA = '<!doctype html><meta charset="utf-8"><style>' +
  'body{font:15px/1.5 Georgia,serif;color:#3a2a20;margin:0 4px 16px}label{display:block;margin:0 0 14px}b{display:block}small{display:block;color:#6b6058}' +
  'input,textarea,select{width:100%;box-sizing:border-box;font:inherit;padding:8px;margin-top:4px;border:1px solid #c9bda9;border-radius:4px;background:#fff}textarea{height:90px}#_matn{height:180px}' +
  'button{font:inherit;padding:10px 22px;border:0;border-radius:4px;background:#7a1f2b;color:#fff;cursor:pointer}button:disabled{opacity:.5}#x{margin:12px 0;color:#7a1f2b}</style>' +
  '<p>Sana şart. Undan taşqari kamida bittasi bölsa yetadi, qolganini böş qoldirsangiz böladi.</p><form id="f"></form><script>' +
  'var D=/*M*/,f=document.getElementById("f");' +
  'function el(t,s){var e=document.createElement(t);if(s)e.textContent=s;return e}' +
  'D.m.forEach(function(m){var l=el("label"),i;l.appendChild(el("b",m.nom+(m.tur==="sana"?" (şart)":"")));if(m.izoh)l.appendChild(el("small",m.izoh));' +
  'if(m.tur==="tanlov"){i=el("select");m.tanlov.forEach(function(x){i.appendChild(el("option",x))})}else i=el(m.tur==="matn"?"textarea":"input");' +
  'i.name=i.id=m.b;l.appendChild(i);f.appendChild(l)});' +
  'var t=el("button","Saqlaş"),x=el("div");x.id="x";f.appendChild(t);f.appendChild(x);' +
  'f.addEventListener("submit",function(e){e.preventDefault();t.disabled=true;x.textContent="Saqlanmoqda…";var q={};D.m.forEach(function(m){q[m.b]=f.elements[m.b].value});' +
  'google.script.run.withFailureHandler(function(h){t.disabled=false;x.textContent=h.message}).withSuccessHandler(function(j){f.textContent="";f.appendChild(el("p",j.gap));' +
  'if(j.havola){var a=el("a","Oçiş");a.href=j.havola;a.target="_blank";f.appendChild(a)}f.appendChild(el("p","15–30 daqiqada saytda körinadi."))}).saqlash(D.tur,q)});' +
  '<\/script>';
