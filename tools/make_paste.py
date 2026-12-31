#!/usr/bin/env python3
"""يقسّم النص لدفعات جاهزة للصق، ويبني tools/paste.html و tools/paste-parts.json"""
import csv, json, math, pathlib, html
R = pathlib.Path(__file__).resolve().parent.parent
rows = list(csv.reader(open(R/'الأصوات-جدول.csv', encoding='utf-8-sig', newline='')))[1:]
by = {}
for r in rows: by.setdefault(r[0], []).append(r)
parts = []
for n, L in by.items():
    k = math.ceil(len(L)/25); size = math.ceil(len(L)/k)
    for i in range(k):
        P = L[i*size:(i+1)*size]
        parts.append(dict(file=f"{P[0][5].split('_')[0]}_{i+1}", name=n, kind=L[0][1], desc=L[0][2], part=i+1, of=k,
                          ids=[p[5] for p in P], chars=[len(p[4]) for p in P],
                          text='\n<break time="2.0s" />\n'.join(p[4] for p in P)))
json.dump([{k: v for k, v in p.items() if k != 'text'} for p in parts], open(R/'tools/paste-parts.json', 'w'), ensure_ascii=False, indent=1)
e = html.escape; secs = ''
for n in by:
    ps = [p for p in parts if p['name'] == n]
    secs += f'<section><div class="who"><h2>{e(n)}</h2><p><b>{e(ps[0]["kind"])}</b>. {e(ps[0]["desc"])}</p></div><ul>' + ''.join(
        f'<li><label><input type="checkbox" id="{p["file"]}"><span>{"الدفعة %d من %d" % (p["part"], p["of"]) if p["of"] > 1 else "دفعة وحدة"}، {len(p["ids"])} جملة</span></label><code dir="ltr">{p["file"]}.mp3</code><button data-t="t-{p["file"]}">انسخ النص</button><textarea id="t-{p["file"]}" readonly hidden aria-label="نص {e(n)}">{e(p["text"])}</textarea></li>' for p in ps) + '</ul></section>'
open(R/'tools/paste.html', 'w').write('''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>أصوات حراج الجمعة</title>
<meta name="claude:search" content="Voice recording checklist for the Arabic game حراج الجمعة. Each character has its voice type and ready-to-paste batches of lines with a copy button, a file name and a done tick. Red, sand and brown market styling.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lalezar&family=Tajawal:wght@500;800&display=swap">
<style>*{box-sizing:border-box;min-width:0}body{margin:0;background:#f0d6a2;color:#2b1a12;font:500 17px/1.5 Tajawal,Tahoma,sans-serif;color-scheme:light}
header{background:#a3222a;color:#fff;padding:26px max(16px,calc(50vw - 460px));border-bottom:4px solid #2b1a12;position:relative}h1,h2{font-family:Lalezar,sans-serif;font-weight:400;line-height:1.1;margin:0}h1{font-size:40px}ol{margin:12px 0 0;padding-inline-start:22px;max-width:62ch}#n{font:400 24px Lalezar}
main{max-width:952px;margin:auto;padding:8px 16px 60px}section{padding:18px 0;border-bottom:2px solid #b98a4a;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:8px 24px}h2{font-size:27px}p{margin:4px 0}ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
main li{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:#fff6e2;border:2px solid #2b1a12;border-radius:10px;padding:8px 12px}label{display:flex;gap:10px;align-items:center;flex:1 1 170px;min-height:44px}input{width:24px;height:24px;accent-color:#a3222a}code{font-size:15px;color:#69492f}
button{font:800 16px Tajawal,sans-serif;min-height:44px;padding:4px 16px;border-radius:9px;border:2px solid #2b1a12;background:#1f5f86;color:#fff;cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid #a3222a;outline-offset:2px}main li:has(:checked){opacity:.6}textarea:not([hidden]){width:100%;height:120px;font:16px Tajawal}
@media(max-width:640px){section{grid-template-columns:minmax(0,1fr)}}</style></head><body><header><h1>أصوات حراج الجمعة</h1><ol><li>في ElevenLabs افتح Text to Speech واختر موديل Multilingual v2.</li><li>اختر صوت يناسب الشخصية، وثبّته لكل دفعاتها.</li><li>انسخ النص كامل والصقه وولّد. لا تحذف سطور break، هي اللي أقطّع عليها.</li><li>نزّل الملف وسمّه بالاسم المكتوب، وعلّم عليه إنه خلص.</li></ol><div id="n" role="status"></div></header><main>''' + secs + '''</main><script>{const K='haraj-voices-done';let d={};try{d=JSON.parse(localStorage.getItem(K))||{}}catch(e){}const c=[...document.querySelectorAll('[type=checkbox]')],n=()=>document.getElementById('n').textContent='خلصت '+c.filter(x=>x.checked).length+' من '+c.length+' ملف';
c.forEach(x=>{x.checked=!!d[x.id];x.onchange=()=>{d[x.id]=x.checked;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}n()}});n();
document.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const t=document.getElementById(b.dataset.t);try{await navigator.clipboard.writeText(t.value);b.textContent='انتسخ';setTimeout(()=>b.textContent='انسخ النص',1500)}catch(x){t.hidden=false;t.focus();t.select();b.textContent='انسخه من المربع'}}}</script></body></html>''')
print(len(parts), 'ملف، أطول نص', max(len(p['text']) for p in parts), 'حرف')
