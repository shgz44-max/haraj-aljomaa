// الأهداف والموضة والأوسمة. زِد سطر = هدف أو وسام جديد
const CATS={saad:'الأجهزة القديمة',majid:'الإلكترونيات والألعاب',jaber:'أغراض الورشة والبر',umw:'أغراض البيت',saleh:'التحف والغرايب'};
// k: الحدث اللي يحسبه ، n: كم مرة ، t: النص
const QUESTS=[
 {k:'buy',n:2,t:'اشترِ غرضين'},{k:'sell',n:2,t:'بع غرضين'},{k:'sell',n:4,t:'بع 4 أغراض'},
 {k:'cut',n:1,t:'نزّل بايع ربع سعره أو أكثر'},{k:'perfect',n:3,t:'اضرب الأخضر 3 مرات'},{k:'perfect',n:5,t:'اضرب الأخضر 5 مرات'},
 {k:'counter',n:1,t:'خلّ زبون يوافق على سعرك'},{k:'double',n:1,t:'بع غرض بضعف ما شريته'},{k:'hot',n:1,t:'بع غرض من موضة اليوم'},
 {k:'order',n:1,t:'سلّم الطلب الخاص'},{k:'visit',n:3,t:'زر 3 بسطات'},{k:'streak',n:3,t:'اربح 3 بيعات ورا بعض'},
 {k:'buy',n:5,u:5,t:'اشترِ 5 أغراض'},{k:'sell',n:6,u:7,t:'بع 6 أغراض'},{k:'counter',n:3,u:9,t:'خلّ 3 زباين يوافقون على سعرك'},{k:'double',n:2,u:11,t:'بع غرضين بضعف سعرهم'},{k:'perfect',n:8,u:13,t:'اضرب الأخضر 8 مرات'},{k:'streak',n:6,u:16,t:'اربح 6 بيعات ورا بعض'},{k:'hot',n:3,u:18,t:'بع 3 أغراض من موضة اليوم'},{k:'sell',n:9,u:24,t:'بع 9 أغراض'},{k:'cut',n:4,u:28,t:'نزّل 4 بايعين ربع السعر'},{k:'double',n:4,u:38,t:'بع 4 أغراض بضعف سعرها'}
];
const MEDALS=[
 {id:'first',n:'أول الرزق',d:'أول بيعة',c:s=>s.f.st.sell>=1,r:20},
 {id:'hand',n:'يد خفيفة',d:'اضرب الأخضر 25 مرة',c:s=>s.f.st.perfect>=25,r:100},
 {id:'tongue',n:'لسانه حلو',d:'نزّل 10 بايعين ربع السعر',c:s=>s.f.st.cut>=10,r:150},
 {id:'dbl',n:'ضربة معلّم',d:'بع 5 أغراض بضعف سعرها',c:s=>s.f.st.double>=5,r:150},
 {id:'five',n:'ما يخسر',d:'5 بيعات رابحة ورا بعض',c:s=>s.f.best>=5,r:120},
 {id:'ten',n:'ماشي على الذهب',d:'10 بيعات رابحة ورا بعض',c:s=>s.f.best>=10,r:300},
 {id:'post',n:'قدّها',d:'سلّم 5 طلبات خاصة',c:s=>s.f.st.order>=5,r:200},
 {id:'guard',n:'حارس السوق',d:'امسك 3 حرامية',c:s=>s.f.st.thief>=3,r:200},
 {id:'honest',n:'صادق وأمين',d:'علّم 5 زباين بالعيب',c:s=>s.f.st.honest>=5,r:200},
 {id:'c20',n:'جمّاع',d:'مرّ عليك 20 غرض',c:s=>Object.keys(s.seen).length>=20,r:150},
 {id:'c50',n:'متحف متنقل',d:'مرّ عليك 50 غرض',c:s=>Object.keys(s.seen).length>=50,r:500},
 {id:'rich',n:'عشرة آلاف',d:'اجمع 10,000 ريال',c:s=>s.cash>=10000,r:500}
];
// نسبة إنه يجي كل مرة يلاحظ فيها فلوس متروكة (كل 9 إلى 18 ثانية تقريبًا)
const TP=.25;
const THIEF={skin:'#b98258',shape:'thin',nose:'slim',pc:'#1f1d22',head:'bald',stub:1,brow:'#1c1310',cloth:'#33302f',lid:.3,gap:1};
// أشكال الحرامية، وكل مرة يجي واحد غير اللي قبله
const THIEVES=[THIEF,
 {skin:'#a9744c',shape:'long',nose:'hook',bt:'thick',head:'cap',headc:'#23262e',hair:'#1c1310',brow:'#1c1310',mus3:'#1c1310',goat:'#1c1310',cloth:'#5c6168',vest:'#1f1d22',jk:'leather',pc:'#2b3040',glass:2,lid:.3},
 {skin:'#c08a5e',shape:'square',nose:'wide',bt:'uni',head:'shemagh',noagal:1,brow:'#1c1310',cloth:'#6b5a43',vest:'#3a3128',jk:'vest',niq:1,niqc:'#a3222a',lid:.35},
 {skin:'#d2a076',shape:'thin',nose:'btn',bt:'slit',head:'curl',hair:'#3a2114',brow:'#3a2114',stub:1,cloth:'#3f6a4a',vest:'#31455f',jk:'denim',pc:'#2f2d33',lid:.15,gap:1},
 {skin:'#8a5a3c',shape:'wide',nose:'ball',bt:'flat',head:'bald',beard:'#1c1310',brow:'#1c1310',blen:14,cloth:'#7a2f35',vest:'#26262b',jk:'leather',pc:'#3a3a40',lid:.45,ear:'big'}];
