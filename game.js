{
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],r5=n=>Math.max(5,Math.round(n/5)*5),ch=p=>Math.random()<p;
const fmt=n=>Math.round(n).toLocaleString('en-US'),sar=n=>fmt(n)+' ريال',fill=(s,p)=>s.replace('{p}',fmt(p));
// يلف على كل الجمل قبل ما يعيد وحدة
const bags={},draw=(k,n)=>{let b=bags[k];if(!b||!b.q.length){const q=[...Array(n).keys()].sort(()=>Math.random()-.5);if(b&&n>1&&q[q.length-1]==b.l)q.unshift(q.pop());b=bags[k]={q,l:b?.l}}return b.l=b.q.pop()};
const RM=matchMedia('(prefers-reduced-motion:reduce)');
const KEY='haraj-aljomaa-1',DAY=360,CM=[.55,.85,1.1],CN=['تعبانة','مستعملة','نظيفة'];
let S,Z=0,V={v:'market'},say='',mood=0,cust=[],gone=[],modal=null,auc=null;

const fresh=()=>{const s={v:1,cash:300,rep:0,day:1,t:0,lv:0,uid:1,inv:[],stock:{},tools:[],seen:{},ev:0,lastEv:0,tot:0,led:{buy:0,sell:0,n:0},snd:{music:true,fx:true},intro:0,won:0,worker:0,cheap:null,f:null};S=s;restock();boot();return s};
// مكان البضاعة: كل سوق له بضاعته
const SK=(id,z=Z)=>z?id+z:id,ph=()=>S.t<130?0:S.t<240?1:2,isOpen=z=>S.rep>=PLACES[z].rep;
function mk(t,s,rr=.07){const b=ITEMS[t],honest=s?s.honest:.6,cond=pick([0,1,1,2,2]),flaw=ch(honest<.3?.42:.24),rare=ch(rr);
 let per=b.base*CM[cond]*(flaw&&honest>.5?.5:1)*(s&&s.odd?rnd(.4,1.7):rnd(.75,1.2)),ask=r5(per*1.2);
 return{id:S.uid++,t,cond,flaw,rare,k:{},ask,min:r5(ask*(s?s.floor:.6)*rnd(.9,1.08)),pat:s?s.pat:4,used:{},r:0}}
function restock(only){PLACES.forEach((P,z)=>SELLERS.forEach(s=>{if(only&&S.stock[SK(s.id,z)])return;const g=s.goods.slice().sort(()=>Math.random()-.5),ok=t=>ITEMS[t].base<=Math.max(220,S.cash*1.1),a=g.filter(ok),d=g.filter(t=>!ok(t));S.stock[SK(s.id,z)]=[...a.slice(0,d.length?4:5),...d].slice(0,5).sort(()=>Math.random()-.5).map(t=>mk(t,s,P.rare))}))}
const val=(i,noflaw)=>ITEMS[i.t].base*CM[i.cond]*(i.flaw&&!noflaw?.4:1)*(i.rare?3.5:1);
/* ---------- أهداف اليوم ---------- */
const cat=t=>ITEMS[t].o,allS=()=>Object.values(S.stock).flat();
const isHot=t=>S.f.hot==cat(t);
function boot(){const o={buy:0,sell:0,cut:0,perfect:0,counter:0,double:0,hot:0,order:0,visit:0,streak:0,thief:0,honest:0};
 restock(1);S.f={hot:'',order:null,q:[],streak:0,best:0,med:{},pl:0,tea:0,dust:0,tut:S.tot||S.inv.length||S.day>1?1:0,...S.f};S.f.st={...o,...S.f.st};if(S.f.tut&&!S.f.q.length)newDay()}
function newDay(){const f=S.f,L=SELLERS;f.news=1;if(f.dust=S.day>1&&ch(.22)?1:0)allS().forEach(i=>{i.ask=r5(i.ask*.88);i.min=Math.min(i.ask,r5(i.min*.88))});f.hot=pick(L).id;f.v=[];
 const T=L.flatMap(s=>S.stock[s.id].filter(i=>i.pat>0&&ITEMS[i.t].base<=Math.max(180,S.cash*.9)).map(i=>i.t)),t=T.length?pick(T):0;
 f.order=t?{t,w:Math.random()*FL.length|0,p:r5(ITEMS[t].base*rnd(1.35,1.6)),d:0}:null;
 const rw=r5(20+Math.min(280,Math.max(0,S.tot)*.03)),seen={};f.q=[];
 for(const q of QUESTS.slice().sort(()=>Math.random()-.5)){if(f.q.length>2)break;if(seen[q.k]||q.k=='order'&&!t)continue;seen[q.k]=1;f.q.push({...q,h:0,r:rw})}}
const party=[];// احتفالات تنتظر دورها
function did(k,n=1){const f=S.f;if(k!='streak')f.st[k]=(f.st[k]||0)+n;
 for(const q of f.q)if(q.k==k&&q.h<q.n){q.h=k=='streak'?Math.max(q.h,n):Math.min(q.n,q.h+n);if(q.h>=q.n){S.cash+=q.r;rep(1,'خلّصت هدف');party.push(['goal',q.t,q.r]);if(f.q.every(x=>x.h>=x.n)){rep(3,'خلّصت كل الأهداف');party.push(['all','وسمعتك زادت 3',0])}}}
 for(const m of MEDALS)if(!f.med[m.id]&&m.c(S)){f.med[m.id]=1;S.cash+=m.r;party.push(['medal',m.n,m.r])}}
function paper(){const f=S.f,o=f.order;f.news=0;$('toast').textContent='';Snd.event();ask('جريدة الحراج',`<div class="news">${f.dust?`<p class="dst">${talk('you','dust')}</p>`:''}<p class="hot">موضة اليوم: <b>${CATS[f.hot]}</b><br><small>الزباين يدفعون فيها أكثر</small></p>${o?`<div class="ord">${pic(o.t)}<p>طلب <b>${FL[o.w].n}</b>: ${ITEMS[o.t].n}<br>السعر <b class="good">${sar(o.p)}</b></p></div>`:''}${goals()}</div>`,[['يلا نبدأ',()=>{}]])}
const goals=()=>`<ul class="goals">${S.f.q.map(q=>`<li class="${q.h>=q.n?'ok':''}"><i></i><span>${q.t}</span><b>${q.h>=q.n?'تم':q.n>1?`${q.h} من ${q.n}`:fmt(q.r)+' ريال'}</b></li>`).join('')}</ul>`;

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rank=()=>RANKS.filter(r=>S.rep>=r[0]).pop()[1];
const listed=()=>S.inv.filter(i=>i.price);
const rep=(n,w)=>{const a=S.rep;S.rep=Math.max(0,a+n);n=S.rep-a;if(!n)return;if(w&&S.f){const l=S.f.rl||(S.f.rl=[]);if(l[0]?.[0]==w&&l[0][2]==S.day)l[0][1]+=n;else l.unshift([w,n,S.day]);l.length=Math.min(5,l.length)}repN+=n};
// عداد السمعة فوق: المؤشر يمشي من «ما ينعرف» لين «شيخ الحراج»
let repN=0,repP=null;const repPos=()=>{const i=RANKS.filter(r=>S.rep>=r[0]).length-1,a=RANKS[i],b=RANKS[i+1];return b?(i+(S.rep-a[0])/(b[0]-a[0]))/(RANKS.length-1)*100:100};
const repBar=()=>`<button class="rp" data-a="rep" aria-label="سمعتك ${S.rep}، ${rank()}"><svg viewBox="0 0 24 24" class="e"><path d="M4 11q0-9 8-9t8 9l-2 8q-6 5-12 0z" fill="#8c2a22"/><path d="M4 12h16l-1 5q-7 5-14 0z" fill="#3a1512"/><path d="M7 8.5l4 1.5M17 8.5l-4 1.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg><span class="tk"><i></i><u style="left:25%"></u><u style="left:50%"></u><u style="left:75%"></u><em id="rpm" style="left:${repP??repPos()}%"></em></span><svg viewBox="0 0 24 24" class="e"><path d="M3 19L2 7l6 5 4-9 4 9 6-5-1 12z" fill="#ffc53d" stroke="#2b1a12" stroke-width="1.6" stroke-linejoin="round"/></svg><b>${rank()}<small>${S.rep}</small></b></button>`;
function repMove(){const p=repPos();repP=p;requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('rpm');if(e)e.style.left=p+'%'}));if(repN){fx(`<div class="rpf ${repN<0?'no':''}"><span dir="ltr">${repN>0?'+':''}${repN}</span> سمعة</div>`,1700);repN=0}}
let tt;const toast=m=>{$('toast').classList.remove('tr');$('toast').innerHTML=`<span class="pop">${m}</span>`;clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',2600)};
const warm=(id,g=[],bg)=>{if(self.VOICES?.[id])return Promise.all([...g.map(t=>`${id}_i_${t}`),id,...(bg||!g.length?VP.filter(p=>p.startsWith(id+'_n')):[])].map(p=>Snd.load(p,bg).run))};
// شاشة التحميل: تحمّل كل الأصوات وتدخل لحالها. على النت البطيء يطلع زر «ادخل الحين» والباقي يكمّل وهو يلعب
function pre(){pre=()=>{};const el=$('load');if(!el)return;let end=0,shut=0;
 const first=['greet','you','you_n',...SELLERS.map(s=>s.id)],Q=[...first,...(self.VP||[]).filter(p=>!first.includes(p))];if(navigator.connection?.saveData)Q.length=3;
 const go=()=>{if(shut)return;shut=1;clearInterval(t);el.classList.add('bye');setTimeout(()=>el.remove(),RM.matches?0:450)},t0=Date.now();
 const t=setInterval(()=>{const k=end?1:Math.min(.99,Snd.prog());$('lbar').style.width=k*100+'%';$('lpc').textContent=Math.floor(k*100)+'%';if(end)return go();if(Date.now()-t0>7000&&(Snd.ready('you_intro')&&Snd.ready('saad_greet_1')||Date.now()-t0>15000))$('lgo').hidden=false},120);
 $('lgo').onclick=e=>{e.stopPropagation();Snd.init();go()};
 Promise.all([1,2,3,4].map(async()=>{while(Q.length)await Snd.load(Q.shift(),1).run})).then(()=>{end=1})}
// السعر بصوت الشخصية: قطع مسجلة تتركّب، مثل «ميتين» «وخمسة وثلاثين» «ريال»
const num=(w,p)=>{const o=[];for(const v of[p-p%1000,p%1000-p%100,p%100])if(v)o.push(`${w}_${o.length?'w':'n'}${v}`);return o.length&&o.every(i=>self.VOICES?.[w]?.[i.slice(w.length+1)])?o:[]};
// كلام من talk.js: ينقال ويرجع نصه
const talk=(w,k,p=0,wait)=>{const t=TALK[w][k];Snd.voice([`${w}_${k}`,...(/\{p\}/.test(t)?num(w,p):[])],wait);return fill(t,p)};
const me=(k,p,wait)=>toast(talk('you',k,p,wait));
function line(s,k,p,m,more=[]){let n=draw(s.id+k,s[k].length);if(!Snd.ready(`${s.id}_${k}_${n+1}`)){const a=s[k].map((_,i)=>i).filter(i=>Snd.ready(`${s.id}_${k}_${i+1}`));if(a.length)n=pick(a)}const t=s[k][n];say=fill(t,p);mood=m;Snd.voice([`${s.id}_${k}_${n+1}`,...(/\{p\}/.test(t)?num(s.id,p):[]),...more])}
const speak=(s,k,p,m=0)=>line(s,k,p,m);
function spend(m){const a=S.t;S.t=Math.min(DAY,S.t+m);
 if(S.worker&&V.v!='mine'&&V.v!='cust'&&Math.floor(a/30)<Math.floor(S.t/30)){const i=pick(listed()),sl=i&&val(i)*rnd(.8,1.3);if(i&&i.price<=sl){sold(i,i.price);me('boy',i.price,1)}}}
function sold(i,p){S.cash+=p;S.tot+=p-i.paid;S.led.sell+=p;S.led.n++;did('sell');if(p>=i.paid*2)did('double');if(isHot(i.t))did('hot');if(p>i.paid){S.f.streak++;S.f.best=Math.max(S.f.best,S.f.streak);did('streak',S.f.streak);if(S.f.streak%5==0)rep(2,'سلسلة ربح')}else S.f.streak=0;if(!S.f.tut){S.f.tut=1;newDay()}S.inv=S.inv.filter(x=>x!==i);if(V.v!='cust')cust=cust.filter(c=>c.i!=i.id);rep(1,'بعت غرض');Snd.sell()}
function own(i,p){S.cash-=p;i.paid=p;S.led.buy+=p;S.seen[i.t]=1;S.inv.push(i);did('buy');Snd.buy()}
const clock=()=>{const m=420+Math.round(S.t*2.5);return `${m/60|0}:${String(m%60).padStart(2,'0')}`};

/* ---------- العرض ---------- */
const B=(a,l,c='',d='')=>`<button class="b ${c}" data-a="${a}" ${d}>${l}</button>`;
function range(i){const b=ITEMS[i.t].base;return S.tools.includes('guide')?sar(b):`${fmt(r5(b*.65))} إلى ${sar(r5(b*1.4))}`}
function facts(i){const k=i.k,o=[];
 if(k.cond)o.push(`<span class="${i.cond?'good':'bad'}">الحالة ${CN[i.cond]}</span>`);
 if(k.flaw)o.push(i.flaw?'<span class="bad">فيها عيب</span>':'<span class="good">سليمة من العيوب</span>');
 if(k.rare&&i.rare)o.push(`<b class="good">نادرة: ${ITEMS[i.t].rare}</b>`);
 const w=S.f.order;return (w&&!w.d&&w.t==i.t?`<b class="tagx">طلب ${FL[w.w].n} بـ ${fmt(w.p)}</b> `:'')+(isHot(i.t)?'<b class="tagx h">موضة اليوم</b> ':'')+(o.join('، ')||'ما تعرف عنه شي للحين')}
const slider=(min,max,v,lab)=>`<div class="sl"><label for="sl">${lab}<b><output id="out">${fmt(v)}</output></b></label><button class="b" data-a="step:-5" aria-label="نقّص خمسة">−</button><input id="sl" type="range" min="${min}" max="${max}" step="5" value="${v}"><button class="b" data-a="step:5" aria-label="زِد خمسة">+</button></div>`;
const hearts=(n,m)=>`<span class="hearts" role="img" aria-label="الصبر ${n} من ${m}">${Array.from({length:m},(_,x)=>`<svg viewBox="0 0 24 22"><path d="M12 20Q1 12 2 6q2-6 8-3l2 2 2-2q6-3 8 3 1 6-10 14z" fill="${x<n?'#d8232a':'#8c7a68'}" stroke="#2b1a12" stroke-width="2.4"/></svg>`).join('')}</span>`;
const wall=(t,c)=>img('w-'+t+c,1000,450,()=>wallIn(t,c),'bg',1.6),counter=w=>img('c-'+w,1000,190,()=>counterIn(w),'cnt',1.6);
const town=(z=Z,p=z==2?2:ph())=>img(`t-${z}${p}`,1000,450,()=>placeIn(z,p),'bg',1.6),gmat=c=>img('g-'+c,1000,250,()=>gmatIn(c),'cnt gm',1.6);
const SZ={kiosk:[250,262,kioskIn],table:[250,234,tableIn],truck:[330,236,truckIn],mat:[350,242,matIn]};
const booth=(q,s)=>{const g=S.stock[SK(s.id)].map(x=>x.t),[w,h,f]=SZ[q.t],c=S.f.dust,x=q.t=='mat'?q.pose:q.t=='truck'?q.flip:0;
 return img(`b${JP}-${q.t}${x||''}-${s.id}${g}${c}`,w,h,()=>q.t=='mat'?f(s.id,s.look,x,g,c):x||q.t=='truck'?f(s.id,s.look,g,x,c):f(s.id,s.look,g,c),'',1.7)};
// البايع الجالس على الأرض في هذا السوق
const floor=()=>{const q=PLACES[Z].L.find(x=>x.id==V.s);return q?.t=='mat'&&q.pose};
const scene=s=>floor()?town():wall(s.wall,s.tarp);
const JP=self.JPILE=+(self.JPILE??1);const sideH=c=>[1,-1].map(q=>`<button class="heap hs ${c} ${q<0?'r':''}" data-a="junk" aria-label="خردة على الطرف">${img(`hs${q}-${JP}-${V.s}${Z}`,430,230,()=>heapIn(JP,V.s.length*5+V.s.charCodeAt(0)+Z+q+2,430,230,q),'',1.8)}</button>`).join('');
const heap=(c,k=0)=>`<button class="heap ${c}" data-a="junk" aria-label="كومة خردة">${img(`h-${JP}-${V.s}${Z}`,1000,230,()=>heapIn(JP,V.s.length*3+V.s.charCodeAt(1)+Z,1000,230),'',1.7)}</button>`;
// الخردة: زينة ورا البضاعة، ما تنباع
const jk=(sd,A)=>{const o=(sd.charCodeAt(0)*3+sd.charCodeAt(1)+Z*4)%JK.length;return A.map(([x,y,w],i)=>{const t=JK[(o+i*5)%JK.length];return `<button class="jk" style="left:${x}%;bottom:${y}px;width:${w}px" data-a="junk" aria-label="خردة">${img('j-'+t,100,100,()=>JUNK[t])}</button>`}).join('')};
const back=v=>`<button class="b bk" data-a="go:${v}">رجوع</button>`;
const bubble=(c='')=>`<div class="say ${c}" aria-live="polite">${say}</div>`;
const stand=(html,m=0)=>`<div class="act bob"><div class="${m<0?'mad':m>0?'joy':''}">${html}</div></div>`;
const walk=c=>{const e=performance.now()-c.t0;return `left:${c.slot*33+1}%;--d:${160+(3-c.slot)*200}px;--t:${c.dur}ms;--n:${Math.max(1,Math.round(c.dur/380))};--e:${-Math.round(e)}ms`};
const cface=(c,m=0)=>face('c'+c.f,FOLK[c.f],m);
const MW=[null,['tarp','#a5473a'],['zinc','#4f7f8f'],['tile','#3f7484']];

const VIEWS={
 market(){const z=Z,p=z==2?2:ph(),W=$('game').clientWidth,at=(x,w,y)=>{const m=Math.min(w*W/100,w>26?250:w>21&&y<300?188:w*9.4);return `left:${(x*W/100+(w*W/100-m)/2).toFixed(1)}px;width:${m.toFixed(1)}px;bottom:${450-y}px`};
  const o=S.f.order,has=o&&!o.d&&S.inv.some(i=>i.t==o.t),row=f=>PLACES[z].L.filter(q=>(q.t=='mat'&&q.y>300)==f).map(q=>{const s=SELLERS.find(x=>x.id==q.id);return `<button class="st ${q.t}${q.flip?' fl':''}" style="${at(q.x,q.w,q.y)}" data-a="enter:${s.id}">${booth(q,s)}<span class="nm" style="--c:${TINT[s.id]}">${s.n}<small>${SIGN[s.id]}</small></span></button>`}).join('');
  const k=PLACES[z].L.find(q=>q.t=='kiosk'&&(q.id!='saad')),cat=k?[k.x+k.w*.36,k.y-Math.min(k.w*W/100,188)/250*226]:[34,300];
  return `${town(z)}<h1 class="ttl">${z?PLACES[z].n:'حراج الجمعة'}</h1><div class="mk ${p==2?'nt':''}">${row(false)}
  ${z?'':`<button class="st" style="${at(2,17.5,236)}" data-a="go:tools">${img('shop',200,202,shopIn,'',1.7)}<span class="nm" style="--c:#8a6a1e">دكان العدة<small>عدد الفحص</small></span></button>`}
  <button class="cat" style="left:${cat[0]}%;bottom:${450-cat[1]}px" data-a="cat" aria-label="قطوة الحراج">${img('cat',100,60,catIn)}</button>
  ${crowd()}${p<2&&z<2?`<div class="kids"><div class="kd a">${walkS('kd0',KIDS[0],0,.62)}</div><div class="kd z">${walkS('kd1',KIDS[1],0,.56,0,1)}</div><div class="bll">${img('ball',50,50,ballIn)}</div></div>`:''}
  ${S.f.tut?`<button class="tea" style="left:${[88.5,79,59][z]}%" data-a="tea" aria-label="راعي الشاي، الكوب بخمسة">${fig('tea',TEAMAN)}<span class="ty">${img('tray',80,46,trayIn)}</span><span class="tp">شاي 5</span></button>`:''}${row(true)}
  <button class="st mi" style="${at(37.5,25,387)}" data-a="go:mine">${img(yk+'m-'+S.lv,300,204,()=>mineIn(S.lv),'',1.7)}<span class="gds l${S.lv}">${listed().slice(0,4).map(i=>pic(i.t)).join('')}</span><span class="nm red">بسطتك</span></button></div>${S.f.dust?'<div class="dusty"></div>':''}
  <nav class="bar2"><button class="sign" data-a="go:book">دفتر التاجر<small>أوسمة وأغراض</small></button><button class="note npb" data-a="people">جريدة الناس<b>طباعهم وأسرارهم</b></button>${S.f.tut?`<button class="note" data-a="board">أهداف اليوم<b>${S.f.q.filter(q=>q.h>=q.n).length} من ${S.f.q.length}</b></button>${o?`<button class="note or ${has?'has':''}" ${has?'data-a="order"':'data-a="board"'}>${pic(o.t)}<span>${o.d?'تسلّم':has?'سلّم الطلب':'مطلوب'}<b>${fmt(o.p)}</b></span></button>`:''}`:''}<button class="sign" data-a="zone">الأسواق<small>${z<2&&isOpen(z+1)?'غيّر المكان':z<2?`الجديد بسمعة ${PLACES[z+1].rep}`:PLACES[z].n}</small></button></nav>`},
 stall(){const s=curS(),g=S.stock[SK(s.id)],fl=floor();
  const it=i=>`<button class="it ${i.pat<=0?'off':''}" data-a="look:${i.id}">${pic(i.t)}<span>${ITEMS[i.t].n}</span>${S.f.order&&!S.f.order.d&&S.f.order.t==i.t?'<u>مطلوب</u>':''}${i.pat<=0?'<em>ما يبيعه</em>':i.asked?`<em>${fmt(i.ask)}</em>`:''}</button>`;
  const empty=g.length?'':'<p class="empty">خلّصت بضاعته! ارجع له الجمعة الجاية.</p>',
   ui=`<div class="sb">${bubble()}<button class="nt" data-a="who:${s.id}"><b>${s.n}</b> ${s.trait}</button></div>`,nav=`${back('market')}${S.inv.length?'<button class="b bk k2" data-a="go:mine">بسطتي</button>':''}`;
  if(fl)return `${town()}${JP?heap('hm'):''}${gmat(TINT[s.id])}${JP?sideH('fl'):jk(s.id,[[13,172,70],[22,196,58],[30,170,62],[62,172,62],[70,194,56],[77,170,70],[6,120,64],[88,120,66]])}<div class="sitm">${stand(fig(s.id,s.look,fl,mood),mood)}</div>${ui}<div class="top3 five">${g.map(it).join('')||empty}</div>${nav}`;
  return `${wall(s.wall,s.tarp)}${JP?heap('hk'):''}<div class="mid">${stand(face(s.id,s.look,mood),mood)}</div>${counter(1)}${JP?sideH(''):''}<div class="shelf">${g.slice(0,2).map(it).join('')}</div>${JP?'':jk(s.id,[[2,136,66],[10,150,54],[17,138,64],[25,150,54],[32,138,60],[60,138,60],[67,150,54],[74,138,64],[82,150,54],[90,136,66]])}
  ${ui}<div class="top3">${g.slice(2).map(it).join('')||empty}</div>${nav}`},
 item(){const s=curS(),i=curI();if(!i){V={v:'stall',s:s.id};return VIEWS.stall()}const fl=floor();
  const mx=Math.min(i.ask,Math.floor(S.cash/5)*5),mn=Math.min(mx,r5(i.ask*.25)),dead=i.pat<=0;
  return `${scene(s)}${JP?heap(fl?'hm':'hk'):''}${fl?gmat(TINT[s.id]):''}<div class="${fl?'lfs':'lft'}">${stand(fl?fig(s.id,s.look,fl,dead?-1:mood):face(s.id,s.look,dead?-1:mood),mood)}</div>${JP?(fl?'':counter(1))+sideH(fl?'fl':''):fl?jk(s.id,[[1,56,62],[38,160,58]]):counter(1)+jk(s.id,[[2,132,60],[11,146,50],[40,138,56]])}${bubble('side')}<div class="big">${pic(i.t)}</div>
  <section class="pan"><div class="hd"><h2>${ITEMS[i.t].n}</h2>${B('go:stall','رجوع','sm')}</div><p class="kv">سعر النظيف بالسوق: <b>${range(i)}</b><br>${facts(i)}</p>
  ${dead?'<p>زعل عليك وما عاد يبيع هالقطعة اليوم.</p>':`<div class="row">${i.asked?'':B('ask','بكم هذا؟','go')}${B('cond','وش حالته؟','',i.used.cond?'disabled':'')}${B('inspect','افحصه بنفسك','',i.used.ins==S.tools.length+1?'disabled':'')}</div>
  ${i.asked?`<div class="pr"><span>طالب ${i.ask0>i.ask?`<s>${fmt(i.ask0)}</s> `:''}<b>${fmt(i.ask)}</b> ريال</span>${S.f.tea&&i.pat<s.pat?B('give',`عطه شاي (${S.f.tea})`,'sm'):''}${hearts(i.pat,s.pat)}</div>${mx<5||mx<i.ask*.2?'<p class="bad">فلوسك ما تكفي تفاوض عليه.</p>':slider(mn,mx,Math.max(mn,Math.min(mx,r5(i.ask*.6))),'سومك')+`<div class="row">${B('offer','سُم','go')}${B('take',`خذه بـ ${fmt(i.ask)}`,'bl',S.cash<i.ask?'disabled':'')}</div>`}
  ${V.aim?aimBar():`<div class="row four">${B('tac:praise','امدح بضاعته','sm',i.used.praise?'disabled':'')}${B('tac:flaw','طلّع فيه عيب','sm',i.used.flaw?'disabled':'')}${B('tac:walk','سوّ نفسك ماشي','sm',i.used.walk?'disabled':'')}${B('tac:last','آخر كلام؟','sm',i.used.last?'disabled':'')}</div>`}`:''}`}</section>`},
 mine(){const l=listed(),w=MW[S.lv],n=LEVELS[S.lv].slots,sz=n<4?104:n<6?92:n<9?64:56;
  const gr=!S.lv,body2=(c,m,m2=1)=>gr?walkS('c'+c.f,FOLK[c.f],m,.52,c.t0/1e3,m2,.9,(c.t0+c.dur)/1e3):cface(c,m);return `${w?wall(...w):town()}${gr?gmat('#1f6f8f'):''}<div class="${gr?'yous':'you'}">${gr?fig(yk,YOU,'sit',l.length?1:0):face(yk,YOU,l.length?1:0)}</div><div class="q ${gr?'gr':''}">${gone.filter(c=>performance.now()<c.t0+c.dur).map(c=>`<div class="cu out" style="${walk(c)}"><div class="stp">${body2(c,c.m,0)}</div>${c.t?`<span class="got">${pic(c.t)}</span>`:''}</div>`).join('')}${cust.map((c,x)=>{const i=S.inv.find(k=>k.id==c.i);return i?`<button class="cu" style="${walk(c)}" data-a="serve:${x}" aria-label="${FL[c.f].n} يبي ${ITEMS[i.t].n}"><div class="stp">${body2(c,c.d.md)}</div><span class="want">${pic(i.t)}${hearts(c.pat,c.d.pat)}</span></button>`:''}).join('')||`<p class="empty">${l.length?'نادِ على الزباين عشان يجونك.':S.inv.length?'سعّر غرض من مخزونك أول.':'مخزونك فاضي. لف على البسطات واشترِ لك شي رخيص.'}</p>`}</div>${gr?'':counter(S.lv<3?1:0)}
  <div class="tray" style="--s:${sz}px${n>9?`;width:390px;right:auto;left:calc(58.5% - 195px)`:""}">${l.map(i=>`<button class="it" data-a="own:${i.id}" aria-label="${ITEMS[i.t].n}">${pic(i.t)}<em>${fmt(i.price)}</em></button>`).join('')}${Array.from({length:Math.max(0,n-l.length)},()=>'<button class="slot" data-a="go:inv" aria-label="مكان فاضي، اعرض غرض">+</button>').join('')}</div>
  <div class="dock">${B('call','نادِ على الزباين','go',l.length&&cust.length<3&&S.t<DAY?'':'disabled')}${B('go:inv',`المخزون (${S.inv.length})`)}${B('end','سكّر وروّح')}</div>${back('market')}`},
 inv(){const nx=LEVELS[S.lv+1],L=LEVELS[S.lv];
  return page('مخزونك',`<p>${L.n}: عارض ${listed().length} من ${L.slots}</p><div class="two">${S.inv.map(i=>`<div class="li">${pic(i.t)}<div><h3>${ITEMS[i.t].n}</h3><p class="kv">شريته بـ ${fmt(i.paid)}${i.price?`، وعارضه بـ <b>${fmt(i.price)}</b>`:''}<br>${facts(i)}</p></div>${B('own:'+i.id,i.price?'عدّل':'سعّر',i.price?'sm':'sm bl')}</div>`).join('')||'<p>ما عندك شي للحين. لف على البسطات واشترِ.</p>'}</div>
  ${nx?`<div class="li" style="grid-template-columns:150px 1fr auto">${img(yk+'m-'+(S.lv+1),300,204,()=>mineIn(S.lv+1),'',1.7)}<div><h3>طوّرها إلى ${nx.n}</h3><p class="kv">${nx.slots} أماكن عرض، والإيجار ${nx.fee} كل جمعة</p></div>${B('up',sar(nx.c),'bl',S.cash<nx.c?'disabled':'')}</div>`:'<h3>عندك أكبر محل في الحراج!</h3>'}`,'mine')},
 own(){const i=S.inv.find(x=>x.id==V.i);if(!i){V={v:'mine'};return VIEWS.mine()}
  const b=ITEMS[i.t].base,full=!i.price&&listed().length>=LEVELS[S.lv].slots,mx=r5(b*(i.rare&&i.k.rare?6:isHot(i.t)?2.8:2.2)),fx=r5(b*.12),v=i.price||r5(Math.min(mx,Math.max(i.paid*1.35,b*.9))),w=MW[S.lv];
  return `${w?wall(...w)+`<div class="lft">${face(yk,YOU,0)}</div>`+counter(1):town()+gmat('#1f6f8f')+`<div class="lfs">${fig(yk,YOU,'sit',0)}</div>`}<div class="big">${pic(i.t)}</div>
  <section class="pan"><div class="hd"><h2>${ITEMS[i.t].n}</h2>${B('go:mine','رجوع','sm')}</div><p class="kv">شريته بـ <b>${sar(i.paid)}</b><br>سعر النظيف بالسوق: <b>${range(i)}</b><br>${facts(i)}</p>
  <div class="row">${B('inspect','افحصه بنفسك','',i.used.ins==S.tools.length+1?'disabled':'')}${i.flaw&&i.k.flaw?B('fix',S.tools.includes('kit')?`صلّحه بـ ${fx}`:'يبي له عدة تصليح','bl',S.tools.includes('kit')&&S.cash>=fx?'':'disabled'):''}</div>
  ${slider(5,Math.max(mx,v),v,'سعر العرض')}${full?'<p class="bad">بسطتك مليانة. شيل غرض أو طوّرها.</p>':''}<div class="row">${B('list',i.price?'غيّر السعر':'اعرضه للبيع','go',full?'disabled':'')}${i.price?B('unlist','شيله من العرض'):''}</div></section>`},
 cust(){const c=cust[V.c],i=c&&S.inv.find(x=>x.id==c.i);if(!i){V={v:'mine'};return VIEWS.mine()}
  const w=MW[S.lv];return `${w?wall(...w)+`<div class="lft">${stand(cface(c,mood),mood)}</div>`+counter(S.lv<3?1:0):town()+gmat('#1f6f8f')+`<div class="lfs">${stand(fig('c'+c.f,FOLK[c.f],'sit',mood),mood)}</div>`}${bubble('side')}<button class="nt cn" data-a="who:${FL[c.f].id}"><b>${FL[c.f].n}</b> ${c.d.tr}</button><div class="big">${pic(i.t)}</div>
  <section class="pan"><div class="hd"><h2>${ITEMS[i.t].n}</h2>${c.done?'':hearts(c.pat,c.d.pat)}</div><p class="kv">عارضه بـ <b>${fmt(i.price)}</b>، وشريته بـ <b>${fmt(i.paid)}</b><br>${facts(i)}</p>
  ${c.done?B('gone','ارجع لبسطتك','bl'):V.aim?aimBar():`${B('cyes',`بعه بـ ${sar(c.offer)}`,'go')}${c.offer<i.price?slider(c.offer,i.price,r5((c.offer+i.price)/2),'سعرك')+B('ccount','رد عليه بسعرك','bl'):''}<div class="row">${i.flaw&&i.k.flaw&&!c.told?B('ctell','علّمه بالعيب'):''}${c.sweet||c.offer>=i.price?'':B('sweet','زيّن له البضاعة')}${B('cno','ما أبيع')}</div>`}</section>`},
 tools(){const c=(n,d,b)=>`<div class="li" style="grid-template-columns:1fr auto"><div><h3>${n}</h3><p class="kv">${d}</p></div>${b}</div>`;return page('دكان العدة',`<p>كل أداة تكشف لك شي ما يقوله البائع.</p><div class="two">${TOOLS.map(t=>c(t.n,t.d,S.tools.includes(t.id)?'<b class="good">عندك</b>':B('tool:'+t.id,sar(t.c),'sm bl',S.cash<t.c?'disabled':''))).join('')}${c('صبي البسطة','يبيع لك بسعر العرض وأنت تلف',S.worker?'<b class="good">يشتغل عندك</b>':B('worker','700 ريال','sm bl',S.cash<700?'disabled':''))}</div>`)},
 me(){const m={...MDEF,...S.f.me},t=MLOOK[V.t||0],[,k,o,c,cn]=t;
  return `${town()}<section class="paper dr"><div class="hd"><h2>ضبط شخصيتك</h2><div class="hdr">${B('mrand','شكّلني على كيفك','sm')}${B('mdone','تمام، كذا حلو','sm go')}</div></div>
  <div class="drs"><div class="drp">${fig(yk,YOU,'stand',V.sm?1:0)}</div><div class="dro"><div class="tabs" role="tablist">${MLOOK.map((x,i)=>`<button role="tab" aria-selected="${i==(V.t||0)}" data-a="mtab:${i}">${x[0]}</button>`).join('')}</div>
  ${c?`<div class="sws"><span>${cn}</span>${MINK[c].map((x,i)=>`<button class="sw ${m[c]==i?'on':''}" style="background:${x}" data-a="mset:${c}|${i}" aria-label="${cn} ${i+1}"></button>`).join('')}</div>`:''}
  <div class="opts">${o.map(([v,n],i)=>{const l=mlook({...m,[k]:v}),b=/pc|jk/.test(k);return `<button class="op ${k=='pc'?'p':''} ${b||/head|jk/.test(k)?'':'z'} ${m[k]==v?'on':''}" data-a="mset:${k}|${i}">${b?fig(mkey({...m,[k]:v}),l):face(mkey({...m,[k]:v}),l)}<b>${n}</b></button>`}).join('')}</div></div></div></section>`},
 rep(){const nx=RANKS.find(r=>r[0]>S.rep),li=(t,n)=>`<li><span>${t}</span><b class="${n<0?'bad':'good'}" dir="ltr">${n>0?'+':''}${n}</b></li>`,l=S.f.rl||[];
  return page('سمعتك في الحراج',`<p>السمعة هي كلام الناس عنك. كل ما زادت فتحت لك أسواق جديدة، ودفع لك الزباين أكثر، وجاك ناس أكثر.</p>
  <div class="rks">${RANKS.map(([n,t])=>`<div class="${S.rep>=n?'ok':''}"><b>${t}</b>${n}</div>`).join('')}</div><p class="kv">عندك <b>${S.rep}</b>${nx?`، وباقي <b>${nx[0]-S.rep}</b> على لقب <b>${nx[1]}</b>`:'، ووصلت القمة'}.</p>
  <div class="two rl"><div><h3 class="good">كيف تزيدها</h3><ul>${li('تبيع غرض',1)}${li('تخلّص هدف من أهداف اليوم',1)}${li('تصارح الزبون بالعيب',2)}${li('تربح 5 بيعات ورا بعض',2)}${li('تسلّم الطلب الخاص',3)}${li('تخلّص كل أهداف اليوم',3)}${li('تمسك الحرامي',3)}${li('تراضي بايع زعل منك',4)}${li('تكبّر بسطتك',5)}</ul></div>
  <div><h3 class="bad">كيف تنقص</h3><ul>${li('ترفض تراضي بايع زعل منك',-3)}${li('تبيع خربان وأنت تدري وما تعلّم، ويرجع لك الزبون',-4)}</ul><h3>وش تفتح لك</h3><ul>${PLACES.slice(1).map(p=>`<li><span>${p.n}</span><b>${p.rep}</b></li>`).join('')}<li><span>زباين أكثر مع كل نداء</span><b>31</b></li><li><span>الزباين يدفعون أكثر لين 15%</span><b>150</b></li></ul>${l.length?`<h3>آخر شي صار</h3><ul>${l.map(x=>li(x[0],x[1])).join('')}</ul>`:''}</div></div>`,'back')},
 people(){const c=(id,n,l,t)=>`<button class="pp" data-a="who:${id}"><span class="ph">${l}</span><b>${n}</b><small>${t}</small></button>`;
  return page('جريدة الناس',`<p class="lead">كل اللي في الحراج: طباعهم، وش يرضيهم، وش يزعلهم، ومن وين تدخل عليهم. اضغط على أي واحد.</p><h3>البايعين</h3><div class="ppl">${SELLERS.map(s=>c(s.id,s.n,face(s.id,s.look),s.trait)).join('')}</div><h3>الزباين</h3><div class="ppl">${FL.map((f,i)=>c(f.id,f.n,cface({f:i}),ID[f.id].tr)).join('')}</div>`,'market').replace('class="paper"','class="paper np"')},
 who(){const s=SELLERS.find(x=>x.id==V.id),f=FL.findIndex(x=>x.id==V.id),n=s||FL[f],d=ID[V.id],b=BIO[V.id],bar=(t,v)=>`<div class="mt"><span>${t}</span><div class="bar"><i style="width:${Math.max(6,Math.min(100,v*100))|0}%"></i></div></div>`;
  return page(n.n,`<div class="dos"><div class="ft">${s?fig(s.id,s.look):fig('c'+f,FOLK[f])}</div><div class="tx"><p class="lead">${s?s.trait:d.tr}</p>
  <div class="mts">${s?bar('الصدق',s.honest)+bar('الصبر',s.pat/7)+bar('ينزّل لك',(1-s.floor)/.45)+bar('يناديك إذا مشيت',s.walk):bar('كم يدفع',(d.mx-.6)/.7)+bar('الصبر',d.pat/7)+bar('يزيد إذا رديت',d.up/.75)+bar('أول سعر منه',(d.op[0]+d.op[1])/2)}</div>
  <p><b>أخلاقه:</b> ${b.a}</p><p><b>شكله:</b> ${b.l}</p><p><b class="good">وش يرضيه:</b> ${b.up}</p><p><b class="bad">وش يزعله:</b> ${b.dn}</p><p class="tip"><b>نقطة ضعفه:</b> ${b.tip}</p>${s?`<p class="kv">يبيع: ${s.goods.map(t=>ITEMS[t].n).join('، ')}</p>`:''}${B('hear:'+V.id,'اسمع صوته','sm bl')}</div></div>`,'back').replace('class="paper"','class="paper np"')},
 book(){const nx=RANKS.find(r=>r[0]>S.rep),n=Object.keys(S.seen).length;
  return page('دفتر التاجر',`<div class="row">${B('me','ضبط شخصيتك','sm bl')}</div><p>لقبك <b>${rank()}</b>، سمعتك <b>${S.rep}${nx?` من ${nx[0]}`:''}</b>، وربحك من أول يوم <b dir="ltr">${fmt(S.tot)}</b> ريال.</p>${nx?`<div class="bar"><i style="width:${Math.min(100,S.rep/nx[0]*100)}%"></i></div>`:''}
  <p>هدفك: المحل الكبير ولقب شيخ الحراج. أطول سلسلة ربح: <b>${S.f.best}</b></p><h3>الأوسمة: ${Object.keys(S.f.med).length} من ${MEDALS.length}</h3><div class="meds">${MEDALS.map(m=>`<div class="${S.f.med[m.id]?'ok':''}"><b>${m.n}</b>${m.d}</div>`).join('')}</div><h3>الأغراض اللي مرّت عليك: ${n} من ${Object.keys(ITEMS).length}</h3><div class="book">${Object.keys(ITEMS).map(t=>S.seen[t]?`<div>${pic(t)}${ITEMS[t].n}</div>`:'<div class="no">؟</div>').join('')}</div>`)}
};
const aimBar=()=>`<div class="aim"><div class="trk"><i style="left:${V.aim.z-17}%;width:34%"></i><i class="g" style="left:${V.aim.z-V.aim.w}%;width:${V.aim.w*2}%"></i><b id="mk"></b></div>${B('hit','الحين!','go')}</div>`;
const aimAt=()=>50-48*Math.cos((performance.now()-V.aim.t0)/V.aim.T*6.283);
(function tick(){const m=$('mk');if(m&&V.aim)m.style.left=aimAt()+'%';requestAnimationFrame(tick)})();
function aim(k){V.aim={k,z:rnd(28,72),w:S.f.tut?7:10,T:(RM.matches?2600:Math.max(1250,2100-S.f.st.perfect*12)),t0:performance.now()}}
const page=(h,b,to='market')=>`${town()}<section class="paper"><div class="hd"><h2>${h}</h2>${B('go:'+to,'رجوع','sm')}</div>${b}</section>`;
let lastV='',shown=null,mt=0;
function money(){cancelAnimationFrame(mt);if(shown==null||RM.matches){shown=S.cash;$('cash').textContent=fmt(shown);return}const a=shown,b=S.cash,t0=performance.now();if(a==b)return;$('cash').className=b>a?'up':'dn';
 (function f(){const k=Math.min(1,(performance.now()-t0)/650);shown=Math.round(a+(b-a)*(1-(1-k)**3));const e=$('cash');if(e)e.textContent=fmt(shown);if(k<1)mt=requestAnimationFrame(f)})()}
function render(){
 $('top').innerHTML=`<div class="cal"><small>الجمعة</small><b>${S.day}</b></div><div class="clk">${clock()}</div>${repBar()}<i class="sp"></i><div class="cash"><b id="cash">${fmt(shown??S.cash)}</b> ريال</div><button class="ic" data-a="settings" aria-label="إيقاف وإعدادات">${icon('pause')}</button>`;
 const h=VIEWS[V.v](),key=V.v+(V.i||'')+(V.s||''),sc=()=>$('view').querySelector('.pan,.paper'),y=sc()?.scrollTop||0;$('view').innerHTML=h;if(key==lastV){if(sc())sc().scrollTop=y}else $('view').firstElementChild&&$('view').classList.add('new');lastV=key;
 $('modal').innerHTML=modal?`<div class="card" role="dialog" aria-modal="true" aria-labelledby="mt">${modal.pic?`<div class="pic">${modal.pic}</div>`:''}<div class="stk"><h2 id="mt">${modal.h}</h2>${modal.b}${modal.o.map((o,i)=>B('opt:'+i,o[0],i?'':'go',o[2]?'disabled':'')).join('')}</div></div>`:'';
 for(const e of [$('view'),$('top')])e.inert=!!modal||!!chase;
 coach();money();repMove();walkDraw();
 save();
}
const ask=(h,b,o,pic='',full=0)=>{modal={h,b:b[0]=='<'?b:`<p>${b}</p>`,o,pic,full}};

/* ---------- الأحداث ---------- */
const note=(h,b,pic)=>ask(h,b,[['تمام',()=>{}]],pic);
const EV={
 secret(){const c=r5(rnd(60,Math.max(90,Math.min(400,S.cash*.5))));if(S.cash<c)return;const f=FL.findIndex(x=>x.id=='shakir');
  ask('صفقة سرية',`${FL[f].n}: «${talk('shakir','bag',c)}»`,[[`خذ الكيس بـ ${fmt(c)}`,()=>{
   const pool=Object.keys(ITEMS).sort((a,b)=>Math.abs(ITEMS[a].base-c*1.5)-Math.abs(ITEMS[b].base-c*1.5)).slice(0,6),i=mk(pick(pool));own(i,c);note('فتحت الكيس!',`<b>${ITEMS[i.t].n}</b><br>${talk('you','opened')}`,pic(i.t))}],['لا، ما أشتري سمك في ماء',()=>{}]],face('c'+f,FOLK[f]))},
 rare(){const t=pick(['watch','cam','radio','dallah','cons']),i=mk(t);i.rare=true;i.flaw=false;i.k={rare:1,flaw:1,cond:1};const c=r5(val(i)*rnd(.4,.6));
  ask('قطعة نادرة طاحت بالحراج',`<b>${ITEMS[t].n}: ${ITEMS[t].rare}</b><br>${talk('you','truck',c)}`,[[`اشترها بـ ${fmt(c)}`,()=>{own(i,c);me('got')},S.cash<c],['خلّها لغيرك',()=>{}]],pic(t))},
 auction(){const t=pick(['rug','watch','cam','dallah','smart']),i=mk(t);i.k={cond:1};auc={i,cur:r5(val(i)*.3),lim:val(i,1)*rnd(.6,1.15),me:false};aucShow(talk('majid','auc'))},
 angry(){const c=S.cheap;if(!c)return;S.cheap=null;const s=SELLERS.find(x=>x.id==c.s),d=r5(c.d*.5);
  ask(`${s.n} يدوّرك!`,`<b>${ITEMS[c.t].n}</b><br>«${talk(s.id,'mad',d)}»`,[[`راضِه بـ ${fmt(d)}`,()=>{S.cash-=d;rep(4,'راضيت بايع');me('fair')},S.cash<d],['البيع بيع يا عم',()=>{rep(-3,'ما راضيت بايع');PLACES.forEach((_,z)=>S.stock[SK(s.id,z)].forEach(i=>{i.pat=Math.max(1,i.pat-2)}));me('unfair')}]],face(s.id,s.look,-1))},
 vip(){const i=pick(S.inv);if(!i)return;const c=r5(val(i,1)*rnd(1.2,1.7));
  const who=pick(['fahad','rashid','noura','bakhit']),f=FL.findIndex(x=>x.id==who);
  ask(`${FL[f].n} يبي ${ITEMS[i.t].n}`,`«${talk(FL[f].id,'vip',c)}»<br>شاريه بـ ${fmt(i.paid)}.`,[[`بعه بـ ${fmt(c)}`,()=>{sold(i,c)}],['لا، بخلّيه',()=>{}]],cface({f},1))}
};
function aucShow(m){const a=auc,nx=r5(Math.max(a.cur*1.12,a.cur+5));
 ask(`مزاد على ${ITEMS[a.i.t].n}`,`<p>${m}</p><p class="kv">الحالة ${CN[a.i.cond]}، وسعر النظيف بالسوق ${range(a.i)}</p><div class="pr"><span>السومة الحالية</span><b>${fmt(a.cur)}</b></div>`,[[`سُم ${fmt(nx)}`,()=>{a.cur=nx;const up=r5(Math.max(nx*1.12,nx+5));
   if(up<a.lim&&ch(.85)){a.cur=up;aucShow(talk('majid',pick(['auc1','auc2','auc3'])))}
   else{own(a.i,nx);note('الله يبارك لك!',talk('majid','auc4',nx),pic(a.i.t))}},S.cash<nx],['انسحب',()=>{me('lost')}]],pic(a.i.t))}
function maybe(p=.3){if(modal||S.t>=DAY||S.ev>=3||S.t-S.lastEv<40||!ch(p))return;
 const pool=['secret','rare','auction',...(S.cheap?['angry','angry','angry']:[]),...(S.inv.length?['vip']:[])];EV[pick(pool)]();if(modal){S.ev++;S.lastEv=S.t;Snd.event()}}
function endDay(){const L=LEVELS[S.lv],f=Math.min(S.cash,L.fee),g=S.led;S.cash-=f;const net=g.sell-g.buy-f;
 let help='';if(S.cash<40&&!S.inv.length){S.cash+=150;help='<p>أبو سعد شاف حالك وعطاك 150 ريال: «'+talk('saad','help')+'»</p>'}
 const st=[net>0,S.f.q.length&&S.f.q.filter(q=>q.h>=q.n).length>1,S.f.order?.d].filter(Boolean).length;if(S.f.tut)rep(st,'نجوم اليوم');if(st>1)confetti();
 cust=[];const dt=talk('you','day',0,1);ask(`خلصت الجمعة ${S.day}`,`<div class="stars" role="img" aria-label="${st} من 3 نجوم">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<st?'on':''}" style="--i:${i}"><path d="M12 1.8l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.4 5.6 21.1l1.6-7.1L1.8 9.2 9 8.4z"/></svg>`).join('')}<small>نجمة للربح، ونجمة لهدفين، ونجمة للطلب الخاص</small></div><dl><dt>بعت ${g.n} قطع بـ</dt><dd>${fmt(g.sell)}</dd><dt>شريت بـ</dt><dd>${fmt(g.buy)}</dd><dt>إيجار البسطة</dt><dd>${fmt(f)}</dd><dt>الفرق في جيبك</dt><dd dir="ltr" class="${net<0?'bad':'good'}">${net>0?'+':''}${fmt(net)}</dd></dl>${help}<p class="kv">${dt}</p>`,[['ابدأ الجمعة الجاية',()=>{}]],face(yk,YOU,net>0?1:net<0?-1:0));
 S.day++;S.t=0;S.ev=0;S.lastEv=0;S.led={buy:0,sell:0,n:0};restock();if(S.f.tut)newDay();Z=0;V={v:'market'}}
function after(){ // بعد كل حركة
 while(party.length){const [k,t,p]=party.shift();banner(k,t,p)}
 if(modal)return;
 if(!S.won&&S.lv==3&&S.rep>=RANKS.at(-1)[0]){S.won=1;Snd.event();ask('صرت شيخ الحراج!',`${talk('you','win',0,1)}<br>من 300 ريال إلى أكبر محل، في ${S.day} جمعة.`,[['كمّل اللعب',()=>{}]],face(yk,YOU,1));return}
 if(S.t>=DAY&&!cust.some(c=>!c.done)&&V.v!='item'){endDay();return}
 if(V.v!='market')return;if(S.f.news)return paper();
 const n=S.f.pl+1;if(n<PLACES.length&&isOpen(n)){S.f.pl=n;confetti();Snd.event();note(PLACES[n].n,talk('you','new'+n,0,1),face(yk,YOU,1));return}
 if(S.f.tut&&ph()==2&&S.f.mg!=S.day){S.f.mg=S.day;me('maghrib',0,1)}
}

/* ---------- المؤثرات ---------- */
const buzz=n=>{try{navigator.vibrate?.(n)}catch(e){}};
const fx=(h,ms)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;$('fx').append(e);setTimeout(()=>e.remove(),ms);return e};
const pop=(t,c)=>{fx(`<div class="pop2 ${c}">${t}</div>`,1000);buzz(c=='yes'?[15,30,15]:c=='no'?60:12)};
const stamp=g=>{setTimeout(()=>{fx(`<div class="stamp ${g<0?'no':''}">انباعت!<b dir="ltr">${g>=0?'+':''}${fmt(g)}</b>${S.f.streak>2&&g>0?`<small>سلسلة ربح ×${S.f.streak}</small>`:''}</div>`,1700);buzz(30)},60);if(g>0)coins()};
function coins(out){if(RM.matches)return;for(let i=0;i<9;i++)fx(`<i class="coin ${out?'out':''}" style="--x:${rnd(-70,70)|0}px;--y:${rnd(-50,40)|0}px;animation-delay:${i*45}ms"></i>`,1300)}
function confetti(){if(RM.matches)return;const c=['#b3262a','#1f5f86','#ffc53d','#f3e6c8','#2f7a45'];for(let i=0;i<46;i++)fx(`<i class="conf" style="left:${rnd(0,100)}%;background:${pick(c)};--r:${rnd(-700,700)|0}deg;--x:${rnd(-80,80)|0}px;animation-delay:${rnd(0,500)|0}ms"></i>`,3200)}
let bq=0;function banner(k,t,p){const at=Math.max(0,bq-performance.now());bq=performance.now()+at+2300;setTimeout(function go(){if(modal)return setTimeout(go,400);fx(`<div class="ban ${k}"><small>${{goal:'هدف مكتمل',all:'خلّصت كل الأهداف',medal:'وسام جديد'}[k]}</small><b>${t}</b>${p?`<span>+${fmt(p)} ريال</span>`:''}</div>`,2300);Snd.event();if(k!='goal')confetti();if(!modal)talk('you',k,p,1)},at+700)}
// ناس تمشي في الساحة
function crowd(){const now=performance.now()/1000;return [0,1,2,3,4,5].map(i=>{const f=(S.day*3+Z*5+i*3)%FOLK.length,T=26+i*3,w=52+i*2.5,c=.734*(FOLK[f].pc?1:.62)*w*T/1100,y=270+i*9,r=i%2;return `<div class="man" style="width:${w}px;top:${y-w*2.03}px;--a:${r?'1010px':'-90px'};--b:${r?'-90px':'1010px'};animation-duration:${T}s;animation-delay:${-((now+i*13)%T).toFixed(2)}s">${walkS('c'+f,FOLK[f],0,c,-i*.37,r)}</div>`}).join('')}
// الكورة تضرب بسطة وتنزل أسعارها
function ball(){if(!S.f.tut||Z>1||ph()>1||S.f.bl==S.day||!ch(.16))return;S.f.bl=S.day;const s=pick(SELLERS);S.stock[SK(s.id)].forEach(i=>{i.ask=r5(i.ask*.82);i.min=Math.min(i.ask,r5(i.min*.82))});
 const q=PLACES[Z].L.find(x=>x.id==s.id);fx(`<div class="fly" style="--x:${q.x+q.w/2}%;--y:${q.y-60}px">${img('ball',50,50,ballIn)}</div><!---->`,1700);Snd.bad();toast(`${s.n}: ${talk('you','ball')}`);return true}
// ونيت وقف ينزّل بضاعة: خذ قبل غيرك
function pickup(){if(!S.f.tut||S.f.pk==S.day||S.t>=DAY-20||S.cash<40||!ch(.14))return;S.f.pk=S.day;
 const pool=Object.keys(ITEMS).filter(t=>ITEMS[t].base*.6<=S.cash).sort(()=>Math.random()-.5).slice(0,3);if(pool.length<3)return;
 const G=pool.map(t=>{const i=mk(t);return{i,c:r5(Math.max(5,val(i,1)*rnd(.4,.6)))}});chase=1;$('view').inert=true;Snd.event();me('pick');
 const e=fx(`<div class="pku"><div class="car">${img('car',330,166,carIn)}</div><div class="pks">${G.map(({i,c},x)=>`<button class="pk" data-x="${x}">${pic(i.t)}<b>${fmt(c)}</b></button>`).join('')}</div><button class="b pkx">خلّه يروح</button></div>`,60000),bar=fx('<div class="tleft"><i></i><b>الحق على البضاعة!</b></div>',60000);
 const D=RM.matches?12000:8000;let el=0,pv=performance.now(),n=0;const left=()=>[...e.querySelectorAll('.pk')].filter(x=>!x.disabled);
 const end=()=>{if(!chase)return;chase=0;bar.remove();e.classList.add('bye');setTimeout(()=>e.remove(),700);$('view').inert=false;n?me('got'):me('pickgo');after();render()};
 e.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b||b.disabled||!chase)return;if(b.classList.contains('pkx'))return end();const g=G[b.dataset.x];if(g.c>S.cash){b.classList.remove('ouch');void b.offsetWidth;b.classList.add('ouch');Snd.bad();return}
  own(g.i,g.c);money();n++;b.disabled=true;b.classList.add('mine');if(!left().length)end()});
 (function run(){if(!chase)return;const now=performance.now();el+=Math.min(50,now-pv);pv=now;bar.firstElementChild.style.width=100-el/D*100+'%';if(el>D*.55&&!e.tk&&left().length>1){e.tk=1;const b=pick(left());b.disabled=true;b.classList.add('took')}if(el>D)return end();requestAnimationFrame(run)})();return true}
// مطاردة الحرامي
let chase=0;
function thief(){const l=listed();if(!S.f.tut||S.day<2||!l.length||cust.length||S.f.th==S.day||!ch(.12))return;S.f.th=S.day;const i=l.sort((a,b)=>a.price-b.price)[0];let hp=3,el=0,pv=performance.now();chase=1;$('view').inert=true;Snd.event();me('thief');
 const e=fx(`<button class="thf" aria-label="امسك الحرامي">${img('thief',240,290,()=>faceIn(THIEF,-1),'',1.5)}<span>${pic(i.t)}</span></button>`,60000),bar=fx('<div class="tleft"><i></i><b>اضغط عليه 3 مرات!</b></div>',60000);
 const D=RM.matches?9000:7000,end=ok=>{if(!chase)return;chase=0;e.remove();bar.remove();$('view').inert=false;if(ok){did('thief');rep(3,'مسكت الحرامي');confetti();Snd.sell();me('caught')}else{S.inv=S.inv.filter(x=>x!==i);S.f.streak=0;Snd.bad();me('fled')}after();render()};
 e.addEventListener('click',ev=>{ev.stopPropagation();hp--;Snd.hit();buzz(25);e.classList.remove('ouch');void e.offsetWidth;e.classList.add('ouch');el=Math.max(0,el-500);if(hp<=0)end(1)});
 (function run(){if(!chase)return;const n=performance.now();el+=Math.min(50,n-pv);pv=n;const t=el/1000;if(el>D)return end(0);const w=$('game').clientWidth-150;e.style.left=w/2+w/2*Math.sin(t*(2+.35*(3-hp))+1.6)+'px';e.style.top=150+42*Math.sin(t*5.3)+'px';bar.firstElementChild.style.width=100-t*1e5/D+'%';requestAnimationFrame(run)})();
 return true}
/* ---------- مدرّب أول بيعة ---------- */
function hint(){if(S.f.tut||modal)return;const l=listed(),q=(s,k)=>{const e=[...$('view').querySelectorAll(s)].find(x=>!x.disabled);return e&&[e,k]};
 const c=cust[V.c];if(V.v=='cust')return q(c?.done?'[data-a=gone]':'[data-a=cyes]','c11');
 if(!S.inv.length){if(V.v=='market')return q('[data-a^=enter]','c1');if(V.v=='stall'){const i=S.stock[SK(V.s)].filter(i=>i.pat>0&&i.ask<S.cash*.7).sort((a,b)=>b.ask-a.ask)[0];return i?q(`[data-a="look:${i.id}"]`,'c2'):q('[data-a="go:market"]','c1')}
  if(V.v=='item'){const i=curI();if(i?.pat<=0)return q('[data-a="go:stall"]','c2');return !i?.asked?q('[data-a=ask]','c3'):V.aim?q('[data-a=hit]','c4'):!Object.keys(i.used).some(k=>/praise|walk|last/.test(k))?q('[data-a="tac:walk"]','c4'):(i.r?q('[data-a=take]','c12'):0)||q('[data-a=offer]','c5')||q('[data-a="go:stall"]','c2')}return}
 if(V.v=='stall'||V.v=='market')return q('[data-a="go:mine"]','c6');if(V.v=='item')return q('[data-a="go:stall"]','c6');
 if(V.v=='own')return q('[data-a=list]','c8')||q('[data-a="go:mine"]','c9');if(V.v=='inv')return l.length?q('[data-a="go:mine"]','c9'):q('[data-a^=own]','c7');
 if(V.v=='mine')return !l.length?q('.slot','c7'):q('[data-a^=serve]','c10')||q('[data-a=call]','c9')}
let lastC='';
function coach(){const h=hint(),k=h?h[1]:'';$('coach').textContent=k?TALK.you[k]:'';$('game').classList.toggle('co',!!k);h&&h[0].classList.add('hint');if(k&&k!=lastC&&self.VOICES?.you?.[k])Snd.voice('you_'+k,1);lastC=k}

/* ---------- الحركات ---------- */
const curS=()=>SELLERS.find(x=>x.id==V.s),curI=()=>(V.v=='own'?S.inv:S.stock[SK(V.s)]).find(x=>x.id==V.i);
function deal(i,p){const s=curS();if(p>S.cash)return;const g=S.stock[SK(s.id)];g.splice(g.indexOf(i),1);own(i,p);if(i.ask0&&p<=i.ask0*.75)did('cut');coins(1);speak(s,'yes',p,1);if(val(i)>p*2.2)S.cheap={s:s.id,t:i.t,d:Math.min(val(i)-p,p*2)};i.price=0;V={v:'stall',s:s.id};toast(`شريت ${ITEMS[i.t].n} بـ ${sar(p)}`)}
function lose(i,s,n=1){i.pat-=n;if(i.pat<=0){speak(s,'no',0,-1);Snd.bad();return true}}
let yk='you';const mkey=m=>'y'+Object.keys(MDEF).map(k=>m[k]).join('_');
// يطبّق شكل اللاعب، ويمسح صور الأشكال القديمة من الذاكرة
function dress(){const m={...MDEF,...S.f.me};for(const k in YOU)delete YOU[k];Object.assign(YOU,mlook(m));yk=mkey(m)}
function mclean(){for(const k in cache)if(/^([fsn]-)?y(?!ou)/.test(k)&&!k.includes(yk)){URL.revokeObjectURL(cache[k]);delete cache[k]}}
const A={
 me(){V={v:'me',bk:V.v=='me'?V.bk:V}},
 mtab(i){V.t=+i},
 mset(x){const [k,i]=x.split('|'),t=MLOOK.find(t=>t[1]==k);S.f.me={...MDEF,...S.f.me,[k]:t?t[2][i][0]:+i};dress()},
 mrand(){S.f.me=mrand();V.sm=1;dress()},
 mdone(){S.f.me={...MDEF,...S.f.me};V={v:'market'};mclean()},
 rep(){if(V.v!='rep')V={v:'rep',bk:V}},
 people(){V={v:'people'}},
 who(id){V={v:'who',id,bk:V}},
 hear(id){Snd.voice(`${id}_${SELLERS.some(s=>s.id==id)?'greet':'hi'}_1`);return true},
 go(v){if(v=='back'){V=V.bk||{v:'market'};return}const from=V.v;if(v!='mine'&&v!='inv')cust=[];if(v=='stall'){V={v,s:V.s}}else V={v};if(v=='market'&&(from=='stall'||from=='mine'))pickup()||ball()||maybe()},
 zone(){ask('وين تروح؟','<p class="kv">كل سوق له بضاعته وبسطاته.</p>',PLACES.map((p,z)=>[z==Z?`${p.n} (أنت هنا)`:!isOpen(z)?`${p.n}، يفتح بسمعة ${p.rep}`:z==2&&ph()<2?`${p.n}، يفتح بعد المغرب`:p.n,()=>{if(z==Z)return;if(!isOpen(z))return me('zone'+z);if(z==2&&ph()<2)return me('shut');Z=z;spend(3);V={v:'market'}}]))},
 junk(){const k='junk'+(draw('junk',3)+1);toast(talk('you',k));$('toast').classList.add('tr');return true},
 cat(){Snd.meow();if(S.f.ct!=S.day){S.f.ct=S.day;if(ch(.4)){S.cash+=10;coins();me('cat',0,1)}}},
 tea(){if(S.f.tea>=3){toast('معك 3 أكواب، عطها البايعين أول.');return}if(S.cash<5)return Snd.bad();S.cash-=5;S.f.tea++;spend(1);Snd.buy();me('tea')},
 give(){const i=curI(),s=curS();if(!S.f.tea||i.pat<=0)return;S.f.tea--;i.pat=Math.min(s.pat,i.pat+2);i.ask=Math.max(i.min,r5(i.ask*.96));spend(1);speak(s,'praise',0,1)},
 enter(id){spend(5);V={v:'stall',s:id};warm(id,S.stock[SK(id)].map(i=>i.t).filter(t=>ITEMS[t].o==id));if(S.f.v&&!S.f.v.includes(id)){S.f.v.push(id);did('visit')}speak(curS(),'greet')},
 look(id){const s=V.s;V={v:'item',s,i:+id};const i=curI();Snd.want(num(s,i.ask));if(i.pat<=0)say=talk(s,'sold'),mood=-1;else if(i.asked)speak(curS(),'ask',i.ask);else{const t=ITEMS[i.t],o=t.o==s;mood=0;if(o)say=t.say,Snd.voice(`${s}_item_${i.t}`);else say=talk(s,'ask0')}},
 ask(){const i=curI();i.asked=1;i.ask0=i.ask;spend(2);speak(curS(),'ask',i.ask)},
 cond(){const i=curI(),s=curS();i.used.cond=1;spend(2);const truth=ch(s.honest);if(truth){i.k.cond=1;i.k.flaw=1;speak(s,i.flaw?'flaw':['worn','mid','good'][i.cond])}else speak(s,i.cond==0&&!i.flaw?'worn':pick(['good','mid']),0,1)},
 inspect(){const i=curI(),T=S.tools,o=[];i.used.ins=T.length+1;spend(5);const el=ITEMS[i.t].el;
  if(T.includes('lens')||ch(.4)){i.k.cond=1;o.push('cond')}
  if(el?T.includes('meter'):T.includes('lens')){i.k.flaw=1;o.push(i.flaw?'bad':'ok')}
  if(T.includes('loupe')){i.k.rare=1;o.push(i.rare?'rareyes':'rareno')}
  if(!o.length)o.push('nothing');Snd.voice(o.map(k=>'you_'+k));toast(o.map(k=>TALK.you[k]).join(' '))},
 step(d){const e=$('sl');e.value=+e.value+ +d;$('out').textContent=fmt(e.value);return true},
 offer(){const i=curI(),s=curS(),o=+$('sl').value;spend(3);i.r++;
  if(o>=i.ask||(o>=i.min&&(o>=i.ask*.8||i.r>1||ch(.5))))return deal(i,o);
  const low=o<i.min*.6;if(lose(i,s,low?2:1))return;
  if(low){speak(s,'low',0,-1);Snd.bad();return}
  i.ask=Math.max(i.min,r5(i.ask-(i.ask-Math.max(o,i.min))*s.conc));if(i.ask<=o)return deal(i,o);speak(s,'counter',i.ask,0)},
 take(){const i=curI();deal(i,i.ask)},
 tac(k){aim(k)},
 sweet(){aim('sweet')},
 hit(){const a=V.aim;if(!a)return true;const d=Math.abs(aimAt()-a.z),q=d<=a.w+1.2?2:d<=18?1:0;V.aim=null;
  if(q==2){did('perfect');Snd.hit()}pop(TALK.you[['miss','good','perfect'][q]],['no','mid','yes'][q]);if(a.k=='sweet')return A.swt(q);
  const i=curI(),s=curS(),k=a.k;i.used[k]=1;spend(2);
  const cut=(x,y=1)=>{i.min=r5(i.min*y);i.ask=Math.max(i.min,r5(i.ask*x))};
  if(k=='praise'){i.pat=Math.min(s.pat,i.pat+(q>0));if(q)cut(s.sweet?[1,.88,.8][q]:[1,.95,.9][q],s.sweet?.9:q>1?.97:1);speak(s,'praise',0,q?1:0)}
  if(k=='flaw'){if((i.k.flaw&&i.flaw)||(i.k.cond&&i.cond==0)){cut([.9,.8,.7][q],[.85,.75,.68][q]);speak(s,'flawy',i.ask)}else if(q>1){cut(.95);speak(s,'noflaw')}else if(!lose(i,s))speak(s,'noflaw',0,-1)}
  if(k=='walk'){if(q>1||q&&ch(s.walk)){cut(q>1?.78:.85,q>1?.9:.95);speak(s,'come',i.ask,1)}else{i.pat=Math.max(1,i.pat-1);speak(s,'go')}}
  if(k=='last'){i.ask=Math.min(i.ask,r5(i.min*[1.2,1.1,1][q]));i.pat=1;speak(s,'last',i.ask)}},
 swt(q){const c=cust[V.c],i=S.inv.find(k=>k.id==c.i);c.sweet=1;spend(2);if(q){c.max=r5(c.max*[1,1.08,1.2][q]);if(q>1)c.pat=Math.min(c.d.pat,c.pat+1);c.offer=Math.min(i.price,Math.max(c.offer,r5(c.offer+(c.max-c.offer)*.6)));cs('up',c.offer,1)}else{c.pat=Math.max(1,c.pat-1);cs('offer',c.offer,-1)}},
 board(){paper()},
 order(){const o=S.f.order,i=S.inv.filter(x=>x.t==o.t).sort((a,b)=>val(a)-val(b))[0];if(!i||o.d)return;o.d=1;const w=FL[o.w],n=draw(w.id+'yes',w.yes.length);sold(i,o.p);cust=cust.filter(c=>c.i!=i.id);did('order');rep(3,'سلّمت طلب');stamp(o.p-i.paid);Snd.voice([`${w.id}_yes_${n+1}`]);
  ask(`وصل طلب ${w.n}`,`<p>«${w.yes[n]}»</p><p>قبضت <b class="good">${sar(o.p)}</b>، وسمعتك زادت.</p>`,[['تمام',()=>{}]],cface({f:o.w},1))},
 own(id){V={v:'own',i:+id}},
 list(){const i=curI();i.price=+$('sl').value;V={v:'mine'};me('list')},
 unlist(){const i=curI();i.price=0;cust=cust.filter(c=>c.i!=i.id);V={v:'mine'}},
 fix(){const i=curI();S.cash-=r5(ITEMS[i.t].base*.12);i.flaw=false;spend(15);Snd.buy();me('fix')},
 up(){const n=LEVELS[S.lv+1];if(S.cash<n.c)return;S.cash-=n.c;S.lv++;rep(5,'كبّرت بسطتك');Snd.event();confetti();me('up')},
 tool(id){const t=TOOLS.find(x=>x.id==id);if(S.cash<t.c)return;S.cash-=t.c;S.tools.push(id);Snd.buy()},
 worker(){if(S.cash<700)return;S.cash-=700;S.worker=1;Snd.buy()},
 end(){ask('تروّح الحين؟',talk('you','leave'),[['إيه، سكّر البسطة',()=>{endDay();return true}],['لا، بقعد',()=>{}]])},
 call(){if(thief())return true;spend(15);let late=0,n=1+(Math.random()*2|0)+(S.rep>30?1:0);const taken=cust.map(c=>c.i);const l=listed().filter(i=>!taken.includes(i.id)).sort(()=>Math.random()-.5);
  for(const i of l){if(cust.length>=3||n--<=0)break;let f;do f=draw('folk',FOLK.length);while(cust.some(c=>c.f==f));const d=ID[FL[f].id],slot=[0,1,2].find(x=>!cust.some(c=>c.slot==x)),dur=RM.matches?0:(160+(3-slot)*200)/200*1000;
   const blind=i.flaw&&ch(.6);warm(FL[f].id);cust.push({i:i.id,f,d,slot,dur,t0:performance.now()+(RM.matches?0:300+late++*900),max:r5(val(i,blind)*rnd(.85,1.25)*d.mx*(Z==2?1.12:1)*(isHot(i.t)?1.35:1)*(1+Math.min(.15,S.rep/1000))),pat:d.pat,offer:0});if(!S.f.tut){const c=cust.at(-1);c.max=Math.max(c.max,r5(i.paid*1.5))}}
  if(late)Snd.steps(cust.at(-1).dur/1000+late*.9)
  if(!l.length)return me('empty');const h=draw('shout',SHOUT.length);Snd.voice(`you_call_${h+1}`);toast(`«${SHOUT[h]}»`)},
 serve(x){if(performance.now()<cust[x].t0+cust[x].dur)return true;$('toast').textContent='';V={v:'cust',c:+x};const c=cust[x],i=S.inv.find(k=>k.id==c.i);if(c.offer){c.offer=Math.min(c.offer,i.price);return cs('offer',c.offer)}
  if(c.max<i.price*.5){c.done=1;return cs('far',0,-1)}
  const full=c.max>=i.price&&ch(.45);c.offer=full?i.price:Math.min(i.price,r5(c.max*rnd(...c.d.op)));
  if(!S.f.tut)c.offer=Math.min(i.price,Math.max(c.offer,r5(i.paid*1.2)));
  {const w=FL[c.f].id;cs(i.rare?'rare':'hi',0,full||i.rare?1:c.d.md,full?[...num(w,c.offer),w+'_tm']:[w+'_give',...num(w,c.offer)])}say+=full?` ${sar(c.offer)}؟ تم.`:` أعطيك ${sar(c.offer)}.`},
 gone(){leave(cust[V.c]);cust.splice(V.c,1);V={v:'mine'}},
 cyes(){csell(cust[V.c].offer)},
 ccount(){const c=cust[V.c],p=+$('sl').value;spend(2);if(p<=c.max){cs('yes',0,1);did('counter');csell(p);return}
  c.pat-=p>c.max*1.5?2:1;if(c.pat<=0){c.done=1;cs('bye',0,-1);return}
  c.offer=Math.min(r5(c.offer+(c.max-c.offer)*c.d.up),Math.max(5,Math.floor(c.max/5)*5));cs('up',c.offer,c.d.md)},
 ctell(){const c=cust[V.c];c.told=1;rep(2,'صارحت زبون بالعيب');did('honest');c.max=Math.min(c.max,r5(c.max*.65));c.offer=Math.min(c.offer,c.max);cs('told',c.offer,1)},
 cno(){cust[V.c].done=1;cs('bye')},
 settings(){const t=k=>S.snd[k]?'شغّالة':'مقفّلة';ask('الإعدادات','<p>تقدمك محفوظ في هذا الجهاز.</p>',[['كمّل اللعب',()=>{}],['ضبط شخصيتك',()=>{A.me()}],[`الموسيقى ${t('music')}`,()=>{S.snd.music=!S.snd.music;Snd.set(S.snd);A.settings()}],[`الأصوات ${t('fx')}`,()=>{S.snd.fx=!S.snd.fx;Snd.set(S.snd);A.settings()}],['ابدأ من الصفر',()=>{ask('تمسح كل شي؟','بترجع بـ 300 ريال وفرشة على الأرض.',[['لا، خلّه',()=>{}],['إيه، امسح',()=>{const s=S.snd;fresh();S.snd=s;S.intro=1;Z=0;dress();V={v:'me'}}]])}]])},
 opt(n){const o=modal.o[n];modal=null;return o[1]()&&0}
};
function cs(k,p,m=0,more){line(FL[cust[V.c].f],k,p,m,more)}
function leave(c,t){gone=gone.filter(x=>performance.now()<x.t0+x.dur);if(RM.matches)return;gone.push({f:c.f,slot:c.slot,m:t?1:-1,t,t0:performance.now(),dur:(160+(3-c.slot)*200)/200*1000});Snd.steps(1.8)}
function csell(p){const c=cust[V.c],i=S.inv.find(x=>x.id==c.i),gain=p-i.paid;sold(i,p);leave(c,i.t);stamp(gain);cust.splice(V.c,1);V={v:'mine'};
 if(i.flaw&&i.k.flaw&&!c.told&&ch(.45)){rep(-4,'بعت خربان وما علّمت');Snd.bad();Snd.voice([`${FL[c.f].id}_angry_1`,'you_shame']);note('رجع لك الزبون معصّب!',`${FL[c.f].n}: «${FL[c.f].angry[0]}» ${TALK.you.shame}`,cface(c,-1))}
 else{me(gain>=0?'gain':'loss',Math.abs(gain),1);maybe(.12)}}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;
 const j=b.dataset.a.indexOf(':'),k=j<0?b.dataset.a:b.dataset.a.slice(0,j),v=j<0?undefined:b.dataset.a.slice(j+1);
 Snd.init();Snd.tap();if(A[k](v)===true)return;after();render()});
document.addEventListener('input',e=>{if(e.target.id=='sl')$('out').textContent=fmt(e.target.value)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!modal&&V.v!='market'&&V.v!='cust'){A.go(V.bk?'back':V.v=='item'?'stall':V.v=='own'||V.v=='inv'?'mine':'market');after();render()}});
function fit(){let w=innerWidth,h=innerHeight;const rot=h>w&&matchMedia('(pointer:coarse)').matches;if(rot)[w,h]=[h,w];const lw=Math.max(780,Math.min(1000,w/h*450)),k=Math.min(w/lw,h/450);const g=$('game');g.style.width=lw+'px';g.style.transform=`translate(-50%,-50%) ${rot?'rotate(90deg)':''} scale(${k})`}
addEventListener('resize',fit);fit();
function start(d){let s=d&&d.v?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 if(s&&s.v==1){S=s;boot()}else fresh();Snd.set(S.snd);dress();if(S.intro&&!S.f.me)V={v:'me'};
 if(!S.intro){S.intro=1;ask('حراج الجمعة','<p>'+TALK.you.intro+'</p><p><b>الشاطر يشتري برخيص ويبيع بغالي!</b></p>',[['ادخل الحراج',()=>{Snd.voice('you_intro');V={v:'me'}}]],face(yk,YOU,1))}else after();
 render();pre();try{window.claude?.hot?.snapshot(()=>S)}catch(e){}}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
