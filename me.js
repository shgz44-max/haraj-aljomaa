// ضبط شخصيتك: الخيارات وشكلها. زِد خيار = سطر جديد
const MINK={skin:['#f0c39b','#e0a878','#d39a68','#b97c4e','#955c38','#6b4028'],hair:['#2a1a14','#4a2e1e','#7a4a2a','#a33f22','#8d8780','#eee6d8'],iris:['#3a2114','#6b431f','#4f7a4a','#4a7ea0'],
 cloth:['#f4efe2','#e5d3ac','#8f979c','#343b46','#6e4a30','#3f6b58','#8a2f35','#2f5f8f','#25202b','#7a4a62'],veil:['#25202b','#e9dcc3','#2f8a80','#d9798c','#2b3f63','#6b7350','#f4f0e6','#8a2f45'],ring:['','#f0b52e','#dfe3e6','#d9596c','#2f9a8a'],coat:['#1f6f8f','#2b2a30','#6b3a22','#3f5f8a','#4d5a35','#7a2634','#c79a3a','#d8d0c0']};
const MLOOK=[
 ['الوجه','shape',[['egg','عادي'],['long','طويل'],['round','مدوّر'],['wide','عريض'],['square','مربّع'],['thin','نحيف'],['pear','خدود'],['tri','مثلث']],'skin','البشرة'],
 ['الحواجب','bt',[['norm','عادية'],['uni','متلصقة'],['thin','نحيفة'],['thick','كثيفة'],['arch','مرفوعة'],['flat','مستقيمة'],['slit','مشروطة']],'hair','لون الشعر'],
 ['العيون','eye',[[7.4,'عادية'],[9.6,'وسيعة'],[4.6,'ناعسة'],[6,'صغيرة']],'iris','لون العين'],
 ['الخشم','nose',[['slim','عادي'],['btn','صغير'],['hook','معقوف'],['drop','نازل'],['wide','عريض'],['flat','أفطس'],['ball','كروي'],['up','مرفوع']]],
 ['الأذاني','ear',[['norm','عادية'],['small','صغيرة'],['big','كبيرة'],['out','طايرة'],['long','طويلة'],['point','مدبّبة'],['round','مدوّرة']]],
 ['اللحية','bd',[['no','بدون'],['stub','خفيفة'],['mus','شنب'],['mus2','شنب مفتول'],['goat','سكسوكة'],['beard','لحية'],['long','لحية طويلة']],'hair','لون الشعر'],
 ['الراس','head',[['gh','غترة'],['gha','غترة وعقال'],['sh','شماغ وعقال'],['taq','طاقية'],['cap','كاب'],['slick','شعر مسرّح'],['curl','كيرلي'],['buzz','حلاقة قصيرة'],['bald','أصلع']],'hair','لون الشعر'],
 ['اللبس','pc',[[0,'ثوب'],['#3d4a66','تيشيرت وجينز'],['#2f2d33','تيشيرت وبنطلون أسود'],['#9a7b52','تيشيرت وبنطلون بيج']],'cloth','اللون'],
 ['الجاكيت','jk',[['no','بدون جاكيت'],['vest','صديري'],['leather','جاكيت جلد'],['denim','جاكيت جينز'],['blazer','بليزر'],['bisht','بشت'],['farwa','فروة']],'coat','اللون'],
 ['النظارة','glass',[[0,'بدون'],[1,'طبية'],[2,'شمسية']]]
];
// اللي يخص البنت: تبويبات بدالها، واللي ما يطلع لها
const GLOOK={head:[['hij','حجاب'],['niq','نقاب'],['long','شعر طويل'],['pony','ذيل حصان'],['bob','شعر قصير'],['curl','كيرلي'],['capg','كاب وشعر طويل']],pc:[[0,'عباية'],['#3d4a66','بلوزة وجينز'],['#2f2d33','بلوزة وبنطلون أسود'],['#9a7b52','بلوزة وبنطلون بيج']],jk:[['no','بدون جاكيت'],['vest','صديري'],['leather','جاكيت جلد'],['denim','جاكيت جينز'],['blazer','بليزر'],['farwa','فروة']]};
const MDEF={g:'m',shape:'egg',skin:2,bt:'norm',hair:0,eye:7.4,iris:0,nose:'slim',ear:'norm',ring:0,bd:'stub',head:'gh',veil:0,pc:0,cloth:0,jk:'vest',coat:0,glass:0},
 FDEF={g:'f',shape:'egg',skin:1,bt:'arch',hair:0,eye:9.6,iris:1,nose:'btn',ear:'norm',ring:1,bd:'no',head:'hij',veil:2,pc:0,cloth:8,jk:'no',coat:0,glass:0};
const mfull=m=>({...(m?.g=='f'?FDEF:MDEF),...m});
// تبويبات الشخصية حسب ولد أو بنت، ولون الراس يتبع الحجاب أو الشعر
const mtabs=m=>MLOOK.filter(t=>m.g!='f'||t[1]!='bd').map(t=>{if(m.g!='f')return t;t=[...t];t[2]=GLOOK[t[1]]||t[2];if(t[1]=='ear'){t[3]='ring';t[4]='الحلق'}if(t[1]=='head'&&/hij|niq/.test(m.head)){t[3]='veil';t[4]='لون الحجاب'}return t});
// من الخيارات إلى شكل يفهمه الرسّام
const mlook=m=>{m=mfull(m);const f=m.g=='f',h=MINK.hair[m.hair],v=MINK.veil[m.veil],H={gh:['ghutra','#f6efe0',1],gha:['ghutra','#f6efe0'],sh:['shemagh'],taq:['taq','#f4efe2'],cap:['cap',MINK.coat[m.coat]],capg:['cap',MINK.coat[m.coat]],hij:['hijab',v],niq:['hijab',v]}[m.head]||[m.head];
 return{skin:MINK.skin[m.skin],shape:m.shape,nose:m.nose,bt:m.bt,ear:m.ear,eye:m.eye,iris:MINK.iris[m.iris],head:H[0],headc:H[1],noagal:H[2],hair:h,brow:h,cloth:MINK.cloth[m.cloth],pc:m.pc,jk:m.jk,vest:m.jk=='no'?0:MINK.coat[m.coat],glass:m.glass,look:2,
 ...(f?{fem:1,slim:1,ring:MINK.ring[m.ring],niq:m.head=='niq',lh:/long|pony|capg/.test(m.head)?m.head:0,h:.96}:{stub:m.bd=='stub',mus:/mus|beard|long/.test(m.bd)&&h,mus2:m.bd=='mus2',goat:m.bd=='goat'&&h,mus3:m.bd=='goat'&&h,beard:/beard|long/.test(m.bd)&&h,blen:m.bd=='long'?40:14})}};
// الأذاني ما تبان تحت الغترة والحجاب والشعر الطويل
const earHid=m=>/^(gh|gha|sh|hij|niq|long|bob|capg)$/.test(m.head);
const mrand=g=>{const m={g},p=a=>Math.random()*a|0;for(const [,k,o,c] of mtabs(mfull({g}))){m[k]=o[p(o.length)][0];if(c)m[c]=p(MINK[c].length)}m.veil=p(MINK.veil.length);if(Math.random()<.6)m.glass=0;return m};
