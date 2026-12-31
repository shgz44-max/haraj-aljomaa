#!/usr/bin/env python3
"""صفحة مراجعة الأصوات: python3 tools/make_review.py <مجلد العينات>"""
import csv, json, pathlib, shutil, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
T = pathlib.Path(sys.argv[1])
rows = list(csv.reader(open(ROOT / 'الأصوات-جدول.csv', encoding='utf-8-sig')))[1:]
who, ix = [], {}
for r in rows:
    if r[0] not in ix:
        ix[r[0]] = len(who); who.append([r[0], []])
    who[ix[r[0]]][1].append([r[5], r[4]])
R = {r[5]: r for r in rows}
D = [[i, R[i][0], R[i][4]] for i in ('saad_flawy_2', 'majid_flaw_2', 'saleh_last_2', 'fahad_told_1', 'shakir_yes_2')]
for i, _, _ in D:
    shutil.copy(ROOT / f'voices-src/{i}.mp3', T / f'voices/{i}_0.mp3')
html = (ROOT / 'tools/review.tpl.html').read_text(encoding='utf8')
j = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
html = html.replace('__WHO__', j(who)).replace('__D__', j(D))
(T / 'index.html').write_text(html, encoding='utf8')
for f in ('data', 'art', 'voices', 'sound'):
    shutil.copy(ROOT / f'{f}.js', T)
for f in (ROOT / 'voices').iterdir():
    shutil.copy(f, T / 'voices')
print(len(rows), 'جملة')
