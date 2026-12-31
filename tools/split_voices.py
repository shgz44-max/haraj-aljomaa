#!/usr/bin/env python3
"""يقطّع ملفات الدفعات لجمل: python3 tools/split_voices.py مجلد_الملفات   (يحتاج ffmpeg)
يعرف عدد الجمل مسبقًا، فيقص على أطول السكتات، وينبّه إذا كانت السكتات ملتبسة."""
import json, os, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent; F = os.environ.get('FFMPEG', 'ffmpeg'); src = pathlib.Path(sys.argv[1])
(R/'voices').mkdir(exist_ok=True)
for p in json.load(open(R/'tools/paste-parts.json')):
    f = src/(p['file']+'.mp3')
    if not f.exists(): continue
    o = subprocess.run([F, '-i', str(f), '-af', 'silencedetect=n=-38dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
    h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', o).groups(); dur = int(h)*3600+int(m)*60+float(s)
    st = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', o)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)]
    sil = [(a, b) for a, b in zip(st, en + [dur])]; inner = [x for x in sil if x[0] > .05 and x[1] < dur-.05]
    a0 = next((b for a, b in sil if a <= .05), 0); z0 = next((a for a, b in sil if b >= dur-.05), dur)
    N = len(p['ids']); L = sorted(inner, key=lambda x: x[0]-x[1])
    if len(L) < N-1: print('✗', p['file'], f'فيه {len(L)+1} مقطع والمطلوب {N}'); continue
    cut = sorted(L[:N-1]); warn = len(L) >= N and N > 1 and (L[N-2][1]-L[N-2][0]) < 1.25*(L[N-1][1]-L[N-1][0])
    seg = list(zip([a0]+[b for _, b in cut], [a for a, _ in cut]+[z0]))
    for i, (a, b) in zip(p['ids'], seg):
        subprocess.run([F, '-y', '-loglevel', 'error', '-ss', str(max(0, a-.06)), '-to', str(b+.12), '-i', str(f), '-ac', '1', '-b:a', '64k', str(R/'voices'/(i+'.mp3'))], check=True)
    print('؟ راجعه' if warn else '✓', p['file'], N, 'جملة')
ids = sorted(x.stem for x in (R/'voices').glob('*.mp3'))
(R/'voices.js').write_text('// يتولّد من أدوات tools\nself.VOICES='+json.dumps(ids)+';\n')
