// موسيقى ومؤثرات، كلها مولّدة بالمتصفح بدون ملفات
const Snd=(()=>{
 let vo,ac,mus,fx,timer,step=0,next=0,on={music:true,fx:true};
 const init=()=>{if(ac){if(ac.state=='suspended')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  try{ac=new A()}catch(e){return}
  mus=ac.createGain();fx=ac.createGain();mus.connect(ac.destination);fx.connect(ac.destination);set(on);next=ac.currentTime+.1;timer=setInterval(sched,60)};
 const set=o=>{on=o;if(ac){mus.gain.value=on.music?.2:0;fx.gain.value=on.fx?.55:0;if(!on.fx)hush()}};
 const packs={};let turn=0;
 const load=who=>packs[who]||=fetch('voices/'+who+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete packs[who];throw e});
 const duck=v=>on.music&&mus.gain.setTargetAtTime(.2*v,ac.currentTime,.08);
 const hush=()=>{if(vo){const s=vo;vo=null;try{s.stop()}catch(e){}duck(1)}};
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
 const go=f=>(...a)=>{init();if(ac&&on.fx)f(ac.currentTime,...a)};
 return {init,set,
  tap:go(t=>tone(520,t,.06,.2,'triangle',380)),
  buy:go(t=>[523,659,784].forEach((f,i)=>tone(f,t+i*.08,.22,.3,'triangle'))),
  sell:go(t=>{[988,1319,1568,2093].forEach((f,i)=>tone(f,t+i*.06,.35,.2,'sine'))}),
  bad:go(t=>tone(210,t,.35,.3,'sawtooth',90)),
  event:go(t=>[392,392,587].forEach((f,i)=>tone(f,t+i*.13,.25,.3,'square'))),
  steps:go((t,d)=>{for(let i=0;i<Math.min(14,d/.38);i++)tone(i%2?120:105,t+.3+i*.38,.07,.22,'triangle',55)}),
  load,
  // تسجيلات الشخصيات: ملف واحد لكل شخصية voices/<id>.mp3 ، ومكان كل جملة داخله في voices.js
  voice:async id=>{init();const n=++turn,t0=performance.now();hush();if(!ac||!on.fx)return;
   const k=id.indexOf('_'),who=id.slice(0,k),at=self.VOICES?.[who]?.[id.slice(k+1)];if(!at)return;
   try{const b=await load(who),a=await new Promise((r,e)=>ac.decodeAudioData(b.slice(at[0],at[0]+at[1]),r,e));
    if(n!=turn||!on.fx||performance.now()-t0>3500)return;
    const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=1;s.buffer=a;s.connect(g).connect(ac.destination);duck(.3);s.onended=()=>{if(vo==s){vo=null;duck(1)}};s.start();vo=s}catch(e){}}
 }})();
