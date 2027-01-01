#!/usr/bin/env python3
"""صفحة فيها كل الشخصيات وكل جملها: python3 tools/make_review.py <مجلد فاضي>"""
import csv, json, pathlib, shutil, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
T = pathlib.Path(sys.argv[1]); (T / 'voices').mkdir(parents=True, exist_ok=True)
who = {}
for r in list(csv.reader(open(ROOT / 'الأصوات-جدول.csv', encoding='utf-8-sig')))[1:]:
    who.setdefault(r[0], [r[0], r[1], []])[2].append([r[5], r[4], r[3]])
html = (ROOT / 'tools/review.tpl.html').read_text(encoding='utf8').replace('__R__', json.dumps(list(json.loads((ROOT / 'tools/tashkeel.json').read_text(encoding='utf8'))))).replace('__WHO__', json.dumps(list(who.values()), ensure_ascii=False, separators=(',', ':')))
(T / 'index.html').write_text(html, encoding='utf8')
for f in 'data art items lines people voices'.split(): shutil.copy(ROOT / f'{f}.js', T)
for f in (ROOT / 'voices').iterdir(): shutil.copy(f, T / 'voices')
print(len(who), 'شخصية', sum(len(w[2]) for w in who.values()), 'جملة')
