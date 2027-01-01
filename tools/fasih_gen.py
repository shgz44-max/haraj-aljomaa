# gen.py jobs.json outdir : [{id,text,voice,dialect,style}]
import json,sys,time,uuid,subprocess,pathlib
from concurrent.futures import ThreadPoolExecutor
from fasih_api import post
def one(b,out):
    f=out/(b['id']+'.mp3')
    if f.exists():return
    q={'text':b['text'],'voice':b['voice'],'dialect':b['dialect'],'model':'hd'}
    if b.get('style'):q['styleInstruction']=b['style']
    key=str(uuid.uuid4());t=time.time()
    for n in range(8):
        s,j=post('generate-tts-v2',q,{'Idempotency-Key':key})
        if s in(429,500,502,503):time.sleep(4+n*3);continue
        break
    if s>299:return b['id'],s,j
    i=j['jobId'];open(out/'jobs.log','a').write(b['id']+' '+i+'\n')
    while time.time()-t<240:
        time.sleep(3);s,k=post('get-long-tts-job',{'id':i})
        if s!=200:continue
        k=k['job']
        if k['status']=='failed':return b['id'],k['error_message']
        if k.get('audio_url'):
            r=subprocess.run(['curl','-sSf','-m','60','-o',str(f),k['audio_url']],capture_output=True,text=True)
            return (b['id'],'تنزيل',r.stderr[:300],k['audio_url'].split('/')[2]) if r.returncode else (b['id'],'ok',round(time.time()-t))
    return b['id'],'مهلة',i
if __name__=='__main__':
    L=json.load(open(sys.argv[1]));out=pathlib.Path(sys.argv[2]);out.mkdir(exist_ok=True)
    with ThreadPoolExecutor(6) as p:
        for r in p.map(lambda b:one(b,out),L):
            if r:print(*r,flush=True)
