"""Gives test.js the first version of the table and the titles of the texts.   python3 tools/drive/script/test.py"""
import json
import pathlib
import subprocess
import sys
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import make_docs
import make_table
import schema

# translations of the stories: kept in a folder whose name starts with "_", so the script passes them by
ASIDE = {"Layli va Majnun", "Basit Bir Gerçek", "Çile", "Kuytudaki kulübe", "Вечера в «белом домике»"}

site = schema.base_site()
book = make_table.build(site)
give = {"tabs": {}, "lists": {}, "docs": {}}
for tab in schema.tabs(site):
    give["tabs"][tab.name] = [[c or "" for c in row] for row in book[tab.name].iter_rows(values_only=True)]
    give["lists"][tab.name] = {c.head: list(c.choices) for c in tab.cols if c.choices}
for folder, title, name in make_docs.docs(site):
    if title not in ASIDE:
        give["docs"].setdefault(folder, []).append(title)
with tempfile.NamedTemporaryFile("w", suffix=".json") as f:
    json.dump(give, f)
    f.flush()
    sys.exit(subprocess.run(["node", str(HERE / "test.js"), f.name]).returncode)
