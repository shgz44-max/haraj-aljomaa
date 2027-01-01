#!/usr/bin/env python3
"""يولّد جمل الشخصيات من FasihTTS. يكمّل من وين ما وقف.
  python3 tools/fasih_make.py <مجلد الخام> [lines|numbers] [id ...]
الأصوات المختارة في tools/fasih-map.json . بعدها: python3 tools/fasih_pack.py <مجلد الخام>"""
import csv, json, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
from fasih_gen import one
ROOT = pathlib.Path(__file__).resolve().parent.parent
MAP = json.loads((ROOT/'tools/fasih-map.json').read_text(encoding='utf8'))
MOOD = {'laughs': 'يضحك وهو يتكلم', 'sighs': 'يتنهّد بأسف', 'whispers': 'يهمس كأنه يقول سر', 'gasps': 'منصدم ومتفاجئ', 'angry': 'معصّب', 'shout': 'ينادي بصوت عالي', 'excited': 'متحمس', 'crying': 'شوي ويبكي', 'annoyed': 'متضايق', 'sarcastic': 'يتمسخر'}
TAG = {i: next((v for k, v in MOOD.items() if k in t), '') for t, s in json.loads((ROOT/'tools/tags.json').read_text(encoding='utf8')).items() for i in s.split()}
ONE = {5: 'خمسة', 10: 'عشرة', 15: 'خمسطعش'}
for i, t in enumerate('عشرين ثلاثين أربعين خمسين ستين سبعين ثمانين تسعين'.split(), 2): ONE[i*10] = t; ONE[i*10+5] = 'خمسة و' + t
for i, t in enumerate('مية ميتين ثلاثمية أربعمية خمسمية ستمية سبعمية ثمانمية تسعمية'.split(), 1): ONE[i*100] = t
for i, t in enumerate(['ألف', 'ألفين', 'ثلاثة آلاف', 'أربعة آلاف', 'خمسة آلاف', 'ستة آلاف', 'سبعة آلاف', 'ثمانية آلاف', 'تسعة آلاف'], 1): ONE[i*1000] = t
WORDS = [(f'n{k}', t) for k, t in ONE.items()] + [(f'w{k}', 'و' + t) for k, t in ONE.items()] + [('sar', 'ريال'), ('give', 'أعطيك'), ('tm', 'تم')]
# النطق بالحركات الكاملة للجمل اللي تحتاج. المعروض على الشاشة يبقى بدون حركات
SAY = json.loads((ROOT/'tools/tashkeel.json').read_text(encoding='utf8'))
def job(w, i, t, mood=''):
    m = MAP[w]; return dict(id=i, text=t, voice=m['voice'], dialect=m['dialect'], style=(m['style'] + (f' في هالجملة: {mood}.' if mood else ''))[:490])
def lines():
    R = list(csv.reader(open(ROOT/'الأصوات-جدول.csv', encoding='utf-8-sig', newline='')))[1:]
    return [job(r[5].split('_')[0], r[5], SAY.get(r[5], r[4]), TAG.get(r[5], '') or ('معصّب' if '_angry_' in r[5] else '')) for r in R if r[5].split('_')[0] in MAP]
CUT = 19  # كل مجموعة أرقام بطلب واحد، وتنقص بعدين عند السكتات
def numbers():
    who = [w for w in 'saad majid jaber umw saleh naser dhaim othman'.split()]
    return [dict(job(w, f'{w}__num{g}', '\n'.join(t + '.' for _, t in WORDS[g*CUT:(g+1)*CUT])), style='يقرأ قائمة كلمات منفصلة بنبرة عادية ثابتة، ويسكت ثانية كاملة بين كل كلمة والثانية. ' + ('بدون تنهّد ولا مط.' if w == 'naser' else MAP[w]['style'].split('.')[1])) for w in who for g in range(-(-len(WORDS)//CUT))]
if __name__ == '__main__':
    out = pathlib.Path(sys.argv[1]); out.mkdir(exist_ok=True, parents=True); only = sys.argv[3:]
    L = [j for j in (numbers() if sys.argv[2:3] == ['numbers'] else lines()) if not only or j['id'].split('_')[0] in only]
    L = [j for j in L if not (out/(j['id']+'.mp3')).exists()]; print(len(L), 'باقي', sum(len(j['text']) for j in L), 'حرف', flush=True)
    bad = 0
    with ThreadPoolExecutor(int(__import__('os').environ.get('JOBS', 14))) as p:
        for r in p.map(lambda b: one(b, out), L):
            if r and r[1] != 'ok': bad += 1; print(*r, flush=True)
    print('خلص، فشل', bad)
