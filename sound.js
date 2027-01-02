// موسيقى ومؤثرات، كلها مولّدة بالمتصفح بدون ملفات
const Snd=(()=>{
 let tot=0,vo,ac,mus,fx,timer,step=0,next=0,on={music:true,fx:true};
 const init=()=>{if(ac){if(ac.state=='suspended')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  try{ac=new A()}catch(e){return}
  mus=ac.createGain();fx=ac.createGain();mus.connect(ac.destination);fx.connect(ac.destination);set(on);samples();next=ac.currentTime+.1;timer=setInterval(sched,60)};
 const set=o=>{on=o;if(ac){mus.gain.value=on.music?.2:0;fx.gain.value=on.fx?.55:0;if(!on.fx)hush()}};
 const packs={};let turn=0,chain=Promise.resolve();
 // الملف يتحمّل بالتدريج، وكل جملة تشتغل أول ما توصل بدون ما تنتظر الباقي
 const size=p=>{let m=0;for(const w in self.VOICES)for(const k in VOICES[w]){const a=VOICES[w][k];if(a[0]==p)m=Math.max(m,a[1]+a[2])}return m};
 let busy=0;const load=(name,bg)=>{const p=self.VP?self.VP.indexOf(name):-1;if(p<0)return{run:Promise.resolve(),got:0,w:[]};if(packs[p]){const P=packs[p];if(!bg&&P.bg){P.bg=0;if(!P.end){busy++}}return P}const P=packs[p]={got:0,w:[],bg};if(!bg)busy++;
  const wake=()=>{P.w=P.w.filter(([e,ok,no])=>P.got>=e?ok():P.err?no():1)};
  P.run=(async()=>{const r=await fetch('vo/'+name+'.mp3');if(!r.ok)throw 0;P.u=new Uint8Array(size(p));const add=c=>{P.u.set(c.subarray(0,P.u.length-P.got),P.got);P.got+=c.length;wake()};
   if(!r.body?.getReader)return add(new Uint8Array(await r.arrayBuffer()));const rd=r.body.getReader();for(;;){while(P.bg&&busy>0)await new Promise(r=>setTimeout(r,150)); // التحميل الهادي يوقف إذا فيه صوت مطلوب الحين
    const{done,value}=await rd.read();if(done)return;add(value)}})().catch(()=>{delete packs[p];P.err=1;wake()}).finally(()=>{P.end=1;if(!P.bg)busy--});return P};
 const where=id=>{if(self.GIRL&&id.startsWith('you_')&&self.VOICES?.gal)id='gal'+id.slice(3);const k=id.indexOf('_');return self.VOICES?.[id.slice(0,k)]?.[id.slice(k+1)]};
 const ready=id=>{const a=where(id),P=a&&packs[a[0]];return !!P&&P.got>=a[1]+a[2]};
 const bytes=async([p,s,l])=>{const P=load(self.VP[p]);if(P.got<s+l)await new Promise((ok,no)=>P.w.push([s+l,ok,no]));return P.u.slice(s,s+l).buffer};
 const duck=v=>on.music&&mus.gain.setTargetAtTime(.2*v,ac.currentTime,.08);
 const hush=()=>{if(vo){const s=vo;vo=null;s.forEach(x=>{try{x.stop()}catch(e){}});duck(1)}};
 const pl={};
 const pluck=(f,t,v)=>{ // وتر عود
  if(!pl[f]){const sr=ac.sampleRate,n=sr*1.1|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),p=Math.round(sr/f);for(let i=0;i<p;i++)d[i]=Math.random()*2-1;for(let i=p;i<n;i++)d[i]=.4965*(d[i-p]+d[i-p+1]);pl[f]=b}
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=pl[f];g.gain.value=v;s.connect(g).connect(mus);s.start(t)};
 const tone=(f,t,d,v,type='sine',f2,out=fx)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d)};
 const S=[146.8,155.6,185,196,220,233.1,261.6,293.7];
 const M=[0,-1,2,3,4,-1,3,2, 3,-1,4,5,4,3,2,-1, 4,-1,5,6,7,-1,6,5, 4,3,2,3,1,-1,0,-1];
 const sched=()=>{if(document.hidden||!on.music){next=ac.currentTime+.1;return}
  while(next<ac.currentTime+.2){const k=step%32,n=M[k];if(n>=0)pluck(S[n],next,.55);if(k%8==0)pluck(73.4,next,.5);
   if([0,3,4].includes(k%8))tone(k%8==3?150:95,next,.2,.6,'sine',50,mus);else if(k%2==0)tone(900,next,.04,.09,'triangle',400,mus);
   next+=.23;step++}};
 // ورق وعملات حقيقية (Kenney، رخصة CC0). كل مرة نسخة غير اللي قبلها وبطبقة مختلفة شوي
 const sm={};let sl=0;const samples=()=>{for(const k of ['note','coin'])for(const i of [1,2,3])fetch(`sfx/${k}${i}.mp3`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>(sm[k]||=[]).push(b)).catch(()=>{})};
 const smp=(k,t)=>{const a=sm[k];if(!a){const f=k=='coin'?3000:900;tone(f,t,.2,.16,k=='coin'?'sine':'triangle',k=='coin'?0:300);return}
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=a[sl++%a.length];s.playbackRate.value=.95+Math.random()*.1;g.gain.value=.9;s.connect(g).connect(fx);s.start(t)};
 const go=f=>(...a)=>{init();if(ac&&on.fx)f(ac.currentTime,...a)};
 return {init,set,turn:()=>turn,shut:()=>{turn++;hush()},
  tap:go(t=>tone(520,t,.06,.2,'triangle',380)),
  buy:go(t=>[523,659,784].forEach((f,i)=>tone(f,t+i*.08,.22,.3,'triangle'))),
  hit:go(t=>{tone(880,t,.09,.3,'triangle',1320);tone(1760,t+.06,.16,.2,'sine')}),
  // عملات ترنّ، وورق يخشخش
note1:go(t=>smp('note',t)),coin1:go(t=>smp('coin',t)),
  coins:go(t=>{for(let i=0;i<4;i++)smp('coin',t+i*.09)}),
  paper:go(t=>{const sr=ac.sampleRate,n=sr*.5|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0);let e=0;for(let i=0;i<n;i++){const x=i/n;if(i%(sr*.011|0)==0)e=Math.random()**2;d[i]=(Math.random()*2-1)*(.15+e)*(x<.45?Math.sin(x/.45*3.14):.8*Math.sin((x-.45)/.55*3.14))}
   const s=ac.createBufferSource(),q=ac.createBiquadFilter(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='peaking';q.frequency.value=4200;q.gain.value=9;h.type='highpass';h.frequency.value=1700;g.gain.value=.55;s.connect(h).connect(q).connect(g).connect(fx);s.start(t)}),
  bonk:go(t=>{tone(190,t,.16,.7,'triangle',70);tone(900,t,.05,.35,'square',300);[1400,1700,1500].forEach((f,i)=>tone(f,t+.16+i*.12,.16,.1,'sine',f*1.25))}),
  sell:go(t=>{[988,1319,1568,2093].forEach((f,i)=>tone(f,t+i*.06,.35,.2,'sine'))}),
  bad:go(t=>tone(210,t,.35,.3,'sawtooth',90)),
  event:go(t=>[392,392,587].forEach((f,i)=>tone(f,t+i*.13,.25,.3,'square'))),
  meow:go(t=>{tone(520,t,.16,.2,'sawtooth',880);tone(880,t+.15,.34,.2,'sawtooth',430)}),
  steps:go((t,d)=>{for(let i=0;i<Math.min(14,d/.38);i++)tone(i%2?120:105,t+.3+i*.38,.07,.22,'triangle',55)}),
  load,ready,
  // كم تحمّل من الأصوات كلها، من 0 إلى 1
  prog:()=>{tot||=self.VP.reduce((a,_,p)=>a+size(p),0);return Object.values(packs).reduce((a,P)=>a+P.got,0)/tot},
 want:ids=>ids.forEach(id=>{const a=where(id);a&&load(self.VP[a[0]])}),
  // تسجيلات الشخصيات: ملفات صغيرة لكل شخصية vo/<id>.mp3 ، ومكان كل جملة داخله في voices.js
  // ids: جمل تنقال ورا بعض. wait: ينتظر الكلام اللي قبله يخلص
  voice(ids,wait){init();if(!wait){turn++;hush()}if(!ac||!on.fx)return;
   const n=turn,t0=performance.now(),late=()=>n!=turn||!on.fx||performance.now()-t0>(wait?12000:4000);
   const clips=[ids].flat().map(async id=>{const key=id.slice(id.indexOf('_')+1),at=where(id);if(!at)return;
    const b=await bytes(at);return new Promise(r=>ac.decodeAudioData(b,b=>{b.num=/^[nw]\d/.test(key);r(b)},()=>r()))});
   chain=(wait?chain:Promise.resolve()).then(async()=>{const bs=(await Promise.all(clips)).filter(Boolean);if(late()||!bs.length)return;
    duck(.3);let t=ac.currentTime+.02,last;vo=[];
    for(const b of bs){if(b.num&&vo.length)t+=b==bs.find(x=>x.num)?.12:.05; // نَفَس خفيف قبل السعر وبين كلماته
     const d=b.getChannelData(0);let x=0,y=d.length-1;while(x<y&&Math.abs(d[x])<.008)x++;while(y>x&&Math.abs(d[y])<.008)y--; // يشيل السكوت عشان السعر يلصق بالجملة
     const a=Math.max(0,x/b.sampleRate-.02),l=(y-x)/b.sampleRate+.06;last=ac.createBufferSource();last.buffer=b;last.connect(ac.destination);last.start(t,a,l);t+=l;vo.push(last)}
    const mine=vo;await new Promise(r=>last.onended=r);if(vo==mine){vo=null;duck(1)}}).catch(()=>{})}
 }})();
