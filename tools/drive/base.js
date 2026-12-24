/* Prints the site's own content (js/content.js + js/archive.js) as JSON. sync.py starts from it. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const box = { window: {} };
vm.createContext(box);
["content.js", "archive.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../../js", f), "utf8"), box);
});
process.stdout.write(JSON.stringify(box.window.SITE));
