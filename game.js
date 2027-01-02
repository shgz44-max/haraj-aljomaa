{
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],r5=n=>Math.max(5,Math.round(n/5)*5),ch=p=>Math.random()<p;
const fmt=n=>Math.round(n).toLocaleString('en-US'),sar=n=>fmt(n)+' ريال',fill=(s,p)=>s.replace('{p}',fmt(p));
// يلف على كل الجمل قبل ما يعيد وحدة
const bags={},draw=(k,n)=>{let b=bags[k];if(!b||!b.q.length){const q=[...Array(n).keys()].sort(()=>Math.random()-.5);if(b&&n>1&&q[q.length-1]==b.l)q.unshift(q.pop());b=bags[k]={q,l:b?.l}}return b.l=b.q.pop()};
const RM=matchMedia('(prefers-reduced-motion:reduce)');
// نسخة التجربة (try.js): كل شي مفتوح وحفظها لحاله
const TRY=self.TRY||0,KEY=TRY?'haraj-try-2':'haraj-aljomaa-1',DAY=360,CM=[.55,.85,1.1],CN=['تعبانة','مستعملة','نظيفة'];
let S,Z=0,V={v:'market'},say='',mood=0,cust=[],gone=[],modal=null,auc=null;

const fresh=()=>{const s={v:1,cash:300,rep:0,day:1,t:0,lv:0,uid:1,inv:[],stock:{},tools:[],seen:{},ev:0,lastEv:0,tot:0,led:{buy:0,sell:0,n:0},snd:{music:true,fx:true},intro:0,won:0,worker:0,cheap:null,f:null};if(TRY)Object.assign(s,{cash:100000,rep:120,lv:3,tools:TOOLS.map(t=>t.id).filter(t=>t!='worker'),worker:1,try:1});S=s;restock();boot();if(TRY){S.f.tut=1;S.f.pl=2;S.f.xp=9000;newDay()}return s};
// مكان البضاعة: كل سوق له بضاعته
const SK=(id,z=Z)=>z?id+z:id,ph=()=>S.t<130?0:S.t<240?1:2,isOpen=z=>!z||TRY||S.f?.pl>=z||S.rep>=PLACES[z].rep&&S.day>=PLACES[z].u,has=id=>id=='worker'?S.worker:S.tools.includes(id);
function mk(t,s,rr=.07){const b=ITEMS[t],honest=s?s.honest:.6,cond=pick([0,1,1,2,2]),flaw=ch(honest<.3?.42:.24),rare=ch(rr);
 const fr=s&&S?.f?.sy?.[s.id]?.c>2;let per=(fr?.93:1)*b.base*CM[cond]*(flaw&&honest>.5?.5:1)*(s&&s.odd?rnd(.4,1.7):rnd(.75,1.2)),ask=r5(per*1.2);
 return{id:S.uid++,t,cond,flaw,rare,k:{},ask,min:r5(ask*(s?s.floor:.6)*rnd(.9,1.08)),pat:s?s.pat+(fr?1:0):4,used:{},r:0}}
function restock(only){rest0(only);if(S.f)seasonIn()}
function rest0(only){PLACES.forEach((P,z)=>SELLERS.forEach(s=>{if(only&&S.stock[SK(s.id,z)])return;const N=P.g,X=s.goods.filter(t=>ulk(t,S.day)).sort(()=>Math.random()-.5),odd=z?X.filter(t=>ITEMS[t].z).slice(0,z+2):[],g=X.filter(t=>!ITEMS[t].z),ok=t=>ITEMS[t].base<=Math.max(220,S.cash*1.1),a=g.filter(ok),d=g.filter(t=>!ok(t)),
 L=[...odd,...a.slice(0,N-odd.length-(d.length?1:0)),...d].slice(0,N);for(const t of Object.keys(ITEMS).sort(()=>Math.random()-.5)){if(L.length>=N)break;if(!ITEMS[t].z&&ulk(t,S.day)&&ok(t)&&!L.includes(t))L.push(t)}
 S.stock[SK(s.id,z)]=L.sort(()=>Math.random()-.5).map(t=>mk(t,s,P.rare*(S.tools.includes('torch')?1.5:1)))}))}
const val=(i,noflaw)=>ITEMS[i.t].base*CM[i.cond]*(i.flaw&&!noflaw?.4:1)*(i.rare?3.5:1);
/* ---------- أهداف اليوم ---------- */
const cat=t=>ITEMS[t].o,allS=()=>Object.values(S.stock).flat();
const isHot=t=>S.f.hot==cat(t)||!!ITEMS[t].sn;
function boot(){const o={buy:0,sell:0,cut:0,perfect:0,counter:0,double:0,hot:0,order:0,visit:0,streak:0,thief:0,honest:0,clean:0,rival:0,story:0,album:0};
 if(S.f&&S.f.sv!=2)for(const k in S.stock)if(/\d$/.test(k))delete S.stock[k];restock(1);S.f={hot:'',order:null,q:[],streak:0,best:0,med:{},pl:0,tea:0,dust:0,tut:S.tot||S.inv.length||S.day>1?1:0,...S.f};S.f.st={...o,...S.f.st};S.f.sv=2;plusBoot();S.f.rd||={};S.f.ul??=S.day;S.f.xp??=S.day>1||S.tot?Math.min(2500,S.rep*8+(S.day-1)*60):0;S.f.go??=S.t>0?S.day:0;if(S.f.tut&&!S.f.q.length)newDay()}
function newDay(){const f=S.f,L=SELLERS;f.news=1;if(f.dust=S.day>1&&ch(.22)?1:0)allS().forEach(i=>{i.ask=r5(i.ask*.88);i.min=Math.min(i.ask,r5(i.min*.88))});f.hot=pick(L).id;f.v=[];f.cn=0;f.rn=0;newRival();
 const T=L.flatMap(s=>S.stock[s.id].filter(i=>i.pat>0&&ITEMS[i.t].base<=Math.max(180,S.cash*.9)).map(i=>i.t)),t=T.length?pick(T):0;
 f.order=t?{t,w:Math.random()*FL.length|0,p:r5(ITEMS[t].base*rnd(1.35,1.6)),d:0}:null;
 const rw=r5(20+Math.min(280,Math.max(0,S.tot)*.03)),seen={};f.q=[];
 for(const q of QUESTS.filter(q=>(q.u||0)<=S.day).slice().sort(()=>Math.random()-.5)){if(f.q.length>2)break;if(seen[q.k]||q.k=='order'&&!t||q.k=='rival'&&!f.rv?.tg)continue;seen[q.k]=1;f.q.push({...q,h:0,r:rw})}}
const party=[];// احتفالات تنتظر دورها
function did(k,n=1){const f=S.f;if(k!='streak')f.st[k]=(f.st[k]||0)+n;
 for(const q of f.q)if(q.k==k&&q.h<q.n){q.h=k=='streak'?Math.max(q.h,n):Math.min(q.n,q.h+n);if(q.h>=q.n){S.cash+=q.r;xp(12);rep(1,'خلّصت هدف');party.push(['goal',q.t,q.r]);if(f.q.every(x=>x.h>=x.n)){rep(3,'خلّصت كل الأهداف');party.push(['all','وسمعتك زادت 3',0])}}}
 const c=f.ch;if(c&&c.k==k&&c.h<c.n){c.h=Math.min(c.n,c.h+n);if(c.h>=c.n){S.cash+=c.r;xp(40);party.push(['chal',c.t,c.r])}}
 for(const m of MEDALS)if(!f.med[m.id]&&m.c(S)){f.med[m.id]=1;S.cash+=m.r;party.push(['medal',m.n,m.r])}}
function paper(){const f=S.f,o=f.order,se=SEAS[self.SEASON],rv=f.rv?.tg;f.news=0;$('toast').textContent='';Snd.event();ask('جريدة السوق',`<div class="news">${f.dust?`<p class="dst">${talk('you','dust')}</p>`:''}<p class="hot">موضة اليوم: <b>${CATS[f.hot]}</b><br><small>الزباين يدفعون فيها أكثر</small></p>${o?`<div class="ord">${pic(o.t)}<p>طلب <b>${FL[o.w].n}</b>: ${ITEMS[o.t].n}<br>السعر <b class="good">${sar(o.p)}</b></p></div>`:''}${se?`<p class="sea"><b>موسم ${se.n}:</b> نزلت بضاعة الموسم، والزباين يدفعون فيها أكثر.</p>`:''}${goals()}${chalS()}${rv?`<p class="rvn">${face('ghazi',GHAZI,1)}<span><b>غازي المنافس</b> ناوي يربح اليوم <b>${fmt(f.rv.tg)}</b>. اربح من البيع أكثر منه وخذ الجائزة.</span></p>`:''}${howS(S.day)}</div>`,[['يلا نبدأ',()=>{}]])}
const howS=d=>`<p class="kv hs3">النجوم: اربح ${fmt(needP(d))} أو أكثر، وخلّص هدفين، و${S.f.order?'سلّم الطلب الخاص':'خلّص كل الأهداف'}.</p>`;
const goals=()=>`<ul class="goals">${S.f.q.map(q=>`<li class="${q.h>=q.n?'ok':''}"><i></i><span>${q.t}</span><b>${q.h>=q.n?'تم':q.n>1?`${q.h} من ${q.n}`:fmt(q.r)+' ريال'}</b></li>`).join('')}</ul>`;

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// الخبرة: كل شي تسويه يزيدها، ومعها تترقّى وتاخذ مكافأة
function xp(n){const f=S.f;if(!f)return;const a=gradeOf(f.xp);f.xp+=Math.round(n);for(let k=a+1;k<=gradeOf(f.xp);k++){const r=25*k;S.cash+=r;party.push(['rank',GRADE[k],r,k])}}
const rank=()=>RANKS.filter(r=>S.rep>=r[0]).pop()[1];
const listed=()=>S.inv.filter(i=>i.price);
const rep=(n,w)=>{const a=S.rep;S.rep=Math.max(0,a+n);n=S.rep-a;if(!n)return;if(w&&S.f){const l=S.f.rl||(S.f.rl=[]);if(l[0]?.[0]==w&&l[0][2]==S.day)l[0][1]+=n;else l.unshift([w,n,S.day]);l.length=Math.min(5,l.length)}repN+=n};
// عداد السمعة فوق: المؤشر يمشي من «ما ينعرف» لين «شيخ السوق»
let repN=0,repP=null;const repPos=()=>{const i=RANKS.filter(r=>S.rep>=r[0]).length-1,a=RANKS[i],b=RANKS[i+1];return b?(i+(S.rep-a[0])/(b[0]-a[0]))/(RANKS.length-1)*100:100};
const repBar=()=>`<button class="rp" data-a="rep" aria-label="سمعتك ${S.rep}، ${rank()}"><svg viewBox="0 0 24 24" class="e"><path d="M4 11q0-9 8-9t8 9l-2 8q-6 5-12 0z" fill="#8c2a22"/><path d="M4 12h16l-1 5q-7 5-14 0z" fill="#3a1512"/><path d="M7 8.5l4 1.5M17 8.5l-4 1.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg><span class="tk"><i></i><u style="left:25%"></u><u style="left:50%"></u><u style="left:75%"></u><em id="rpm" style="left:${repP??repPos()}%"></em></span><svg viewBox="0 0 24 24" class="e"><path d="M3 19L2 7l6 5 4-9 4 9 6-5-1 12z" fill="#ffc53d" stroke="#2b1a12" stroke-width="1.6" stroke-linejoin="round"/></svg><b>${rank()}<small>${S.rep}</small></b></button>`;
const rkP=()=>{const k=gradeOf(S.f.xp),a=xpAt(k),b=xpAt(k+1);return k==GRADE.length-1?100:(S.f.xp-a)/(b-a)*100};
const rkBar=()=>{const k=gradeOf(S.f.xp);return `<button class="rk" data-a="rank" aria-label="رتبتك ${GRADE[k]}">${badge(k)}<span><b>${GRADE[k]}</b><i><u style="width:${rkP().toFixed(1)}%"></u></i></span></button>`};
function repMove(){const p=repPos();repP=p;requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('rpm');if(e)e.style.left=p+'%'}));if(repN){fx(`<div class="rpf ${repN<0?'no':''}"><span dir="ltr">${repN>0?'+':''}${repN}</span> سمعة</div>`,1700);repN=0}}
let tt;const toast=m=>{$('toast').classList.remove('tr');$('toast').innerHTML=`<span class="pop">${m}</span>`;clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',2600)};
const warm=(id,g=[],bg)=>{if(self.VOICES?.[id])return Promise.all([...g.map(t=>`${id}_i_${t}`),id,...(bg||!g.length?VP.filter(p=>p.startsWith(id+'_n')):[])].map(p=>Snd.load(p,bg).run))};
// شاشة التحميل: تحمّل كل الأصوات وتدخل لحالها. على النت البطيء يطلع زر «ادخل الحين» والباقي يكمّل وهو يلعب
function pre(){pre=()=>{};const el=$('load');if(!el)return;let end=0,shut=0,art=0;[0,1,2].reduce((p,z)=>p.then(()=>!z||isOpen(z)?new Promise(r=>setTimeout(r,30)).then(()=>prep(z)):0),Promise.resolve()).then(()=>{art=1;self.BUSY=1});
 const first=['greet','you','you_n',...SELLERS.map(s=>s.id)],Q=[...first,...(self.VP||[]).filter(p=>!first.includes(p))];if(navigator.connection?.saveData)Q.length=3;
 const go=()=>{if(shut)return;shut=1;clearInterval(t);el.classList.add('bye');setTimeout(()=>el.remove(),RM.matches?0:450)},t0=Date.now();
 const t=setInterval(()=>{const k=end&&art?1:Math.min(.99,(end?1:Snd.prog())*.7+(art?.3:.3/(1+bakes/12)));$('lbar').style.width=k*100+'%';$('lpc').textContent=Math.floor(k*100)+'%';if(end&&art)return go();if(Date.now()-t0>15000||art&&Date.now()-t0>7000&&Snd.ready('you_intro')&&Snd.ready('saad_greet_1'))$('lgo').hidden=false},120);
 $('lgo').onclick=e=>{e.stopPropagation();Snd.init();go()};
 Promise.all([1,2,3,4].map(async()=>{while(Q.length)await Snd.load(Q.shift(),1).run})).then(()=>{end=1})}
// السعر بصوت الشخصية: قطع مسجلة تتركّب، مثل «ميتين» «وخمسة وثلاثين» «ريال»
const num=(w,p)=>{const o=[];for(const v of[p-p%1000,p%1000-p%100,p%100])if(v)o.push(`${w}_${o.length?'w':'n'}${v}`);return o.length&&o.every(i=>self.VOICES?.[w]?.[i.slice(w.length+1)])?o:[]};
// كلام من talk.js: ينقال ويرجع نصه
const talk=(w,k,p=0,wait)=>{const t=TALK[w][k];Snd.voice([`${w}_${k}`,...(/\{p\}/.test(t)?num(w,p):[])],wait);return fill(w=='you'&&self.GIRL?TALK.gal[k]:t,p)};
const me=(k,p,wait)=>toast(talk('you',k,p,wait));
function line(s,k,p,m,more=[]){let n=draw(s.id+k,s[k].length);if(!Snd.ready(`${s.id}_${k}_${n+1}`)){const a=s[k].map((_,i)=>i).filter(i=>Snd.ready(`${s.id}_${k}_${i+1}`));if(a.length)n=pick(a)}const t=s[k][n];say=fill(t,p);mood=m;Snd.voice([`${s.id}_${k}_${n+1}`,...(/\{p\}/.test(t)?num(s.id,p):[]),...more])}
const speak=(s,k,p,m=0)=>line(s,k,p,m);
function spend(m){const a=S.t;S.t=Math.min(DAY,S.t+m);
 if(V.v!='mine'&&V.v!='cust')for(const n of BOYN){const b=BOYS[n];if(Math.floor(a/b.w)==Math.floor(S.t/b.w))continue;const i=pick(listed());if(!i||i.price>val(i)*rnd(.8,1.3)*b.up)continue;const p=Math.max(5,r5(i.price*b.net));sold(i,p);me('boy',p,1);$('toast').firstChild.classList.add('byt');$('toast').firstChild.insertAdjacentHTML('afterbegin',byF(n)+pic(i.t))}}
function sold(i,p,tb){if(tb){pays().push({p,id:++S.uid,n:1});TW=Math.min(TW,3);if(pays().length>3){const [a,b]=S.f.pay;b.p+=a.p;b.q=0;S.f.pay.shift()}}else S.cash+=p;S.tot+=p-i.paid;S.led.sell+=p;S.led.n++;did('sell');xp(6+Math.max(0,Math.min(20,(p-i.paid)/15)));if(p>=i.paid*2)did('double');if(isHot(i.t))did('hot');if(p>i.paid){S.f.streak++;S.f.best=Math.max(S.f.best,S.f.streak);did('streak',S.f.streak);if(S.f.streak%5==0)rep(2,'سلسلة ربح')}else S.f.streak=0;S.led.p=(S.led.p||0)+p-i.paid;if(S.f.rv?.tg&&S.f.ld!=S.day&&S.led.p>S.f.rv.tg+(S.f.rv.x||0)){S.f.ld=S.day;setTimeout(()=>{if(!modal)me('lead')},2600)}S.f.ls={t:i.t,p,c:i.cond};if(i.rare)found(i);if(!S.f.tut){S.f.tut=1;newDay()}S.inv=S.inv.filter(x=>x!==i);if(V.v!='cust')cust=cust.filter(c=>c.i!=i.id);rep(1,'بعت غرض');Snd.sell()}
function own(i,p){S.cash-=p;i.paid=p;S.led.buy+=p;S.seen[i.t]=1;S.inv.push(i);if(i.rare&&i.k.rare)found(i);xp(3);did('buy');Snd.buy()}
const clock=()=>{const m=420+Math.round(S.t*2.5);return `${m/60|0}:${String(m%60).padStart(2,'0')}`};

/* ---------- العرض ---------- */
const B=(a,l,c='',d='')=>`<button class="b ${c}" data-a="${a}" ${d}>${l}</button>`;
function range(i){const b=ITEMS[i.t].base;return S.tools.includes('guide')?sar(b):`${fmt(r5(b*.65))} إلى ${sar(r5(b*1.4))}`}
function facts(i){const k=i.k,o=[];
 if(k.cond)o.push(`<span class="${i.cond?'good':'bad'}">الحالة ${CN[i.cond]}</span>`);
 if(k.flaw)o.push(i.flaw?'<span class="bad">فيها عيب</span>':'<span class="good">سليمة من العيوب</span>');
 if(k.rare&&i.rare)o.push(`<b class="good">نادرة: ${ITEMS[i.t].rare}</b>`);
 const w=S.f.order;return (w&&!w.d&&w.t==i.t?`<b class="tagx">طلب ${FL[w.w].n} بـ ${fmt(w.p)}</b> `:'')+(isHot(i.t)?'<b class="tagx h">موضة اليوم</b> ':'')+SELLERS.filter(s=>wants(s.id)==i.t).map(s=>`<b class="tagx s">${s.id=='umw'?'تبيه':'يبيه'} ${s.n}</b> `).join('')+(o.join('، ')||'ما تعرف عنه شي للحين')}
// رسومات صغيرة للأزرار
const IC={tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.400"/>',heart:'<path d="M12 20Q2 13 3 7q2-5 7-2l2 2 2-2q5-3 7 2 1 6-9 13z"/>',lens:'<circle cx="10" cy="10" r="6.500"/><path d="M15 15l6 6"/>',flaw:'<path d="M12 3l10 18H2zM12 10v5M12 18v.2"/>',star:'<path d="M12 3l2.800 6 6.200.8-4.600 4.400 1.200 6.300L12 17.300 6.400 20.500l1.200-6.300L3 9.800 9.200 9z"/>',praise:'<path d="M7 11v10H3V11zM7 12l4-9q3 0 3 3v4h6q1 0 1 2l-2 7q-1 2-3 2H7"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="M12 8l-2 6 4 3 1 5M10 14l-3 7M12 9l4 3 3-1M12 9l-4 2-1 3"/>',last:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',deal:'<path d="M2 8l5-3 5 2 5-2 5 3v8l-4 1-5 4-6-4-5-1zM12 7l-4 4q2 2 4 0l6 6"/>',cash:'<path d="M2 6h20v12H2z"/><circle cx="12" cy="12" r="3"/>',ask:'<path d="M3 4h18v12H11l-5 5v-5H3zM9.500 8.500q.5-2 2.500-2t2.500 2-2.500 2.500M12 13.500v.2"/>',call:'<path d="M3 10v4l11 5V5zM14 9q4 1 4 3t-4 3M6 15l1 6h3l-1-5"/>',box:'<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>',door:'<path d="M5 21V3h11v18zM13 12v.2M16 21h4"/>',back:'<path d="M9 5l7 7-7 7"/>',fix:'<path d="M14 7a5 5 0 0 1 7-4l-3 3 1 2 2 1 3-3M14 7L4 17l3 3 10-10"/>',no:'<path d="M5 5l14 14M19 5L5 19"/>',shine:'<path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" class="i" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
// وش تعرف عن الغرض: ثلاث خانات واضحة، واللي ما تعرفه عليه علامة استفهام
const chips=i=>{const k=i.k,c=(n,t,v,q)=>`<span class="chp ${v==null?'un':q}">${ic(n)}<small>${t}</small><b>${v??'؟'}</b></span>`;
 return `<div class="chs">${c('heart','الحالة',k.cond?CN[i.cond]:null,['no','md','ok'][i.cond])}${c('flaw','العيوب',k.flaw?i.flaw?'فيها عيب':'سليمة':null,i.flaw?'no':'ok')}${c('star','الندرة',k.rare?i.rare?'نادرة':'عادية':null,i.rare?'gd':'md')}</div>`};
const ribs=i=>{const w=S.f.order,o=[];for(const s of SELLERS)if(wants(s.id)==i.t)o.push(`<b class="tagx s">${s.id=='umw'?'تبيه':'يبيه'} ${s.n}</b>`);if(w&&!w.d&&w.t==i.t)o.push(`<b class="tagx">طلب ${FL[w.w].n} بـ ${fmt(w.p)}</b>`);if(isHot(i.t))o.push('<b class="tagx h">موضة اليوم</b>');if(i.k.rare&&i.rare)o.push(`<b class="tagx g">${ITEMS[i.t].rare}</b>`);return o.length?`<div class="ribs">${o.join('')}</div>`:''};
const tile=(t,v,c='')=>`<div class="tl ${c}"><small>${t}</small><b>${v}</b></div>`;
// رقم السلايدر يتحدّث في كل مكان مكتوب فيه: الزر والربح المتوقع
const setO=v=>{v=+v;const e=$('sl');e.style.setProperty('--f',(v-e.min)/Math.max(1,e.max-e.min)*100+'%');$('out').textContent=fmt(v);for(const x of document.querySelectorAll('[data-lv]')){const p=x.dataset.lv,d=v-p;x.textContent=p===''?fmt(v):(d>0?'+':'')+fmt(d);if(p!=='')x.className=d<0?'bad':'good'}};
const slider=(min,max,v,lab)=>`<div class="sl"><label for="sl">${lab}<b><output id="out">${fmt(v)}</output></b></label><button class="b" data-a="step:-5" aria-label="نقّص خمسة">−</button><input id="sl" type="range" min="${min}" max="${max}" step="5" value="${v}" style="--f:${(v-min)/Math.max(1,max-min)*100}%"><button class="b" data-a="step:5" aria-label="زِد خمسة">+</button></div>`;
const hearts=(n,m)=>`<span class="hearts" role="img" aria-label="الصبر ${n} من ${m}">${Array.from({length:m},(_,x)=>`<svg viewBox="0 0 24 22"><path d="M12 20Q1 12 2 6q2-6 8-3l2 2 2-2q6-3 8 3 1 6-10 14z" fill="${x<n?'#d8232a':'#8c7a68'}" stroke="#2b1a12" stroke-width="2.4"/></svg>`).join('')}</span>`;
const wall=(t,c)=>img('w-'+t+c,1000,450,()=>wallIn(t,c),'bg',1.6),counter=w=>img('c-'+w,1000,190,()=>counterIn(w),'cnt',1.6);
const town=(z=Z,p=z==2?2:ph())=>img(`t-${z}${p}`,1000,450,()=>placeIn(z,p),'bg',1.6),gmat=c=>img('g-'+c,1000,250,()=>gmatIn(c),'cnt gm',1.6);
const SZ={kiosk:[250,262,kioskIn],cart:[250,246,cartIn],tent:[250,246,tentIn],cont:[250,246,contIn],truck:[330,236,truckIn],mat:[350,242,matIn]};
// محل داخل جدار الزقاق، واللوحة مايلة مع الجدار
const bayS=(q,s)=>{const [a,b]=q.bay,r=q.r;return `<button class="st by${r?' rt':''}" style="left:${(r?1000-b:a)/10}%;width:${(b-a)/10}%;top:${q.t}px;height:${q.b-q.t}px" data-a="enter:${s.id}">${img('bay-'+s.id,b-a,q.b-q.t,()=>rich(bayIn(q,s)),'bf',2.4)}<span class="wsg ${b-a<100?'sm':''}" style="top:${q.sy-q.t}px;background:${mixc(TINT[s.id],'#8a5a34',.1)};transform:skewY(${r?-7:7}deg)"><b>${s.n}</b><small>${SIGN[s.id]}</small></span></button>`};
// محلك بالزقاق: لاصق بالجدار مثل باقي المحلات، وبضاعتك على رفوفه
const myBay=()=>{const q={r:1,bay:[2,162],t:22,b:372,sy:82},l=listed().map(i=>i.t),G=[2,3,4,5,6,0,1].map(i=>l[i]),s={id:'me',mine:1,look:YOU,goods:G,c:dkc('shade'),p:['stand',.5,.268],boys:BOYN.map(n=>BOYS[n].look)};
 return `<button class="st by rt mi" style="left:83.8%;width:16%;top:22px;height:350px" data-a="go:mine">${img(yk+dkk()+'bay-'+G,160,350,()=>rich(bayIn(q,s)),'bf',2.4)}<span class="wsg" style="top:60px;background:#b3352f;transform:skewY(-7deg)"><b>${DK.sign?esc(myName()):'بسطتك'}</b><small>اعرض وبع</small></span>${pays().length?`<span class="pym">${payI(pays()[0].p)}</span>`:''}</button>`};
const booth=(q,s)=>{const [w,h,f]=SZ[q.t],[ox,oy,A]=SPOT[q.t],F=q.flip?-1:1,x=q.pose||F;
 return img(`b-${q.t}${x}-${s.id}`,w,h,()=>rich(f(s.id,s.look,q.pose||q.flip)),'',1.7)+S.stock[SK(s.id)].slice(0,A.length).map((i,n)=>{const [x,y,k]=A[n],t=`left:${((ox+F*x-50*k)/w*100).toFixed(1)}%;top:${((oy+y-90*k)/h*100).toFixed(1)}%;width:${(100*k/w*100).toFixed(1)}%`;return pic(i.t,'gz',t)}).join('')};
// لوح باسم البايع مغروز قدام بسطته
const sign=(n,d,c)=>`<span class="sg">${img('sg'+c,132,120,()=>lux(signIn(c)),'',2)}<b>${n}</b><small>${d}</small></span>`;
// البايع الجالس على الأرض في هذا السوق
const spot=()=>PLACES[Z].L.find(x=>x.id==V.s);
const floor=()=>{const q=spot();return q?.t=='mat'&&q.pose};
const night=()=>Z==2?'<div class="ngl"></div>':'';
const scene=s=>{const t=spot()?.t,c=TINT[s.id];return (t=='mat'||t=='truck'?town():t=='cart'?town()+img('aw'+c,1000,62,()=>lux(awnIn(c),1.2),'awn',1.6):t=='tent'?wall('sadu','#5a3d3f'):t=='cont'?wall('zinc',c):wall(s.wall,s.tarp))};
const ctr=s=>{const t=spot()?.t,p=t=='truck'?(s.id=='saad'?'#e2dac6':'#b83a3f'):t=='cont'?'#8d979f':t=='cart'?TINT[s.id]:'';return p?img('c-'+p,1000,190,()=>counterIn(1,p),'cnt',1.6):counter(1)};
const JP=self.JPILE=+(self.JPILE??1),hsd=()=>V.s.length*3+V.s.charCodeAt(1);
const heap=c=>`<button class="heap ${c}" data-a="junk" aria-label="كومة خردة">${img(`h-${c}${V.s}`,1000,230,()=>heapIn(JP,hsd(),1000,230,0,c=='hk'?.3:0),'',1.7)}</button>${night()}`;
const sideH=c=>[1,-1].map(q=>`<button class="heap hs ${c} ${q<0?'r':''}" data-a="junk" aria-label="خردة على الطرف">${img(`hs${q}-${V.s}`,430,230,()=>heapIn(JP,hsd()+q+2,430,230,q),'',1.8)}</button>`).join('');
const back=v=>`<button class="b bk" data-a="go:${v}">${ic('back')}رجوع</button>`;
// ورقة مثبتة بدبوس، وطرفها يأشر على اللي يتكلم
const PAP='<svg class="pg" viewBox="0 0 220 84" preserveAspectRatio="none" aria-hidden="true"><path d="M4 5L216 2l-3 15 4 14-4 16 3 16-5 17-26-2-22 4-24-4-25 4-24-4-26 4-24-3-26 3L3 78l4-15L-16 52 5 41 2 24z" fill="#f4deab" stroke="#2b1a12" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><path d="M14 24h192M14 40h192M14 56h192" stroke="#b98d4a" opacity=".3"/></svg><i class="pn"></i>';
const bubble=(c='')=>`<div class="say ${c}" aria-live="polite">${PAP}<span>${say}</span></div>`;
const stand=(html,m=0)=>`<div class="act bob"><div class="${m<0?'mad':m>0?'joy':''}">${html}</div></div>`;
const walk=c=>{const e=performance.now()-c.t0;return `left:${c.slot*33+1}%;--d:${160+(3-c.slot)*200}px;--t:${c.dur}ms;--n:${Math.max(1,Math.round(c.dur/380))};--e:${-Math.round(e)}ms`};
const cface=(c,m=0)=>face('c'+c.f,FOLK[c.f],m);
const MW=[null,['tarp','#a5473a'],['zinc','#4f7f8f'],['tile','#3f7484']];

const LOCK='<svg viewBox="0 0 24 24" class="lk" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M5 11h14v10H5z" fill="currentColor"/></svg>',GIFT='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 17h30v19H5z" fill="#c9252d" stroke="#2b1a12" stroke-width="2"/><path d="M3 11h34v8H3z" fill="#e0453f" stroke="#2b1a12" stroke-width="2"/><path d="M17 11h6v25h-6z" fill="#ffc53d"/><path d="M20 11Q8 9 11 4t9 7q6-12 9-7t-9 7z" fill="#ffc53d" stroke="#2b1a12" stroke-width="2"/></svg>';
const howT=d=>`اربح ${fmt(needP(d))} أو أكثر، وخلّص هدفين، وسلّم الطلب. `;
// حركة خفيفة لبعض الأغراض: ريحة، شرار، نغمة، لمعة
const FXI={shoes:'stink',batt:'spark',plasma:'spark',genset:'smoke',boatm:'smoke',pump:'smoke',radio:'note',cass:'note',gramo:'note',oud:'note',speaker:'note',headph:'note',ring:'shine',neck:'shine',coin:'shine',key:'shine',dallah:'shine',sword:'shine',watch:'shine',mirror:'shine',lamp1:'shine',peacock:'shine',dinoegg:'shake',cuckoo:'shake',mask:'shake',robot:'shake',drone:'float',flyrug:'float',kite:'float',ball:'bounce',skate:'bounce'};
const FXS={stink:'<path d="M5 22Q1 17 5 12T5 2" stroke="#3d5a12" stroke-width="4.600"/><path d="M5 22Q1 17 5 12T5 2" stroke="#b6e04a" stroke-width="2.600"/>',smoke:'<circle cx="5" cy="12" r="4.500" fill="#8d8a86" stroke="none"/>',spark:'<path d="M6 2L2 12h4l-2 9 5-12H5z" fill="#ffe27a" stroke="#c98a22" stroke-width="1"/>',note:'<path d="M3 19V5l6-2v13" stroke="#2b1a12"/><circle cx="2.500" cy="19" r="2.200" fill="#2b1a12"/><circle cx="8" cy="16" r="2.200" fill="#2b1a12"/>',shine:'<path d="M5 2l1.400 8L10 12l-3.600 2L5 22l-1.400-8L0 12l3.600-2z" fill="#fffbe0" stroke="none"/>'};
const ixf=t=>{const k=FXI[t];return FXS[k]?`<i class="ix ${k}">${[0,1,2].map(i=>`<svg viewBox="-2 0 14 24" fill="none" stroke-width="2.400" stroke-linecap="round" style="--i:${i}">${FXS[k]}</svg>`).join('')}${k=='stink'?'<em></em><em></em>':''}</i>`:''};
// الصورة الكبيرة: القطعة التعبانة يبان عليها الوسخ إذا عرفت حالتها، وإذا لمستها تتحرك
const big=(i,c='#1f6f8f')=>`<div class="pln">${img('pln'+c,240,150,()=>plnIn(c),'',2)}</div>${ribs(i)}<button class="big ${FXI[i.t]||''}" data-a="poke" aria-label="${ITEMS[i.t].n}">${pic(i.t,'','',i.k.cond&&!i.cond?1:0)}${ixf(i.t)}</button>`;
/* ================= الإضافات (المحتوى في plus.js) ================= */
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),myName=()=>S.f.nm?.trim()||'بسطتي',dkk=()=>'d'+Object.values(DK).join('')+'b'+BOYN.join('');
const beauty=()=>DCR.reduce((a,d)=>a+d.o[DK[d.k]].b,0);
function plusBoot(){const f=S.f;BOYN=boys();f.dec={shade:0,mat:0,light:0,sign:0,side:0,...f.dec};f.own||=[];f.sy||={};f.rel||={};f.rr||={};f.al||={};f.cn||=0;f.gn||=0;Object.assign(DK,f.dec);seasonIn()}
// بضاعة الموسم تنزل مع بداية الموسم وتنشال بعده
function seasonIn(){const K=Object.keys(ITEMS).filter(t=>ITEMS[t].sn);PLACES.forEach((_,z)=>SELLERS.forEach(s=>{const k=SK(s.id,z),L=S.stock[k];if(!L)return;S.stock[k]=L.filter(i=>!ITEMS[i.t].sn||ITEMS[i.t].sn==self.SEASON);
 for(const t of K)if(ITEMS[t].o==s.id&&ITEMS[t].sn==self.SEASON&&!S.stock[k].some(i=>i.t==t)&&S.f?.ss!=S.day+self.SEASON){if(S.stock[k].length>=PLACES[z].g)S.stock[k].pop();S.stock[k].unshift(mk(t,s,.1))}}));if(S.f)S.f.ss=S.day+self.SEASON}
/* --- المنافس --- */
// يربح شوي شوي طول اليوم. وهدفه على قد مستواك عشان يبقى قريب منك
function newRival(){const o=S.f.rv||{};S.f.rv={w:o.w||0,l:o.l||0,av:o.av||0,items:[],tg:S.day<2&&!TRY?0:Math.max(30,r5(Math.max(needP(S.day)*rnd(.9,1.6),(o.av||0)*rnd(.7,1.2))))}}
const rvG=()=>{const r=S.f.rv;return Math.round(r.tg*Math.min(1,S.t/DAY)**.9/5)*5+(r.x||0)};
const duel=(a,b)=>{const m=Math.max(a,b,1);return `<div class="duel"><span>${face(yk,YOU,a>=b?1:-1)}<b>أنت</b><i><u style="width:${Math.max(0,a)/m*100}%"></u></i><em dir="ltr">${fmt(a)}</em></span><span class="g">${face('ghazi',GHAZI,a>=b?-1:1)}<b>غازي</b><i><u style="width:${b/m*100}%"></u></i><em>${fmt(b)}</em></span></div>`};
function rivalEnd(d){const r=S.f.rv;if(!r?.tg)return;const me_=S.led.p||0,his=r.tg+(r.x||0),w=me_>his;r.av=r.av?Math.round(r.av*.5+Math.max(0,me_)*.5):Math.max(0,me_);if(w){const c=r5(30+Math.min(600,d*6));r.w++;S.cash+=c;xp(25);rep(2,'غلبت غازي');did('rival');r.pz=c}else r.l++;
 return{w,h:`<p class="rvt ${w?'good':'bad'}">${w?`غلبت غازي! جائزتك ${fmt(r.pz)} ريال`:'غازي ربح من البيع أكثر منك'}</p><div class="dl2">${duel(me_,his)}</div>`}}
// غازي يبي نفس القطعة: يا تزيد يا تروح له
function race(){const r=S.f.rv;if(!r?.tg||r.sn>1||S.t>DAY-30||!ch(.2))return;const s=pick(SELLERS),L=S.stock[SK(s.id)].filter(i=>i.pat>0&&!i.asked&&i.ask*1.1<=S.cash);if(!L.length)return;r.sn=(r.sn||0)+1;const i=L.sort((a,b)=>val(b)/b.ask-val(a)/a.ask)[0],c=r5(i.ask*1.1);
 const go=()=>{const g=S.stock[SK(s.id)];g.splice(g.indexOf(i),1)};Snd.event();
 ask('غازي سبقك!',`«${talk('ghazi','race')}»<br><b>${ITEMS[i.t].n}</b> عند ${s.n}. سعر النظيف بالسوق ${range(i)}.`,[[`زِد عليه وخذها بـ ${fmt(c)}`,()=>{go();own(i,c);toast(`غازي: «${talk('ghazi','beat')}»`)},S.cash<c],['خلّها له',()=>{go();i.rp=r5(Math.max(i.ask*1.25,val(i)*1.05));r.items.push(i);toast(`غازي: «${talk('ghazi','snatch')}»`)}]],face('ghazi',GHAZI,1));return true}
// المذكر والمؤنث: FI للغرض (بعه/بعها)، وFG للشخص (يبي/تبي)
const FI=t=>/^\S*ة( |$)/.test(ITEMS[t].n)||['cam','pad','headph','balon'].includes(t),hu=t=>FI(t)?'ها':'ه',FG=(l,m,f)=>l?.fem?f:m;
// ينادي زبونك من قدامك
function steal(late){const r=S.f.rv;if(!r?.tg||r.st==S.day&&!TRY||r.st2>1||!ch(.22))return;r.st=S.day;r.st2=(r.st2||0)+1;const c=cust.at(-1),n=FL[c.f].n;
 ask('غازي ينادي زباينك!',`«${talk('ghazi','steal')}»<br>${n} ${FG(FOLK[c.f],'بدا يلتفت','بدت تلتفت')} له.`,[['رد: عندي أحسن منه!',()=>{if(ch(.6+beauty()*.02)){c.max=r5(c.max*1.05);toast(talk('you','rback'));Snd.hit()}else{cust=cust.filter(x=>x!=c);leave(c);r.x=(r.x||0)+r5(r.tg*.08);Snd.bad();toast(`${n} ${FG(FOLK[c.f],'راح','راحت')} لبسطة غازي.`)}}],[FG(FOLK[c.f],'وعده بخصم ويبقى عندك','وعدها بخصم وتبقى عندك'),()=>{c.max=r5(c.max*.88);toast(talk('you','rback'))}]],face('ghazi',GHAZI,1));return true}
/* --- صحبة البايعين وحكاياتهم --- */
const sy=id=>S.f.sy[id]||={c:0,a:0},wants=id=>{const y=S.f.sy?.[id];return y?.a&&y.c<3?STORY[id][y.c]:0};
const rel=(id,n)=>{const a=stN(id);S.f.rel[id]=(S.f.rel[id]||0)+n;if(!a&&stN(id))party.push(['frnd',SELLERS.find(s=>s.id==id).n,0])};
const stOpen=id=>{const c=sy(id).c;return c<3&&(TRY||(S.f.rel[id]||0)>=STH[c])},stN=id=>{const y=sy(id);return stOpen(id)&&(!y.a||S.inv.some(i=>i.t==wants(id)))};
const relT=id=>{const c=sy(id).c;return c>2?'صحبة قوية، والأسعار لك أنزل':['توّكم تتعارفون','معرفة زينة','معزّة'][c]};
/* --- الألبوم --- */
function found(i){if(S.f.rr[i.t])return;S.f.rr[i.t]=1}
const setS=s=>{const a=s.g.filter(t=>S.seen[t]).length,r=s.g.filter(t=>S.f.rr[t]).length;return{a,r,n:s.g.length}};
/* --- هدية اليوم والتحدي، بتاريخ الجوال --- */
const today=()=>{const d=new Date;return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const chalS=()=>{const c=S.f.ch;return c?`<p class="chl ${c.h>=c.n?'ok':''}"><b>تحدي اليوم:</b> ${c.t} <em>${c.h>=c.n?'تم':`${c.h} من ${c.n}، والجائزة ${fmt(c.r)} ريال`}</em></p>`:''};
function daily(){const f=S.f;if(!f.tut||f.gd==today())return;const n=f.gn%7,G=GIFTS[n];
 const D=DAILY[(new Date().getDate()+new Date().getMonth()*3+(TRY?f.gn:0))%DAILY.length];Snd.event();
 ask('هدية اليوم',`<div class="gfs">${GIFTS.map((g,i)=>`<div class="${i<n?'ok':i==n?'nw':''}"><small>اليوم ${i+1}</small>${GIFT}<b>${g.n}</b></div>`).join('')}</div><p class="chl"><b>تحدي اليوم:</b> ${D.t} <em>الجائزة ${fmt(r5(120+S.day*8))} ريال</em></p>`,[[`خذ الهدية: ${G.n}`,()=>{f.gd=today();f.gn++;f.ch={...D,h:0,r:r5(120+S.day*8)};
  if(G.c){S.cash+=G.c;coins()}if(G.tea)f.tea=Math.min(5,f.tea+G.tea);if(G.x)xp(G.x);if(G.r)rep(G.r,'هدية اليوم');confetti();
  if(G.i){const t=pick(Object.keys(ITEMS).filter(t=>!ITEMS[t].sn&&ulk(t,S.day)&&ITEMS[t].base<350)),i=mk(t);Object.assign(i,{rare:true,flaw:false,cond:2,k:{rare:1,cond:1,flaw:1}});own(i,0);note('قطعة نادرة هدية!',`<b>${ITEMS[t].n}</b><br>${ITEMS[t].rare}`,pic(t))}me('gift')}]]);return true}
/* --- مواقف مفاجئة --- */
const HIDE=['cupb','box','sofa','lamp1','manus','sewing'];
const evs=()=>{const f=S.f,o=[];if(listed().length&&f.rn!=S.day&&!f.dust)o.push('rain');if(S.inv.length&&f.sr!=S.day)o.push('star');if(f.ls&&S.led.n&&f.rt!=S.day&&S.cash>=f.ls.p)o.push('back');if(S.inv.some(i=>HIDE.includes(i.t)&&!i.tz))o.push('tres','tres');if(SEAS[self.SEASON]&&S.inv.length&&f.gs!=S.day)o.push('guest','guest');return o};
const EV2={
 rain(){S.f.rn=S.day;allS().forEach(i=>{i.ask=r5(i.ask*.93);i.min=Math.min(i.ask,r5(i.min*.93))});const c=15+Math.min(60,S.day*2);
  ask('مطر على السوق!',`${talk('you','rain')}<br>البايعين نزّلوا أسعارهم عشان يخلّصون بسرعة.`,[[`غطّ بضاعتك بشراع بـ ${r5(c)}`,()=>{S.cash-=r5(c);me('rainok')},S.cash<r5(c)],['خلّها، المطر خفيف',()=>{const i=pick(listed());if(i&&ch(.55)){if(i.cond)i.cond--;else i.flaw=true;i.cl=0;i.k.cond=1;Snd.bad();toast(`${talk('you','rainbad')} (${ITEMS[i.t].n})`)}else me('rainok')}]],face(yk,YOU,-1))},
 star(){S.f.sr=S.day;const f=FL.findIndex(x=>x.id=='sami');ask('سامي يصوّر بسطتك',`«${talk('sami','star')}»`,[['خلّه يصوّر',()=>{S.f.vir=2;spend(12);rep(3,'سامي صوّر بسطتك');confetti();note('انتشر المقطع!','نداءك الجاي يجيب زباين أكثر ويدفعون أكثر.',cface({f},1))}],['لا، مشغول',()=>{toast(`«${talk('sami','star0')}»`)}]],cface({f},1))},
 back(){const l=S.f.ls,f=FL.findIndex(x=>x.id=='issam'),h=r5(l.p/2);S.f.rt=S.day;S.f.ls=0;
  ask('عصام رجّع لك غرض!',`<b>${ITEMS[l.t].n}</b><br>«${talk('issam','ret')}»`,[[`رجّع فلوسه ${fmt(l.p)} وخذ الغرض`,()=>{const i=mk(l.t);Object.assign(i,{cond:Math.min(1,l.c),flaw:true,rare:false,k:{cond:1,flaw:1},price:0});S.cash-=l.p;i.paid=l.p;S.inv.push(i);S.led.p-=0;rep(4,'رجّعت فلوس زبون');toast(`«${talk('issam','retok')}»`)}],[`راضه بنص المبلغ ${fmt(h)}`,()=>{S.cash-=h;rep(2,'راضيت زبون');toast(`«${talk('issam','retok')}»`)}],['البيع بيع',()=>{rep(-3,'ما راضيت زبون');Snd.bad();toast(`«${talk('issam','retno')}»`)}]],cface({f},-1))},
 tres(){const i=S.inv.find(i=>HIDE.includes(i.t)&&!i.tz);i.tz=1;ask('درج سري!',`${talk('you','tres')}<br><b>${ITEMS[i.t].n}</b>`,[['افتحه',()=>{if(ch(.3))return me('tresno');confetti();if(ch(.5)){const c=r5(rnd(40,ITEMS[i.t].base*.5));S.cash+=c;coins();note('لقيت فلوس!',`${talk('you','tresok')}<br>داخله <b class="good">${sar(c)}</b>.`,pic(i.t))}else{const t=pick(['coin','key','stamp','ring','shell']),x=mk(t);Object.assign(x,{rare:true,flaw:false,cond:1,k:{rare:1,cond:1,flaw:1}});own(x,0);note('لقيت قطعة نادرة!',`${talk('you','tresok')}<br><b>${ITEMS[t].n}: ${ITEMS[t].rare}</b>`,pic(t))}}]],pic(i.t))},
 guest(){const k=SEAS[self.SEASON].who,g=GUEST[k],s=S.inv.find(i=>ITEMS[i.t].sn)||pick(S.inv);S.f.gs=S.day;const c=r5(val(s,1)*rnd(1.3,1.7));ask(`${g.n} ${FG(g.look,'يبي','تبي')} ${ITEMS[s.t].n}`,`«${talk(k,'hi')}»<br>السعر <b class="good">${sar(c)}</b>، وأنت شاري${hu(s.t)} بـ ${fmt(s.paid)}.`,[[`بع${hu(s.t)} بـ ${fmt(c)}`,()=>{sold(s,c);stamp(c-s.paid)}],[`لا، بخلّي${hu(s.t)}`,()=>{}]],face(k,g.look,1))}
};
const rainS=()=>S.f.rn==S.day?'<div class="rain"></div>':'';
/* --- التنظيف باليد: تمسح الوسخ، وبعدها تركّب الناقص --- */
const PART={gear:P('M50 8l8 2 2 10 9 4 9-6 8 8-6 9 4 9 10 2v10l-10 2-4 9 6 9-8 8-9-6-9 4-2 10H48l-2-10-9-4-9 6-8-8 6-9-4-9-10-2V46l10-2 4-9-6-9 8-8 9 6 9-4z','#c9a24a')+C(53,51,13,'#5a3a1a'),nut:P('M30 10H70L92 50 70 90H30L8 50z','#aeb7bb')+C(50,50,19,'#4b5258'),spring:L('M24 88Q80 80 76 72T24 60 76 48 24 36 76 24 50 10',11)+L('M24 88Q80 80 76 72T24 60 76 48 24 36 76 24 50 10',6,'#c9ced1')};
function wipe(){const cv=$('dirt');if(!cv||cv.on)return;cv.on=1;const x=cv.getContext('2d'),N=240,im=cv.parentNode.querySelector('img'),G=20,cell=N/G;let left=null,tot=1;
 const paint=()=>{x.globalCompositeOperation='source-over';x.clearRect(0,0,N,N);try{x.drawImage(im,0,0,N,N)}catch(e){}
  let on=[];try{const d=x.getImageData(0,0,N,N).data;for(let j=0;j<G;j++)for(let i=0;i<G;i++)if(d[(((j+.5)*cell|0)*N+((i+.5)*cell|0))*4+3]>90)on.push(j*G+i)}catch(e){}if(on.length<20)on=[...Array(G*G).keys()].filter(k=>Math.hypot(k%G-9.5,(k/G|0)-9.5)<8);left=new Set(on);tot=on.length;
  x.globalCompositeOperation='source-atop';x.fillStyle='#6b4a28d9';x.fillRect(0,0,N,N);for(let i=0;i<150;i++){x.fillStyle=['#4a3018aa','#8a6a3caa','#3a2412aa','#a5834faa'][i%4];x.beginPath();x.ellipse(Math.random()*N,Math.random()*N,4+Math.random()*16,3+Math.random()*10,Math.random()*3,0,7);x.fill()}
  x.globalCompositeOperation='destination-out'};
 im.complete&&im.naturalWidth?paint():im.onload=paint;let pv=null;
 const rub=e=>{if(!left)return;const a=e.offsetX/cv.offsetWidth*N,b=e.offsetY/cv.offsetHeight*N,p=pv||[a,b];x.lineWidth=46;x.lineCap='round';x.beginPath();x.moveTo(...p);x.lineTo(a+.1,b);x.stroke();
  const n=Math.max(1,Math.hypot(a-p[0],b-p[1])/10|0);for(let i=0;i<=n;i++){const u=p[0]+(a-p[0])*i/n,w=p[1]+(b-p[1])*i/n;for(const k of left)if(Math.hypot((k%G+.5)*cell-u,((k/G|0)+.5)*cell-w)<25)left.delete(k)}pv=[a,b];
  const d=1-left.size/tot;$('wbar').style.width=Math.min(100,d/.93*100)+'%';if(d>=.93&&!cv.dn){cv.dn=1;x.clearRect(0,0,N,N);Snd.hit();buzz(20);V.st=1;if(V.need)render();else A.cleaned()}};
 cv.onpointerdown=e=>{e.preventDefault();pv=null;Snd.init();try{cv.setPointerCapture(e.pointerId)}catch(_){}cv.dw=1;rub(e)};cv.onpointermove=e=>{if(cv.dw||e.pointerType=='mouse'&&e.buttons)rub(e)};cv.onpointerup=cv.onpointercancel=()=>{cv.dw=0;pv=null}}
/* --- شكل الزينة داخل البسطة --- */
const nameS=()=>DK.sign?`<div class="nsg s${DK.sign}"><span class="nmt">${esc(myName())}</span></div>`:'';
const decS=gr=>`${DK.shade||DK.light?img('dc-'+DK.shade+DK.light,1000,160,()=>lux(decIn(),1.2),'dcr',1.6):''}${nameS()}${DK.side?`<div class="dsd ${gr?'g':''}">${img('sd-'+DK.side,100,100,()=>sideArt(DK.side),'',2)}</div>`:''}`;
// الصغار على الرفوف، والكبار قدام وعلى الأطراف عشان ما يغطون البايع
const arrange=(a,fl)=>{a=[...a].sort((x,y)=>szOf(x.t)-szOf(y.t));const n=fl?0:a.length>5?Math.floor(PLACES[Z].g/2):2,b=a.slice(n),L=[],R=[];while(b.length){L.push(b.pop());if(b.length)R.unshift(b.pop())}return[...a.slice(0,n),...L,...R]};
const VIEWS2={
 rival(){const r=S.f.rv,a=S.led.p||0;return `${town()}<div class="rvb">${img('rivb',400,424,()=>rich(rivalIn(GHAZI,1)),'',1.7)}<span class="rvs">بسطة غازي</span><button class="rme" data-a="rtap:0" aria-label="غازي"></button>${RGD.map(([t,x,y,w])=>`<button class="rgd ${V.tq==t?'ouch':''}" style="left:${x}%;top:${y}%;width:${w}%" data-a="rtap:${t}" aria-label="${ITEMS[t].n}">${pic(t)}</button>`).join('')}</div>${bubble('side')}
  <section class="pan" style="--tc:#3a2a55"><div class="hd"><h2>غازي المنافس</h2>${B('go:market','رجوع','sm')}</div><p class="kv">اللي يربح من البيع أكثر لين آخر اليوم ياخذ الجمعة. غلبته <b>${r.w}</b> وغلبك <b>${r.l}</b>.</p>${duel(a,rvG())}<p class="kv">ناوي يوصل اليوم <b>${fmt(r.tg+(r.x||0))}</b>.</p>
  ${r.items.length?`<h3>قطع أخذها قبلك</h3><div class="rvi">${r.items.map(i=>`<div>${pic(i.t)}<small>${ITEMS[i.t].n}</small>${B('rbuy:'+i.id,`خذها بـ ${fmt(i.rp)}`,'sm bl',S.cash<i.rp?'disabled':'')}</div>`).join('')}</div>`:'<p class="kv">ما خطف منك شي اليوم. إذا سبقك على قطعة تلقاها هنا بسعر أغلى.</p>'}</section>`},
 deco(){const t=DCR[V.t||0],cur=S.f.dec[t.k];return `${town()}<section class="paper dr"><div class="hd"><h2>زيّن بسطتك</h2><p class="kv">ترتيب البسطة <b>${beauty()}</b> من 20. الزباين يدفعون لك أكثر <b>${(beauty()*.6).toFixed(1).replace('.0','')}%</b></p>${B('go:mine','تمام','sm go')}</div>
  <div class="drs dcs"><div class="drp dcp">${img(yk+dkk()+'m-'+S.lv,300,204,()=>rich(mineIn(S.lv)),'',1.700)}${nameS()}</div><div class="dro"><div class="tabs" role="tablist">${DCR.map((x,i)=>`<button role="tab" aria-selected="${i==(V.t||0)}" data-a="dtab:${i}">${x.n}</button>`).join('')}</div>
  ${t.k=='sign'?`<label class="nml">اسم بسطتك <input id="nmi" maxlength="14" value="${esc(S.f.nm||'')}" placeholder="بسطتي" autocomplete="off"></label>`:''}
  <div class="opts dco">${t.o.map((o,i)=>{const have=!i||S.f.own.includes(t.k+i);return `<button class="op ${cur==i?'on':''}" data-a="dset:${i}" ${have||S.cash>=o.c?'':'disabled'}>${o.x?`<span class="swt ${t.k}" style="--c:${o.x}"></span>`:i?t.k=='side'?img('sd-'+i,100,100,()=>sideArt(i),'',2):t.k=='light'?img('lt-'+i,120,70,()=>`<g transform="translate(60 14)">${lightIn(i,54,0,1.2)}</g>`,'',2):`<span class="nsg s${i}"><span>${esc(myName())}</span></span>`:'<span class="non"></span>'}<b>${o.n}</b><small class="${have?'good':''}">${cur==i?'مركّبة':have?'عندك':fmt(o.c)+' ريال'}</small></button>`}).join('')}</div></div></div></section>`},
 album(){const T=SETS.map(s=>setS(s));return page('ألبوم المقتنيات',`<p>كل غرض يمر عليك ينلصق هنا، والنادر يصير له إطار ذهبي. كمّل المجموعة وخذ جائزتها، وإذا صارت كلها نادرة لك جائزة أكبر.</p><div class="two alb">${SETS.map((s,i)=>{const q=T[i],g=S.f.al[i]||0,full=q.a==q.n,gold=q.r==q.n;return `<div class="als ${full?'ok':''} ${gold?'gd':''}"><h3>${s.n}<small>${q.a} من ${q.n}${q.r?`، نادر ${q.r}`:''}</small></h3><div>${s.g.map(t=>S.seen[t]?`<span class="${S.f.rr[t]?'r':''}" title="${ITEMS[t].n}">${pic(t)}</span>`:`<span class="no" title="${ITEMS[t].n}">${pic(t)}</span>`).join('')}</div>${full&&g<1?B('claim:'+i,`خذ الجائزة ${fmt(setP(s))}`,'sm go'):gold&&g<2?B('claim:'+i,`الجائزة الذهبية ${fmt(setP(s)*3)}`,'sm go'):`<p class="kv">${g>1?'كملت، وكلها نادرة':g?`أخذتها. الذهبية ${fmt(setP(s)*3)}`:`الجائزة ${fmt(setP(s))} ريال`}</p>`}</div>`}).join('')}</div>`,'book')},
 clean(){const i=curI();if(!i){V={v:'mine'};return VIEWS.mine()}const st=V.st||0;return `${town()}<section class="paper cln"><div class="hd"><h2>${st?'ركّب القطعة الناقصة':'امسح الوسخ بإصبعك'}</h2>${B('own:'+i.id,'رجوع','sm')}</div>
  <div class="clw"><div class="clp">${pic(i.t)}${st?`<button class="hol" aria-label="مكان القطعة" style="left:${V.hx}%;top:${V.hy}%"><svg viewBox="0 0 100 100">${PART[V.pt].replace(/fill="[^"]*"/g,'fill="#1c0d05"')}</svg></button>`:'<canvas id="dirt" width="240" height="240"></canvas>'}</div>
  <div class="cls">${st?`<p>أي وحدة تركب في المكان الفاضي؟</p><div class="prt">${V.ps.map(k=>`<button data-a="part:${k}" aria-label="قطعة"><svg viewBox="0 0 100 100">${PART[k]}</svg></button>`).join('')}</div>`:`<h3>${ITEMS[i.t].n}</h3><p>افرك لين تلمع. القطعة النظيفة سعرها أعلى.</p><div class="bar"><i id="wbar" style="width:0%"></i></div>`}<p class="kv">باقي لك ${3-S.f.cn} ${3-S.f.cn==1?'قطعة تنظّفها':'قطع تنظّفها'} اليوم.</p></div></div></section>`}
};
const A2={
 // تاخذ الفلوس اللي حطها الزبون
 grab(id){if(performance.now()-HD>450)pull(id);return true},
 // تلمس أغراض غازي ويعصّب
 rtap(t){let n=6;if(t!='0')do n=1+Math.random()*5|0;while(n==V.tn);V.tn=n;V.tq=t;say=talk('ghazi','tc'+n);buzz(15)},
 boys(){S.f.wk??=0;ask('مين يشتغل عندك؟',`<div class="bys">${BOYS.map((b,i)=>`<button data-a="boy:${i}" class="${S.f.wk==i?'on':''}">${byF(i)}<b>${b.n}</b><small>${b.d}</small></button>`).join('')}</div><p class="kv">يبيع لك وأنت تلف بالسوق. تقدر تغيّره متى ما تبي من بسطتك.</p>`,[['تمام',()=>{}]])},
 boy(i){S.f.wk=+i;BOYN=boys();A.boys()},
 rbuy(id){const r=S.f.rv,i=r.items.find(x=>x.id==id);if(!i||S.cash<i.rp)return;r.items=r.items.filter(x=>x!=i);r.x=(r.x||0)+r5(i.rp*.15);own(i,i.rp);say=talk('ghazi','yes')},
 story(){const s=curS(),y=sy(s.id),p=(S.f.rel[s.id]||0);if(y.c>2)return ask(`صحبتك مع ${s.n}`,`سمعت الحكايات كلها. الأسعار لك أنزل 7%، والصبر عليك أطول.`,[['تمام',()=>{}]],face(s.id,s.look,1));
  if(!stOpen(s.id)&&!y.a)return ask(`توّكم ما تعرفتوا زين`,`<p>قرّب من ${s.n} أكثر وتسمع الحكاية ${['الأولى','الثانية','الأخيرة'][y.c]}: اشترِ من البسطة، أو امدح البضاعة، أو عط كوب شاي.</p><div class="bar"><i style="width:${Math.min(100,p/STH[y.c]*100)}%"></i></div>`,[['تمام',()=>{}]],face(s.id,s.look));
  y.a=1;const t=STORY[s.id][y.c],i=S.inv.filter(x=>x.t==t).sort((a,b)=>val(a)-val(b))[0],rw=r5(ITEMS[t].base*1.5+40),o=SELLERS.filter(q=>q.goods.includes(t)&&q.id!=s.id).map(q=>q.n);
  ask(`حكاية ${s.n}`,`<p class="sty">«${talk(s.id,'st'+(y.c+1))}»</p><div class="ord">${pic(t)}<p>${s.id=='umw'?'تبي':'يبي'} منك <b>${ITEMS[t].n}</b>${o.length?`، تلقاه عند ${o.join(' أو ')}`:''}.<br>الجائزة <b class="good">${sar(rw)}</b> وسمعة${y.c==2?'، وخصم دايم':''}</p></div>`,[...(i?[[`سلّم ${ITEMS[t].n}`,()=>{S.inv=S.inv.filter(x=>x!=i);cust=cust.filter(c=>c.i!=i.id);S.cash+=rw;y.c++;y.a=0;rep(4,`ساعدت ${s.n}`);xp(35);did('story');coins();confetti();
   ask(y.c>2?`كسبت صحبة ${s.n}!`:`${s.n}: يعطيك العافية!`,`«${talk(s.id,'sth')}»${y.c>2?'<br><b class="good">الأسعار لك صارت أنزل 7%، والصبر عليك أطول.</b>':''}<br>قبضت <b class="good">${sar(rw)}</b>.`,[['تمام',()=>{}]],face(s.id,s.look,1))}]]:[]),[i?'بعدين':'أبشر، بدوّر لك',()=>{}]],face(s.id,s.look,1))},
 tale(x){const [id,n]=x.split('|');ask(`الحكاية ${n}`,`<p class="sty">«${talk(id,'st'+n)}»</p>`,[['تمام',()=>{}]],face(id,SELLERS.find(s=>s.id==id).look,1))},
 dtab(i){V.t=+i},
 dset(i){const d=DCR[V.t||0],o=d.o[i],k=d.k+i;if(+i&&!S.f.own.includes(k)){if(S.cash<o.c)return;S.cash-=o.c;S.f.own.push(k);Snd.buy();did('deco');me('deco')}S.f.dec[d.k]=+i;Object.assign(DK,S.f.dec)},
 claim(n){const s=SETS[n],q=setS(s),g=S.f.al[n]||0;if(q.a<q.n||g>1||g&&q.r<q.n)return;S.f.al[n]=g+1;S.cash+=setP(s)*(g?3:1);xp(g?80:40);if(!g)did('album');coins();confetti();Snd.event();me('set')},
 scrub(){const i=curI();if(i.cl||S.f.cn>2)return;const ps=Object.keys(PART).sort(()=>Math.random()-.5);V={v:'clean',i:i.id,st:0,need:i.cond==0,ps,pt:pick(ps),hx:rnd(36,58)|0,hy:rnd(38,60)|0}},
 part(k){const b=[...document.querySelectorAll('.prt button')][V.ps.indexOf(k)];if(k!=V.pt){Snd.bad();b.classList.remove('ouch');void b.offsetWidth;b.classList.add('ouch');return true}Snd.hit();A.cleaned();return true},
 cleaned(){const i=S.inv.find(x=>x.id==V.i);if(!i||i.cl)return true;i.cl=1;S.f.cn++;const up=i.cond<2;if(up)i.cond++;i.k.cond=1;spend(10);did('clean');xp(8);Snd.event();confetti();V={v:'own',i:i.id};me('clean');after();render();return true}
};
const VIEWS={
 market(){const z=Z,p=z==2?2:ph(),W=$('game').clientWidth,at=(x,w,y)=>{const m=Math.min(w*W/100,w>26?250:w>21&&y<300?188:w*9.4);return `left:${(x*W/100+(w*W/100-m)/2).toFixed(1)}px;width:${m.toFixed(1)}px;bottom:${450-y}px`};
  const o=S.f.order,has=o&&!o.d&&S.inv.some(i=>i.t==o.t),row=f=>PLACES[z].L.filter(q=>q.y>300==f).map(q=>{const s=SELLERS.find(x=>x.id==q.id);if(q.bay)return bayS(q,s,W);return `<button class="st ${q.t}${q.flip?' fl':''}${q.y>300?' fr':''}${q.x>50?' rt':''}" style="${at(q.x,q.w,q.y)}" data-a="enter:${s.id}">${booth(q,s)}${sign(s.n,SIGN[s.id],mixc(TINT[s.id],'#8a5a34',.1))}</button>`}).join('');
  const k=PLACES[z].L.find(q=>q.t=='kiosk'&&(q.id!='saad')),cat=z==1?[37.5,372]:k?[k.x+k.w*.36,k.y-Math.min(k.w*W/100,188)/250*226]:[34,300];
  return `${town(z)}${SEAS[self.SEASON]?img('sz-'+self.SEASON,1000,450,()=>lux(seasIn(self.SEASON)),'bg sz',1.6)+`<span class="szt">${SEAS[self.SEASON].t}</span>`:''}${S.f.dust?`<div class="dusty">${[0,1,2].map(i=>`<i style="--i:${i}">${img('dust',460,150,dustIn,'',1.4)}</i>`).join('')}</div><span class="dtg">جمعة غبار: الأسعار أنزل</span>`:''}<h1 class="ttl">${img('board',260,66,()=>lux(boardIn()),'',2)}<span>${z?PLACES[z].n:'سوق الجمعة'}</span></h1><div class="mk ${p==2?'nt':''} z${z}">${row(false)}
  ${z?'':`<button class="st" style="${at(2,17.5,236)}" data-a="go:tools">${img('shop',200,202,()=>rich(shopIn()),'',1.7)}${sign('دكان العدة','عدد الفحص','#a5803a')}</button>`}
  <button class="cat" style="left:${cat[0]}%;bottom:${450-cat[1]}px" data-a="cat" aria-label="قطوة السوق">${img('cat',100,60,()=>lux(catIn()))}</button>
  ${crowd()}${p<2&&z<2?`<div class="kids"><div class="kd a">${walkS('kd0',KIDS[0],0,.62)}</div><div class="kd z">${walkS('kd1',KIDS[1],0,.56,0,1)}</div><div class="bll">${img('ball',50,50,()=>lux(ballIn(),.9))}</div></div>`:''}
  ${z==1?`<div class="stat">${img('stat',160,272,()=>rich(statIn()),'',2)}<b>شيخ السوق</b></div>`:''}${S.f.tut?`<button class="tea" style="left:${[88.5,65.5,61][z]}%${z==1?';bottom:114px':''}" data-a="tea" aria-label="راعي الشاي، الكوب بخمسة">${fig('tea',TEAMAN)}<span class="ty">${img('tray',80,46,()=>lux(trayIn(),.6))}</span><span class="tp">شاي 5</span></button>`:''}${S.f.rv?.tg&&!z?`<button class="st rv" style="${at(27,19.2,397)}" data-a="go:rival" aria-label="غازي المنافس">${img('rivl',200,212,()=>rich(rivalIn(GHAZI)),'',2)}<span class="rvs">غازي <b>${fmt(rvG())}</b></span></button>`:''}${row(true)}
  ${z==1?myBay():`<button class="st mi" style="${at(S.f.rv?.tg&&!z?46.8:37.5,25,390)}" data-a="go:mine">${img(yk+dkk()+'m-'+S.lv,300,204,()=>rich(mineIn(S.lv)),'',1.7)}<span class="gds l${S.lv}">${listed().slice(0,4).map(i=>pic(i.t)).join('')}</span>${sign(DK.sign?`<i class="nmt">${esc(myName())}</i>`:'بسطتك','اعرض وبع','#b3352f')}${pays().length?`<span class="pym">${payI(pays()[0].p)}</span>`:''}</button>`}</div>${rainS()}
  <nav class="bar2"><button class="sign" data-a="go:book">دفتر التاجر<small>أوسمة وأغراض</small></button><button class="note npb" data-a="people">جريدة الناس<b>طباعهم وأسرارهم</b></button>${S.f.tut?`<button class="note" data-a="board">أهداف اليوم<b>${S.f.q.filter(q=>q.h>=q.n).length} من ${S.f.q.length}</b></button>${o?`<button class="note or ${has?'has':''}" ${has?'data-a="order"':'data-a="board"'}>${pic(o.t)}<span>${o.d?'تسلّم':has?'سلّم الطلب':'مطلوب'}<b>${fmt(o.p)}</b></span></button>`:''}`:''}<button class="sign" data-a="zone">الأسواق<small>${z<2&&isOpen(z+1)?'غيّر المكان':z<2?(S.day<PLACES[z+1].u?`الجديد الجمعة ${PLACES[z+1].u}`:`الجديد بسمعة ${PLACES[z+1].rep}`):PLACES[z].n}</small></button></nav>`},
 stall(){const s=curS(),fl=floor(),g=arrange(S.stock[SK(s.id)],fl);
  const it=i=>`<button class="it ${i.pat<=0?'off':''}" data-a="look:${i.id}">${pic(i.t)}${FXI[i.t]=='stink'?ixf(i.t):''}<span>${ITEMS[i.t].n}</span>${S.f.order&&!S.f.order.d&&S.f.order.t==i.t?'<u>مطلوب</u>':''}${i.pat<=0?`<em>ما ${FG(s.look,'يبيع','تبيع')}${hu(i.t)}</em>`:i.asked?`<em>${fmt(i.ask)}</em>`:''}</button>`;
  const empty=g.length?'':'<p class="empty">خلّصت بضاعته! ارجع له الجمعة الجاية.</p>',
   ui=`<div class="sb">${bubble()}<button class="nt" data-a="who:${s.id}"><b>${s.n}</b> ${s.trait}</button></div>`,nav=`${back('market')}${S.inv.length?`<button class="b bk k2" data-a="go:mine">${ic('box')}بسطتي</button>`:''}<button class="b bk ${S.inv.length?'k3':'k2'} frd" data-a="story">${ic('heart')}سولف مع${s.id=='umw'?'ها':'ه'}${stN(s.id)?'<u></u>':''}</button>`;
  if(fl)return `${town()}${heap('hm')}${gmat(TINT[s.id])}${sideH('fl')}<div class="sitm">${stand(fig(s.id,s.look,fl,mood),mood)}</div>${ui}<div class="top3 five">${g.map(it).join('')||empty}</div>${nav}`;
  const n=g.length>5?Math.floor(PLACES[Z].g/2):2,c=PLACES[Z].g>9?3:2,sh=g.slice(0,n),big=PLACES[Z].g>5,rows=big?[sh.slice(0,c),sh.slice(c)]:[sh];
  return `${scene(s)}${heap('hk')}<div class="mid">${stand(face(s.id,s.look,mood),mood)}</div>${ctr(s)}${sideH('')}${rows.map((r,i)=>r.length?`<div class="shelf ${big?`sm r${i} c${c}`:''}">${r.map(it).join('')}</div>`:'').join('')}
  ${ui}<div class="top3 ${big?'mny':''}" style="--n:${Math.max(3,g.length-n)}">${g.slice(n).map(it).join('')||empty}</div>${nav}`},
 item(){const s=curS(),i=curI();if(!i){V={v:'stall',s:s.id};return VIEWS.stall()}const fl=floor();
  const mx=Math.min(i.ask,Math.floor(S.cash/5)*5),mn=Math.min(mx,r5(i.ask*.25)),dead=i.pat<=0;
  return `${scene(s)}${heap(fl?'hm':'hk')}${fl?gmat(TINT[s.id]):''}<div class="${fl?'lfs':'lft'}">${stand(fl?fig(s.id,s.look,fl,dead?-1:mood):face(s.id,s.look,dead?-1:mood),mood)}</div>${fl?'':ctr(s)}${sideH(fl?'fl':'')}${bubble('side')}${big(i,TINT[s.id])}
  <section class="pan" style="--tc:${TINT[s.id]}"><div class="hd"><h2>${ITEMS[i.t].n}</h2>${B('go:stall','رجوع','sm')}</div>${chips(i)}
  ${dead?`<p class="dead">${FG(s.look,'زعل عليك وما عاد يبيع','زعلت عليك وما عاد تبيع')} هالقطعة اليوم.</p>`:`<div class="row ${i.asked?'':'tall'}">${i.asked?'':B('ask',ic('ask')+'بكم هذا؟','go')}${B('cond',ic('heart')+`وش حالت${hu(i.t)}؟`,'',i.used.cond?'disabled':'')}${B('inspect',ic('lens')+`افحص${hu(i.t)} بنفسك`,'',i.used.ins==S.tools.length+1?'disabled':'')}</div>
  ${i.asked?`<div class="tls">${tile('طالب',`${i.ask0>i.ask?`<s>${fmt(i.ask0)}</s> `:''}${fmt(i.ask)}`,'hot')}${tile('سعر النظيف بالسوق',range(i).replace(' ريال',''))}<div class="tl"><small>${FG(s.look,'صبره','صبرها')}</small>${hearts(i.pat,s.pat)}</div>${S.f.tea&&i.pat<s.pat?B('give',`${FG(s.look,'عطه','عطها')} شاي (${S.f.tea})`,'sm'):''}</div>${mx<5||mx<i.ask*.2?`<p class="bad">فلوسك ما تكفي تفاوض علي${hu(i.t)}.</p>`:slider(mn,mx,Math.max(mn,Math.min(mx,r5(i.ask*.6))),'سومك')+`<div class="row">${B('offer',`${ic('deal')}<span>سُم بـ <i data-lv="">${fmt(Math.max(mn,Math.min(mx,r5(i.ask*.6))))}</i></span>`,'go')}${B('take',`${ic('cash')}<span>خذ${hu(i.t)} بـ ${fmt(i.ask)}</span>`,'bl',S.cash<i.ask?'disabled':'')}</div>`}
  ${V.aim?aimBar():`<div class="row four">${B('tac:praise',ic('praise')+FG(s.look,'امدح بضاعته','امدح بضاعتها'),'sm',i.used.praise?'disabled':'')}${B('tac:flaw',ic('flaw')+`طلّع في${hu(i.t)} عيب`,'sm',i.used.flaw?'disabled':'')}${B('tac:walk',ic('walk')+'سوّ نفسك ماشي','sm',i.used.walk?'disabled':'')}${B('tac:last',ic('last')+'آخر كلام؟','sm',i.used.last?'disabled':'')}</div>`}`:`<div class="tls">${tile('سعر النظيف بالسوق',range(i))}<div class="tl"><small>${FG(s.look,'صبره','صبرها')}</small>${hearts(i.pat,s.pat)}</div></div>`}`}</section>`},
 mine(){const l=listed(),w=MW[S.lv],n=LEVELS[S.lv].slots,W=$('game').clientWidth,sz=n<4?108:n<6?94:n<9?Math.min(78,W*.75/n-9)|0:54;
  const gr=!S.lv,body2=(c,m,m2=1)=>gr?walkS('c'+c.f,FOLK[c.f],m,.52,c.t0/1e3,m2,.9,(c.t0+c.dur)/1e3):cface(c,m);return `${w?wall(...w):town()}${gr?gmat(dkc('mat')):''}${decS(gr)}<div class="${gr?'yous':'you'}">${gr?fig(yk,YOU,'sit',l.length?1:0):face(yk,YOU,l.length?1:0)}</div><div class="q ${gr?'gr':''}">${gone.filter(c=>performance.now()<c.t0+c.dur).map(c=>`<div class="cu out" style="${walk(c)}"><div class="stp">${body2(c,c.m,0)}</div>${c.t?`<span class="got">${pic(c.t)}</span>`:''}</div>`).join('')}${cust.map((c,x)=>{const i=S.inv.find(k=>k.id==c.i);return i?`<button class="cu" style="${walk(c)}" data-a="serve:${x}" aria-label="${FL[c.f].n} ${FG(FOLK[c.f],'يبي','تبي')} ${ITEMS[i.t].n}"><div class="stp">${body2(c,c.d.md)}</div><span class="want">${pic(i.t)}${hearts(c.pat,c.d.pat)}</span></button>`:''}).join('')||`<p class="empty">${l.length?'نادِ على الزباين عشان يجونك.':S.inv.length?'سعّر غرض من مخزونك أول.':'مخزونك فاضي. لف على البسطات واشترِ لك شي رخيص.'}</p>`}</div>${gr?'':counter(S.lv<3?1:0)}
  <div class="tray" style="--tr:${dkc('mat')};--s:${sz}px${n>9?`;width:412px;right:auto;left:calc(58.5% - 206px)`:""}">${l.map(i=>`<button class="it" data-a="own:${i.id}" aria-label="${ITEMS[i.t].n}">${pic(i.t)}<em>${fmt(i.price)}</em></button>`).join('')}${Array.from({length:Math.max(0,n-l.length)},()=>'<button class="slot" data-a="go:inv" aria-label="مكان فاضي، اعرض غرض">+</button>').join('')}</div>
  <div class="mst"><div><small>عارض</small><b>${l.length} من ${n}</b></div><div><small>بيعات اليوم</small><b>${S.led.n}</b></div></div>${payS()}${BOYN.length?`<button class="byb" data-a="boys" aria-label="صبي البسطة">${BOYN.map(n=>byF(n)).join('')}<span>${BOYN.length>1?'صبيانك':BOYS[BOYN[0]].n.split(' ')[0]}</span></button>`:''}${rainS()}<div class="dock">${B('call',ic('call')+'نادِ على الزباين','go',l.length&&cust.length<3&&S.t<DAY?'':'disabled')}${B('go:inv',`${ic('box')}المخزون (${S.inv.length})`)}${B('go:deco',ic('shine')+'زيّنها')}${B('end',ic('door')+'سكّر وروّح')}</div>${back('market')}`},
 inv(){const nx=LEVELS[S.lv+1],L=LEVELS[S.lv];
  return page('مخزونك',`<p>${L.n}: عارض ${listed().length} من ${L.slots}</p><div class="two">${S.inv.map(i=>`<div class="li">${pic(i.t)}<div><h3>${ITEMS[i.t].n}</h3><p class="kv">شريت${hu(i.t)} بـ ${fmt(i.paid)}${i.price?`، وعارض${hu(i.t)} بـ <b>${fmt(i.price)}</b>`:''}<br>${facts(i)}</p></div>${B('own:'+i.id,i.price?'عدّل':'سعّر',i.price?'sm':'sm bl')}</div>`).join('')||'<p>ما عندك شي للحين. لف على البسطات واشترِ.</p>'}</div>
  ${nx?`<div class="li" style="grid-template-columns:150px 1fr auto">${img(yk+dkk()+'m-'+(S.lv+1),300,204,()=>rich(mineIn(S.lv+1)),'',1.7)}<div><h3>طوّرها إلى ${nx.n}</h3><p class="kv">${nx.slots} أماكن عرض، والإيجار ${nx.fee} كل جمعة</p></div>${nx.u>S.day&&!TRY?`<b class="lkb">${LOCK}الجمعة ${nx.u}</b>`:B('up',sar(nx.c),'bl',S.cash<nx.c?'disabled':'')}</div>`:'<h3>عندك أكبر محل في السوق!</h3>'}`,'mine')},
 own(){const i=S.inv.find(x=>x.id==V.i);if(!i){V={v:'mine'};return VIEWS.mine()}
  const b=ITEMS[i.t].base,full=!i.price&&listed().length>=LEVELS[S.lv].slots,mx=r5(b*(i.rare&&i.k.rare?6:isHot(i.t)?2.8:2.2)),fx=r5(b*.12),v=i.price||r5(Math.min(mx,Math.max(i.paid*1.35,b*.9))),w=MW[S.lv];
  return `${w?wall(...w)+`<div class="lft">${face(yk,YOU,0)}</div>`+counter(1):town()+gmat(dkc('mat'))+`<div class="lfs">${fig(yk,YOU,'sit',0)}</div>`}${big(i)}
  <section class="pan" style="--tc:#1f6f8f"><div class="hd"><h2>${ITEMS[i.t].n}</h2>${B('go:mine','رجوع','sm')}</div>${chips(i)}
  <div class="tls">${tile(`شريت${hu(i.t)} بـ`,fmt(i.paid))}${tile('سعر النظيف بالسوق',range(i).replace(' ريال',''))}<div class="tl"><small>ربحك لو ${FI(i.t)?'انباعت':'انباع'}</small><b dir="ltr" data-lv="${i.paid}" class="${v<i.paid?'bad':'good'}">${v>i.paid?'+':''}${fmt(v-i.paid)}</b></div></div>
  <div class="row">${B('inspect',ic('lens')+`افحص${hu(i.t)} بنفسك`,'',i.used.ins==S.tools.length+1?'disabled':'')}${!i.cl&&!(i.k.cond&&i.cond>1)?B('scrub',ic('shine')+`نظّف${hu(i.t)} بيدك`,'',S.f.cn>2?'disabled':''):''}${i.flaw&&i.k.flaw?B('fix',ic('fix')+(S.tools.includes('kit')?`صلّح${hu(i.t)} بـ ${fx}`:FI(i.t)?'تبي لها عدة تصليح':'يبي له عدة تصليح'),'bl',S.tools.includes('kit')&&S.cash>=fx?'':'disabled'):has('polish')&&!i.pl&&i.cond<2?B('polish',`${ic('shine')}لمّع${hu(i.t)} بـ ${r5(b*.08)}`,'bl',S.cash<r5(b*.08)?'disabled':''):''}</div>
  ${slider(5,Math.max(mx,v),v,'سعر العرض')}${full?'<p class="bad">بسطتك مليانة. شيل غرض أو طوّرها.</p>':''}<div class="row">${B('list',`${ic('tag')}<span>${i.price?`غيّر السعر إلى`:`اعرض${hu(i.t)} بـ`} <i data-lv="">${fmt(v)}</i></span>`,'go',full?'disabled':'')}${i.price?B('unlist',ic('box')+`شيل${hu(i.t)} من العرض`):''}</div></section>`},
 cust(){const c=cust[V.c],i=c&&S.inv.find(x=>x.id==c.i);if(!i){V={v:'mine'};return VIEWS.mine()}
  const w=MW[S.lv];return `${w?wall(...w)+`<div class="lft">${stand(cface(c,mood),mood)}</div>`+counter(S.lv<3?1:0):town()+gmat(dkc('mat'))+`<div class="lfs">${stand(fig('c'+c.f,FOLK[c.f],'sit',mood),mood)}</div>`}${bubble('side')}<button class="nt cn" data-a="who:${FL[c.f].id}"><b>${FL[c.f].n}</b> ${c.d.tr}</button>${big(i)}
  <section class="pan" style="--tc:#2f7a45"><div class="hd"><h2>${ITEMS[i.t].n}</h2>${c.done?'':hearts(c.pat,c.d.pat)}</div>${chips(i)}
  <div class="tls">${c.done?'':tile(FG(FOLK[c.f],'يدفع لك','تدفع لك'),fmt(c.offer),'hot')}${tile(`عارض${hu(i.t)} بـ`,fmt(i.price))}${tile(`شريت${hu(i.t)} بـ`,fmt(i.paid))}${c.done?'':tile('ربحك',`<span class="${c.offer<i.paid?'bad':'good'}" dir="ltr">${c.offer>i.paid?'+':''}${fmt(c.offer-i.paid)}</span>`)}</div>${has('ledger')&&!c.done&&c.offer?`<p class="kv">دفتر الزباين: ${FG(FOLK[c.f],'يقدر يوصل','تقدر توصل')} <b class="good">${fmt(c.max)}</b></p>`:''}
  ${c.done?B('gone','ارجع لبسطتك','bl'):V.aim?aimBar():`${B('cyes',`${ic('deal')}<span>بع${hu(i.t)} بـ ${sar(c.offer)}</span>`,'go')}${c.offer<i.price?slider(c.offer,i.price,r5((c.offer+i.price)/2),'سعرك')+B('ccount',`${ic('ask')}<span>رد ${FG(FOLK[c.f],'عليه','عليها')} بـ <i data-lv="">${fmt(r5((c.offer+i.price)/2))}</i></span>`,'bl'):''}<div class="row">${i.flaw&&i.k.flaw&&!c.told?B('ctell',ic('flaw')+FG(FOLK[c.f],'علّمه بالعيب','علّمها بالعيب')):''}${c.sweet||c.offer>=i.price?'':B('sweet',ic('shine')+FG(FOLK[c.f],'زيّن له البضاعة','زيّن لها البضاعة'))}${B('cno',ic('no')+'ما أبيع')}</div>`}</section>`},
 tools(){return page('دكان العدة',`<p>كل كم جمعة يوصل الدكان شي جديد.</p><div class="two">${TOOLS.map(t=>{const lk=t.u>S.day&&!has(t.id);return `<div class="li ${lk?'lkd':''}">${pic('t_'+t.id)}<div><h3>${t.n}</h3><p class="kv">${t.d}</p></div>${has(t.id)?'<b class="good">عندك</b>':lk?`<b class="lkb">${LOCK}الجمعة ${t.u}</b>`:B('tool:'+t.id,sar(t.c),'sm bl',S.cash<t.c?'disabled':'')}</div>`}).join('')}</div>`)},
 map(){const c=V.c??Math.min(9,(Math.min(S.day,ROAD)-1)/10|0),d=V.d??(Math.min(9,(Math.min(S.day,ROAD)-1)/10|0)==c?Math.min(S.day,ROAD):c*10+1),on=S.f.go==S.day,r=S.f.rd[d],g=giftN(d),W=$('game').clientWidth;
  return `${img('road'+c,1000,450,()=>roadIn(c),'bg',1.6)}<h1 class="ttl">${img('board',260,66,()=>lux(boardIn()),'',2)}<span>${CHAP[c]}</span></h1>
  <div class="rdn">${Array.from({length:10},(_,i)=>{const n=c*10+i+1,[x,y]=NODE(i),q=S.f.rd[n],cu=n==S.day;return `<button class="nd ${n<S.day?'ok':cu?'nw':'no'} ${bigF(n)?'bgf':''} ${n==d?'sel':''}" style="left:${x/10}%;top:${y}px" data-a="nod:${n}" aria-label="الجمعة ${n}">${cu?`<span class="nf">${face(yk,YOU,1)}</span>`:n>S.day&&gift(n)?`<span class="gf">${GIFT}</span>`:''}<b>${n>S.day?LOCK:''}${n}</b>${n<S.day?starS(q?.[0]??0):''}</button>`}).join('')}</div>
  ${c?'<button class="pgb r" data-a="chap:-1" aria-label="الدرب اللي قبل"></button>':''}${c<9?'<button class="pgb l" data-a="chap:1" aria-label="الدرب اللي بعد"></button>':''}
  <section class="rdp"><div><h2>الجمعة ${S.day>ROAD&&d==ROAD?S.day:d}${bigF(d)?' <small>جمعة كبيرة</small>':''}</h2>${d<S.day&&S.day<=ROAD?`<p>${r?`أخذت ${r[0]} من 3 نجوم، والفرق في جيبك <b dir="ltr">${fmt(r[1])}</b>`:'خلّصتها.'}</p>`:`<p>${d>S.day?'':howT(d)}3 نجوم تعطيك <b class="good">${fmt(starR(3,d))} ريال</b> و <b>${starX(3,d)} خبرة</b></p>`}${g.length?`<p class="gfl">${GIFT}<span>${d>S.day?'يفتح لك':'انفتح لك'}: ${g.slice(0,5).join('، ')}${g.length>5?' وغيرها':''}</span></p>`:''}</div>${TRY&&d!=S.day?B('tday:'+d,'جرّب هالجمعة','go'):d==S.day||S.day>ROAD?B('fri',on?'كمّل الجمعة':'ابدأ الجمعة','go'):d>S.day?`<b class="lkb">${LOCK}مقفولة</b>`:starS(r?.[0]??0,'l')}</section>`},
 rank(){const k=gradeOf(S.f.xp);return page('رتبتك',`<div class="rkh">${badge(k)}<div><h2>${GRADE[k]}</h2><div class="bar"><i style="width:${rkP()}%"></i></div><p class="kv">خبرتك <b>${fmt(S.f.xp)}</b>${k<GRADE.length-1?`، وباقي <b>${fmt(xpAt(k+1)-S.f.xp)}</b> على رتبة <b>${GRADE[k+1]}</b>`:'، ووصلت القمة'}. الخبرة تجيك من البيع والشراء والأهداف ونجوم الجمعة.</p></div></div>
  <div class="rkl">${GRADE.map((n,i)=>`<div class="${i<k?'ok':i==k?'nw':''}">${badge(i)}<b>${n}</b><small>${fmt(xpAt(i))}</small></div>`).join('')}</div>`,'back')},
 me(){const m=mfull(S.f.me),T=mtabs(m),t=T[V.t||0],[,k,o,c,cn]=t,sx=(x,n)=>{const q=m.g==x?m:S.f.mo?.[x]||(x=='f'?FDEF:MDEF);return `<button class="sx ${m.g==x?'on':''}" data-a="msex:${x}" aria-pressed="${m.g==x}"><span>${face(mkey(q),mlook(q),1)}</span><b>${n}</b></button>`};
  return `${town()}<section class="paper dr"><div class="hd"><h2>ضبط شخصيتك</h2><div class="sxs">${sx('m','ولد')}${sx('f','بنت')}</div><div class="hdr">${B('mrand','شكّلني على كيفك','sm')}${B('mdone','تمام، كذا حلو','sm go')}</div></div>
  <div class="drs"><div class="drp">${fig(yk,YOU,'stand',V.sm?1:0)}</div><div class="dro"><div class="tabs" role="tablist">${T.map((x,i)=>`<button role="tab" aria-selected="${i==(V.t||0)}" data-a="mtab:${i}">${x[0]}</button>`).join('')}</div>
  ${c?`<div class="sws"><span>${cn}</span>${MINK[c].map((x,i)=>`<button class="sw ${m[c]==i?'on':''} ${x?'':'nil'}" style="background:${x||'#fff8e6'}" data-a="mset:${c}|${i}" aria-label="${cn} ${i+1}"></button>`).join('')}</div>`:''}
  <div class="opts">${o.map(([v,n],i)=>{const mm={...m,[k]:v,...(k=='ear'?{head:m.g=='f'?'pony':'slick'}:{})},l=mlook(mm),b=/pc|jk/.test(k);return `<button class="op ${k=='pc'?'p':''} ${b||/head|jk|ear/.test(k)?'':'z'} ${m[k]==v?'on':''}" data-a="mset:${k}|${i}">${b?fig(mkey(mm),l):face(mkey(mm),l)}<b>${n}</b></button>`}).join('')}</div>${k=='ear'&&earHid(m)?'<p class="kv">الأذاني مغطّاة الحين. تبان إذا غيّرت لبس الراس أو تسريحة الشعر.</p>':''}</div></div></section>`},
 rep(){const nx=RANKS.find(r=>r[0]>S.rep),li=(t,n)=>`<li><span>${t}</span><b class="${n<0?'bad':'good'}" dir="ltr">${n>0?'+':''}${n}</b></li>`,l=S.f.rl||[];
  return page('سمعتك في السوق',`<p>السمعة هي كلام الناس عنك. كل ما زادت فتحت لك أسواق جديدة، ودفع لك الزباين أكثر، وجاك ناس أكثر.</p>
  <div class="rks">${RANKS.map(([n,t])=>`<div class="${S.rep>=n?'ok':''}"><b>${t}</b>${n}</div>`).join('')}</div><p class="kv">عندك <b>${S.rep}</b>${nx?`، وباقي <b>${nx[0]-S.rep}</b> على درجة <b>${nx[1]}</b>`:'، ووصلت القمة'}.</p>
  <div class="two rl"><div><h3 class="good">كيف تزيدها</h3><ul>${li('تبيع غرض',1)}${li('تخلّص هدف من أهداف اليوم',1)}${li('تصارح الزبون بالعيب',2)}${li('تربح 5 بيعات ورا بعض',2)}${li('تسلّم الطلب الخاص',3)}${li('تخلّص كل أهداف اليوم',3)}${li('تمسك الحرامي',3)}${li('تراضي بايع زعل منك',4)}${li('تكبّر بسطتك',5)}</ul></div>
  <div><h3 class="bad">كيف تنقص</h3><ul>${li('ترفض تراضي بايع زعل منك',-3)}${li('تبيع خربان وأنت تدري وما تعلّم، ويرجع لك الزبون',-4)}</ul><h3>وش تفتح لك</h3><ul>${PLACES.slice(1).map(p=>`<li><span>${p.n}</span><b>${p.rep}${S.day<p.u?` والجمعة ${p.u}`:''}</b></li>`).join('')}<li><span>زباين أكثر مع كل نداء</span><b>31</b></li><li><span>الزباين يدفعون أكثر لين 15%</span><b>150</b></li></ul>${l.length?`<h3>آخر شي صار</h3><ul>${l.map(x=>li(x[0],x[1])).join('')}</ul>`:''}</div></div>`,'back')},
 people(){const c=(id,n,l,t)=>`<button class="pp" data-a="who:${id}"><span class="ph">${l}</span><b>${n}</b><small>${t}</small></button>`;
  return page('جريدة الناس',`<p class="lead">كل اللي في السوق: طباعهم، وش يرضيهم، وش يزعلهم، ومن وين تدخل عليهم. اضغط على أي واحد.</p><h3>البايعين</h3><div class="ppl">${SELLERS.map(s=>c(s.id,s.n,face(s.id,s.look),s.trait)).join('')}</div><h3>الزباين</h3><div class="ppl">${FL.map((f,i)=>c(f.id,f.n,cface({f:i}),ID[f.id].tr)).join('')}</div>`,'market').replace('class="paper"','class="paper np"')},
 who(){const s=SELLERS.find(x=>x.id==V.id),f=FL.findIndex(x=>x.id==V.id),n=s||FL[f],d=ID[V.id],b=BIO[V.id],w=(s?s.look:FOLK[f]).fem,o=w?'ها':'ه',bar=(t,v)=>`<div class="mt"><span>${t}</span><div class="bar"><i style="width:${Math.max(6,Math.min(100,v*100))|0}%"></i></div></div>`;
  return page(n.n,`<div class="dos"><div class="ft">${s?fig(s.id,s.look):fig('c'+f,FOLK[f])}</div><div class="tx"><p class="lead">${s?s.trait:d.tr}</p>
  <div class="mts">${s?bar('الصدق',s.honest)+bar('الصبر',s.pat/7)+bar(w?'تنزّل لك':'ينزّل لك',(1-s.floor)/.45)+bar((w?'ت':'ي')+'ناديك إذا مشيت',s.walk):bar(w?'كم تدفع':'كم يدفع',(d.mx-.6)/.7)+bar('الصبر',d.pat/7)+bar((w?'ت':'ي')+'زيد إذا رديت',d.up/.75)+bar('أول سعر من'+o,(d.op[0]+d.op[1])/2)}</div>
  <p><b>أخلاق${o}:</b> ${b.a}</p><p><b>شكل${o}:</b> ${b.l}</p><p><b class="good">وش يرضي${o}:</b> ${b.up}</p><p><b class="bad">وش يزعل${o}:</b> ${b.dn}</p><p class="tip"><b>نقطة ضعف${o}:</b> ${b.tip}</p>${s?`<p class="kv">${w?'تبيع':'يبيع'}: ${s.goods.map(t=>ITEMS[t].n).join('، ')}</p>`:''}${s?`<p><b>العلاقة:</b> ${relT(s.id)}</p>`:''}<div class="row">${B('hear:'+V.id,`اسمع صوت${o}`,'sm bl')}${s?Array.from({length:S.f.sy?.[s.id]?.c||0},(_,n)=>B(`tale:${s.id}|${n+1}`,`الحكاية ${n+1}`,'sm')).join(''):''}</div></div></div>`,'back').replace('class="paper"','class="paper np"')},
 book(){const n=Object.keys(S.seen).length;
  return page('دفتر التاجر',`<div class="row">${B('me','ضبط شخصيتك','sm bl')}${B('go:album','ألبوم المقتنيات','sm go')}${B('go:deco','تزيين البسطة','sm')}</div><p>رتبتك <b>${GRADE[gradeOf(S.f.xp)]}</b>، وسمعتك <b>${S.rep}</b> (${rank()})، وربحك من أول يوم <b dir="ltr">${fmt(S.tot)}</b> ريال.</p><div class="bar"><i style="width:${rkP()}%"></i></div>
  <p>هدفك: المحل الكبير ورتبة ${GRADE.at(-1)}. أطول سلسلة ربح: <b>${S.f.best}</b></p><h3>الأوسمة: ${Object.keys(S.f.med).length} من ${MEDALS.length}</h3><div class="meds">${MEDALS.map(m=>`<div class="${S.f.med[m.id]?'ok':''}"><b>${m.n}</b>${m.d}</div>`).join('')}</div><h3>الأغراض اللي مرّت عليك: ${n} من ${Object.keys(ITEMS).length}</h3><div class="book">${Object.keys(ITEMS).map(t=>S.seen[t]?`<div>${pic(t)}${ITEMS[t].n}</div>`:'<div class="no">؟</div>').join('')}</div>`)}
};
Object.assign(VIEWS,VIEWS2);
const aimBar=()=>`<div class="aim"><div class="trk"><i style="left:${V.aim.z-17}%;width:34%"></i><i class="g" style="left:${V.aim.z-V.aim.w}%;width:${V.aim.w*2}%"></i><b id="mk"></b></div>${B('hit','الحين!','go')}</div>`;
const aimAt=()=>50-48*Math.cos((performance.now()-V.aim.t0)/V.aim.T*6.283);
(function tick(){const m=$('mk');if(m&&V.aim)m.style.left=aimAt()+'%';requestAnimationFrame(tick)})();
function aim(k){V.aim={k,z:rnd(28,72),w:(S.f.tut?7:10)+(has('oudb')?2.5:0),T:(RM.matches?2600:Math.max(1250,2100-S.f.st.perfect*12)),t0:performance.now()}}
const page=(h,b,to='market')=>`${town()}<section class="paper"><div class="hd"><h2>${h}</h2>${B('go:'+to,'رجوع','sm')}</div>${b}</section>`;
let lastV='',shown=null,mt=0;
function money(){cancelAnimationFrame(mt);if(shown==null||RM.matches){shown=S.cash;$('cash').textContent=fmt(shown);return}const a=shown,b=S.cash,t0=performance.now();if(a==b)return;$('cash').className=b>a?'up':'dn';
 (function f(){const k=Math.min(1,(performance.now()-t0)/650);shown=Math.round(a+(b-a)*(1-(1-k)**3));const e=$('cash');if(e)e.textContent=fmt(shown);if(k<1)mt=requestAnimationFrame(f)})()}
function render(){self.NOBAKE=V.v=='me';
 $('top').innerHTML=`<button class="cal" data-a="map" aria-label="درب الجمعات، الجمعة ${S.day}"><small>الجمعة</small><b>${S.day}</b></button><div class="clk">${clock()}</div>${repBar()}<i class="sp"></i>${rkBar()}<div class="cash"><b id="cash">${fmt(shown??S.cash)}</b> ريال</div><button class="ic" data-a="settings" aria-label="إيقاف وإعدادات">${icon('pause')}</button>`;
 const h=VIEWS[V.v](),key=V.v+(V.i||'')+(V.s||''),sc=()=>$('view').querySelector('.pan,.paper'),y=sc()?.scrollTop||0;$('view').innerHTML=h;if(key==lastV){if(sc())sc().scrollTop=y}else $('view').firstElementChild&&$('view').classList.add('new');lastV=key;
 $('modal').innerHTML=modal?`<div class="card" role="dialog" aria-modal="true" aria-labelledby="mt">${modal.pic?`<div class="pic">${modal.pic}</div>`:''}<div class="stk"><h2 id="mt">${modal.h}</h2>${modal.b}${modal.o.map((o,i)=>B('opt:'+i,o[0],i?'':'go',o[2]?'disabled':'')).join('')}</div></div>`:'';
 for(const e of [$('view'),$('top')])e.inert=!!modal||!!chase;
 coach();money();repMove();walkDraw();if(V.v=='mine')pays().forEach(p=>p.n=0);if(V.v=='clean')wipe();
 save();
}
const ask=(h,b,o,pic='',full=0)=>{modal={h,b:b[0]=='<'?b:`<p>${b}</p>`,o,pic,full}};

/* ---------- الأحداث ---------- */
const note=(h,b,pic)=>ask(h,b,[['تمام',()=>{}]],pic);
const EV={
 secret(){const c=r5(rnd(60,Math.max(90,Math.min(400,S.cash*.5))));if(S.cash<c)return;const f=FL.findIndex(x=>x.id=='shakir');
  ask('صفقة سرية',`${FL[f].n}: «${talk('shakir','bag',c)}»`,[[`خذ الكيس بـ ${fmt(c)}`,()=>{
   const pool=Object.keys(ITEMS).filter(t=>ulk(t,S.day)).sort((a,b)=>Math.abs(ITEMS[a].base-c*1.5)-Math.abs(ITEMS[b].base-c*1.5)).slice(0,6),i=mk(pick(pool));own(i,c);note('فتحت الكيس!',`<b>${ITEMS[i.t].n}</b><br>${talk('you','opened')}`,pic(i.t))}],['لا، ما أشتري سمك في ماء',()=>{}]],face('c'+f,FOLK[f]))},
 rare(){const t=pick(['watch','cam','radio','dallah','cons']),i=mk(t);i.rare=true;i.flaw=false;i.k={rare:1,flaw:1,cond:1};const c=r5(val(i)*rnd(.4,.6));
  ask('قطعة نادرة طاحت بالسوق',`<b>${ITEMS[t].n}: ${ITEMS[t].rare}</b><br>${talk('you','truck',c)}`,[[`اشترها بـ ${fmt(c)}`,()=>{own(i,c);me('got')},S.cash<c],['خلّها لغيرك',()=>{}]],pic(t))},
 auction(){const t=pick(['rug','watch','cam','dallah','smart']),i=mk(t);i.k={cond:1};auc={i,cur:r5(val(i)*.3),lim:val(i,1)*rnd(.6,1.15),me:false};aucShow(talk('majid','auc'))},
 angry(){const c=S.cheap;if(!c)return;S.cheap=null;const s=SELLERS.find(x=>x.id==c.s),d=r5(c.d*.5);
  ask(`${s.n} ${FG(s.look,'يدوّرك','تدوّرك')}!`,`<b>${ITEMS[c.t].n}</b><br>«${talk(s.id,'mad',d)}»`,[[`${FG(s.look,'راضِه','راضيها')} بـ ${fmt(d)}`,()=>{S.cash-=d;rep(4,'راضيت بايع');me('fair')},S.cash<d],['البيع بيع يا عم',()=>{rep(-3,'ما راضيت بايع');PLACES.forEach((_,z)=>S.stock[SK(s.id,z)].forEach(i=>{i.pat=Math.max(1,i.pat-2)}));me('unfair')}]],face(s.id,s.look,-1))},
 vip(){const i=pick(S.inv);if(!i)return;const c=r5(val(i,1)*rnd(1.2,1.7));
  const who=pick(['fahad','rashid','noura','bakhit']),f=FL.findIndex(x=>x.id==who);
  ask(`${FL[f].n} ${FG(FOLK[f],'يبي','تبي')} ${ITEMS[i.t].n}`,`«${talk(FL[f].id,'vip',c)}»<br>شاري${hu(i.t)} بـ ${fmt(i.paid)}.`,[[`بع${hu(i.t)} بـ ${fmt(c)}`,()=>{sold(i,c)}],[`لا، بخلّي${hu(i.t)}`,()=>{}]],cface({f},1))}
};
Object.assign(EV,EV2);
function aucShow(m){const a=auc,nx=r5(Math.max(a.cur*1.12,a.cur+5));
 ask(`مزاد على ${ITEMS[a.i.t].n}`,`<p>${m}</p><p class="kv">الحالة ${CN[a.i.cond]}، وسعر النظيف بالسوق ${range(a.i)}</p><div class="pr"><span>السومة الحالية</span><b>${fmt(a.cur)}</b></div>`,[[`سُم ${fmt(nx)}`,()=>{a.cur=nx;const up=r5(Math.max(nx*1.12,nx+5));
   if(up<a.lim&&ch(.85)){a.cur=up;aucShow(talk('majid',pick(['auc1','auc2','auc3'])))}
   else{own(a.i,nx);note('الله يبارك لك!',talk('majid','auc4',nx),pic(a.i.t))}},S.cash<nx],['انسحب',()=>{me('lost')}]],pic(a.i.t))}
function maybe(p=.3){if(modal||S.t>=DAY||S.ev>=3||S.t-S.lastEv<40||!ch(p))return;
 const pool=['secret','rare','auction',...(S.cheap?['angry','angry','angry']:[]),...(S.inv.length?['vip']:[]),...evs()];EV[pick(pool)]();if(modal){S.ev++;S.lastEv=S.t;Snd.event()}}
function endDay(){if(T){const l=T.loot;offT();if(l?.p){S.tot-=l.p;S.led.sell-=l.p}}unpay();const L=LEVELS[S.lv],f=Math.min(S.cash,L.fee),g=S.led;S.cash-=f;const net=g.sell-g.buy-f;
 let help='';if(S.cash<40&&!S.inv.length){S.cash+=150;help='<p>أبو سعد شاف حالك وعطاك 150 ريال: «'+talk('saad','help')+'»</p>'}
 const Q=S.f.q,dn=Q.filter(q=>q.h>=q.n).length,d0=S.day,st=[net>=needP(d0),dn>1,S.f.order?S.f.order.d:Q.length&&dn==Q.length].filter(Boolean).length,rw=starR(st,d0),rx=starX(st,d0);if(S.f.tut)rep(st,'نجوم اليوم');if(st>1)confetti();
 S.f.rd[d0]=[st,net];S.cash+=rw;xp(rx);cust=[];const rvr=rivalEnd(d0),dt=rvr?talk('ghazi',rvr.w?'lose':'win',0,1):talk('you',st>2?'st3':'day',0,1);ask(`خلصت الجمعة ${d0}`,`<div class="stars" role="img" aria-label="${st} من 3 نجوم">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<st?'on':''}" style="--i:${i}"><path d="M12 1.8l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.4 5.6 21.1l1.6-7.1L1.8 9.2 9 8.4z"/></svg>`).join('')}<small>${[`ربح ${fmt(needP(d0))}`,'هدفين',S.f.order?'الطلب الخاص':'كل الأهداف'].map((t,i)=>t).join('، ')}</small></div><p class="rwd">${rw?`<b>+${fmt(rw)} ريال</b>`:''}<b>+${rx} خبرة</b></p><dl><dt>بعت ${g.n} قطع بـ</dt><dd>${fmt(g.sell)}</dd><dt>شريت بـ</dt><dd>${fmt(g.buy)}</dd><dt>إيجار البسطة</dt><dd>${fmt(f)}</dd><dt>الفرق في جيبك</dt><dd dir="ltr" class="${net<0?'bad':'good'}">${net>0?'+':''}${fmt(net)}</dd></dl>${help}${rvr?rvr.h+`<p class="kv">غازي: «${dt}»</p>`:`<p class="kv">${dt}</p>`}`,[['كمّل الدرب',()=>{}]],face(yk,YOU,net>0?1:net<0?-1:0));
 S.day++;S.t=0;S.ev=0;S.lastEv=0;S.led={buy:0,sell:0,n:0,p:0};restock();if(S.f.tut)newDay();Z=0;V={v:'map'}}
// وش انفتح من آخر مرة
function news(){const f=S.f,D=[];for(let d=f.ul+1;d<=S.day;d++)D.push(d);f.ul=S.day;const u=D.map(unlocks),c=(p,n,k)=>`<div>${p}<b>${n}</b><small>${k}</small></div>`,
 h=[...u.flatMap(x=>x.tools).map(t=>c(pic('t_'+t.id),t.n,'في دكان العدة')),...u.flatMap(x=>x.lv).map(l=>c(img(yk+dkk()+'m-'+LEVELS.indexOf(l),300,204,()=>rich(mineIn(LEVELS.indexOf(l))),'',1.7),l.n,'تطوير لبسطتك')),...u.flatMap(x=>x.goods).map(t=>c(pic(t),ITEMS[t].n,`عند ${SELLERS.find(s=>s.goods.includes(t)).n}`))];
 if(!h.length)return false;confetti();Snd.event();ask('انفتح لك جديد!',`<div class="nwg">${h.slice(0,8).join('')}</div><p class="kv">${talk('you','open',0,1)}</p>`,[['حلو!',()=>{}]]);return true}
function after(){ // بعد كل حركة
 while(party.length){const [k,t,p,x]=party.shift();banner(k,t,p,x)}
 if(modal)return;
 if(!S.won&&S.lv==3&&gradeOf(S.f.xp)==GRADE.length-1){S.won=1;Snd.event();ask(self.GIRL?'صرتِ شيخة السوق!':'صرت شيخ السوق!',`${talk('you','win',0,1)}<br>من 300 ريال إلى أكبر محل، في ${S.day} جمعة.`,[['كمّل اللعب',()=>{}]],face(yk,YOU,1));return}
 if(S.t>=DAY&&!cust.some(c=>!c.done)&&V.v!='item'){endDay();return}
 if((V.v=='market'||V.v=='map')&&daily())return;if(V.v!='market')return;if(S.f.ul<S.day&&news())return;if(S.f.news)return paper();
 const n=S.f.pl+1;if(n<PLACES.length&&isOpen(n)){S.f.pl=n;confetti();Snd.event();note(PLACES[n].n,talk('you','new'+n,0,1),face(yk,YOU,1));return}
 if(S.f.tut&&ph()==2&&S.f.mg!=S.day){S.f.mg=S.day;me('maghrib',0,1)}
}

/* ---------- المؤثرات ---------- */
const buzz=n=>{try{navigator.vibrate?.(n)}catch(e){}};
const fx=(h,ms)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;$('fx').append(e);setTimeout(()=>e.remove(),ms);return e};
const pop=(t,c)=>{fx(`<div class="pop2 ${c}">${t}</div>`,1000);buzz(c=='yes'?[15,30,15]:c=='no'?60:12)};
const stamp=(g,tb)=>{setTimeout(()=>{fx(`<div class="stamp ${g<0?'no':''}">انباعت!<b dir="ltr">${g>=0?'+':''}${fmt(g)}</b>${S.f.streak>2&&g>0?`<small>سلسلة ربح ×${S.f.streak}</small>`:''}</div>`,1700);buzz(30)},60);if(g>0&&!tb)coins()};
function coins(out){if(RM.matches)return;for(let i=0;i<9;i++)fx(`<i class="coin ${out?'out':''}" style="--x:${rnd(-70,70)|0}px;--y:${rnd(-50,40)|0}px;animation-delay:${i*45}ms"></i>`,1300)}
function confetti(){if(RM.matches)return;const c=['#b3262a','#1f5f86','#ffc53d','#f3e6c8','#2f7a45'];for(let i=0;i<46;i++)fx(`<i class="conf" style="left:${rnd(0,100)}%;background:${pick(c)};--r:${rnd(-700,700)|0}deg;--x:${rnd(-80,80)|0}px;animation-delay:${rnd(0,500)|0}ms"></i>`,3200)}
let bq=0;function banner(k,t,p,x){const at=Math.max(0,bq-performance.now());bq=performance.now()+at+2300;setTimeout(function go(){if(modal)return setTimeout(go,400);fx(`<div class="ban ${k}">${k=='rank'?badge(x):''}<small>${{rank:'رتبة جديدة',goal:'هدف مكتمل',all:'خلّصت كل الأهداف',chal:'تحدي اليوم',medal:'وسام جديد',frnd:'حكاية جديدة تنتظرك'}[k]}</small><b>${t}</b>${p?`<span>+${fmt(p)} ريال</span>`:''}</div>`,2300);Snd.event();if(k!='goal')confetti();if(!modal&&TALK.you[k])talk('you',k,p,1)},at+700)}
// ناس تمشي في الساحة
// اللي يرجع لأول الزقاق يصير ورا الكل
document.addEventListener('animationiteration',e=>{const t=e.target;if(t.classList?.contains('aw')){for(const x of t.parentNode.children)x.style.zIndex=+x.style.zIndex+1;t.style.zIndex=0}});
function crowd(){const now=performance.now()/1000;
 // الزقاق: يطلعون من القوس اللي بآخره ويمشون باتجاهك، ويكبرون كل ما قربوا
 if(Z==1)return '<div class="aws">'+[0,1,2,3,4].map(i=>{const f=(S.day*3+5+i*3)%FOLK.length,T=30,at=(now+i*6)%T,r=i%2?1:-1;return `<div class="aw" style="--x0:${r*(8+i*3)}px;--x1:${r*(23+i%3*2)*$('game').clientWidth/100}px;z-index:${at/6|0};animation-delay:${-at.toFixed(2)}s">${walkS('c'+f,FOLK[f],0,FOLK[f].pc?1.05:.8,-i*.37,0,.6)}</div>`}).join('')+'</div>';
 return [0,1,2,3,4,5].map(i=>{const f=(S.day*3+Z*5+i*3)%FOLK.length,T=26+i*3,w=52+i*2.5,c=.734*(FOLK[f].pc?1:.62)*w*T/1100,y=270+i*9,r=i%2;return `<div class="man" style="width:${w}px;top:${y-w*2.03}px;--a:${r?'1010px':'-90px'};--b:${r?'-90px':'1010px'};animation-duration:${T}s;animation-delay:${-((now+i*13)%T).toFixed(2)}s">${walkS('c'+f,FOLK[f],0,c,-i*.37,r)}</div>`}).join('')}
// الكورة تضرب بسطة وتنزل أسعارها
function ball(){if(!S.f.tut||Z>1||ph()>1||S.f.bl==S.day||!ch(.16))return;S.f.bl=S.day;const s=pick(SELLERS);S.stock[SK(s.id)].forEach(i=>{i.ask=r5(i.ask*.82);i.min=Math.min(i.ask,r5(i.min*.82))});
 const q=PLACES[Z].L.find(x=>x.id==s.id);fx(`<div class="fly" style="--x:${q.x+q.w/2}%;--y:${q.y-60}px">${img('ball',50,50,()=>lux(ballIn(),.9))}</div><!---->`,1700);Snd.bad();toast(`${s.n}: ${talk('you','ball')}`);return true}
// ونيت وقف ينزّل بضاعة: خذ قبل غيرك
function pickup(){if(!S.f.tut||S.f.pk==S.day||S.t>=DAY-20||S.cash<40||!ch(.14))return;S.f.pk=S.day;
 const pool=Object.keys(ITEMS).filter(t=>ITEMS[t].base*.6<=S.cash).sort(()=>Math.random()-.5).slice(0,3);if(pool.length<3)return;
 const G=pool.map(t=>{const i=mk(t);return{i,c:r5(Math.max(5,val(i,1)*rnd(.4,.6)))}});chase=1;$('view').inert=true;Snd.event();me('pick');
 const e=fx(`<div class="pku"><div class="car">${img('car',330,166,()=>rich(carIn()))}</div><div class="pks">${G.map(({i,c},x)=>`<button class="pk" data-x="${x}">${pic(i.t)}<b>${fmt(c)}</b></button>`).join('')}</div><button class="b pkx">خلّه يروح</button></div>`,60000),bar=fx('<div class="tleft"><i></i><b>الحق على البضاعة!</b></div>',60000);
 const D=RM.matches?12000:8000;let el=0,pv=performance.now(),n=0;const left=()=>[...e.querySelectorAll('.pk')].filter(x=>!x.disabled);
 const end=()=>{if(!chase)return;chase=0;bar.remove();e.classList.add('bye');setTimeout(()=>e.remove(),700);$('view').inert=false;n?me('got'):me('pickgo');after();render()};
 e.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b||b.disabled||!chase)return;if(b.classList.contains('pkx'))return end();const g=G[b.dataset.x];if(g.c>S.cash){b.classList.remove('ouch');void b.offsetWidth;b.classList.add('ouch');Snd.bad();return}
  own(g.i,g.c);money();n++;b.disabled=true;b.classList.add('mine');if(!left().length)end()});
 (function run(){if(!chase)return;const now=performance.now();el+=Math.min(50,now-pv);pv=now;bar.firstElementChild.style.width=100-el/D*100+'%';if(el>D*.55&&!e.tk&&left().length>1){e.tk=1;const b=pick(left());b.disabled=true;b.classList.add('took')}if(el>D)return end();requestAnimationFrame(run)})();return true}
/* --- الفلوس على الطاولة، والحرامي اللي يمشي لها --- */
let chase=0,T=null,TW=0,TC=0,TN=12;
const pays=()=>S.f.pay||=[],unpay=()=>{S.cash+=pays().reduce((a,p)=>a+p.p,0);S.f.pay=[]};
const payQ=p=>p.q||=payOf(p.p);
const payS=()=>pays().map((p,i)=>`<button class="pay p${i} ${S.f.pg?'':'nw'} ${p.n?'in':''}" data-a="grab:${p.id}" aria-label="خذ الفلوس، ${fmt(p.p)} ريال">${payI(payQ(p))}<em>${fmt(p.p)}</em>${S.f.pg?'':'<u>خذها!</u>'}</button>`).join('');
const paySnd=p=>{const o=payOf(p);if(o.n.length)Snd.paper();if(o.c.length)Snd.coins()};
// السحب: كل لمسة تاخذ حبة، وإذا طوّلت الضغط تنسحب ورا بعض حبة حبة
let HD=0,HT,HX=null;
const offs=q=>{const g=$('game');let x=0,y=0;while(q&&q!=g){x+=q.offsetLeft;y+=q.offsetTop;q=q.offsetParent}return[x,y]};
function pull(id,coin){const k=pays().findIndex(p=>p.id==id);if(k<0)return false;const p=S.f.pay[k],q=payQ(p),b=$('view').querySelector(`[data-a="grab:${id}"]`),c=q.c.length&&(coin||!q.n.length),i=c?q.c.length-1:q.n.length-1,v=(c?q.c:q.n).pop();
 if(b){const s=b.querySelectorAll('.pl>i')[c?q.n.length+i:i],[x,y]=s?offs(s):offs(b);if(s)flyM(c,c?i%2:noteD(v),x+s.offsetWidth/2,y+s.offsetHeight/2,s.offsetWidth)}
 p.p-=v;p.n=0;S.cash+=v;S.f.pg=1;TW=0;Snd[c?'coin1':'note1']();buzz(c?8:12);
 if(!q.n.length&&!q.c.length){S.f.pay.splice(k,1);after();render()}
 else if(b){b.classList.remove('in','nw');b.querySelector('u')?.remove();b.querySelector('.pl').outerHTML=payI(q);b.querySelector('em').textContent=fmt(p.p);money();save()}
 return true}
const stopH=()=>{clearTimeout(HT);HX=null;HD=performance.now()};
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.pay');if(!b||V.v!='mine'||modal||HX)return;Snd.init();const id=b.dataset.a.slice(5),q=pays().find(p=>p.id==id);if(!q)return;
 // على العملات بالضبط؟ تاخذ عملة. غيرها ورقة
 const coin=[...b.querySelectorAll('.pl>i')].slice(payQ(q).n.length).some(c=>{const r=c.getBoundingClientRect();return e.clientX>r.left-4&&e.clientX<r.right+4&&e.clientY>r.top-5&&e.clientY<r.bottom+5});
 HD=1e12;HX=e.pointerId;pull(id,coin);HT=setTimeout(function go(){if(HX==null||V.v!='mine'||modal)return stopH();const n=pays().some(p=>p.id==id)?id:0;if(!n)return stopH();pull(n,coin);HT=setTimeout(go,170)},380)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,e=>{if(e.pointerId===HX)stopH()});
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.pay'))e.preventDefault()});
// الطيران: الورقة تتموّج وتنثني وهي طالعة بقوس، والعملة تنقلب. كلها على لوحة وحدة
let FM=[],FC,FQ=2;
function flyM(c,d,x,y,w){if(RM.matches)return;const s=new Image();c?coinFI(d):noteI(d);s.src=cache[c?'coinf'+d:'note'+d];const t=$('cash'),[tx,ty]=offs(t);FM.push({c,d,x,y,w,s,tx:tx+t.offsetWidth/2,ty:ty+t.offsetHeight/2,t0:performance.now(),T:c?620:780,r:rnd(-1,1),h:rnd(.8,1.2)});
 if(!FC){const g=$('game');FC=document.createElement('canvas');FC.className='fm';FQ=Math.min(3,Math.max(1.5,(self.STK||1)*devicePixelRatio));FC.width=g.clientWidth*FQ;FC.height=g.clientHeight*FQ;$('fx').append(FC);requestAnimationFrame(stepM)}}
function stepM(now){const X=FC.getContext('2d');X.setTransform(FQ,0,0,FQ,0,0);X.clearRect(0,0,FC.width,FC.height);
 FM=FM.filter(m=>{const u=Math.max(0,(now-m.t0)/m.T);if(u>=1){const e=$('cash');e?.parentNode.animate?.([{transform:'scale(1.07)'},{transform:'none'}],130);return false}
  // أول شي ترتفع من الكومة، بعدين تلف بقوس واسع لين رصيدك
  const k=u<.5?2*u*u*.9+.1*u:1-(1-u)**2*2+.0*u,e=Math.min(1,Math.max(0,k)),a=1-e,cx=m.x+(m.tx-m.x)*.12-40*m.h,cy=Math.min(m.y,m.ty)-10+30*m.r,cx2=m.x+(m.tx-m.x)*.62,cy2=m.ty+150*m.h,
   px=a*a*a*m.x+3*a*a*e*cx+3*a*e*e*cx2+e*e*e*m.tx,py=a*a*a*m.y+3*a*a*e*cy+3*a*e*e*cy2+e*e*e*m.ty,z=1+.6*Math.sin(Math.PI*Math.min(1,u*1.3))-.5*Math.max(0,u-.6)/.4;
  X.save();X.globalAlpha=u>.9?(1-u)*10:1;X.translate(px,py);
  if(m.c){const f=Math.cos(u*18),R=m.w*.5*z,h=Math.max(.14,Math.abs(f));X.rotate(m.r*.5+u*2);X.fillStyle=m.d?'#8a5510':'#5c676f';X.strokeStyle='#2b1a12';X.lineWidth=1;X.beginPath();X.ellipse(0,R*.16*(1-h),R,R*h,0,0,7);X.fill();X.stroke();X.scale(1,h);if(m.s.naturalWidth)X.drawImage(m.s,-R,-R,R*2,R*2)}
  else if(m.s.naturalWidth){const W=m.w*z,H=W*m.s.naturalHeight/m.s.naturalWidth,N=22,sw=m.s.naturalWidth/N,am=H*.55*Math.sin(Math.PI*Math.min(1,u*1.15)),f=i=>am*Math.sin(i/N*4.2-u*13+m.r),q=1-.28*Math.sin(Math.PI*Math.min(1,u*1.15));X.rotate((-.5*m.h*Math.sin(Math.PI*u)+m.r*.25*u));X.scale(q,1);
   for(let i=0;i<N;i++){const y0=f(i),y1=f(i+1),s=(y1-y0)/(W/N);X.save();X.transform(1,s,0,1,-W/2+i*W/N,y0);X.drawImage(m.s,i*sw,0,sw,m.s.naturalHeight,0,-H/2,W/N+.6,H);const g=Math.max(-.3,Math.min(.3,s*.35));X.restore();if(Math.abs(g)>.04){X.save();X.transform(1,s,0,1,-W/2+i*W/N,y0);X.fillStyle=g>0?`rgba(20,10,5,${g})`:`rgba(255,255,255,${-g})`;X.fillRect(0,-H*.4,W/N+.3,H*.8);X.restore()}}}
  X.restore();return true});
 if(FM.length)requestAnimationFrame(stepM);else{FC.remove();FC=null}}
// بضاعة: مرة في اليوم بالكثير، وما عندك زباين
function thief(){if(T)return true;const l=listed();if(has('safe')||!S.f.tut||S.day<2||!l.length||cust.length||S.f.th==S.day||!ch(.12))return;S.f.th=S.day;robber(l.sort((a,b)=>a.price-b.price)[0].id);return true}
let LTH=Math.random()*5|0;function robber(it){const th=LTH=(LTH+1+(Math.random()*(THIEVES.length-1)|0))%THIEVES.length;const gr=!S.lv,w=$('game').clientWidth,W=gr?112:150;
 const e=fx(`<div class="tw ${gr?'g':''}"><button class="tf" aria-label="اضرب الحرامي"><div class="stp">${gr?walkS('thief'+th,THIEVES[th],-1,.6,performance.now()/1000,1,.9):img('thief'+th,240,290,()=>faceIn(THIEVES[th],-1),'',1.5)}</div><span></span></button></div>`,9e5),arm=fx(`<div class="arm">${img('tarm'+th,160,48,()=>lux(armIn(...(([l])=>[l.jk&&!/no|vest/.test(l.jk)?l.vest:l.cloth,l.skin])([THIEVES[th]]))),'',2)}</div>`,9e5),bar=fx('<div class="tleft tfb"><b></b></div>',9e5);
 T={it,gr,W,x:w+10,w,ph:'in',e,rb:!THIEVES[th].pc,y:0,k:W/300,wk:`thief${th}|-1|0.9`,b:e.firstElementChild,arm,bar,t:0,pv:performance.now(),loot:null};if(gr){const c=T.g=document.createElement('canvas');c.className='bnd';c.width=GW*.9;c.height=610*.9;c.style.cssText=`left:${-GX*W/300}px;width:${GW*W/300}px`;T.b.append(c)}T.b.addEventListener('click',ev=>{ev.stopPropagation();whack()});tipT();for(const m of [-1,0,1])gr?fig(yk,YOU,'sit',m):face(yk,YOU,m);Snd.event();me('thief');requestAnimationFrame(stepT)}
const tipT=()=>{const b=has('bat');T.bar.firstElementChild.textContent=T.loot?(b?'سرقها! اضربه قبل يهرب!':'سرقها! لازم لك مضرب من دكان العدة'):b?'حرامي! اضربه بالمضرب!':T.it?'حرامي! وما عندك مضرب':'حرامي! خذ فلوسك قبل يوصلها!'};
const offT=()=>{for(const x of ['e','arm','bar'])T[x].remove();T=null;TW=0;TC=performance.now()+75e3};
// وين الشي اللي جاي عشانه، بمقاس الشاشة الداخلي
function aimT(){const q=$('view').querySelector(T.it?`.tray [data-a="own:${T.it}"]`:'.pay');if(!q)return null;const g=$('game');let x=0,y=0,n=q;while(n&&n!=g){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x:x+q.offsetWidth/2,y:y+q.offsetHeight/2}}
// الغرض المسروق يبقى في كفّه
const holdT=h=>{const s=T.b.querySelector('span');if(!T.loot)return;s.style.cssText=`right:auto;bottom:auto;width:${T.loot.i?50:58}px;left:${h.x*T.k}px;top:${(h.y-8)*T.k}px;transform:translate(-50%,-30%)`};
function faceT(l){const c=T.b.querySelector('canvas');if(c){c.style.transform=l?'':'scaleX(-1)'}}
function stepT(){if(!T)return;const n=performance.now(),dt=Math.min(50,n-T.pv)/1000;T.pv=n;const on=V.v=='mine'&&!modal;for(const x of ['e','arm','bar'])T[x].style.visibility=on?'':'hidden';
 if(on){const c=T.b.querySelector('canvas'),walk=T.ph!='reach';T.t+=dt;T.b.classList.toggle('wl',walk);if(c){c.dataset.e=walk?1e9:0;if(walk)c.ok=0}
  if(T.ph=='in'){const a=aimT();if(!a){T.ph='out';pop('لحقت عليها!','yes')}else{const B=T.gr&&bendP(1,T.rb),to=T.gr?a.x-B.x*T.k:Math.min(T.w-T.W,a.x+34);if(T.gr){T.ty=Math.max(0,a.y+(T.it?-6:9)+(598-B.y)*T.k-322);T.y+=(T.ty-T.y)*Math.min(1,dt*175/Math.max(1,T.x-to))}T.x=Math.max(to,T.x-175*dt);if(T.x<=to){T.ph='reach';T.t=0;T.a=a}}}
  else if(T.ph=='reach'){if(T.gr){const u=T.t<.5?T.t/.5:T.t<.78?1:Math.max(0,1-(T.t-.78)/.42),p=u*u*(3-2*u);T.b.classList.add('bn');bendDraw(T.g,T.wk,p);holdT(bendP(p,T.rb))}else{const a=T.a,sx=T.x+T.W*.24,sy=T.gr?206:238,dx=sx-a.x,dy=a.y-sy,L=Math.hypot(dx,dy),k=T.t<.55?T.t/.55:T.t<.8?1:Math.max(0,1-(T.t-.8)/.4);
   T.arm.style.cssText=`left:${sx-L}px;top:${sy-24}px;width:${L}px;transform:rotate(${-Math.atan2(dy,dx)}rad) scaleX(${k});opacity:${k?1:0}`}
   if(T.t>.7&&!T.loot){if(T.it){const i=S.inv.find(i=>i.id==T.it);if(i){S.inv=S.inv.filter(x=>x!=i);cust=cust.filter(c=>c.i!=i.id);T.loot={i}}}else{const p=pays().shift();if(p)T.loot={p:p.p}}
    if(!T.loot){T.ph='out';T.arm.style.opacity=0;pop('لحقت عليها!','yes')}else{T.b.querySelector('span').innerHTML=T.loot.i?pic(T.loot.i.t):payI(T.loot.p);if(T.gr)holdT(bendP(1,T.rb));Snd[T.loot.i?'bad':'paper']();buzz(40);tipT();const h=T.it&&$('view').querySelector(`.tray [data-a="own:${T.it}"]`);if(h)h.style.visibility='hidden';else render()}}
   if(T&&T.t>1.25&&T.ph=='reach'){T.ph='out';T.b.classList.remove('bn');T.arm.style.opacity=0}}
  else if(T.ph=='out'){T.b.classList.add('rt');if(T.gr&&!T.hit)holdT({x:252,y:402});T.x+=(T.hit?620:165)*dt;if(T.x>T.w+20){const l=T.loot;offT();if(l)lostT(l);return}}
  T.b.style.transform=`translate(${T.x}px,${T.y}px)`}
 requestAnimationFrame(stepT)}
function lostT(l){S.f.streak=0;Snd.bad();if(l.i)me('fled');else{S.tot-=l.p;S.led.sell-=l.p;S.led.p=(S.led.p||0)-l.p;me('mgone')}after();render()}
function whack(){if(T.hit)return;if(!has('bat')){if(T.nb)return;T.nb=1;Snd.bad();return me('nobat')}
 T.hit=1;const l=T.loot;T.loot=null;fx(`<div class="swg" style="left:${T.x-20}px;top:${T.gr?70:58}px">${pic('t_bat')}</div>`,330);
 setTimeout(()=>{if(!T)return;Snd.bonk();buzz([30,40,30]);T.ph='out';T.arm.style.opacity=0;T.bar.remove();T.b.classList.remove('bn');T.b.classList.add('ouch');T.b.querySelector('span').style.cssText='';T.b.querySelector('span').innerHTML='<svg viewBox="0 0 90 40" class="dz">'+[14,45,76].map((x,i)=>`<path transform="translate(${x} ${i%2?12:24})" d="M0-11l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffd34d" stroke="#2b1a12" stroke-width="2"/>`).join('')+'</svg>';
  did('thief');if(S.f.tr!=S.day){S.f.tr=S.day;rep(3,'مسكت الحرامي')}if(l?.i){S.inv.push(l.i);me('caught')}else if(l){S.cash+=l.p;coins();paySnd(l.p);me('mback')}else me(T.it?'caught':'mback');after();render()},170)}
// الفلوس المتروكة تجيب الحرامي
setInterval(()=>{if(!S||T||chase||modal||document.hidden||!S.intro)return;if(!pays().length||!S.f.tut||S.day<2){TW=0;return}if(V.v!='mine')return;TW+=.5;if(TW<TN)return;TW=0;TN=rnd(9,18);if(performance.now()>TC&&Math.random()<TP)robber()},500);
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
const curS=()=>SELLERS.find(x=>x.id==V.s),curI=()=>(/own|clean/.test(V.v)?S.inv:S.stock[SK(V.s)]).find(x=>x.id==V.i);
function deal(i,p){const s=curS();if(p>S.cash)return;const g=S.stock[SK(s.id)];g.splice(g.indexOf(i),1);own(i,p);if(i.ask0&&p<=i.ask0*.75)did('cut');coins(1);speak(s,'yes',p,1);rel(s.id,2);if(val(i)>p*2.2)S.cheap={s:s.id,t:i.t,d:Math.min(val(i)-p,p*2)};i.price=0;V={v:'stall',s:s.id};toast(`شريت ${ITEMS[i.t].n} بـ ${sar(p)}`)}
function lose(i,s,n=1){i.pat-=n;if(i.pat<=0){speak(s,'no',0,-1);Snd.bad();return true}}
// نمر على كل الشاشات مرة وقت التحميل، فكل صورة تنرسم وتتجهّز قبل ما يشوفها اللاعب
const done={};function prep(z){if(done[z])return bakeNow();done[z]=1;const v=V,o=Z,m=mood;Z=z;mood=0;VIEWS.market();for(const s of SELLERS){V={v:'stall',s:s.id};for(mood of [0,1,-1])VIEWS.stall()}
 if(!z){V={v:'map'};VIEWS.map();V={v:'mine'};VIEWS.mine();for(const t in ITEMS)if(!ITEMS[t].z&&ulk(t,S.day))pic(t);FOLK.forEach((f,i)=>{cface({f:i});cface({f:i},1);walkS('c'+i,f)})}V=v;Z=o;mood=m;return bakeNow()}
let yk='you';const mkey=m=>'y'+Object.keys(MDEF).map(k=>m[k]).join('_');
// يطبّق شكل اللاعب، ويمسح صور الأشكال القديمة من الذاكرة
const byF=n=>face('by'+n,BOYS[n].look,n==1?0:1),boys=()=>S.worker?[S.f.wk||0,...(has('boy2')?[((S.f.wk||0)+1)%3]:[])]:[];
function dress(){BOYN=boys();Object.assign(DK,S.f.dec);const m=mfull(S.f.me);self.GIRL=m.g=='f';grades(self.GIRL);for(const k in YOU)delete YOU[k];Object.assign(YOU,mlook(m));yk=mkey(m)}
function mclean(){for(const k in cache)if(/^([fsn]-)?y/.test(k)){URL.revokeObjectURL(cache[k]);delete cache[k]}}
// أول مرة يدخل سوق: ستارة صغيرة لين تتجهّز صوره
function travel(z){const f=()=>{Z=z;spend(3);V={v:'market'}};if(done[z]&&!bakes)return f();const e=fx(`<div class="trv"><h2>${PLACES[z].n}</h2><p>نفرش البسطات...</p></div>`,60000);$('view').inert=true;
 setTimeout(()=>prep(z).then(()=>{f();after();render();setTimeout(()=>e.remove(),60)}),60)}
// الصفحات المفتوحة فوق اللعبة ترجع كلها لمكان اللعب
const bk0=()=>{let b=V;while(b&&/^(map|rank|rep)$/.test(b.v)&&b.bk)b=b.bk;return b};
const A={...A2,
 me(){V={v:'me',bk:V.v=='me'?V.bk:V}},
 mtab(i){V.t=+i},
 mset(x){const [k,i]=x.split('|'),m=mfull(S.f.me),t=mtabs(m).find(t=>t[1]==k);S.f.me={...m,[k]:t?t[2][i][0]:+i};dress()},
 // كل واحد منهم له شكله المحفوظ، فلو رجعت له تلقاه
 msex(x){const m=mfull(S.f.me);if(m.g==x)return;S.f.mo||={};S.f.mo[m.g]=m;S.f.me=S.f.mo[x]||{...(x=='f'?FDEF:MDEF)};V.t=0;V.sm=1;dress();Snd.voice('you_call_6')},
 mrand(){S.f.me=mrand(mfull(S.f.me).g);V.sm=1;dress()},
 mdone(){S.f.me=mfull(S.f.me);V={v:S.f.go==S.day?'market':'map'};self.NOBAKE=0;mclean()},
 map(){if(V.v!='map')V={v:'map',bk:bk0()}},
 tday(n){S.day=+n;S.t=0;cust=[];S.stock={};restock();newDay();S.f.ul=S.day;S.f.go=S.day;V={v:'market'};Snd.event()},
 fri(){const n=S.f.go!=S.day;S.f.go=S.day;V=!n&&V.bk&&V.bk.v!='me'?V.bk:{v:'market'};if(n)Snd.event()},
 nod(n){V.d=+n},
 chap(k){const w=Math.min(9,(Math.min(S.day,ROAD)-1)/10|0);V.c=Math.max(0,Math.min(9,(V.c??w)+ +k));V.d=undefined},
 poke(){const e=$('view').querySelector('.big');e.classList.remove('pk1');void e.offsetWidth;e.classList.add('pk1');return true},
 rank(){if(V.v!='rank')V={v:'rank',bk:bk0()}},
 rep(){if(V.v!='rep')V={v:'rep',bk:bk0()}},
 people(){V={v:'people'}},
 who(id){V={v:'who',id,bk:V}},
 hear(id){Snd.voice(`${id}_${SELLERS.some(s=>s.id==id)?'greet':'hi'}_1`);return true},
 go(v){if(v=='back'){V=V.bk||{v:'market'};return}const from=V.v;if(v!='mine'&&v!='inv'&&v!='deco')cust=[];if(v=='rival')say=talk('ghazi',S.led.p>rvG()?'hi2':rvG()>40?'hi3':'hi1');if(v=='stall'){V={v,s:V.s}}else V={v};if(v=='market'&&(from=='stall'||from=='mine')){if(S.f.rv?.tg&&!S.f.rk){S.f.rk=1;me('rvl')}else pickup()||ball()||race()||maybe()}},
 zone(){ask('وين تروح؟','<p class="kv">كل سوق له بضاعته وبسطاته.</p>',PLACES.map((p,z)=>[z==Z?`${p.n} (أنت هنا)`:!isOpen(z)?`${p.n}، يفتح ${S.day<p.u?`الجمعة ${p.u}`:`بسمعة ${p.rep}`}`:z==2&&ph()<2&&!TRY?`${p.n}، يفتح بعد المغرب`:p.n,()=>{if(z==Z)return;if(!isOpen(z))return S.rep<PLACES[z].rep?me('zone'+z):toast(`يفتح الجمعة ${PLACES[z].u}`);if(z==2&&ph()<2&&!TRY)return me('shut');travel(z)}]))},
 junk(){const k='junk'+(draw('junk',3)+1);toast(talk('you',k));$('toast').classList.add('tr');return true},
 cat(){Snd.meow();if(S.f.ct!=S.day){S.f.ct=S.day;if(ch(.4)){S.cash+=10;coins();me('cat',0,1)}}},
 tea(){if(S.f.tea>=3){toast('معك 3 أكواب، عطها البايعين أول.');return}if(S.cash<5)return Snd.bad();S.cash-=5;S.f.tea++;spend(1);Snd.buy();me('tea')},
 give(){const i=curI(),s=curS();if(!S.f.tea||i.pat<=0)return;S.f.tea--;i.pat=Math.min(s.pat,i.pat+2);i.ask=Math.max(i.min,r5(i.ask*.96));rel(s.id,1);spend(1);speak(s,'praise',0,1)},
 enter(id){spend(has('cart')?3:5);V={v:'stall',s:id};warm(id,S.stock[SK(id)].map(i=>i.t).filter(t=>ITEMS[t].o==id));if(S.f.v&&!S.f.v.includes(id)){S.f.v.push(id);did('visit')}speak(curS(),'greet')},
 look(id){const s=V.s;V={v:'item',s,i:+id};const i=curI();Snd.want(num(s,i.ask));if(i.pat<=0)say=talk(s,'sold'),mood=-1;else if(i.asked)speak(curS(),'ask',i.ask);else{const t=ITEMS[i.t],o=t.o==s;mood=0;if(o)say=t.say,Snd.voice(`${s}_item_${i.t}`);else say=talk(s,'ask0')}},
 ask(){const i=curI();i.asked=1;i.ask0=i.ask;spend(2);speak(curS(),'ask',i.ask)},
 cond(){const i=curI(),s=curS();i.used.cond=1;spend(2);const truth=ch(s.honest);if(truth){i.k.cond=1;i.k.flaw=1;speak(s,i.flaw?'flaw':['worn','mid','good'][i.cond])}else speak(s,i.cond==0&&!i.flaw?'worn':pick(['good','mid']),0,1)},
 inspect(){const i=curI(),T=S.tools,o=[];i.used.ins=T.length+1;spend(5);const el=ITEMS[i.t].el;
  if(T.includes('lens')||ch(.4)){i.k.cond=1;o.push('cond')}
  if(el?T.includes('meter'):T.includes('lens')){i.k.flaw=1;o.push(i.flaw?'bad':'ok')}
  if(T.includes('loupe')){i.k.rare=1;if(i.rare&&i.paid)found(i);o.push(i.rare?'rareyes':'rareno')}
  if(!o.length)o.push('nothing');Snd.voice(o.map(k=>'you_'+k));toast(o.map(k=>TALK.you[k]).join(' '))},
 step(d){const e=$('sl');e.value=+e.value+ +d;setO(e.value);return true},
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
  if(k=='praise'){i.pat=Math.min(s.pat,i.pat+(q>0));if(q)cut(s.sweet?[1,.88,.8][q]:[1,.95,.9][q],s.sweet?.9:q>1?.97:1);if(q)rel(s.id,1);speak(s,'praise',0,q?1:0)}
  if(k=='flaw'){if((i.k.flaw&&i.flaw)||(i.k.cond&&i.cond==0)){cut([.9,.8,.7][q],[.85,.75,.68][q]);speak(s,'flawy',i.ask)}else if(q>1){cut(.95);speak(s,'noflaw')}else if(!lose(i,s))speak(s,'noflaw',0,-1)}
  if(k=='walk'){if(q>1||q&&ch(s.walk)){cut(q>1?.78:.85,q>1?.9:.95);speak(s,'come',i.ask,1)}else{i.pat=Math.max(1,i.pat-1);speak(s,'go')}}
  if(k=='last'){i.ask=Math.min(i.ask,r5(i.min*[1.2,1.1,1][q]));i.pat=1;speak(s,'last',i.ask)}},
 swt(q){const c=cust[V.c],i=S.inv.find(k=>k.id==c.i);c.sweet=1;spend(2);if(q){c.max=r5(c.max*[1,1.08,1.2][q]);if(q>1)c.pat=Math.min(c.d.pat,c.pat+1);c.offer=Math.min(i.price,Math.max(c.offer,r5(c.offer+(c.max-c.offer)*.6)));cs('up',c.offer,1)}else{c.pat=Math.max(1,c.pat-1);cs('offer',c.offer,-1)}},
 board(){paper()},
 order(){const o=S.f.order,i=S.inv.filter(x=>x.t==o.t).sort((a,b)=>val(a)-val(b))[0];if(!i||o.d)return;o.d=1;const w=FL[o.w],n=draw(w.id+'yes',w.yes.length);sold(i,o.p);cust=cust.filter(c=>c.i!=i.id);did('order');xp(18);rep(3,'سلّمت طلب');stamp(o.p-i.paid);Snd.voice([`${w.id}_yes_${n+1}`]);
  ask(`وصل طلب ${w.n}`,`<p>«${w.yes[n]}»</p><p>قبضت <b class="good">${sar(o.p)}</b>، وسمعتك زادت.</p>`,[['تمام',()=>{}]],cface({f:o.w},1))},
 own(id){V={v:'own',i:+id}},
 list(){const i=curI();i.price=+$('sl').value;V={v:'mine'};me('list')},
 unlist(){const i=curI();i.price=0;cust=cust.filter(c=>c.i!=i.id);V={v:'mine'}},
 fix(){const i=curI();S.cash-=r5(ITEMS[i.t].base*.12);i.flaw=false;spend(15);Snd.buy();me('fix')},
 up(){const n=LEVELS[S.lv+1];if(S.cash<n.c||n.u>S.day&&!TRY)return;S.cash-=n.c;S.lv++;xp(40);rep(5,'كبّرت بسطتك');Snd.event();confetti();me('up')},
 tool(id){const t=TOOLS.find(x=>x.id==id);if(S.cash<t.c||t.u>S.day||has(id))return;S.cash-=t.c;if(id=='worker')S.worker=1;else S.tools.push(id);BOYN=boys();xp(15);Snd.buy();if(id=='worker')A.boys()},
 polish(){const i=curI(),c=r5(ITEMS[i.t].base*.08);if(S.cash<c||i.cond>1)return;S.cash-=c;i.cond++;i.pl=1;i.k.cond=1;spend(8);Snd.buy();me('polish')},
 end(){ask('تروّح الحين؟',talk('you','leave'),[['إيه، سكّر البسطة',()=>{endDay();return true}],['لا، بقعد',()=>{}]])},
 call(){if(thief())return true;spend(15);let late=0,n=1+(Math.random()*2|0)+(S.rep>30?1:0)+(has('speak')?1:0)+(S.f.vir?2:0)+(ch(beauty()*.03)?1:0)-(S.f.rn==S.day&&ch(.4)?1:0);if(n<1)n=1;const taken=cust.map(c=>c.i);const l=listed().filter(i=>!taken.includes(i.id)).sort(()=>Math.random()-.5);
  for(const i of l){if(cust.length>=3||n--<=0)break;let f;do f=draw('folk',FOLK.length);while(cust.some(c=>c.f==f));const d=ID[FL[f].id],slot=[0,1,2].find(x=>!cust.some(c=>c.slot==x)),dur=RM.matches?0:(160+(3-slot)*200)/200*1000;
   const blind=i.flaw&&ch(.6);warm(FL[f].id);cust.push({i:i.id,f,d,slot,dur,t0:performance.now()+(RM.matches?0:300+late++*900),max:r5(val(i,blind)*rnd(.85,1.25)*d.mx*(Z==2?1.12:1)*(isHot(i.t)?1.35:1)*(1+Math.min(.15,S.rep/1000))*(has('neon')?1.06:1)*(1+beauty()*.006)*(has('stampg')&&i.k.flaw&&!i.flaw?1.08:1)),pat:d.pat+(has('coffee')?1:0),offer:0});if(!S.f.tut){const c=cust.at(-1);c.max=Math.max(c.max,r5(i.paid*1.5))}}
  if(S.f.vir&&late){S.f.vir--;cust.slice(-late).forEach(c=>c.max=r5(c.max*1.15))}
  if(late)Snd.steps(cust.at(-1).dur/1000+late*.9);
  if(!l.length)return me('empty');const h=draw('shout',SHOUT.length);Snd.voice(`you_call_${h+1}`);toast(`«${SHOUT[h]}»`);if(late&&steal(late))return},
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
 settings(){const t=k=>S.snd[k]?'شغّالة':'مقفّلة';ask('الإعدادات','<p>تقدمك محفوظ في هذا الجهاز.</p>',[['كمّل اللعب',()=>{}],['ضبط شخصيتك',()=>{A.me()}],...(TRY?[['بدّل حجم بسطتك (تجربة)',()=>{S.inv.forEach(i=>i.price=0);cust=[];S.lv=(S.lv+1)%4;V={v:'mine'}}],[`الموسم (تجربة): ${SEAS[self.SEASON]?.n||'بدون'}`,()=>{const K=['',...Object.keys(SEAS)];S.f.sn=self.SEASON=K[(K.indexOf(self.SEASON)+1)%K.length];seasonIn();A.settings()}],['هدية يوم جديد (تجربة)',()=>{S.f.gd='';daily()}]]:[]),[`الموسيقى ${t('music')}`,()=>{S.snd.music=!S.snd.music;Snd.set(S.snd);A.settings()}],[`الأصوات ${t('fx')}`,()=>{S.snd.fx=!S.snd.fx;Snd.set(S.snd);A.settings()}],['ابدأ من الصفر',()=>{ask('تمسح كل شي؟','بترجع بـ 300 ريال وفرشة على الأرض.',[['لا، خلّه',()=>{}],['إيه، امسح',()=>{const s=S.snd;fresh();S.snd=s;S.intro=1;Z=0;dress();V={v:'me'}}]])}]])},
 opt(n){const o=modal.o[n];modal=null;return o[1]()&&0}
};
function cs(k,p,m=0,more){line(FL[cust[V.c].f],k,p,m,more)}
function leave(c,t){gone=gone.filter(x=>performance.now()<x.t0+x.dur);if(RM.matches)return;gone.push({f:c.f,slot:c.slot,m:t?1:-1,t,t0:performance.now(),dur:(160+(3-c.slot)*200)/200*1000});Snd.steps(1.8)}
function csell(p){const c=cust[V.c],i=S.inv.find(x=>x.id==c.i),gain=p-i.paid;sold(i,p,1);leave(c,i.t);stamp(gain,1);cust.splice(V.c,1);V={v:'mine'};
 if(i.flaw&&i.k.flaw&&!c.told&&ch(.45)){rep(-4,'بعت خربان وما علّمت');Snd.bad();Snd.voice([`${FL[c.f].id}_angry_1`,'you_shame']);note(FG(FOLK[c.f],'رجع لك الزبون معصّب!','رجعت لك الزبونة معصّبة!'),`${FL[c.f].n}: «${FL[c.f].angry[0]}» ${TALK.you.shame}`,cface(c,-1))}
 else{me(gain>=0?'gain':'loss',Math.abs(gain),1);maybe(.12)}}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;
 const j=b.dataset.a.indexOf(':'),k=j<0?b.dataset.a:b.dataset.a.slice(0,j),v=j<0?undefined:b.dataset.a.slice(j+1);
 Snd.init();Snd.tap();const o=V,tn=Snd.turn();if(A[k](v)===true)return;
 // طلعت من عند البايع؟ يسكت على طول
 if(/^(rival|stall|item|who)$/.test(o.v)&&!(/^(stall|item)$/.test(V.v)&&V.s==o.s)&&V.v!=o.v&&tn==Snd.turn())Snd.shut();
 after();render()});
document.addEventListener('input',e=>{if(e.target.id=='sl')setO(e.target.value);if(e.target.id=='nmi'){S.f.nm=e.target.value.slice(0,14);save();document.querySelectorAll('.nmt').forEach(x=>x.textContent=myName())}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!modal&&V.v!='market'&&V.v!='cust'){A.go(V.bk?'back':V.v=='item'?'stall':V.v=='clean'?'inv':V.v=='own'||V.v=='inv'||V.v=='deco'?'mine':'market');after();render()}});
function fit(){let w=innerWidth,h=innerHeight;const rot=h>w&&matchMedia('(pointer:coarse)').matches;if(rot)[w,h]=[h,w];const lw=Math.max(780,Math.min(1000,w/h*450)),k=Math.min(w/lw,h/450);const g=$('game');g.style.width=lw+'px';g.classList.toggle('nrw',lw<880);self.STK=k;g.style.transform=`translate(-50%,-50%) ${rot?'rotate(90deg)':''} scale(${k})`}
addEventListener('resize',fit);fit();
function start(d){let s=d&&d.v&&(!TRY||d.try)?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 self.SEASON=(TRY&&s?.f?.sn)??seasonOf();if(s&&s.v==1){S=s;boot()}else fresh();Snd.set(S.snd);dress();if(S.intro)V={v:S.f.me?'map':'me'};
 if(!S.intro){S.intro=1;ask('سوق الجمعة','<p>'+TALK.you.intro+'</p><p><b>الشاطر يشتري برخيص ويبيع بغالي!</b></p>',[['ادخل السوق',()=>{Snd.voice('you_intro');V={v:'me'}}]],face(yk,YOU,1))}else after();
 render();pre();try{window.claude?.hot?.snapshot(()=>S)}catch(e){}}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
