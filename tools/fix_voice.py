"""يعيد توليد جمل محددة بعد ما يتغيّر نصها، ويحطها في vo/fix.mp3 : python3 tools/fix_voice.py <مجلد الخام> [pack]
FIX: رقم الجملة (زي you_intro) ونصها الجديد"""
import re,sys,json,pathlib,subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'tools')
from fasih_make import job
from fasih_gen import one
Y={'intro':'أول مرة أدخل السوق! بشتري برخيص، وأفاوض، وأبيع بأغلى.','shut':'سوق الليل ما يفتح إلا بعد المغرب.','new2':'انفتح لي سوق الليل!','open':'انفتح لي شي جديد!','leave':'باقي وقت! إذا روّحت ما أرجع إلا الجمعة الجاية.','zone2':'سوق الليل يبي سمعة أكثر.'}
FIX={**{f'{w}_{k}':t for w in('you','gal') for k,t in Y.items()},'you_win':'صرت شيخ السوق!','gal_win':'صرت شيخة السوق!','sami_bye_1':'بنسوي مقطع: أغلى بسطة في السوق.','rashid_bye_3':'بشتري السوق كله وأرجع لك.','issam_bye_4':'حتى السوق صار يرفع الضغط!'}
out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
if sys.argv[2:]!=['pack']:
    with ThreadPoolExecutor(int(__import__('os').environ.get('JOBS',14))) as p:
        for r in p.map(lambda b:one(b,out),[job(i.split('_')[0],i,t) for i,t in FIX.items()]):
            if r and r[1]!='ok':print(*r)
    sys.exit()
v=open('voices.js',encoding='utf8').read();VP=json.loads(re.search(r'self\.VP=(\[.*?\]);',v)[1]);B=b''
if 'fix' not in VP:VP.append('fix')
for i in FIX:
    w,k=i.split('_',1);d=subprocess.run(['ffmpeg','-v','error','-i',str(out/f'{i}.mp3'),'-af','loudnorm=I=-16:TP=-1.5,silenceremove=start_periods=1:start_threshold=-45dB','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],capture_output=True,check=True).stdout
    v,n=re.subn(r'(?m)(^%s:\{.*?"%s":)\[\d+,\d+,\d+\]'%(w,k),lambda m:f'{m[1]}[{VP.index("fix")},{len(B)},{len(d)}]',v);assert n==1,(i,n);B+=d
open('vo/fix.mp3','wb').write(B);v=re.sub(r'self\.VP=\[.*?\];',lambda _:'self.VP='+json.dumps(VP,separators=(',',':'))+';',v);open('voices.js','w',encoding='utf8').write(v);print(len(B)/6000,'ث')
