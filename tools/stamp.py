#!/usr/bin/env python3
"""Run after editing index.html or a file in lang/: stamps version hashes so installed copies update."""
import hashlib, json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
h = lambda b: hashlib.sha256(b).hexdigest()[:10]
langs = {p.stem: h(p.read_bytes()) for p in sorted((root / 'lang').glob('*.js'))}
page = root / 'index.html'
s, n = re.subn(r'DICT=\{\},LV=\{[^}]*\};', lambda m: 'DICT={},LV=' + json.dumps(langs, separators=(',', ':')) + ';', page.read_text(encoding='utf-8'), count=1)
assert n == 1, 'LV line not found in index.html'
page.write_text(s, encoding='utf-8')
sw = root / 'sw.js'
files = ','.join(f"'lang/{k}.js?v={v}'" for k, v in langs.items())
t = sw.read_text(encoding='utf-8')
t, a = re.subn(r"const V='cslogic-[0-9a-f]+'", f"const V='cslogic-{h(s.encode())}'", t)
t, b = re.subn(r'LANGFILES=\[[^\]]*\]', lambda m: f'LANGFILES=[{files}]', t)
assert a == 1 and b == 1, 'markers not found in sw.js'
sw.write_text(t, encoding='utf-8')
print('stamped', langs)
