/* الإضافات: تزيين البسطة، المنافس، الألبوم، الهدية اليومية، المواسم، وحكايات البايعين. الكلام والرسم هنا، وطريقة اللعب في game.js */
/* ---------- بضاعة المواسم: المعرّف، الاسم، السعر، الموسم، البايع، سر الندرة، كلامه، الرسم ---------- */
const SEAS={ramadan:{n:'رمضان',t:'رمضان كريم',who:'sahar'},eid:{n:'العيد',t:'عيدكم مبارك',who:'eidi'},watan:{n:'اليوم الوطني',t:'دام عزك يا وطن',who:'ardah'}};
{const l=(d,c='#2b1a12',s=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round"/>`,g='#e8b13a',r='#c9252d',gr='#1f7a45',cr='#f3e6c8',w='#a8602f',m='#c9ced1',b='#2f5f8a',pu='#6a4a9a';
const star=(x,y,s,c)=>`<path d="M0-10l3 7 7 .6-5.400 4.800 1.700 7.200L0 5.600-6.300 9.600l1.700-7.200L-10-2.400-3-3z" transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="#2b1a12" stroke-width="2"/>`;
[['fanr','فانوس رمضان',150,'ramadan','umw','نحاس مشغول باليد','نوّر بيه بيتك، ريحة رمضان فيه.',C(50,9,6,'none')+P('M34 26L50 14l16 12z',g)+P('M28 30H72L78 70H22z',pu)+P('M36 34H46V66H32zM54 34H64L68 66H54z','#ffd873')+P('M28 30H72V26H28z',g)+P('M20 70H80L74 84H26z',g)+P('M30 84H70V92H30z',w)+star(50,50,.8,'#fff3c8')],
['midfa','مدفع الإفطار',520,'ramadan','saleh','ضرب لأول مغرب في الحارة','لا تقرّب صوبه، يعطس وقت المغرب.',P('M22 58L74 20q10-4 15 4t-2 14L36 74q-12 4-16-4t2-12z','#4b5258')+P('M70 22l16 24 7-5q6-12-2-20t-14-5z','#30363d')+l('M34 54l32-22','#aeb7bb',4)+C(38,76,17,w)+C(38,76,6,g)+l('M38 62v28M24 76h28M28 66l20 20M48 66L28 86','#2b1a12',2.500)+P('M52 84H92V91H46z',w)],
['zina','حبل زينة رمضان',70,'ramadan','majid','فيه أربعين لمبة شغّالة','علّقها عند الباب، والحارة كلها تغار منك.',l('M4 20Q30 48 50 26T96 24','#2b1a12',5)+l('M4 20Q30 48 50 26T96 24',gr,2.500)+l('M22 36V48M50 26V46M78 30V44')+P('M24 48a13 13 0 1 0 10 20 11 11 0 0 1-10-20z',g)+star(51,60,1.300,'#ffd873')+P('M80 44a13 13 0 1 0 10 20 11 11 0 0 1-10-20z',g)+C(36,38,4,r)+C(64,24,4,'#2b7fa8')+C(10,26,4,'#4f9a5e')],
['hlwa','علبة حلاو العيد',80,'eid','umw','من محل قديم في جدة','ذوق وحدة، والباقي خبّيه من العيال.',P('M14 44H86V86q0 5-5 5H19q-5 0-5-5z',r)+P('M8 20L80 8l6 18L14 40z','#e0453f')+l('M14 56H86',g,6)+P('M45 44H55V91H45z',g,N)+[[24,42,'#e59ab0'],[38,39,'#8ed0a8'],[52,41,'#ffd873'],[66,39,'#9cc4e8'],[78,42,'#e59ab0']].map(([x,y,c])=>C(x,y,7.500,c)+l(`M${x-3} ${y-3}q3-2 6 0`,'#fff',2)).join('')],
['balon','بالونات العيد',45,'eid','majid','شكلها نادر وما تفضى','هواها مستورد، والله ما أبالغ!',l('M30 44Q44 70 50 94M52 36L50 94M74 46Q58 70 50 94')+`<ellipse cx="28" cy="27" rx="17" ry="21" fill="${r}" stroke="#2b1a12" stroke-width="3.500"/><ellipse cx="74" cy="29" rx="17" ry="21" fill="#2b7fa8" stroke="#2b1a12" stroke-width="3.500"/><ellipse cx="51" cy="25" rx="18" ry="22" fill="${g}" stroke="#2b1a12" stroke-width="3.500"/>`+l('M20 18q3-6 8-6M43 14q3-6 9-5M66 19q3-6 8-6','#fff',3)+P('M44 84h12l-6 10z',r)],
['thobe','ثوب العيد',240,'eid','saad','تفصيل خياط مشهور','مكوي وجاهز، ما بقى إلا العيدية.',l('M50 4q8 0 6 6-6 2-6 8','#2b1a12',4)+P('M38 18L50 24 62 18 90 34 82 52 70 46 74 94H26L30 46 18 52 10 34z','#f8f4ea')+l('M50 24V62','#b9ae98',2.500)+C(50,32,2,g)+C(50,42,2,g)+C(50,52,2,g)+P('M40 18L50 26 60 18 56 14H44z','#e9e2d0')+l('M36 60L34 90M62 62l3 28','#d3c9b4',2.500)],
['shal','شال أخضر',65,'watan','umw','حرير مطرّز بخيط ذهب','أخضر زي قلبك يا ولدي.',P('M20 12Q50 34 80 12L90 28Q50 56 10 28z',gr)+P('M12 28L34 40 30 88H8z','#25904f')+P('M88 28L66 40 70 88H92z','#25904f')+l('M10 76H30M70 76H91',cr,4)+l('M10 88v7M16 88v7M22 88v7M28 88v7M72 88v7M78 88v7M84 88v7M90 88v7',g,2.500)+l('M26 24Q50 38 74 24',g,2.500)],
['tabl','طبلة العرضة',310,'watan','saleh','جلدها من أيام زمان','دقّها مرة، وترقص لك الحارة.',P('M14 36V72Q50 96 86 72V36z',gr)+`<ellipse cx="50" cy="34" rx="37" ry="17" fill="${cr}" stroke="#2b1a12" stroke-width="3.500"/><ellipse cx="50" cy="34" rx="21" ry="9" fill="#e2cb98"/>`+l('M16 46L28 80M34 52L28 80M34 52L50 86M66 52L50 86M66 52L72 80M84 46L72 80',g,3)+l('M58 30L88 6','#2b1a12',8)+l('M58 30L88 6',w,4.500)+C(57,31,5,cr)],
['tayr','طيارة ورق خضرا',90,'watan','majid','طارت فوق السوق كله','طيّرها، وخلّ السما كلها خضرا.',P('M50 4L82 36 50 76 18 36z',gr)+P('M50 4L82 36H50zM18 36H50V76z','#f8f4ea')+l('M50 4V76M18 36H82')+l('M50 76q-12 7 0 13t4 9')+P('M41 84l9 3-7 6zM59 90l-9 2 8 6z',g)]
].forEach(([id,n,base,sn,o,rare,say,art])=>{ITEMS[id]={n,base,rare,say,o,sn};ART[id]=art;SELLERS.find(s=>s.id==o).goods.push(id)})}
// الموسم حسب التاريخ: رمضان والعيدين بالهجري (تقويم أم القرى)، واليوم الوطني ويوم التأسيس بالميلادي
const seasonOf=(d=new Date)=>{const m=d.getMonth()+1,a=d.getDate();if(m==9&&a>19&&a<26||m==2&&a>19&&a<25)return'watan';
 try{const p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{month:'numeric',day:'numeric'}).formatToParts(d).forEach(x=>p[x.type]=+x.value);if(p.month==9)return'ramadan';if(p.month==10&&p.day<7||p.month==12&&p.day>8&&p.day<14)return'eid'}catch(e){}return''};
// زينة السوق في الموسم
const seasIn=k=>{const at=x=>{const u=(x%250)/250;return 64+Math.sin(u*Math.PI)*26},X=Array.from({length:17},(_,i)=>30+i*59);
 return L('M'+Array.from({length:101},(_,i)=>`${i*10} ${at(i*10).toFixed(1)}`).join('L'),3,'#3a2418')+X.map((x,i)=>{const y=at(x);
 if(k=='ramadan')return i%3==0?L(`M${x} ${y}v10`,2)+`<circle cx="${x}" cy="${y+26}" r="24" fill="#ffd86b" opacity=".3"/>`+P(`M${x-8} ${y+12}h16l5 24h-26z`,['#7a4f9a','#c9252d','#2b7fa8'][i%4%3],OT)+P(`M${x-4} ${y+15}h8l2 18h-12z`,'#ffe27a','')+P(`M${x-11} ${y+36}h22l-3 6h-16z`,'#e8b13a',OT):i%3==1?P(`M${x+2} ${y+6}a11 11 0 1 0 8 17 9 9 0 0 1-8-17z`,'#ffd34d',OT):P(`M${x} ${y+4}l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z`,'#fff3c8',OT);
 if(k=='eid')return [0,1].map(j=>{const c=['#c9252d','#e8b13a','#2b7fa8','#4f9a5e','#d9698c'][(i+j*2)%5],q=x+(j?11:-9);return `<ellipse cx="${q}" cy="${y+14+j*6}" rx="11" ry="14" fill="${c}" ${OT}/>`+L(`M${q-5} ${y+8+j*6}q2-4 5-4`,2,'#fff',.8)}).join('');
 return P(`M${x-22} ${y}h44l-22 32z`,i%2?'#fdfaf0':'#1f7a45',OT)+(i%2?'':P(`M${x} ${y+5}q2 3 7 2-4 3-5 1v9h-4v-9q-1 2-5-1 5 1 7-2z`,'#fdfaf0',''))}).join('')};

/* ---------- تزيين البسطة. b: كم يزيد ترتيبها ---------- */
const DCR=[
 {k:'shade',n:'المظلة',o:[{n:'الحمرا',c:0,b:0,x:'#b3262a'},{n:'الزرقا',c:250,b:1,x:'#2b6f9a'},{n:'الخضرا',c:450,b:2,x:'#2f7a45'},{n:'البنفسجية',c:900,b:3,x:'#6a3f8a'},{n:'الذهبية',c:1800,b:4,x:'#c98a22'}]},
 {k:'mat',n:'المفرش',o:[{n:'الأزرق',c:0,b:0,x:'#1f6f8f'},{n:'العنابي',c:200,b:1,x:'#8f2f4a'},{n:'الأخضر',c:400,b:2,x:'#2f7a5a'},{n:'البرتقالي',c:700,b:3,x:'#c4642a'},{n:'الملكي',c:1500,b:4,x:'#4f3a86'}]},
 {k:'light',n:'الإضاءة',o:[{n:'بدون',c:0,b:0},{n:'لمبات',c:300,b:1},{n:'فوانيس',c:800,b:3},{n:'نيون',c:2000,b:4}]},
 {k:'sign',n:'اللوحة',o:[{n:'بدون',c:0,b:0},{n:'خشب',c:150,b:1},{n:'مضيئة',c:900,b:3},{n:'ذهبية',c:2500,b:4}]},
 {k:'side',n:'جنب البسطة',o:[{n:'بدون',c:0,b:0},{n:'نخلة زينة',c:250,b:1},{n:'مبخرة كبيرة',c:800,b:3},{n:'نافورة',c:3000,b:4}]}];
const DK={shade:0,mat:0,light:0,sign:0,side:0},dkc=k=>DCR.find(d=>d.k==k).o[DK[k]].x;
const sideArt=k=>k==1?P('M34 66H66L61 94H39z','#b0603a')+P('M30 60H70V68H30z','#c97a4a')+L('M50 62Q47 46 50 32',7,'#2b1a12')+L('M50 62Q47 46 50 32',4,'#a8602f')+[-78,-46,-14,18,50,80].map(a=>`<path d="M50 32Q44 14 50 2 57 14 50 32z" transform="rotate(${a} 50 32)" fill="#3f8a4a" stroke="#2b1a12" stroke-width="2.500"/>`).join(''):
 k==2?P('M30 88H70L62 74H38z','#a8602f')+P('M40 74V52H60V74z','#7d4320')+P('M22 30H78L64 54H36z','#e8b13a')+P('M26 30Q50 18 74 30z','#5a2a1a')+C(42,28,4,'#e0542a')+C(54,27,4,'#ff8a3a')+L('M42 20q-8-8 0-14t2-6M58 20q-8-8 0-14t2-6',4,'#e9e4da',.85):
 P('M12 78H88L80 94H20z','#c9b48a')+`<ellipse cx="50" cy="78" rx="39" ry="9" fill="#6fc0dc" stroke="#2b1a12" stroke-width="3"/>`+P('M44 78V48H56V78z','#dcc9a0')+`<ellipse cx="50" cy="47" rx="23" ry="7" fill="#8ed3ea" stroke="#2b1a12" stroke-width="3"/>`+P('M46 46V26H54V46z','#dcc9a0')+L('M50 24Q50 8 50 6M50 22Q40 4 32 20M50 22Q60 4 68 20M30 48Q22 52 20 72M70 48Q78 52 80 72',3.500,'#a9e4f5');
const lightIn=(k,w,y,s=1)=>k?L(`M${-w} ${y}Q0 ${y+26*s} ${w} ${y}`,2.2*s,'#2b1a12')+Array.from({length:k==2?5:9},(_,i,n=k==2?5:9)=>{const u=(i+.5)/n,x=-w+2*w*u,v=y+52*s*u*(1-u);return k==2?`<circle cx="${x}" cy="${v+9*s}" r="${13*s}" fill="#ffd86b" opacity=".35"/>`+P(`M${x-5*s} ${v+2*s}h${10*s}l${3*s} ${13*s}h${-16*s}z`,['#c9252d','#7a4f9a','#2b7fa8'][i%3],OT)+P(`M${x-2.500*s} ${v+4*s}h${5*s}l${1.500*s} ${9*s}h${-8*s}z`,'#ffe27a',''):`<circle cx="${x}" cy="${v+3*s}" r="${9*s}" fill="${k==3?['#ff6ab8','#5adcff','#a8ff7a'][i%3]:'#ffd86b'}" opacity=".4"/><circle cx="${x}" cy="${v+3*s}" r="${4*s}" fill="${k==3?['#ff9ad0','#9aecff','#d0ffb0'][i%3]:'#ffe98a'}" stroke="#2b1a12" stroke-width="${s}"/>`}).join(''):'';
// الزينة من داخل البسطة: مظلة فوق ولمبات تحتها
const decIn=()=>(DK.shade?P('M-10-10H1010V58H-10z',mixc(dkc('shade'),'#ffffff',.1),OL)+scal(-10,58,1020,dkc('shade'),22,18):'')+(DK.light?`<g transform="translate(500 0)">${lightIn(DK.light,505,DK.shade?78:62,1.6)}</g>`:'');

/* ---------- غازي المنافس وضيوف المواسم ---------- */
const GHAZI={skin:'#c98f63',shape:'long',nose:'hook',bt:'arch',head:'slick',hair:'#1c1310',brow:'#1c1310',goat:'#1c1310',mus3:'#1c1310',cloth:'#e0b43a',vest:'#3a2a55',jk:'blazer',pc:'#2f2d33',lid:.42,look:5,eye:7};
const GUEST={sahar:{n:'أبو طبيلة المسحّراتي',look:{skin:'#b98258',shape:'round',nose:'wide',head:'taq',headc:'#f4efe2',beard:'#8d857a',brow:'#6d655a',cloth:'#f0e6cf',vest:'#7a4f9a',lid:.2,blen:12}},
 eidi:{n:'خالة العيديات',look:{skin:'#dba57c',shape:'egg',nose:'btn',head:'hijab',headc:'#d9698c',brow:'#3a251b',cloth:'#7a4f9a',fem:1,lid:.2}},
 ardah:{n:'راعي العرضة',look:{skin:'#c08a5e',shape:'square',nose:'hook',head:'shemagh',mus:'#1c1310',brow:'#1c1310',cloth:'#f4efe2',vest:'#1f7a45',lid:.3}}};
// بسطة غازي: كبيرة ومذهّبة. big لما تدخل عليه، وأغراضه وقتها تنضغط لحالها
const RGD=[['vase',13,31,17],['gramo',11,49,20],['watch',70,31,16],['speaker',69,48,18],['perfume',24,61,14],['smart',62,61,14]];
function rivalIn(l,big){const A='#5a3a9a',B_='#2c1c4e',g='#f0b93a',k=big?2:1;
 return `<g transform="scale(${k}) translate(100 204)">${shade(92)}${P('M-84-160H84V-50H-84z',B_,OL)}${[-63,-42,-21,0,21,42,63].map(x=>L(`M${x}-158V-52`,1.200,'#4a3478')).join('')}${[[-82,-44],[44,82]].map(([a,b])=>[-106,-72].map(y=>P(`M${a} ${y}H${b}V${y+5}H${a}z`,g,OT)).join('')).join('')}
 <clipPath id="rc${k}"><path d="M-400-800H400V-44H-400z"/></clipPath><g clip-path="url(#rc${k})">${body(l,0,2,.235)}</g>${big?'':gd('vase',-63,-106,.27)+gd('gramo',-63,-72,.28)+gd('watch',63,-106,.25)+gd('speaker',63,-72,.27)+gd('perfume',-40,-50,.2)+gd('smart',40,-50,.2)}
 ${P('M-90-166h9V0h-9zM81-166h9V0h-9z',g,OL)}${P('M-96-52H96V-39H-96z',g,OL)+L('M-92-48H92',2,'#fff0b0',.8)}${P('M-90-39H90V0H-90z',A,OL)}${P('M-84-33H84V-6H-84z','none',`stroke="${g}" stroke-width="2"`)}
 ${P('M-82-186H82L98-160H-98z',mixc(A,'#ffffff',.12),OL)+scal(-98,-160,196,A,9,15)}${Array.from({length:10},(_,i)=>`<circle cx="${-86+i*19.1}" cy="-138" r="5.500" fill="#ffd86b" opacity=".4"/>`+C(-86+i*19.1,-138,2.800,'#ffe98a')).join('')}
 ${P('M-34-201H34Q40-201 40-195V-178H-40V-195Q-40-201-34-201z',g,OL)}${P('M-15-182v-11l8 5 7-9 7 9 8-5v11z',A,OT)}</g>`}

/* ---------- صبيان البسطة. w: كل كم دقيقة يبيع، up: كم يرضى الزبون يزيد معه، net: كم يوصلك من السعر ---------- */
const BOYS=[{n:'مشعل الشاطر',d:'لسانه حلو ويبيع حتى الغالي، بس ياخذ عشرة بالمية من كل بيعة.',w:25,up:1.2,net:.9,look:{skin:'#b97a4e',shape:'kid',nose:'btn',head:'cap',headc:'#c9252d',hair:'#1f1613',brow:'#1f1613',cloth:'#4f9a5e',pc:'#2f2d33',kid:1,lid:.05}},
 {n:'نواف الكسلان',d:'يعطيك السعر كامل، بس ينعس كثير وبيعه قليل.',w:45,up:1,net:1,look:{skin:'#dba67c',shape:'round',nose:'flat',head:'taq',headc:'#f4efe2',hair:'#33231a',brow:'#33231a',cloth:'#7d8fb0',pc:'#4b5258',kid:1,lid:.72}},
 {n:'ريان الكريم',d:'أسرع واحد يبيع، لأنه يعطي الزباين خصم من كيسك!',w:15,up:1.3,net:.82,look:{skin:'#c98f63',shape:'kid',nose:'wide',head:'slick',hair:'#3a251b',brow:'#3a251b',cloth:'#e0a53a',pc:'#2b5f86',kid:1,lid:.1,gap:1}}];
let BOYN=[];// اللي يشتغلون عندك الحين: أرقامهم في BOYS

/* ---------- حكايات البايعين: كل حكاية وش يبي فيها ---------- */
const STORY={saad:['dallah','chair','watch'],majid:['cam','mirror','rug'],jaber:['radio','globe','cups'],umw:['typew','phone','box'],saleh:['brick','fan','gramo']},STH=[4,11,22];
/* كل سطر هنا ينقال بصوت صاحبه */
const PLUS={
 saad:{st1:'أول بسطة فتحتها قبل أربعين سنة، كان معي دلة نحاس أقهوي فيها الناس. ضاعت مني بزحمة السوق. تلقى لي وحدة مثلها؟',
  st2:'كان جنبي بالسوق خويي أبو علي، نفتح سوا ونسكّر سوا. راح، وبقى مكانه فاضي. أبي كرسي خشب أحطه مكانه.',
  st3:'أبوي وعدني بساعة جيب يوم أصير تاجر، وتوفى قبل ما يشوفني. جب لي ساعة جيب، وأحس إني وفيت بوعدي له.',sth:'ما قصّرت يا وليدي، هذي ما أنساها لك.'},
 majid:{st1:'لا تعلّم أحد، كنت أبي أصير ممثل مشهور! وصرت أمثّل على الزباين. جب لي كاميرا فيلم، أصوّر لي مقطع وأنفجر!',
  st2:'أول زبون لي قال: وجهك ما ينوثق فيه! من يومها وأنا أتدرّب على الابتسامة. أبي مراية قديمة أتدرّب قدامها.',
  st3:'أمي ما تدري إني أبيع بالسوق، تحسبني مدير شركة! وبتزورني الأسبوع الجاي. أبي سجادة صوف أفرشها وأقول: هذا مكتبي!',sth:'يا وحش! والله إنك أخوي اللي ما جابته أمي.'},
 jaber:{st1:'أشتغل من الفجر وما يونّسني إلا الراديو، وراديوي طاح بالزيت. شف لي واحد خشبي.',
  st2:'ولدي يبي يصير طيّار، ويسألني وين البلدان، وأنا ما أعرف إلا طريق الورشة! جب له كرة أرضية.',
  st3:'أنا وأخوي ما تكلمنا من خمس سنين بسبب كفر سيارة! بعزمه عندي ونتصالح. أبي طقم فناجين يبيّض الوجه.',sth:'كفو! هذا اللي ينشد فيه الظهر.'},
 umw:{st1:'زمان كنت أكتب قصص للأطفال، وأخبّيها تحت السرير. نفسي أرجع أكتب. جيب لي آلة كاتبة يا ولدي.',
  st2:'ولدي وليد سافر يدرس، وكل ليلة أستنى صوته. أبغى هاتف قرص زي اللي كان في بيتنا.',
  st3:'عندي رسايل أبو وليد من أربعين سنة، وأبغى صندوق مقفل أحطها فيه. هادي أغلى حاجة عندي.',sth:'الله يسعدك يا ولدي، فرّحت قلبي.'},
 saleh:{st1:'أبوي كان نوخذة، والبحر صاحبي. كلمته أمس وقال لي: دق عليّ! أبي جوال أبو كشاف، البحر ما يعرف الجديد.',
  st2:'أغراضي تتهاوش بالليل، منو يقعد جدام الهوا! شوف لي مروحة طاولة، خلّهم يبردون.',
  st3:'زوجتي الله يرحمها كانت تحب الفونوغراف، ونسولف على صوته لين الصبح. من راحت وأنا أسولف مع الأغراض. جيب لي فونوغراف، خاطري أسمعه مرة ثانية.',sth:'استانسوا الأغراض، وأنا استانست معاهم. مشكور بويه.'},
 ghazi:{hi1:'أهلًا بالمنافس! بسطتك حلوة، بس بسطتي أحلى.',hi2:'للحين ما قفّلت؟ أحسبك يئست!',hi3:'شوف وتعلّم، كذا البيع.',race:'هالقطعة لي! إلا إذا عندك فلوس تزيد.',beat:'خذها، ما تسوى أصلًا.',snatch:'سبقتك عليها! المرة الجاية اركض.',steal:'تعالوا عندي يا ناس! أرخص من اللي جنبي!',win:'شفت؟ اليوم لي! حاول الجمعة الجاية.',lose:'حظ بس! الجمعة الجاية أوريك.',yes:'مبروك عليك، ربحت منك!',tc1:'هيه! لا تلمس!',tc2:'لا تكسرها، هذي غالية!',tc3:'شوف بعينك، مو بيدك!',tc4:'ارفع يدك عنها!',tc5:'تبيها؟ مو لك!',tc6:'وش تبي؟ روح بسطتك!'},
 sami:{star:'سلام عليكم يا متابعين! اليوم بصوّر أقوى بسطة بالسوق، وهذي هي!',star0:'ضيّعت على نفسك مليون مشاهدة!'},
 issam:{ret:'غشّيتني! القطعة خربت أول ما وصلت البيت! رجّع لي فلوسي!',retok:'كذا الشغل الزين. برجع أشتري منك.',retno:'والله لأعلّم السوق كله عليك!'},
 sahar:{hi:'اصحى يا نايم! أبي هالقطعة لسحور الحارة، وأدفع لك زين.'},
 eidi:{hi:'كل عام وأنتم بخير! أبي هذي هدية للعيد، ولا تكسر بخاطري.'},
 ardah:{hi:'دام عزك يا وطن! أبي هالقطعة للعرضة، والسعر علينا.'},
 you:{rain:'مطر! بغطي بضاعتي قبل لا تخرب.',rainok:'لحقت عليها، وكلها ناشفة.',rainbad:'تبلّلت قطعة من بضاعتي!',tres:'فيه درج سري! بشوف وش داخله.',tresok:'لقيت كنز!',tresno:'طلع فاضي، وفيه غبار بس.',clean:'رجعت تلمع كأنها جديدة!',set:'كمّلت مجموعة كاملة!',gift:'هدية اليوم وصلتني!',deco:'بسطتي صارت أحلى!',chal:'خلّصت تحدي اليوم!',rvl:'هذا غازي، فاتح بسطة جنبي ويبي يغلبني.',lead:'غلبت غازي اليوم!',rback:'تعال، عندي أحسن منه!',mback:'مسكته! رجعت فلوسي.',mgone:'راحت فلوسي!',nobat:'ما عندي مضرب!'}
};
for(const w in PLUS){Object.assign(TALK[w]||={},PLUS[w]);if(w=='you')Object.assign(TALK.gal,PLUS.you)}

/* ---------- ألبوم المقتنيات: كل سطر مجموعة ---------- */
const SETS=[['مجلس الطيبين','dallah mabk rug cups najr'],['بيت الجدة','chair cupb sofa mirror basket sewing'],['كنوز أم وليد','neck ring perfume vase cradle'],['مطبخ زمان','pot kettle mixer iron lantern'],['جلسة طرب','radio cass gramo speaker oud'],['سينما الحي','tv vcr cam proj popcorn'],['مكتب المدير','phone typew lamp heater fan'],['الجيل الجديد','smart laptop tablet smartw headph'],['صالة الألعاب','cons hand tape pad arcade'],['ألعاب الحارة','ball skate rccar drone kite kidcar'],['كشخة الشباب','brick shoes sungl vr helmet'],['ورشة جابر','tools drill saw ladder jack'],['سيارة الأحلام','tire rim steer deck batt'],['كشتة البر','tent cooler genset jerry hlight'],['على الطريق','horn plug bike cardoor traffic pump'],['الرحّالة','globe compass telesc ship tmap'],['متحف صالح','coin stamp manus paint chess'],['أسرار صالح','watch box key hourg cage'],['من البحر للسما','shell meteor astro dinoegg boatm'],['عجايب الليل','robot cuckoo plasma ragdoll mask'],['ما يتصدّق','lamp1 flyrug peacock sword detector'],['ليالي رمضان','fanr midfa zina'],['فرحة العيد','hlwa balon thobe'],['حب الوطن','shal tabl tayr']].map(([n,g])=>({n,g:g.split(' ')}));
const setP=s=>Math.max(60,Math.round(s.g.reduce((a,t)=>a+ITEMS[t].base,0)*.05)*5);

/* ---------- هدية كل يوم وتحدي اليوم ---------- */
const GIFTS=[{n:'50 ريال',c:50},{n:'كوبين شاي',tea:2},{n:'100 ريال',c:100},{n:'خبرة 60',x:60},{n:'150 ريال',c:150},{n:'سمعة 5',r:5},{n:'قطعة نادرة',i:1}];
const DAILY=[{k:'sell',n:5,t:'بع 5 أغراض'},{k:'perfect',n:6,t:'اضرب الأخضر 6 مرات'},{k:'clean',n:2,t:'نظّف قطعتين بيدك'},{k:'double',n:2,t:'بع غرضين بضعف سعرهم'},{k:'rival',n:1,t:'اغلب غازي في جمعة وحدة'},{k:'cut',n:2,t:'نزّل بايعين ربع السعر'},{k:'counter',n:3,t:'خلّ 3 زباين يوافقون على سعرك'}];
QUESTS.push({k:'clean',n:1,u:2,t:'نظّف قطعة بيدك'},{k:'rival',n:1,u:3,t:'اغلب غازي اليوم'});
MEDALS.push({id:'rvl',n:'ملك الساحة',d:'اغلب غازي 5 مرات',c:s=>s.f.st.rival>=5,r:300},{id:'cln',n:'إيد من ذهب',d:'نظّف 10 قطع بيدك',c:s=>s.f.st.clean>=10,r:150},{id:'frn',n:'صاحب الكل',d:'خلّص حكايات البايعين الخمسة',c:s=>s.f.st.story>=15,r:1500},{id:'alb',n:'راعي الألبوم',d:'كمّل 5 مجموعات',c:s=>s.f.st.album>=5,r:600},{id:'dec',n:'ذوقه عالي',d:'زيّن بسطتك بخمس زينات',c:s=>(s.f.own||[]).length>=5,r:200});

/* ---------- الفلوس على الطاولة ---------- */
// تقسيم المبلغ: رزم وورق من فئات الريال، والكسر الصغير عملات. مجموعها دايم يساوي المبلغ
function payOf(p){const n=[];let r=p;for(const d of [5000,500,200,100,50])while(r>=d&&n.length<12){n.push(d);r-=d}
 if(r>=50){n[n.length-1]+=r;r=0}
 const k=r?Math.max(Math.min(r,2),Math.min(5,Math.ceil(r/8))):0,c=Array.from({length:k},(_,i)=>(r/k|0)+(i<r%k?1:0));return{n,c}}
const NOTE={5000:['#4f83ad','#dbe9f2'],500:['#4f83ad','#dbe9f2'],200:['#8d8b82','#ecebe4'],100:['#b85345','#f6ded6'],50:['#55915f','#dcefdc']},noteD=v=>[5000,500,200,100,50].find(d=>v>=d)||50;
const noteIn=d=>{const [a,b]=NOTE[d],big=d==5000;return `<g transform="translate(46 ${big?26:21})">${big?P('M-42-10H42V22H-42z',mixc(a,'#2b1a12',.25),OL)+L('M-40 14H40M-40 18H40',1.5,'#dbe9f2'):''}${P('M-42-17H42V17H-42z',a,OL)}${P('M-37-12H37V12H-37z',b)}<circle cx="-18" r="8.500" fill="${a}" opacity=".75"/>${P('M2-7H30M8 7H30','none',`stroke="${a}" stroke-width="2.500"`)}<text x="15" y="5" text-anchor="middle" font-family="Tajawal,sans-serif" font-weight="800" font-size="14" fill="${a}">${big?500:d}</text>${big?P('M-9-18H5V22H-9z','#f6eedb',OL):''}</g>`};
const noteI=d=>img('note'+d,92,d==5000?52:42,()=>noteIn(d),'',3);
const coinIn=i=>`<ellipse cx="16" cy="13" rx="14" ry="6.500" fill="#8a5a17" stroke="#2b1a12" stroke-width="2"/><ellipse cx="16" cy="9" rx="14" ry="6.500" fill="${i?'#ffd34d':'#dfe3e4'}" stroke="#2b1a12" stroke-width="2"/><ellipse cx="16" cy="9" rx="8" ry="3.300" fill="none" stroke="${i?'#b67d1e':'#8f9799'}" stroke-width="1.600"/>`;
const coinI=i=>img('coin'+i,32,21,()=>coinIn(i),'',3);
// الكومة طبقات: كل ورقة وكل عملة لحالها، عشان تنسحب حبة حبة. المقاس بالنسبة لصندوق 120×92
const payI=q=>{if(typeof q=='number')q=payOf(q);const s=q.n.length>7?3.2:5,at=(x,y,w,r,h)=>`<i style="left:${(x/1.2).toFixed(1)}%;top:${(y/.92).toFixed(1)}%;width:${(w/1.2).toFixed(1)}%;transform:rotate(${r}deg)">${h}</i>`;
 return `<span class="pl">${q.n.map((v,i)=>at(q.c.length?2:13,41-i*s,92,[-9,5,-3,8,-6,3][i%6],noteI(noteD(v)))).join('')}${q.c.map((v,i)=>q.n.length?at(83,71-i*5,32,0,coinI(i%2)):at([26,56,41][i%3],[63,65,71][i%3]-(i/3|0)*7,32,0,coinI(i%2))).join('')}</span>`};
// يد الحرامي وهي ممدودة لليسار
const armIn=()=>P('M160 6Q90 8 44 13V33Q90 40 160 42z','#33302f',OL)+P('M52 12q-9 11 0 22l-8 1q-8-12 0-24z','#1f1d22',OT)+P('M46 14Q28 8 14 10 4 12 5 17q9 2 15 3Q6 20 3 24q1 5 17 4-10 3-8 7 12 5 32-2z','#b98258',OL);
