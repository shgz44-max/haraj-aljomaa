"""يولّد صوت اللاعبة (بنت) من جمل اللاعب في talk.js والنداءات، ويضيفه إلى vo/gal.mp3 و voices.js : python3 tools/gal_voice.py <مجلد الخام> [pack]"""
import re,sys,json,csv,pathlib,subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'tools')
import fasih_make as F
from fasih_gen import one
out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
v=open('voices.js',encoding='utf8').read()
T=open('talk.js',encoding='utf8').read();Y=dict(re.findall(r"(\w+):'([^']*)'",T[T.index(' you:{'):T.index('// البنت')if'// البنت'in T else None]))
G=dict(re.findall(r"(\w+):'([^']*)'",T[T.index('// البنت'):]))if'// البنت'in T else{}
C={r[5]:r[4] for r in list(csv.reader(open('الأصوات-جدول.csv',encoding='utf-8-sig',newline='')))[1:]}
L={}
for k in re.findall(r'"([^"]+)":\[',re.search(r'(?m)^you:\{(.*?)\}',v)[1]):
    t=G.get(k)or F.SAY.get('you_'+k)or C.get('you_'+k)or Y[k];L[k]=re.sub(r'\s*:?\s*\{p\}','',t).strip()
J=[F.job('gal',f'gal_{k}',t,F.TAG.get(f'you_{k}','')) for k,t in L.items()]
print(len(J),sum(len(j['text'])for j in J),'حرف')
if sys.argv[2:]!=['pack']:
    with ThreadPoolExecutor(14) as p:
        for r in p.map(lambda b:one(b,out),J[:int(sys.argv[2])] if sys.argv[2:] else J):
            if r and r[1]!='ok':print(*r,flush=True)
    sys.exit()
B=b'';E=[]
for k in L:
    d=subprocess.run(['ffmpeg','-v','error','-i',str(out/f'gal_{k}.mp3'),'-af','loudnorm=I=-16:TP=-1.5,silenceremove=start_periods=1:start_threshold=-45dB','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],capture_output=True,check=True).stdout
    E.append((k,len(B),len(d)));B+=d
open('vo/gal.mp3','wb').write(B)
VP=json.loads(re.search(r'self\.VP=(\[.*?\]);',v)[1])
if 'gal' not in VP:VP.append('gal')
v=re.sub(r'self\.VP=\[.*?\];',lambda _:'self.VP='+json.dumps(VP,separators=(',',':'))+';',v)
v=re.sub(r'(?m)^gal:\{.*\},?\n','',v);s='gal:{'+','.join(f'"{k}":[{VP.index("gal")},{a},{n}]'for k,a,n in E)+'},\n'
v=v.replace('self.VOICES={\n','self.VOICES={\n'+s,1);open('voices.js','w',encoding='utf8').write(v);print(len(B)/6000,'ث')
