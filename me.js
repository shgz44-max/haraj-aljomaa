// ضبط شخصيتك: الخيارات وشكلها. زِد خيار = سطر جديد
const MINK={skin:['#f0c39b','#e0a878','#d39a68','#b97c4e','#955c38','#6b4028'],hair:['#2a1a14','#4a2e1e','#7a4a2a','#a33f22','#8d8780','#eee6d8'],iris:['#3a2114','#6b431f','#4f7a4a','#4a7ea0'],
 cloth:['#f4efe2','#e5d3ac','#8f979c','#343b46','#6e4a30','#3f6b58','#8a2f35','#2f5f8f'],coat:['#1f6f8f','#2b2a30','#6b3a22','#3f5f8a','#4d5a35','#7a2634','#c79a3a','#d8d0c0']};
const MLOOK=[
 ['الوجه','shape',[['egg','عادي'],['long','طويل'],['round','مدوّر'],['wide','عريض'],['square','مربّع'],['thin','نحيف'],['pear','خدود'],['tri','مثلث']],'skin','البشرة'],
 ['الحواجب','bt',[['norm','عادية'],['uni','متلصقة'],['thin','نحيفة'],['thick','كثيفة'],['arch','مرفوعة'],['flat','مستقيمة'],['slit','مشروطة']],'hair','لون الشعر'],
 ['العيون','eye',[[7.4,'عادية'],[9.6,'وسيعة'],[4.6,'ناعسة'],[6,'صغيرة']],'iris','لون العين'],
 ['الخشم','nose',[['slim','عادي'],['btn','صغير'],['hook','معقوف'],['drop','نازل'],['wide','عريض'],['flat','أفطس'],['ball','كروي'],['up','مرفوع']]],
 ['اللحية','bd',[['no','بدون'],['stub','خفيفة'],['mus','شنب'],['mus2','شنب مفتول'],['goat','سكسوكة'],['beard','لحية'],['long','لحية طويلة']],'hair','لون الشعر'],
 ['الراس','head',[['gh','غترة'],['gha','غترة وعقال'],['sh','شماغ وعقال'],['taq','طاقية'],['cap','كاب'],['slick','شعر مسرّح'],['curl','كيرلي'],['buzz','حلاقة قصيرة'],['bald','أصلع']],'hair','لون الشعر'],
 ['اللبس','pc',[[0,'ثوب'],['#3d4a66','تيشيرت وجينز'],['#2f2d33','تيشيرت وبنطلون أسود'],['#9a7b52','تيشيرت وبنطلون بيج']],'cloth','اللون'],
 ['الجاكيت','jk',[['no','بدون جاكيت'],['vest','صديري'],['leather','جاكيت جلد'],['denim','جاكيت جينز'],['blazer','بليزر'],['bisht','بشت'],['farwa','فروة']],'coat','اللون'],
 ['النظارة','glass',[[0,'بدون'],[1,'طبية'],[2,'شمسية']]]
];
const MDEF={shape:'egg',skin:2,bt:'norm',hair:0,eye:7.4,iris:0,nose:'slim',bd:'stub',head:'gh',pc:0,cloth:0,jk:'vest',coat:0,glass:0};
// من الخيارات إلى شكل يفهمه الرسّام
const mlook=m=>{m={...MDEF,...m};const h=MINK.hair[m.hair],H={gh:['ghutra','#f6efe0',1],gha:['ghutra','#f6efe0'],sh:['shemagh'],taq:['taq','#f4efe2'],cap:['cap',MINK.coat[m.coat]]}[m.head]||[m.head];
 return{skin:MINK.skin[m.skin],shape:m.shape,nose:m.nose,bt:m.bt,eye:m.eye,iris:MINK.iris[m.iris],head:H[0],headc:H[1],noagal:H[2],hair:h,brow:h,cloth:MINK.cloth[m.cloth],pc:m.pc,jk:m.jk,vest:m.jk=='no'?0:MINK.coat[m.coat],glass:m.glass,look:2,
 stub:m.bd=='stub',mus:/mus|beard|long/.test(m.bd)&&h,mus2:m.bd=='mus2',goat:m.bd=='goat'&&h,mus3:m.bd=='goat'&&h,beard:/beard|long/.test(m.bd)&&h,blen:m.bd=='long'?40:14}};
const mrand=()=>{const m={};const p=a=>Math.random()*a|0;for(const [,k,o,c] of MLOOK){m[k]=o[p(o.length)][0];if(c)m[c]=p(MINK[c].length)}if(Math.random()<.6)m.glass=0;return m};
