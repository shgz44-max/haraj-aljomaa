import json,sys,time,uuid,urllib.request as u,urllib.error
def post(p,b,h={}):
    r=u.Request('https://api.fasihtts.com/'+p,json.dumps(b).encode(),{'content-type':'application/json','user-agent':'haraj-game/1.0',**h})
    try:
        with u.urlopen(r,timeout=60) as x:return x.status,json.load(x)
    except urllib.error.HTTPError as e:return e.code,e.read().decode()[:600]
if __name__=='__main__':
    b={'text':'يا هلا والله ومرحبا، اقلط شف اللي يعجبك.','voice':'ar-sa-najdi-fahad-male-2','dialect':'ar-sa-najdi','model':'hd',**json.loads(sys.argv[1] if len(sys.argv)>1 else '{}')}
    s,j=post('generate-tts-v2',b,{'Idempotency-Key':str(uuid.uuid4())});print(s,json.dumps(j,ensure_ascii=False)[:900])
    if s<300 and j.get('jobId'):
        for _ in range(20):
            time.sleep(2);s,k=post('get-long-tts-job',{'id':j['jobId']})
            if s!=200 or k.get('status') in('completed','failed'):break
        print(s,json.dumps(k,ensure_ascii=False)[:1500])
