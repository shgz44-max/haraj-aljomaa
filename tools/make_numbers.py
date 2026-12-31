#!/usr/bin/env python3
"""يسجّل الأرقام بصوت كل شخصية في طلب واحد، ويقصّها حسب توقيت كل حرف من ElevenLabs.
  python3 tools/make_numbers.py ["اسم الشخصية"]
  w5: «وخمسة» ، n5: «خمسة» ، sar: ريال ، give: أعطيك ، tm: تم
"""
import base64, csv, json, os, subprocess, sys
import make_voices as M
from concurrent.futures import ThreadPoolExecutor
import numpy as np
SR, FF = 44100, os.environ.get('FFMPEG', 'ffmpeg')
ONE = {5: 'خمسة', 10: 'عشرة', 15: 'خمسطعش'}
for i, t in enumerate('عشرين ثلاثين أربعين خمسين ستين سبعين ثمانين تسعين'.split(), 2): ONE[i*10] = t; ONE[i*10+5] = 'خمسة و' + t
for i, t in enumerate('مية ميتين ثلاثمية أربعمية خمسمية ستمية سبعمية ثمانمية تسعمية'.split(), 1): ONE[i*100] = t
for i, t in enumerate(['ألف', 'ألفين', 'ثلاثة آلاف', 'أربعة آلاف', 'خمسة آلاف', 'ستة آلاف', 'سبعة آلاف', 'ثمانية آلاف', 'تسعة آلاف'], 1): ONE[i*1000] = t
def pcm(b, af='anull'): return np.frombuffer(subprocess.run([FF, '-loglevel', 'error', '-i', '-', '-af', af, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], input=b, capture_output=True, check=True).stdout, '<i2').astype(float) / 32768
def trim(a, th=.012):
    n = 220; e = np.array([np.abs(a[i:i+n]).max() for i in range(0, len(a), n)]); k = np.where(e > th)[0]
    return a[max(0, k[0]*n - n*2):(k[-1]+1)*n + n*5] if len(k) else a
def put(a, dst):
    f = 180; a = a.copy(); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
    subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '80k', '-f', 'mp3', str(dst)], input=(np.clip(a, -1, 1)*32767).astype('<i2').tobytes(), check=True)
def one(w, vid):
    words = [(f'n{k}', t) for k, t in ONE.items()] + [(f'w{k}', 'و' + t) for k, t in ONE.items()] + [('sar', 'ريال'), ('give', 'أعطيك'), ('tm', 'تم')]
    raw = M.ROOT / 'voices-src' / 'numbers'; raw.mkdir(exist_ok=True, parents=True); raw = raw / (w + '.json')
    if not raw.exists(): raw.write_bytes(M.call(f'/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128', {'text': '، '.join(t for _, t in words) + '.', 'model_id': M.MODEL}))
    r = json.loads(raw.read_text()); al = r['alignment']; st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
    a = pcm(base64.b64decode(r['audio_base64']), 'loudnorm=I=-16:TP=-1.5'); pos = 0; log = []
    for k, t in words:
        s0, s1 = st[pos], en[pos+len(t)-1]; nxt = st[pos+len(t)+2] if pos+len(t)+2 < len(st) else len(a)/SR
        c = trim(a[int(max(0, s0 - .04)*SR):int(min(nxt - .03, s1 + .3)*SR)]); put(c, M.OUT / f'{w}_{k}.mp3'); log.append(len(c)/SR)
        pos += len(t) + 2
    return f'{w}: {len(words)} كلمة، من {min(log):.2f} إلى {max(log):.2f} ثانية'
if __name__ == '__main__':
    with open(M.ROOT / 'الأصوات-جدول.csv', encoding='utf-8-sig', newline='') as f: who = {r[0]: r[5].split('_')[0] for r in list(csv.reader(f))[1:]}
    vm = json.loads(M.MAP.read_text(encoding='utf8')); names = sys.argv[1:] or list(who)
    def go(n):
        try: return one(who[n], vm[n]['id'])
        except Exception as e: return f'{n}: فشل {e}'
    with ThreadPoolExecutor(3) as ex: [print(x, flush=True) for x in ex.map(go, names)]
    M.manifest()
