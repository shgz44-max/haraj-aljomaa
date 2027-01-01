"""يولّد صوت الأغراض الغريبة (odd.js) ويضيفها إلى vo/ و voices.js : python3 tools/odd_voice.py <مجلد الخام>"""
import re,sys,json,pathlib,subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'tools')
from fasih_make import job
from fasih_gen import one
out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
L=re.findall(r"^\['(\w+)','[^']*',\d+,\d,'(\w+)','[^']*','([^']*)'",open('odd.js',encoding='utf8').read(),re.M);print(len(L))
L=[(f'item_{i}',s,t,f'{s}_i_{i}') for i,s,t in L]
# جمل اللاعب الجديدة
T=open('talk.js',encoding='utf8').read();L+=[(k,'you',re.search(r"[ ,{]%s:'([^']*)'"%k,T)[1],f'you_x_{k}') for k in('rank','open','st3','polish')]
SAY=json.loads(pathlib.Path('tools/tashkeel.json').read_text(encoding='utf8'))
J=[job(s,f'{s}_{i}',SAY.get(f'{s}_{i}',t)) for i,s,t,_ in L]
with ThreadPoolExecutor(8) as p:
    for r in p.map(lambda b:one(b,out),J):
        if r and r[1]!='ok':print(*r)
v=open('voices.js',encoding='utf8').read();VP=json.loads(re.search(r'self\.VP=(\[.*?\]);',v)[1])
for i,s,t,n in L:
    f=out/f'{s}_{i}.mp3'
    if not f.exists():continue
    d=subprocess.run(['ffmpeg','-v','error','-i',str(f),'-af','loudnorm=I=-16:TP=-1.5,silenceremove=start_periods=1:start_threshold=-45dB','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],capture_output=True,check=True).stdout
    open(f'vo/{n}.mp3','wb').write(d)
    if n not in VP:VP.append(n)
    v=re.sub(r'"%s":\[\d+,0,\d+\],?'%i,'',v);v=re.sub(r'(?m)^%s:\{'%s,'%s:{"%s":[%d,0,%d],'%(s,i,VP.index(n),len(d)),v)
v=re.sub(r'self\.VP=\[.*?\];',lambda _:'self.VP='+json.dumps(VP,separators=(',',':'))+';',v);open('voices.js','w',encoding='utf8').write(v);print(len(VP))
