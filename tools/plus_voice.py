"""يولّد كلام plus.js (الحكايات والمنافس والمواسم) ويضيفه إلى vo/p_<الشخصية>.mp3 و voices.js : python3 tools/plus_voice.py <مجلد الخام> [pack]"""
import re,sys,json,pathlib,subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'tools')
from fasih_make import job
from fasih_gen import one
out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
t=open('plus.js',encoding='utf8').read();P=t[t.index('const PLUS={'):t.index('for(const w in PLUS)')]
L={w:dict(re.findall(r"(\w+):'([^']*)'",b)) for w,b in re.findall(r'(?ms)^ (\w+):\{(.*?)\}(?:,|\n)',P)}
for i,o,s in re.findall(r"(?m)^\[*\['(\w+)','[^']*',\d+,'\w+','(\w+)','[^']*','([^']*)'",t):L[o]['item_'+i]=s
L['gal']=L['you'];M={'st1':'يحكي ذكرى قديمة بشوق','st2':'يحكي من قلبه','st3':'متأثر وصادق','sth':'ممتن وفرحان','steal':'ينادي بصوت عالي','star':'متحمس قدام الكاميرا','ret':'معصّب','retno':'معصّب'}
SAY=json.loads(pathlib.Path('tools/tashkeel.json').read_text(encoding='utf8'))
J=[job(w,f'{w}_{k}',SAY.get(f'{w}_{k}',s),M.get(k,'')) for w in L for k,s in L[w].items()]
print(len(J),sum(len(j['text'])for j in J),'حرف',{w:len(x)for w,x in L.items()})
if sys.argv[2:]!=['pack']:
    with ThreadPoolExecutor(int(__import__('os').environ.get('JOBS',14))) as p:
        for r in p.map(lambda b:one(b,out),J):
            if r and r[1]!='ok':print(*r,flush=True)
    sys.exit()
v=open('voices.js',encoding='utf8').read();VP=json.loads(re.search(r'self\.VP=(\[.*?\]);',v)[1]);T=0
for w,x in L.items():
    B=b'';E=''
    for k in x:
        d=subprocess.run(['ffmpeg','-v','error','-i',str(out/f'{w}_{k}.mp3'),'-af','loudnorm=I=-16:TP=-1.5,silenceremove=start_periods=1:start_threshold=-45dB','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],capture_output=True,check=True).stdout
        v=re.sub(r'(?m)(^%s:\{.*?)"%s":\[\d+,\d+,\d+\],?'%(w,k),r'\1',v)
        if 'p_'+w not in VP:VP.append('p_'+w)
        E+=f'"{k}":[{VP.index("p_"+w)},{len(B)},{len(d)}],';B+=d
    open(f'vo/p_{w}.mp3','wb').write(B);T+=len(B)
    if re.search(r'(?m)^%s:\{'%w,v):v=re.sub(r'(?m)^%s:\{'%w,lambda m:m[0]+E,v)
    else:v=v.replace('self.VOICES={\n','self.VOICES={\n'+w+':{'+E.rstrip(',')+'},\n',1)
v=re.sub(r'self\.VP=\[.*?\];',lambda _:'self.VP='+json.dumps(VP,separators=(',',':'))+';',v);open('voices.js','w',encoding='utf8').write(v);print(T/6000,'ث')
