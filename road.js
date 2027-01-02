/* ---------- درب الجمعات، والرتب، ووش ينفتح كل جمعة ---------- */
const ROAD=100,CHAP=['حارة البداية','درب القوافل','سوق الطيبين','حي النخيل','ليالي السوق','درب الذهب','حارة التجار','سوق الندرة','طريق الشيوخ','قمة السوق'];
// الرتب: كل رتبة ثلاث درجات، وآخرها شيخ السوق. زِد كلمة = رتبة جديدة
const TIT=['متفرّج','صبي بسطة','بيّاع','سمسار','دلّال','تاجر','معلّم','خبير','وكيل','شهبندر'],TCL=['#8d99a3','#a8602f','#4f9a5e','#2b7fa8','#7a4f9a','#c9252d','#2f7a68','#c98a22','#30363d','#8f2f4a'];
const GRADE=[],xpAt=k=>40*k*k;
// رتب البنت بصيغتها
const TITF=['متفرّجة','بنت البسطة','بيّاعة','سمسارة','دلّالة','تاجرة','معلّمة','خبيرة','وكيلة','شهبندرة'];
const grades=f=>{GRADE.length=0;(f?TITF:TIT).forEach(t=>GRADE.push(t,t+(f?' أولى':' أول'),t+(f?' ممتازة':' ممتاز')));GRADE.push(f?'شيخة السوق':'شيخ السوق')};grades();
const gradeOf=x=>{let k=0;while(k<GRADE.length-1&&x>=xpAt(k+1))k++;return k};
const badge=k=>{const top=k==GRADE.length-1,c=top?'#e8b13a':TCL[k/3|0],n=k%3+1;return `<svg viewBox="0 0 40 46" class="bdg" aria-hidden="true"><path d="M20 2L37 8V24Q37 37 20 44 3 37 3 24V8z" fill="${c}" stroke="#2b1a12" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 2L37 8V24Q37 37 20 44z" fill="#000" opacity=".18"/><path d="M20 5.5L34 10.400V24Q34 34.500 20 40.600 6 34.500 6 24V10.400z" fill="none" stroke="#ffe7ae" stroke-width="1.3" opacity=".8"/>${top?'<path d="M9 29L8 15l7 5 5-9 5 9 7-5-1 14z" fill="#fff3c8" stroke="#2b1a12" stroke-width="1.6" stroke-linejoin="round"/>':Array.from({length:n},(_,i)=>`<path d="M10 ${25+i*6-n*3+2}l10-6 10 6v4.500l-10-6-10 6z" fill="#ffe7ae" stroke="#2b1a12" stroke-width="1.100" stroke-linejoin="round"/>`).join('')}</svg>`};
// متى تنفتح البضاعة: عند كل بايع 9 أغراض من البداية و2 غريبة، والباقي دفعات من الأرخص للأغلى
const GU={},BATCH=[2,4,6,8,10,13,16,19,23,27,31,36,41,46,51,56,61,66,71,76,81,86,91,96,100];
{const late=SELLERS.flatMap(s=>{const g=s.goods.filter(t=>ITEMS[t].o==s.id||!ITEMS[t].o),n=g.filter(t=>!ITEMS[t].z),z=g.filter(t=>ITEMS[t].z).sort((a,b)=>ITEMS[a].base-ITEMS[b].base);return [...n.slice(9),...z.slice(2)]}).filter((t,i,a)=>a.indexOf(t)==i).sort((a,b)=>ITEMS[a].base-ITEMS[b].base);
 late.forEach((t,i)=>GU[t]=BATCH[Math.floor(i*BATCH.length/late.length)])}
const ulk=(t,d)=>ITEMS[t].sn?ITEMS[t].sn==self.SEASON:self.TRY||(GU[t]||0)<=d;
const unlocks=d=>({goods:Object.keys(GU).filter(t=>GU[t]==d),tools:TOOLS.filter(t=>t.u==d),place:PLACES.filter(p=>p.u==d),lv:LEVELS.filter(l=>l.u==d&&l.c)});
const gift=d=>{const u=unlocks(d);return u.goods.length+u.tools.length+u.place.length+u.lv.length};
const giftN=d=>{const u=unlocks(d);return [...u.place.map(p=>p.n),...u.lv.map(l=>l.n),...u.tools.map(t=>t.n),...u.goods.map(t=>ITEMS[t].n)]};
// نجوم الجمعة ومكافأتها
const needP=d=>d<4?5:Math.min(800,Math.round(d*10/5)*5),bigF=d=>d%10==0;
const starR=(st,d)=>{const f=(40+d*12)*(bigF(d)?2.5:1);return Math.round([0,.2,.5,1][st]*f/5)*5},starX=(st,d)=>(30+st*20+(st==3?40:0)+Math.min(60,d*2))*(bigF(d)?2:1);
const starS=(st,c='')=>`<span class="sts ${c}" role="img" aria-label="${st} من 3 نجوم">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<st?'on':''}"><path d="M12 1.8l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.4 5.6 21.1l1.6-7.1L1.800 9.200 9 8.400z"/></svg>`).join('')}</span>`;
// مكان كل جمعة على الدرب، من اليمين لليسار
const NODE=i=>[930-i*95.5,[250,182,150,196,262,290,238,176,158,208][i]];
const roadIn=c=>{const z=[0,1,0,1,2,0,1,2,0,2][c],s=[0,0,1,1,2,1,2,2,0,2][c],p=Array.from({length:10},(_,i)=>NODE(i)),d=`M1040 ${p[0][1]+34}L${p[0][0]} ${p[0][1]}`+p.slice(1).map(([x,y],i)=>{const [a,b]=p[i];return `C${a-45} ${b} ${x+45} ${y} ${x} ${y}`}).join('')+`L-40 ${p[9][1]-20}`;
 const ln=(w,f,o='')=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
 return placeIn(z==1?0:z,s,1)+'<path d="M0 118h1000v332H0z" fill="url(#fl)" filter="url(#sd)"/><path d="M0 118h1000" stroke="#33211a" stroke-width="2.6"/>'+Array.from({length:40},(_,i)=>`<path d="M${i*137%1000} ${130+i*53%300}q9-4 18 0" fill="none" stroke="#8a5a2c" stroke-width="2" opacity=".4"/>`).join('')+ln(60,'#33211a','opacity=".25" transform="translate(0 7)"')+ln(56,'#6b4426')+ln(50,s==2?'#8a6a63':'#c9975a')+ln(3,'#fdf3dd','stroke-dasharray="14 16" opacity=".7"')+[[70,330],[300,345],[520,120],[760,338],[905,120],[190,112]].map(([x,y],i)=>mini('rd'+c+i,x-60,y+34,130,46,.34)).join('')};
/* ---------- أدوات الدكان. رسوماتها هنا وفايدتها في game.js ---------- */
Object.assign(ART,Object.fromEntries(Object.entries({
 lens:P('M60 60L88 88','none','stroke="#2b1a12" stroke-width="14" stroke-linecap="round"')+P('M60 60L88 88','none','stroke="#a8602f" stroke-width="9" stroke-linecap="round"')+C(42,42,31,'#c9ced1')+C(42,42,24,'#a9d3d8'),
 bat:`<g transform="rotate(42 50 50)">`+P('M41 8q9-9 18 0 4 30-3 52H44Q37 38 41 8z','#c98a4b')+P('M45 60h10l-1 30h-8z','#30302f')+P('M45 67l10 4M45 75l10 4M46 83l8 4','none','stroke="#8a8a88" stroke-width="2.5"')+R(42,89,16,7,'#7d4320',3)+P('M46 12q-2 22 2 40','none','stroke="#f0c48a" stroke-width="3.5"')+'</g>',
 guide:P('M18 12H74q8 0 8 8V90H26q-8 0-8-8z','#8c3a35')+P('M26 78H82V88H26q-5-5 0-10z','#ecd9b0')+R(30,24,40,22,'#e8b13a',2)+P('M36 32h28M36 39h18'),
 meter:R(22,10,56,80,'#e0a531',8)+R(30,18,40,24,'#8fa468',3)+P('M36 36l8-10 8 7 10-9')+C(50,62,13,'#30302f')+P('M50 62l7-8','none','stroke="#fff" stroke-width="3"')+P('M34 90q-20 4-24-16M66 90q20 4 24-16','none','stroke="#c9252d" stroke-width="4"'),
 kit:P('M34 34V20h32v14')+R(8,34,84,50,'#2b7fa8',5)+P('M8 58h84')+R(42,52,16,13,'#c9ced1',2)+P('M18 34L12 12q9-5 13 2l2 20z','#b9c3c8')+P('M76 34l4-22h8l-3 22z','#ffc53d'),
 loupe:P('M30 24H70L78 74H22z','#30302f')+`<ellipse cx="50" cy="24" rx="20" ry="7" fill="#a9d3d8" stroke="#2b1a12" stroke-width="3.500"/><ellipse cx="50" cy="76" rx="29" ry="9" fill="#e8b13a" stroke="#2b1a12" stroke-width="3.500"/>`+P('M32 46H68','none','stroke="#e8b13a" stroke-width="5"'),
 worker:C(50,30,18,'#c98f5e')+P('M30 28Q30 8 50 8t20 20z','#c9252d')+P('M28 26H78v6H28z','#96161e')+P('M20 90Q20 54 50 54t30 36z','#4f9a5e')+R(36,64,28,20,'#f3e6c8',3)+P('M41 71h18M41 77h12')+C(44,33,2,'#2b1a12')+C(57,33,2,'#2b1a12'),
 polish:P('M14 60q0-12 14-14l44-10q16-2 16 12 0 10-12 14L30 74q-16 2-16-14z','#a8602f')+P('M18 70L82 54 84 70 22 86z','#f3e6c8')+P('M28 84l-2-12M40 81l-2-12M52 78l-2-12M64 75l-2-12M76 72l-2-12'),
 speak:P('M14 40H36L70 16V84L36 60H14z','#c9ced1')+P('M70 16q14 34 0 68z','#7e878c')+P('M22 60l6 26h12l-5-26z','#30302f')+P('M84 34q8 16 0 32','none','stroke="#e8b13a" stroke-width="5"'),
 coffee:ART.dallah||'',
 cart:P('M14 20H30L40 62H82','none','stroke="#7e878c" stroke-width="7"')+P('M34 28H88L80 56H41z','#a8602f')+P('M36 38h50M39 48h44')+C(46,76,10,'#30302f')+C(76,76,10,'#30302f')+C(46,76,4,'#c9ced1')+C(76,76,4,'#c9ced1'),
 safe:R(14,14,72,70,'#59626a',5)+R(22,22,56,54,'#7e878c',3)+C(50,49,15,'#c9ced1')+P('M50 34v30M35 49h30','none','stroke="#30302f" stroke-width="4"')+C(50,49,4,'#30302f')+R(20,84,14,7,'#30302f',1)+R(66,84,14,7,'#30302f',1),
 neon:R(8,24,84,46,'#30363d',8)+R(15,31,70,32,'#1b1f2b',5)+P('M24 55V41l10 14V41M44 41v14h9M44 48h7M66 41a7 7 0 1 0 .1 14 7 7 0 0 0-.1-14','none','stroke="#ff7ac0" stroke-width="4" stroke-linecap="round"')+P('M30 24V10M70 24V10'),
 ledger:P('M16 12H78q6 0 6 6V88H16z','#4f9a5e')+R(26,10,50,76,'#fff8e6',2)+P('M34 24h34M34 36h34M34 48h34M34 60h22')+R(16,12,9,76,'#2f5f3a',1)+P('M88 20L64 74l-6 8 1-10L82 16z','#e8b13a'),
 torch:P('M10 36H62V62H10z','#30302f')+P('M62 30L86 20V78L62 68z','#c9ced1')+P('M86 20q8 29 0 58z','#ffe27a')+R(26,30,14,7,'#c9252d',2)+P('M18 42v14M24 42v14M46 42v14M52 42v14'),
 stampg:P('M38 46Q30 12 50 12t12 34v10H38z','#a8602f')+R(20,56,60,16,'#7d4320',4)+R(16,72,68,12,'#c9252d',2)+P('M40 78l8 4 14-9','none','stroke="#fff" stroke-width="3"'),
 oudb:P('M26 50H74L66 76H34z','#a8602f')+P('M34 76H66L76 92H24z','#7d4320')+P('M26 50q24-14 48 0z','#e8b13a')+P('M40 36q-10-10 0-18t2-14M60 36q-10-10 0-18t2-14','none','stroke="#cfd6d8" stroke-width="4" stroke-linecap="round"'),
 boy2:C(32,34,13,'#c98f5e')+C(68,34,13,'#a8744c')+P('M18 32Q18 16 32 16t14 16z','#2b7fa8')+P('M54 32Q54 16 68 16t14 16z','#e8b13a')+P('M10 86Q10 52 32 52t20 34z','#c9252d')+P('M50 86Q50 52 68 52t22 34z','#4f9a5e')
}).map(([k,v])=>['t_'+k,k=='coffee'?v:real(v)])));
