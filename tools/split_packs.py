"""يقسّم الأصوات لملفات صغيرة تتحمّل بسرعة على نت الجوال.
python3 tools/split_packs.py <مجلد فيه voices.js و voices/ بالترتيب القديم: ملف لكل شخصية>
ملفات الناتج: greet (كل التحيات، الأولى من كل بايع بالبداية) ، <id> كلام ، <id>_n أرقام ، <id>_i_<غرض> كل غرض لحاله."""
import re,json,sys,os,subprocess,shutil
from concurrent.futures import ThreadPoolExecutor
src=sys.argv[1];out='vo'
s=open(src+'/voices.js').read();b=s[s.index('{'):].rstrip().rstrip(';')
b=re.sub(r'(?m)^(\w+):',r'"\1":',b);V=json.loads(re.sub(r',\s*}\s*$','}',b))
raw={};jobs=[]
for w,o in V.items():
    for k,(a,l) in o.items():
        f=k.startswith('greet') and os.path.exists(f'{src}/voices/greet.mp3') and 'greet' or w
        raw.setdefault(f,open(f'{src}/voices/{f}.mp3','rb').read());jobs.append((w,k,raw[f][a:a+l]))
enc=lambda j:(j[0],j[1],subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],input=j[2],capture_output=True,check=True).stdout)
with ThreadPoolExecutor(8) as p: C=list(p.map(enc,jobs))
nums=lambda w,k:f'{w}_n' if w not in ('saad','majid','jaber','umw','saleh') else f'{w}_n'+(lambda v:k[0]+('0' if v<50 else '5') if v<100 else k[0]+'h' if v<1000 else 'k')(int(k[1:]))
P={}
for w,k,d in C:
    g='greet' if k.startswith('greet') else nums(w,k) if re.match(r'[nw]\d',k) else f'{w}_i_{k[5:]}' if k.startswith('item_') else w
    P.setdefault(g,[]).append((w,k,d))
num=lambda k:int((re.findall(r'_(\d+)$',k) or ['0'])[0])
shutil.rmtree(out);os.makedirs(out);names=sorted(P);R={w:{} for w in V}
for i,g in enumerate(names):
    L=P[g] if '_n' in g else sorted(P[g],key=lambda x:(x[1]!='intro',num(x[1])))
    at=0
    with open(f'{out}/{g}.mp3','wb') as f:
        for w,k,d in L: R[w][k]=[i,at,len(d)];at+=len(d);f.write(d)
J=lambda x:json.dumps(x,separators=(',',':'))
open('voices.js','w').write('// يتولّد من tools/split_packs.py : [رقم الملف، بداية الجملة، طولها] بالبايت\nself.VP='+J(names)+';\nself.VOICES={\n'+',\n'.join(f'{w}:{J(o)}' for w,o in R.items())+'\n};\n')
print(len(names),sum(len(d) for _,_,d in C)//1024,'KB')
