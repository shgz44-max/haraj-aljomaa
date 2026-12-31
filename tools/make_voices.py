#!/usr/bin/env python3
"""يولّد كل أصوات اللعبة من «الأصوات-جدول.csv» عن طريق ElevenLabs.
  python3 tools/make_voices.py --count           عدد الأحرف لكل شخصية
  python3 tools/make_voices.py --list            الأصوات اللي في حسابك
  python3 tools/make_voices.py --sample          جملة وحدة لكل شخصية للتجربة
  python3 tools/make_voices.py                   الكل (يكمّل من وين ما وقف)
  أضف --only "أبو سعد" لشخصية وحدة
اختيار الأصوات في tools/voice-map.json ، والمفتاح من المتغير ELEVENLABS_API_KEY
"""
import csv, json, os, re, subprocess, sys, time, pathlib, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, MAP = ROOT / 'voices-src', ROOT / 'tools/voice-map.json'
API = os.environ.get('ELEVENLABS_BASE', 'https://api.elevenlabs.io')
KEY = os.environ.get('ELEVENLABS_API_KEY', 'set-by-proxy')
MODEL = os.environ.get('ELEVENLABS_MODEL', 'eleven_v3')
# تاجات الأداء للجمل اللي تحتاجها بس، يفهمها موديل v3 ولا ينطقها
TAGS = {i: t for t, ids in json.loads((ROOT / 'tools/tags.json').read_text(encoding='utf8')).items() for i in ids.split()}

# كتابة تجبر الموديل على العامية: 0 = بدون (المعتمد) ، 1 = تسكين أواخر الكلمات ، 2 = ومعه القاف «گ»
FUSHA = {'othman'}  # الأستاذ عثمان كلامه فصيح عمدًا
KEEP_Q = ('مقطع', 'تقييم', 'تقييمات', 'مقفّل', 'موافقة', 'اتق', 'الاستهلاك', 'القبيلة', 'اعتقد')
DIALECT = int(os.environ.get('DIALECT', 0))
def spell(t, mode=None):
    mode = DIALECT if mode is None else mode
    def w(m):
        x = m.group()
        if mode > 1 and not any(k in x for k in KEEP_Q): x = x.replace('ق', 'گ')
        return x + 'ْ' if mode and len(x) > 1 and x[-1] in 'بتثجحخدذرزسشصضطظعغفقگكلمنه' else x
    return re.sub('[\u0621-\u0652\u06af]+', w, t)

def call(path, body=None):
    for n in range(6):
        req = urllib.request.Request(API + path, data=body and json.dumps(body).encode(),
                                     headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=90) as r: return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read()[:300].decode('utf8', 'replace')
            if e.code != 429 and e.code < 500 or n == 5: raise RuntimeError(f'{e.code} {msg}') from None
        except OSError:
            if n == 5: raise
        time.sleep(2 ** n)

def render(v, text, dst):
    # ننزّل بجودة عالية، ثم نوحّد مستوى الصوت بين الشخصيات (وطبقة الصوت لو محددة)
    d = call(f"/v1/text-to-speech/{v['id']}?output_format=mp3_44100_128", {'text': text, 'model_id': MODEL})
    k = v.get('pitch', 1); af = f'aresample=44100,asetrate={44100*k},aresample=44100,atempo={1/k},' if k != 1 else ''
    subprocess.run([os.environ.get('FFMPEG', 'ffmpeg'), '-y', '-loglevel', 'error', '-i', '-', '-af', af + 'loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '80k', '-f', 'mp3', str(dst)], input=d, check=True)

def manifest():
    """يجمع جمل كل شخصية في ملف واحد voices/<id>.mp3 ويكتب مكان كل جملة في voices.js"""
    who, ids, dst = {}, {}, ROOT / 'voices'; dst.mkdir(exist_ok=True)
    for p in sorted(OUT.glob('*.mp3')):
        w, line = p.stem.split('_', 1); k = 'greet' if line.startswith('greet') else w  # الترحيب بملف لحاله عشان يكون جاهز أول ما تدخل
        ids.setdefault(w, {}); buf = who.setdefault(k, bytearray())
        d = p.read_bytes(); ids[w][line] = [len(buf), len(d)]; buf += d
    for k, buf in who.items(): (dst / (k + '.mp3')).write_bytes(buf)
    (ROOT / 'voices.js').write_text('// يتولّد من tools/make_voices.py : [بداية الجملة، طولها] بالبايت\nself.VOICES={\n' + ',\n'.join(f'{k}:' + json.dumps(i, separators=(',', ':')) for k, i in ids.items()) + '\n};\n', encoding='utf8')

def main():
    a = sys.argv[1:]
    with open(ROOT / 'الأصوات-جدول.csv', encoding='utf-8-sig', newline='') as f: rows = list(csv.reader(f))[1:]
    if '--only' in a: rows = [r for r in rows if r[0] == a[a.index('--only') + 1]]
    if '--count' in a:
        t = {}
        for r in rows: t[r[0]] = t.get(r[0], 0) + len(r[4])
        for k, v in t.items(): print(v, k)
        return print(sum(t.values()), 'المجموع')
    if '--list' in a:
        for v in json.loads(call('/v1/voices'))['voices']: print(v['voice_id'], v['name'], v.get('labels'))
        return
    names = list(dict.fromkeys(r[0] for r in rows))
    vm = json.loads(MAP.read_text(encoding='utf8'))
    missing = [n for n in names if not vm.get(n, {}).get('id')]
    if missing: sys.exit('ناقص صوت في voice-map.json لـ: ' + '، '.join(missing))
    if '--sample' in a:
        S = 'saad_greet_1 majid_worn_1 jaber_ask_1 umw_low_2 saleh_greet_2 naser_hi_2 dhaim_far_2 othman_far_1 shanab_far_1 sultan_far_4 waleed_rare_1 noura_far_2 hamad_yes_1 fahad_far_3 sami_far_2 mozna_far_4 rashid_bye_1 issam_far_1 farhan_far_2 bakhit_far_1 shakir_hi_1 you_call_1'.split()
        rows = [r for r in rows if r[5] in S]
    OUT.mkdir(exist_ok=True)
    todo = [r for r in rows if not (OUT / (r[5] + '.mp3')).exists()]
    print(len(todo), 'ملف باقي')
    stop = []
    def one(r):
        if stop: return f'{r[5]}: ما انطلب (خلص الرصيد)'
        tag = TAGS.get(r[5], '') if MODEL == 'eleven_v3' else ''
        try:
            tmp = OUT / (r[5] + '.part'); render(vm[r[0]], (tag + ' ' + (r[4] if r[5].split('_')[0] in FUSHA else spell(r[4]))).strip(), tmp)
            tmp.rename(OUT / (r[5] + '.mp3')); return None
        except Exception as e:
            if 'quota' in str(e) or 'credit' in str(e): stop.append(1)
            return f'{r[5]}: {e}'
    with ThreadPoolExecutor(int(os.environ.get('JOBS', 3))) as ex: bad = [x for x in ex.map(one, todo) if x]
    manifest()
    print(len(todo) - len(bad), 'تم،', len(bad), 'فشل'); [print(b) for b in bad[:10]]
if __name__ == '__main__': main()
