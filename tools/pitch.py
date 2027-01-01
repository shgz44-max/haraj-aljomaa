#!/usr/bin/env python3
"""طبقة الصوت (هرتز) لكل ملف: python3 tools/pitch.py ملف..."""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np, imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
def pitch(f):
    x = np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', str(f), '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(float); p = []
    for i in range(0, len(x) - 800, 240):
        w = x[i:i+800] - x[i:i+800].mean()
        if np.sqrt((w*w).mean()) < 500: continue
        a = np.correlate(w, w, 'full')[799:]; a = a / (a[0] * (1 - np.arange(800) / 800)); r = a[40:230]; m = r.max()
        if m < .55: continue
        k = next(j for j in range(1, 189) if r[j] >= .88*m and r[j] >= r[j-1] and r[j] >= r[j+1]) if any(r[j] >= .88*m and r[j] >= r[j-1] and r[j] >= r[j+1] for j in range(1, 189)) else r.argmax()
        p.append(16000 / (40 + k))
    return (round(float(np.median(p))), round(float(np.percentile(p, 15)))) if len(p) > 4 else (0, 0)
if __name__ == '__main__':
    F = sys.argv[1:]
    with ThreadPoolExecutor(6) as e: R = sorted(zip(e.map(pitch, F), F))
    for (m, l), f in R: print(m, l, f.split('/')[-1][:-4])
