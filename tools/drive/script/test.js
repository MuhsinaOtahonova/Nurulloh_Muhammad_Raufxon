/* Runs Kod.js with a pretend Google on the first table.   python3 tools/drive/script/test.py */
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const give = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));      // {tabs: {name: rows}, lists: {tab: {header: [..]}}, docs: {folder: [titles]}}
const GDOC = "application/vnd.google-apps.document";
let clock = 1000, n = 0, fetched = [];
const props = {}, texts = {}, all = {}, triggers = [];
const iter = a => { let i = 0; return { hasNext: () => i < a.length, next: () => a[i++] }; };

class Node {
  constructor(name, up, id) { this.name = name; this.up = up; this.id = id || "id" + "x".repeat(22) + ++n; this.born = this.at = ++clock; all[this.id] = this; if (up) up.kids.push(this); }
  getId() { return this.id; } getName() { return this.name; } getDateCreated() { return new Date(this.born); } getUrl() { return "https://drive.google.com/" + this.id; }
  moveTo(to) { this.remove(); this.up = to; to.kids.push(this); }
  remove() { if (this.up) this.up.kids = this.up.kids.filter(x => x !== this); }
}
class File extends Node {
  constructor(name, up, mime, id) { super(name, up, id); this.mime = mime; }
  getMimeType() { return this.mime; } getLastUpdated() { return new Date(this.at); }
}
class Folder extends Node {
  constructor(name, up, id) { super(name, up, id); this.kids = []; }
  getFolders() { return iter(this.kids.filter(x => x instanceof Folder)); } getFiles() { return iter(this.kids.filter(x => x instanceof File)); }
  getFoldersByName(s) { return iter(this.kids.filter(x => x instanceof Folder && x.name === s)); }
  createFolder(s) { return new Folder(s, this); } createFile(b) { return new File(b.name, this, b.mime); }
}
const drive = new Folder("My Drive"), root = new Folder("NMR", drive, "1yOMmPf1E9DKs-ALlLdFgAV-gea3M8FZS");
const box = {};
["Kitoblar", "Tadbirlar", "Videolar", "Audiolar", "Maqolalar", "Hikoyalar", "U haqida"].forEach(s => box[s] = new Folder(s, root));
const doc = (name, up, text) => { const f = new File(name, up, GDOC); texts[f.id] = { text, table: null }; return f; };
Object.keys(give.docs).forEach(s => give.docs[s].forEach(t => doc(t, box[s], "Matn")));
["Kitoblar", "Tadbirlar"].forEach(s => { const h = give.tabs[s][0], c = h.indexOf("Papka kodi (tegmang)"); give.tabs[s].slice(1).forEach(r => r[c] && new Folder("eski " + s, box[s], r[c])); });
const QAMAR = all["1GV1BdoRZH3buib5en7I_t_mD6hnSEtOk"];
[1, 2, 3, 4].forEach(i => new File("Surat " + i + ".jpg", QAMAR, "image/jpeg"));

class Range {
  constructor(sh, r, c, h, w) { Object.assign(this, { sh, r, c, h: h || 1, w: w || 1 }); }
  getValues() { return this.sh.rows.slice(this.r - 1, this.r - 1 + this.h).map(x => x.slice(this.c - 1, this.c - 1 + this.w)); }
  setNumberFormat() { return this; }
  setValue(v) { this.sh.rows[this.r - 1][this.c - 1] = v; writes++; return this; }
  copyTo(to) { to.sh.rows[to.r - 1] = this.sh.rows[this.r - 1].slice(); }
  clearContent() { this.sh.rows[this.r - 1].fill("", this.c - 1, this.c - 1 + this.w); }
  getDataValidation() { const l = give.lists[this.sh.name][this.sh.rows[0][this.c - 1]]; return l && { getCriteriaValues: () => [l] }; }
}
let writes = 0;
const sheets = {};
Object.keys(give.tabs).forEach(name => {
  const rows = give.tabs[name], sh = { name, rows, getName: () => name, getDataRange: () => new Range(sh, 1, 1, rows.length, rows[0].length), getRange: (r, c, h, w) => new Range(sh, r, c, h, w), insertRowAfter: r => rows.splice(r, 0, rows[0].map(() => "")) };
  sheets[name] = sh;
});
const body = id => ({
  getText: () => texts[id].text, getImages: () => [], appendParagraph: s => { texts[id].text += s + "\n"; },
  appendTable: t => { texts[id].table = t; return { setColumnWidth() { } }; },
  getTables: () => texts[id].table ? [{ getNumRows: () => texts[id].table.length, getCell: (i, j) => ({ getText: () => texts[id].table[i][j] }) }] : []
});
const blob = (name, mime) => ({ name, mime, setName(s) { this.name = s; return this; }, setContentType(s) { this.mime = s; return this; } });
const G = {
  console, JSON, Date, Math, RegExp,
  SpreadsheetApp: { getActive: () => ({ getSheetByName: s => sheets[s], toast() { } }), getUi: () => ({ showModalDialog: h => { G.shown = h.html; } }) },
  DriveApp: { getFolderById: i => all[i], getFileById: i => all[i], getRootFolder: () => drive },
  DocumentApp: { create: s => { const f = doc(s, drive, ""); return { getId: () => f.id, getBody: () => body(f.id), saveAndClose() { } }; }, openById: i => ({ getBody: () => body(i) }) },
  PropertiesService: { getDocumentProperties: () => ({ getProperties: () => Object.assign({}, props), setProperty: (k, v) => { props[k] = v; } }) },
  LockService: { getDocumentLock: () => ({ tryLock: () => true, waitLock() { }, releaseLock() { } }) },
  LanguageApp: { translate: (s, from, to) => to + ":" + s },
  ScriptApp: { getProjectTriggers: () => [], newTrigger: f => ({ timeBased: () => ({ everyMinutes: () => ({ create: () => triggers.push(f) }) }) }) },
  Utilities: { DigestAlgorithm: {}, computeDigest: (a, s) => require("crypto").createHash("md5").update(s).digest(), base64Encode: b => b.toString("base64") },
  HtmlService: { createHtmlOutput: html => ({ html, setWidth() { return this; }, setHeight() { return this; } }) },
  UrlFetchApp: { fetch: u => { fetched.push(u); return { getResponseCode: () => 200, getBlob: () => blob("x", "x"), getContentText: () => /oembed/.test(u) ? '{"title":"Yt","author_name":"Kanal"}' :
    [1, 2, 3, 4, 5].map(i => `<a class="tgme_widget_message_photo_wrap a" style="width:1px;background-image:url('https://cdn/${i}.jpg')">`).join("") }; } }
};
vm.createContext(G);
vm.runInContext(fs.readFileSync(path.join(__dirname, "Kod.js"), "utf8"), G);
const at = (tab, r, head) => String(sheets[tab].rows[r - 1][sheets[tab].rows[0].indexOf(head)] || "");
const rowOf = (tab, id) => sheets[tab].rows.findIndex(r => r.includes(id)) + 1;
const filled = tab => sheets[tab].rows.filter(r => r.slice(2).some(String)).length;
const run = () => assert.strictEqual(G.yangilash(), "");

// the first run ties every row to a folder or document and adds none
const was = Object.fromEntries(Object.keys(sheets).map(s => [s, filled(s)])), before = JSON.stringify(give.tabs);
G.ornatish();
assert.deepStrictEqual(triggers, ["yangilash"]);
Object.keys(box).forEach(s => {
  assert.strictEqual(filled(s), was[s], s + " got new rows");
  sheets[s].rows.slice(1).forEach((r, i) => { if (r.slice(2).some(String)) assert(at(s, i + 2, "Papka kodi (tegmang)"), s + " row " + (i + 2) + " has no folder: " + r.slice(2, 5)); });
});
const old = JSON.parse(before);
Object.keys(old).forEach(s => old[s].forEach((r, i) => r.forEach((x, c) => {
  const head = old[s][0][c];
  if (head !== "Papka kodi (tegmang)") assert.strictEqual(sheets[s].rows[i][c] || "", x || "", s + " " + head);
})));
assert.strictEqual(QAMAR.getFoldersByName("Rasmlar").next().kids.length, 5);
assert.strictEqual(drive.getFoldersByName("NMR arxiv").next().kids.length, 4);

// the downloaded files are in the table after the second run; the third one has nothing to do
run();
assert.strictEqual(at("Tadbirlar", rowOf("Tadbirlar", QAMAR.id), "Suratlar").split("\n").length, 5);
const voa = sheets.Audiolar.rows.filter(r => r.some(x => /drive\.google\.com\/file/.test(x)));
assert.strictEqual(voa.length, 2);
assert(!fetched.some(u => /rferl/.test(u)));
writes = 0; run(); assert.strictEqual(writes, 0);

// a new event folder: a row, a form, folders; then its form and pictures are read
let f = new Folder("Yangi uçraşuv", box.Tadbirlar); run();
let r = rowOf("Tadbirlar", f.id);
assert.strictEqual(at("Tadbirlar", r, "Nomi"), "Yangi uçraşuv");
assert.strictEqual(at("Tadbirlar", r, "Nomi (tr)"), "tr:Yangi uchrashuv");
assert.deepStrictEqual(f.kids.map(x => x.name).sort(), ["Audiolar", "Maʼlumot", "Rasmlar", "Videolar"]);
const form = f.kids.find(x => x.name === "Maʼlumot");
texts[form.id].table[0][1] = "24.12.2026"; texts[form.id].table[2][1] = "Matni"; form.at = ++clock;
const pics = f.kids.find(x => x.name === "Rasmlar"), p1 = new File("a.jpg", pics, "image/jpeg"); new File("b.heic", pics, "image/heif"); run();
assert.deepStrictEqual(["Sana", "Matn", "Matn (ru)"].map(h => at("Tadbirlar", r, h)), ["24.12.2026", "Matni", "ru:Matni"]);
assert.strictEqual(at("Tadbirlar", r, "Suratlar").split("\n").length, 2);
p1.remove(); run();
assert.strictEqual(at("Tadbirlar", r, "Suratlar").split("\n").length, 1);
assert.strictEqual(at("Tadbirlar", r, "Saytda körinsin"), "Ha");
f.remove(); run(); assert.strictEqual(at("Tadbirlar", r, "Saytda körinsin"), "Öçirilgan");
box.Tadbirlar.kids.push(f); run(); assert.strictEqual(at("Tadbirlar", r, "Saytda körinsin"), "Ha");

// a row that the admin deleted doesn't come back
sheets.Tadbirlar.rows[r - 1].fill(""); run(); assert.strictEqual(rowOf("Tadbirlar", f.id), 0);

// a PDF and its cover dropped beside the folders become one book; an unnamed folder waits for its name
new File("Yangi kitob.pdf", box.Kitoblar, "application/pdf"); new File("Yangi kitob.jpg", box.Kitoblar, "image/jpeg");
f = new Folder("Новая папка", box.Kitoblar); run();
r = sheets.Kitoblar.rows.findIndex(x => x.includes("Yangi kitob")) + 1;
assert(/file\/d/.test(at("Kitoblar", r, "Muqova")) && /file\/d/.test(at("Kitoblar", r, "Yuklab oliş fayli")));
r = rowOf("Kitoblar", f.id); assert.strictEqual(at("Kitoblar", r, "Nomi"), "");
f.name = "Nomli"; run(); assert.strictEqual(at("Kitoblar", r, "Nomi"), "Nomli");

// a changed text of the site is linked, an untouched one stays
f = box.Hikoyalar.kids.find(x => x.name === "Uy"); f.at = ++clock; run();
r = rowOf("Hikoyalar", f.id); assert(new RegExp("document/d/" + f.id + "/edit\\?v=").test(at("Hikoyalar", r, "Matn")));
// an empty document is linked once something is written in it
f = box.Hikoyalar.kids.find(x => x.name === "Qiyomat"); r = rowOf("Hikoyalar", f.id); assert.strictEqual(at("Hikoyalar", r, "Matn"), "");
texts[f.id].text = "Matn"; f.at = ++clock; run(); assert(at("Hikoyalar", r, "Matn"));

// the forms
Object.keys(G.FORMALAR).forEach(t => { G.forma(t); assert(!G.shown.includes("/*M*/")); });
assert.throws(() => G.saqlash("kitob", { "Çiqqan sanasi": "", Nomi: "A" }), /Sanani/);
assert.throws(() => G.saqlash("tadbir", { Sana: "31.02.2026", Nomi: "A" }), /Sanani/);
assert.throws(() => G.saqlash("tadbir", { Sana: "2026" }), /kamida/);
assert.throws(() => G.saqlash("boshqa", { Sana: "2026", Sarlavha: "A" }), /havolasini/);
const link = "https://a.uz/b";
G.saqlash("boshqa", { Sana: "2026", Sarlavha: "Yangi sarlavha", "Manba havolasi": link, _matn: "Bir\nikki", "Kim yozgan": "" });
r = sheets.Maqolalar.rows.findIndex(x => x.includes(link)) + 1;
assert(r > 1 && /document/.test(at("Maqolalar", r, "Matn")) && at("Maqolalar", r, "Sarlavha (en)"));
G.saqlash("boshqa", { Sana: "2026", Sarlavha: "Boşqasi", "Manba havolasi": link, _matn: "Bir", "Kim yozgan": "Kimdir" });
assert(sheets["U haqida"].rows.some(x => x.includes("Kimdir")));
G.saqlash("video", { Sana: "2026", "YouTube havolasi": "https://youtu.be/abcdefghijk" });
assert(sheets.Videolar.rows.some(x => x.includes("Yt") && x.includes("Kanal")));
G.saqlash("yangilik", { Sana: "2026-12-24", Matn: "=1+1" });
assert(sheets.Yangiliklar.rows.some(x => x.includes("'=1+1") && x.includes("ru:=1+1")));
run(); writes = 0; run(); assert.strictEqual(writes, 0);

// editing: a typo keeps the translation, a new text is translated again
r = 2; const c = sheets.Yangiliklar.rows[0].indexOf("Matn") + 1, tr = at("Yangiliklar", r, "Matn (tr)");
const edit = (value, oldValue) => { sheets.Yangiliklar.rows[r - 1][c - 1] = value; G.onEdit({ value, oldValue, range: { getNumRows: () => 1, getNumColumns: () => 1, getRow: () => r, getColumn: () => c, getSheet: () => sheets.Yangiliklar } }); };
edit("a b c d e f", "a b c d e g"); assert.strictEqual(at("Yangiliklar", r, "Matn (tr)"), tr);
edit("boşqa", "a b c"); assert.strictEqual(at("Yangiliklar", r, "Matn (tr)"), "tr:boshqa");
console.log("ok");
