#!/usr/bin/env python3
"""ينظّف الملفات الخام ويوحّد مستواها ويقص الأرقام ويركّبها في اللعبة: python3 tools/fasih_pack.py <مجلد الخام>"""
import pathlib, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import imageio_ffmpeg, os
os.environ.setdefault('FFMPEG', imageio_ffmpeg.get_ffmpeg_exe())
import make_voices as M, make_numbers as N
from fasih_make import WORDS, CUT
raw = pathlib.Path(sys.argv[1]); SR = N.SR
def split(a, n):
    """يقص على أطول n-1 سكتات"""
    h = 441; e = np.array([np.abs(a[i:i+h]).max() for i in range(0, len(a), h)]); loud = np.where(e > .02)[0]
    gaps = sorted(((y - x, x, y) for x, y in zip(loud, loud[1:]) if y - x > 8), reverse=True)[:n-1]
    if len(gaps) < n-1: return None
    c = sorted((x + y) // 2 * h for _, x, y in gaps); return [N.trim(s) for s in np.split(a, c)]
def go(p):
    a = N.pcm(p.read_bytes(), 'loudnorm=I=-16:TP=-1.5')
    if '__num' not in p.stem: N.put(N.trim(a), M.OUT / p.name); return
    w, g = p.stem.split('__num'); k = WORDS[int(g)*CUT:(int(g)+1)*CUT]; s = split(a, len(k))
    if not s: return f'{p.stem}: ما انقسم'
    d = [len(x)/SR for x in s]
    for (i, _), x in zip(k, s): N.put(x, M.OUT / f'{w}_{i}.mp3')
    return f'{p.stem}: {min(d):.2f}-{max(d):.2f}'
if __name__ == '__main__':
    with ThreadPoolExecutor(8) as ex: [print(r) for r in ex.map(go, sorted(raw.glob('*.mp3'))) if r]
    M.manifest()
