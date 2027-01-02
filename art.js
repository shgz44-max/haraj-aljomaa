// كل الرسومات SVG مكتوبة بالكود
const K='stroke="#2b1a12" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const R=(x,y,w,h,f,r=4,k=K)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${k}/>`;
const C=(x,y,r,f,k=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`;
const P=(d,f='none',k=K)=>`<path d="${d}" fill="${f}" ${k}/>`;
const N='';
const SH='<ellipse cx="50" cy="91" rx="38" ry="5" fill="#2b1a12" opacity=".22"/>';
const ART={
 tv:P('M38 8l12 16L66 6')+R(10,24,80,60,'#8a4f2a',7)+P('M10 74h80v4q0 6-7 6H17q-7 0-7-6z','#64351a',N)+R(18,32,48,42,'#5d8f94',10)+P('M25 40q8-5 18-4L26 60z','#b9dcd6',N)+C(78,40,5,'#e9c67d')+C(78,55,5,'#e9c67d')+P('M73 66h10M73 71h10')+P('M22 84v6M78 84v6'),
 radio:P('M10 88V44q0-30 40-30t40 30v44z','#a8602f')+P('M80 26q10 7 10 20v42H80z','#7d4320',N)+P('M22 56V46q0-20 28-20t28 20v10z','#ecd6a0')+P('M32 54V38M42 54V32M50 54V30M58 54V32M68 54V38')+R(24,62,34,9,'#ffe9a8',2)+P('M42 62v9','',K.replace('#2b1a12','#c9252d'))+C(72,70,8,'#e9c67d'),
 cass:P('M24 32V18h52v14')+R(6,32,88,50,'#3a4450',6)+P('M6 70h88v6q0 6-6 6H12q-6 0-6-6z','#232b34',N)+C(24,58,14,'#8d99a3')+C(24,58,6,'#2b1a12')+C(76,58,14,'#8d99a3')+C(76,58,6,'#2b1a12')+R(39,48,22,16,'#f3d29a',2)+P('M44 56h12')+R(36,38,28,5,'#c9252d',2),
 cam:R(36,18,28,16,'#c9ced1',4)+R(8,30,84,50,'#3b2b26',7)+R(8,30,84,13,'#d5dadc',6)+C(50,58,20,'#59626a')+C(50,58,12,'#1b4f74')+P('M43 54q3-6 9-6','none','stroke="#cfeefc" stroke-width="4" stroke-linecap="round"')+R(16,22,13,8,'#c9252d',2)+C(82,51,3,'#ffd25e',N),
 fan:P('M46 66h8v18h-8z','#93b8bd')+P('M26 90q0-9 24-9t24 9z','#4c9aa3')+C(50,40,33,'#d9f0ee')+[0,120,240].map(a=>`<path transform="rotate(${a} 50 40)" d="M50 40q-14-12-4-27 17 0 14 17z" fill="#3b98a5" ${K}/>`).join('')+C(50,40,6,'#ffd25e')+P('M50 7v66M17 40h66','none','stroke="#2b1a12" stroke-width="1.5" opacity=".5"'),
 brick:R(30,8,40,82,'#2f4a78',11)+P('M60 8q10 0 10 11v60q0 11-10 11z','#1e3358',N)+R(37,18,26,24,'#a9c77b',3)+P('M41 26h14M41 33h9','none','stroke="#3c5a2a" stroke-width="3"')+R(42,46,16,7,'#dfe6ee',3)+[60,69,78].map(y=>[40,50,60].map(x=>C(x,y,3,'#dfe6ee',N)).join('')).join(''),
 smart:R(26,6,48,86,'#22262c',9)+R(31,14,38,68,'#2f8fc4',3)+P('M31 60q18-20 38 0v22H31z','#f0a04b',N)+C(58,32,7,'#ffe9a8',N)+P('M69 20l-9 12 5 8-9 13','none','stroke="#fff" stroke-width="2"')+P('M45 87h10','none','stroke="#8d99a3" stroke-width="3"'),
 cons:R(8,30,84,38,'#c4c6cc',5)+P('M8 56h84v7q0 5-5 5H13q-5 0-5-5z','#8b8f99',N)+R(22,36,38,12,'#55596a',2)+R(68,38,16,6,'#c9252d',2)+C(20,61,3,'#c9252d',N)+P('M34 68q0 10 12 10')+R(42,72,42,19,'#e5e6ea',8)+P('M50 81h10M55 76v10')+C(72,82,3.5,'#c9252d',N)+C(79,79,3.5,'#c9252d',N),
 hand:P('M25 8h50v70q0 13-13 13H25z','#d6cfe0')+P('M68 8h7v70q0 13-13 13h-6q12-2 12-14z','#aaa0ba',N)+R(32,15,36,29,'#5a5768',4)+R(37,20,26,19,'#a9bf5a',1)+P('M41 60h-6M38 55v0M34 60h12M40 54v12','none','stroke="#2b1a12" stroke-width="5"')+C(58,63,5,'#b32e67')+C(66,57,5,'#b32e67')+P('M42 80h7M53 80h7'),
 tape:P('M16 14h68v60h-8v14H24V74h-8z','#6b7280')+P('M76 14h8v60h-8v14h-6V20z','#4b515e',N)+R(25,22,50,40,'#ffc53d',3)+P('M31 56l10-17 8 9 7-13 13 21z','#c9252d')+C(62,31,4,'#fff',N)+P('M32 80v8M41 80v8M50 80v8M59 80v8M68 80v8'),
 tire:C(50,50,41,'#30302f')+C(50,50,33,'#474745',N)+C(50,50,24,'#c9ced1')+[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 50 50)" d="M47 46l-3-17h12l-3 17z" fill="#7e878c" ${K}/>`).join('')+C(50,50,6,'#eef1f2'),
 batt:R(20,22,14,12,'#8d99a3',2)+R(66,22,14,12,'#8d99a3',2)+R(10,32,80,54,'#26313d',5)+R(10,32,80,13,'#c9252d',4)+P('M21 39h10M69 39h10M74 34v10','none','stroke="#fff" stroke-width="3"')+P('M54 49L38 68h11l-4 13 17-19H51z','#ffd25e'),
 tools:P('M34 34V20h32v14')+R(8,34,84,50,'#c9252d',5)+P('M8 60h84v19q0 5-5 5H13q-5 0-5-5z','#96161e',N)+P('M8 58h84')+R(42,52,16,13,'#ffd25e',2)+P('M18 34L12 12q9-5 13 2l2 20z','#b9c3c8')+P('M76 34l4-22h8l-3 22z','#ffc53d'),
 deck:R(6,30,88,42,'#2b2f36',5)+C(20,51,9,'#c9ced1')+C(80,51,9,'#c9ced1')+P('M20 51v-6M80 51v-6')+R(34,37,32,14,'#ffb347',2)+P('M39 46v-4M45 47v-7M51 47v-5M57 47v-8','none','stroke="#2b1a12" stroke-width="3"')+R(34,57,32,7,'#111',2)+P('M20 72v10M32 72v14M44 72v8','none','stroke="#c9252d" stroke-width="3"'),
 dallah:P('M60 42q28-6 26 14-2 16-20 18','none','stroke="#2b1a12" stroke-width="11"')+P('M60 42q28-6 26 14-2 16-20 18','none','stroke="#c98a22" stroke-width="5"')+P('M37 38Q12 26 6 40q14-2 27 14z','#e0a531')+P('M36 34h28q-6 16 4 28 8 14-2 28H32q-10-14-2-28 12-12 6-28z','#e8b13a')+P('M56 34h8q-6 16 4 28 8 14-2 28h-9q9-16 1-30-6-12-2-26z','#b97a1a',N)+P('M33 34q17-28 34 0z','#e8b13a')+C(50,13,5,'#c9252d')+P('M30 66h42'),
 mabk:P('M30 10q-7 8 0 15M48 4q-8 9 0 18M66 10q-7 8 0 15','none','stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"')+P('M20 30h60l-10 28H30z','#a8602f')+R(38,56,24,12,'#7d4320',2)+P('M28 68h44l8 22H20z','#a8602f')+P('M28 38h44l-3 9H31z','#e8b13a')+P('M37 90l13-15 13 15z','#5b2f16')+[34,45,56,67].map(x=>C(x,42,2,'#c9252d',N)).join(''),
 rug:P('M12 26l64-12 14 60-64 14z','#c9252d')+P('M21 32l49-9 11 46-49 10z','#f3d29a')+P('M28 37l37-7 8 34-37 7z','#14639b')+P('M50 36l13 13-11 16-14-13z','#ffc53d')+P('M50 44l6 6-5 7-6-6z','#c9252d')+P('M12 26l-5 2M15 38l-6 2M18 50l-6 2M21 62l-6 2M24 76l-6 2M80 24l6-2M83 38l6-2M86 52l6-2M89 66l5-1'),
 chair:P('M28 8h7v82h-8zM66 8h7l1 82h-8z','#8a4f2a')+R(31,14,38,8,'#b56f3b',2)+R(31,28,38,8,'#b56f3b',2)+P('M20 50h60l5 12H15z','#d09a55')+P('M15 62h70v5H15z','#8a4f2a')+P('M17 67h7v23h-7zM76 67h7v23h-7z','#a8602f'),
 watch:P('M50 26Q46 4 70 6t20 22','none','stroke="#2b1a12" stroke-width="7"')+P('M50 26Q46 4 70 6t20 22','none','stroke="#e8b13a" stroke-width="3" stroke-dasharray="5 3"')+R(44,18,12,11,'#c98a22',3)+C(50,60,32,'#e8b13a')+C(50,60,24,'#fff8e6')+P('M50 41v4M50 75v4M31 60h4M65 60h4M50 60V47M50 60l9 5')+C(50,60,2.5,'#c9252d',N),
 box:P('M12 44q0-26 38-26t38 26z','#a8602f')+R(12,44,76,42,'#8a4f2a',3)+P('M22 24v62M78 24v62','none','stroke="#2b1a12" stroke-width="11"')+P('M22 25v60M78 25v60','none','stroke="#d5a037" stroke-width="5"')+P('M12 44h76')+R(40,38,20,22,'#e8b13a',4)+C(50,47,3,'#2b1a12',N)+P('M50 48v6')
};



/* ---------- الستايل: كاريكاتير نظيف ---------- */
const cache={};
/* كل صورة تنرسم SVG مرة، وبعدها تتحوّل صورة عادية جاهزة عشان الشاشة تفتح بدون لاق. bakes: كم باقي */
let bakes=0,bn=0;const bl=[0,1,2,3].map(()=>Promise.resolve());
const bakeNow=()=>Promise.all(bl);
function bake(key,u,w,h){bakes++;const q0=self.BUSY?0:bn++%4;bl[q0]=bl[q0].then(()=>new Promise(ok=>{if(cache[key]!=u)return ok();const m=new Image,end=()=>ok();m.onerror=end;
 m.onload=()=>{const q=Math.min(w>500?2.3:2.6*Math.max(1,w==100&&self.SZB?.(key)||1),Math.max(1,(self.STK||1)*(self.devicePixelRatio||1)*(w<=100?1.5:1))),c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(h*q);const x=c.getContext('2d');if(!x)return end();x.drawImage(m,0,0,c.width,c.height);
  c.toBlob(b=>{if(!b||cache[key]!=u)return end();const v=URL.createObjectURL(b),n=new Image;n.onload=()=>{if(cache[key]==u){cache[key]=v;setTimeout(()=>URL.revokeObjectURL(u),4000)}end()};n.onerror=end;n.src=v},'image/webp',.93)};m.src=u})).then(()=>{bakes--;return new Promise(r=>setTimeout(r,self.BUSY?40:0))})}
// الخلفيات الثقيلة مرسومة وجاهزة في مجلد bg (تتجهّز بـ tools/bake.js). لو ما وصلت الصورة نرسمها هنا
function ready(key,w,h,make,res){const v=cache[key]=`bg/${BGS[key]}.webp`;if(self.NOBAKE)return;bakes++;const q=bn++%4;bl[q]=bl[q].then(()=>new Promise(ok=>{const n=new Image;n.onload=()=>ok();
 n.onerror=()=>{if(cache[key]==v){delete BGS[key];delete cache[key];const d=document.createElement('div');d.innerHTML=img(key,w,h,make,'',res);for(const e of document.querySelectorAll(`img[src="${v}"]`))e.src=cache[key]}ok()};n.src=v})).then(()=>{bakes--})}
// res: دقة الصورة مقارنة بمقاسها
function img(key,w,h,make,cls='',res=2,st=''){
 if(!cache[key]&&self.BGS?.[key])ready(key,w,h,make,res);
 if(!cache[key]){const u=cache[key]=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${Math.round(w*res)}" height="${Math.round(h*res)}" preserveAspectRatio="xMidYMax slice">${make()}</svg>`],{type:'image/svg+xml'}));if(!self.NOBAKE)bake(key,u,w,h)}
 return `<img class="${cls}" src="${cache[key]}" width="${w}" height="${h}" alt="" decoding="sync" draggable="false" ${st?`style="${st}"`:''}>`}
const L=(d,w=2,c='#2b1a12',o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const W4='stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';const W2='stroke="#2b1a12" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const SHAPE={long:[50,42,38,24,216],wide:[60,52,62,46,206],egg:[52,50,46,28,210],pear:[62,42,58,50,210],thin:[46,38,33,20,220],square:[52,50,51,58,208],round:[54,55,57,34,202],tri:[50,57,44,12,212],kid:[62,54,57,32,200]};
// الخشم: [عرض العظمة، عرض الأرنبة، آخره، كبر الطرف، حدبة]
const NOSE={btn:[4,11,153,6,0],slim:[3.5,10,158,5.5,0],hook:[5,12,164,6.5,4],drop:[4,14,162,8,0],wide:[6,17,158,8,0],flat:[7,16,155,7,0],ball:[4,13,158,9,0],up:[4,12,153,6,-2]};
// الحواجب: [السماكة، القوس]
const BROW={norm:[6,5],thin:[2.8,6],thick:[9.5,4],uni:[7.5,3],arch:[5,11],flat:[6.5,0],slit:[6.5,5]};
// الياقة والأزارير
const collar=(cl,y)=>{const k=mixc(cl,'#2b1a12',.55);return P('M96 214L120 234L144 214L150 222L128 246L120 236L112 246L90 222z',mixc(cl,'#ffffff',.25),`stroke="${k}" stroke-width="2" stroke-linejoin="round"`)+L(`M114 242V${y}M126 242V${y}`,1.5,k,.55)+[254,272,290].filter(v=>v<y).map(v=>C(120,v,2.4,mixc(cl,'#fff',.5),`stroke="${k}" stroke-width="1.2"`)).join('')};
/* الجاكيتات: vest صديري ، leather جلد ، denim جينز ، bisht بشت ، farwa فروة ، blazer بليزر. wd=0 يعني صورة نصفية */
function coat(l,vy,wd,end){const k=l.jk,c=l.vest||'#3a3230',bust=!wd,d=mixc(c,'#1a0d08',.5),hi=mixc(c,'#ffffff',.22),W=`stroke="${mixc(c,'#1a0d08',.72)}" stroke-width="${bust?2:3.2}" stroke-linejoin="round"`,long=/bisht|farwa/.test(k),y=bust?292:long&&end>430?end-14:vy,
  X=bust?[14,226]:[121-wd,119+wd],sh=bust?['Q14 244 54 224','Q226 244 186 224']:['L30 300Q32 232 54 224','L210 300Q208 232 186 224'],iL=`M54 224L94 214Q${long?90:98} 260 ${long?92:102} ${y}`,iR=`M186 224L146 214Q${long?150:142} 260 ${long?148:138} ${y}`;
  let s=P(`${iL}H${X[0]}${sh[0]}z${iR}H${X[1]}${sh[1]}z`,c,W)+P(`${iR}H${X[1]}${sh[1]}z`,'#1a0805','opacity=".16"')+L(`M58 250Q66 276 60 ${Math.min(y-8,320)}M182 250Q174 276 180 ${Math.min(y-8,320)}`,2,d,.55);
  const ed=(w,q,o=1)=>L(`M94 214Q${long?90:98} 260 ${long?92:102} ${y}M146 214Q${long?150:142} 260 ${long?148:138} ${y}`,w,q,o);
  if(k=='vest')s+=ed(2,hi,.6)+[250,272].map(v=>C(103,v,2.6,'#d9b15a',`stroke="${d}" stroke-width="1"`)).join('')+L('M70 268h18M152 268h18',2.2,d);
  if(k=='leather')s+=P('M92 214L74 232L92 262L102 244zM148 214L166 232L148 262L138 244z',hi,W)+ed(3.4,'#c9ced1')+ed(1,'#555',.8)+L('M62 284l22 8M178 284l-22 8',2.4,'#c9ced1')+L('M48 240Q56 232 70 234',3,'#fff',.25);
  if(k=='denim')s+=P('M93 213L72 226L90 244L104 230zM147 213L168 226L150 244L136 230z',hi,W)+ed(1.5,'#e0a84e',.9).replace('/>',' stroke-dasharray="4 3"/>')+P('M62 256h24v20l-12 6-12-6zM154 256h24v20l-12 6-12-6z',mixc(c,'#ffffff',.08),W)+L('M62 262h24M154 262h24',1.4,'#e0a84e')+[252,274,290].filter(v=>v<y).map(v=>C(106,v,2.4,'#d9a85a',`stroke="${d}" stroke-width="1"`)).join('');
  if(k=='blazer')s+=P('M93 213L76 236L86 242L82 250L103 292L106 262zM147 213L164 236L154 242L158 250L137 292L134 262z',mixc(c,'#ffffff',.1),W)+P('M152 262h18l-2 5h-15z','#f6efe0',N);
  if(k=='bisht')s+=ed(9,'#c8962e')+ed(3,'#ffe08a')+ed(1.2,'#8a5f14',.8).replace('/>',' stroke-dasharray="3 4"/>')+L('M54 224Q74 216 94 214M186 224Q166 216 146 214',4,'#d9a83a');
  if(k=='farwa'){const fr=Array.from({length:bust?9:Math.round((y-214)/9)},(_,i)=>{const v=216+i*9.4,t=Math.min(1,(v-214)/60);return [94-t*3,146+t*3].map(x=>C(x,v,8.5,i%2?'#efe2c8':'#dccaa6','stroke="#8a744e" stroke-width="1"')).join('')}).join('');s+=fr+P('M62 222Q90 200 120 226Q150 200 178 222Q150 236 120 238Q90 236 62 222z','#efe2c8','stroke="#8a744e" stroke-width="2"')+L('M74 222l5-7M88 218l3-8M104 222l2-8M136 222l-2-8M152 218l-3-8M166 222l-5-7',2,'#b59d6e')}
  return s}
// الأذن: عرض، طول، ميلان، شكل
const EAR={norm:[1,1,0],small:[.72,.74,0],big:[1.35,1.38,0],out:[1.6,1.15,14],long:[1,1.5,0],point:[1.05,1.05,0,1],round:[1.15,1.05,0,2]};
function faceIn(l,mood=0,B){
 const [T,wb,wc,wj,C0]=SHAPE[l.shape||'egg'],nz=(NOSE[l.nose]||NOSE.slim)[2]+(l.kid?0:3),ny=nz+(l.kid?13:15),Cn=Math.min(C0,ny+(l.shape=='long'?31:l.shape=='tri'?28:27)),a=x=>120-x,b=x=>120+x,sk=l.skin,dk=mixc(sk,'#4a1f10',.42),li=mixc(sk,'#fff0cf',.35),ol=mixc(sk,'#1a0805',.72),W2='stroke="#2b1a12" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',WS=`stroke="${ol}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`,W4='stroke="#2b1a12" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"',rr=seed((l.skin||'').length+T*7+wj),hk=B&&!l.kid?.88:1;
 const head=`M120 ${T}C${a(wb*.9)} ${T} ${a(wb+5)} ${T+30} ${a(wb)} 114C${a(wb)} 132 ${a(wc)} 138 ${a(wc)} 156C${a(wc)} 182 ${a(wj+8)} ${Cn} 120 ${Cn}C${b(wj+8)} ${Cn} ${b(wc)} 182 ${b(wc)} 156C${b(wc)} 138 ${b(wb)} 132 ${b(wb)} 114C${b(wb+5)} ${T+30} ${b(wb*.9)} ${T} 120 ${T}z`;
 const cl=l.cloth||'#f4efe2',h=l.head,hd=l.headc||'#f6f1e4',scarf=h=='shemagh'||h=='ghutra',sc=h=='shemagh'?'url(#chk)':hd;
 let d=`<defs><radialGradient id="sk" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="${li}"/><stop offset=".5" stop-color="${sk}"/><stop offset="1" stop-color="${mixc(sk,dk,.75)}"/></radialGradient><radialGradient id="ns" cx=".4" cy=".6" r=".6"><stop offset="0" stop-color="${mixc(li,'#ff9d86',l.red||.18)}"/><stop offset="1" stop-color="${mixc(sk,'#b23f2c',l.red||.16)}"/></radialGradient><linearGradient id="bd" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${mixc(cl,'#ffffff',.18)}"/><stop offset="1" stop-color="${mixc(cl,'#2b1a12',.38)}"/></linearGradient><pattern id="chk" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><path fill="#f1e7d6" d="M0 0h8v8H0z"/><path fill="#b3262a" d="M0 0h4v4H0zM4 4h4v4H4z"/></pattern><clipPath id="hc"><path d="${head}"/></clipPath><radialGradient id="ir"><stop offset=".25" stop-color="#1a0d08"/><stop offset=".4" stop-color="${l.iris||"#4a2b17"}"/><stop offset=".85" stop-color="${mixc(l.iris||"#4a2b17","#d9a066",.3)}"/><stop offset="1" stop-color="#1f100a"/></radialGradient></defs>`;
 let s=`<g transform="translate(${120*(1-hk)} ${216*(1-hk)}) scale(${hk})">`;
 if(scarf)s+=P(`M${a(wb+12)} 90Q${a(wb+34)} 170 ${a(wb+40)} 250L${b(wb+40)} 250Q${b(wb+34)} 170 ${b(wb+12)} 90z`,sc,W2)+P(`M${a(wb+12)} 90Q${a(wb+34)} 170 ${a(wb+40)} 250L${b(wb+40)} 250Q${b(wb+34)} 170 ${b(wb+12)} 90z`,'#2b1a12','opacity=".28"');
 // شعر البنت من ورا
 const fh=l.hair||l.brow,fh2=mixc(fh,'#1a0d08',.35);
 if(h=='long'||l.lh=='capg')s+=P(`M${a(wb+6)} 96Q${a(wb+30)} 150 ${a(wb+20)} 210Q${a(wb+16)} 250 ${a(wb-4)} 262H${b(wb-4)}Q${b(wb+16)} 250 ${b(wb+20)} 210Q${b(wb+30)} 150 ${b(wb+6)} 96z`,fh2,W2);
 if(h=='bob')s+=P(`M${a(wb+8)} 92Q${a(wb+24)} 140 ${a(wb+14)} 190Q${a(wb-6)} 200 ${a(wb-16)} 186H${b(wb-16)}Q${b(wb-6)} 200 ${b(wb+14)} 190Q${b(wb+24)} 140 ${b(wb+8)} 92z`,fh2,W2);
 if(h=='pony')s+=P(`M${b(wb-14)} ${T+4}Q${b(wb+40)} ${T-16} ${b(wb+38)} 92Q${b(wb+40)} 150 ${b(wb+12)} 190Q${b(wb+16)} 130 ${b(wb-2)} 92z`,fh2,W2)+L(`M${b(wb+6)} ${T+12}Q${b(wb+32)} 80 ${b(wb+22)} 160`,2,mixc(fh,'#ffffff',.3),.7)+C(b(wb-4),T+10,7,'#d9798c',W2);
 if(h=='wild')s+=P(`M${a(wb-6)} 150Q${a(wb+44)} 150 ${a(wb+22)} 124Q${a(wb+52)} 104 ${a(wb+18)} 88Q${a(wb+32)} 58 ${a(wb-10)} 60Q92 26 118 46Q150 22 ${b(wb-12)} 58Q${b(wb+36)} 54 ${b(wb+18)} 88Q${b(wb+54)} 108 ${b(wb+20)} 126Q${b(wb+42)} 152 ${b(wb-6)} 150z`,l.hair,W2);
 s+='</g>';
 // الجسم
 if(B){const{end,wd,vy}=B;s+=P(`M54 224L94 214Q120 236 146 214L186 224Q208 232 210 300${B.p||`L${120+wd} ${end}Q120 ${end+12} ${120-wd} ${end}`}L30 300Q32 232 54 224z`,'url(#bd)',W4);
  s+=l.jk&&l.jk!='no'?coat(l,vy,wd,end):l.vest?coat({...l,jk:'vest'},vy,wd,end):l.pc?L('M104 216Q120 236 136 216',5,mixc(cl,'#2b1a12',.35)):collar(cl,330);
  s+=L('M64 262Q72 284 66 312M178 258Q170 284 176 318M92 300Q100 330 94 360M150 316Q144 340 150 366',2.2,mixc(cl,'#2b1a12',.5),l.vest||l.jk&&l.jk!='no'?0:.5);
  if(B.fold&&!l.pc)s+=L(`M84 ${end-90}Q78 ${end-40} 84 ${end}M160 ${end-110}Q166 ${end-50} 160 ${end}`,2.4,'#2b1a12',.4)}
 else{ s+=P('M6 292Q8 236 54 224L94 214Q120 236 146 214L186 224Q232 236 234 292z','url(#bd)',W2);
 s+=l.jk&&l.jk!='no'?coat(l,292,0,0):l.vest?coat({...l,jk:'vest'},292,0,0):l.pc?L('M104 216Q120 236 136 216',5,mixc(cl,'#2b1a12',.35)):collar(cl,290);
 s+=L('M40 246Q48 266 44 290M200 246Q192 266 196 290M66 240Q70 254 68 268M176 242Q170 252 172 266',2,'#2b1a12',.45);}
 s+=`<g transform="translate(${120*(1-hk)} ${216*(1-hk)}) scale(${hk})">`;
 s+=P(`M99 ${Cn-28}h42v${236-Cn}q-21 16-42 0z`,mixc(sk,dk,.55),WS)+P(`M99 ${Cn-8}Q120 ${Cn+16} 141 ${Cn-8}V${Cn-20}H99z`,'#1a0805','opacity=".28"');
 // الأذان
 if(h!='hijab'&&!scarf)s+=[-1,1].map(q=>{const [ex,ey,er,pt]=EAR[l.ear]||EAR.norm;return `<g transform="translate(${120+q*(wb+5)} 130) scale(${q*ex} ${ey}) rotate(${er})"><path d="${pt==1?'M-6-12Q2-22 20-34 16-8 11 6 6 17 1 18-5 19-7 10z':pt==2?'M-6-12Q0-22 10-19 20-14 18 0 16 15 3 17-4 18-7 10z':'M-6-14Q12-26 15-6 15 12 4 18-4 20-7 10z'}" fill="${mixc(sk,dk,.18)}" ${WS}/><path d="M1-10Q10-13 9-3 8 5 2 6M3-3q4 1 2 6" fill="none" stroke="${dk}" stroke-width="2"/></g>${l.ring?`<g transform="translate(${120+q*(wb+5+4*ex)} ${130+18*ey})">${C(0,2,2.6,l.ring,W2)}<circle cx="0" cy="11" r="6.500" fill="none" stroke="#2b1a12" stroke-width="5"/><circle cx="0" cy="11" r="6.500" fill="none" stroke="${l.ring}" stroke-width="2.600"/></g>`:''}`}).join('');
 s+=P(head,'url(#sk)',WS);
 // ظل الخد وتجاعيد
 s+=`<g clip-path="url(#hc)">${P(`M${b(wb*.45)} ${T}Q${b(wc*.8)} 130 ${b(wc*.45)} 170Q${b(wj*.6)} ${Cn-6} 120 ${Cn+4}H220V${T}z`,dk,'opacity=".24"')}${P(`M${a(wc*.95)} 150Q${a(wc*.62)} 168 ${a(wc*.5)} 192L${a(wc)} 200zM${b(wc*.95)} 150Q${b(wc*.62)} 168 ${b(wc*.5)} 192L${b(wc)} 200z`,dk,'opacity=".16"')}${[101,139].map(x=>`<ellipse cx="${x}" cy="118" rx="19" ry="13" fill="${dk}" opacity=".2"/>`).join('')}<ellipse cx="${a(wc*.68)}" cy="164" rx="15" ry="10" fill="#c9503a" opacity=".13"/><ellipse cx="${b(wc*.68)}" cy="164" rx="15" ry="10" fill="#c9503a" opacity=".16"/>${l.stub?Array.from({length:190},()=>{const x=a(wc)+rr()*wc*2,y=166+rr()*(Cn-164),e=Math.abs(x-120);return y<178&&e<30&&e>0&&y<170||Math.abs(y-ny)<6&&e<20?'':`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l.6 2.6" stroke="${l.hair||'#2b1a12'}" stroke-width="1.1" opacity=".55"/>`}).join(''):''}</g>`;
 if(l.old||l.wr)s+=L('M98 82Q120 75 142 82M102 90Q120 85 138 90',1.8,dk);
 if(l.slim)s+=[-1,1].map(q=>`<ellipse cx="${120+q*wc*.66}" cy="163" rx="14" ry="9" fill="#e8707a" opacity=".26"/>`).join('');
 else s+=L(`M${a(wc-10)} 160Q${a(wc-17)} 172 ${a(wc-13)} 182M${b(wc-10)} 160Q${b(wc-17)} 172 ${b(wc-13)} 182`,1.8,dk);
 // اللحية: شعرات كثيرة فوق لون أساسي
 const hr=(n,x0,x1,y0,y1,c,dx=.12,ln=9)=>Array.from({length:n},()=>{const x=x0+rr()*(x1-x0),y=y0+rr()*(y1-y0);return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${((x-120)*dx*.4).toFixed(1)} ${ln*.5} ${((120-x)*dx).toFixed(1)} ${ln}" fill="none" stroke="${rr()<.5?mixc(c,'#1a0d08',.45):mixc(c,'#ffffff',.28)}" stroke-width="1.2" opacity=".7"/>`}).join('');
 if(l.beard){const q=l.blen??18,bd=`M${a(wb-1)} 126Q${a(wc+2)} 150 ${a(wc+3)} 168Q${a(wc-4)} ${Cn+2} 102 ${Cn+q*.7}Q120 ${Cn+q+7} 138 ${Cn+q*.7}Q${b(wc-4)} ${Cn+2} ${b(wc+3)} 168Q${b(wc+2)} 150 ${b(wb-1)} 126Q${b(wc-9)} 160 ${b(wc*.5)} 171Q120 164 ${a(wc*.5)} 171Q${a(wc-9)} 160 ${a(wb-1)} 126z`;
  s+=P(bd,l.beard,`stroke="${mixc(l.beard,'#1a0d08',.6)}" stroke-width="1.8" stroke-linejoin="round"`)+`<clipPath id="bc"><path d="${bd}"/></clipPath><g clip-path="url(#bc)">${P(`M120 150H${b(wc+20)}V260H132z`,'#1a0805','opacity=".18"')}${hr(110,a(wc),b(wc),160,Cn+q-4,l.beard)}${hr(26,a(wb),a(wb-12),128,165,l.beard,.02)}${hr(26,b(wb-12),b(wb),128,165,l.beard,.02)}</g>`}
 if(l.goat)s+=P(`M104 ${ny+9}Q120 ${ny+3} 136 ${ny+9}Q138 ${Cn+4} 120 ${Cn+12}Q102 ${Cn+4} 104 ${ny+9}z`,l.goat,`stroke="${mixc(l.goat,'#1a0d08',.6)}" stroke-width="1.6"`)+hr(34,106,134,ny+9,Cn,l.goat);
 // الفم والحفرة اللي فوقه
 const lip=l.slim?'#c2505c':l.fem?'#b04a4c':mixc(sk,'#8c3a30',.42),lp2=mixc(lip,'#ffd9c4',.22);
 s+=mood>0?P(`M99 ${ny-4}Q120 ${ny+3} 141 ${ny-4}Q136 ${ny+12} 120 ${ny+12}Q104 ${ny+12} 99 ${ny-4}z`,'#4a1614',WS)+P(`M103 ${ny-2}Q120 ${ny+4} 137 ${ny-2}Q134 ${ny+5} 120 ${ny+5.5}Q106 ${ny+5} 103 ${ny-2}z`,'#f7f0e2',N)+(l.gap?P(`M118 ${ny+1}h4.500v5h-4.500z`,'#4a1614',N):'')+L(`M105 ${ny+13}Q120 ${ny+18} 135 ${ny+13}`,3,lp2)+(l.slim?'':L(`M95 ${ny-8}q-1 4 3 6M145 ${ny-8}q1 4-3 6`,1.8,dk))
  :P(`M102 ${ny+(mood<0?4:0)}Q111 ${ny-6} 120 ${ny-3}Q129 ${ny-6} 138 ${ny+(mood<0?4:0)}Q120 ${ny+(mood<0?-2:3)} 102 ${ny+(mood<0?4:0)}z`,lip,N)+P(`M104 ${ny+(mood<0?3:1)}Q120 ${ny+(mood<0?-1:3)} 136 ${ny+(mood<0?3:1)}Q130 ${ny+9} 120 ${ny+9}Q110 ${ny+9} 104 ${ny+(mood<0?3:1)}z`,lp2,N)+L(`M101 ${ny+(mood<0?5:0)}Q120 ${ny+(mood<0?-3:3)} 139 ${ny+(mood<0?5:0)}`,2.2,ol)+L(`M112 ${ny+13}q8 3 16 0`,1.6,dk,.6);
 if(l.mus||l.mus3){const mc=l.mus||l.mus3,t=l.mus2?'M120 171Q106 165 88 178Q76 187 66 179Q68 193 86 192Q106 191 120 182Q134 191 154 192Q172 193 174 179Q164 187 152 178Q134 165 120 171z':l.mus3?'M120 173Q108 170 96 181Q108 181 120 178Q132 181 144 181Q132 170 120 173z':'M120 170Q102 165 90 186Q104 188 120 181Q136 188 150 186Q138 165 120 170z';
  s+=`<g transform="translate(0 ${ny-187})">`+P(t,mc,`stroke="${mixc(mc,'#1a0d08',.6)}" stroke-width="1.6" stroke-linejoin="round"`)+`<clipPath id="mc"><path d="${t}"/></clipPath><g clip-path="url(#mc)">${hr(46,70,170,166,186,mc,-.14,8)}</g></g>`}
 // العيون
 const E=l.eye??Math.max(4.6,Math.min(9.6,10.4-(l.lid??.35)*10.5)),eh=E*(mood>0?.82:mood<0?.86:1);
 [[101,'e1',-1],[139,'e2',1]].forEach(([x,id,q])=>{const w=15,ox=x+q*w,oy=mood<0?121:122.5,ix=x-q*w,iy=mood<0?127:125.5,top=`M${ox} ${oy}Q${x+q*3} ${124-eh*2.05} ${ix} ${iy}`,bot=`Q${x+q*2} ${124+eh*1.45} ${ox} ${oy}`,ir=Math.max(5.6,Math.min(7.4,eh*.98)),px=x+(l.look||0)*.7;
  s+=`<clipPath id="${id}"><path d="${top}${bot}z"/></clipPath><path d="${top}${bot}z" fill="#f6efe4"/><g clip-path="url(#${id})"><circle cx="${px}" cy="123.5" r="${ir}" fill="url(#ir)"/><circle cx="${px-2}" cy="121" r="1.7" fill="#fff"/><path d="${top}L${ix} ${iy-20}H${ox}z" fill="#1a0805" opacity=".0"/>${L(`M${ox} ${oy+2}Q${x+q*3} ${126.5-eh*2.05} ${ix} ${iy+2}`,3,'#1a0805',.22)}</g>`
   +L(top,l.fem?3.4:2.8,'#1f0f0a')+L(`M${ox-q*2} ${oy+1}Q${x+q*2} ${124+eh*1.45} ${ix+q*3} ${iy}`,1.3,ol,.7)+L(`M${ox+q*1} ${oy-5}Q${x+q*3} ${118-eh*2} ${ix+q*2} ${iy-6}`,1.6,dk,.75)
   +(l.old||l.wr?L(`M${ix+q*4} ${134+eh*.4}Q${x+q*2} ${140+eh*.5} ${ox-q*3} ${133+eh*.3}M${ox+q*4} 120l${q*7}-3M${ox+q*4} 124l${q*7} 1`,1.5,dk,.75):L(`M${ix+q*5} ${134+eh*.3}Q${x} ${137+eh*.5} ${x+q*6} ${135+eh*.3}`,1.3,dk,.45))
   +(l.fem?L(`M${ox} ${oy}l${q*5}-4M${ox-q*3} ${oy-3}l${q*4}-5`,2,'#1f0f0a'):'');
  const [th0,ar]=BROW[l.bt]||(l.fem?[3,8]:BROW.norm),th=l.slim?th0*.62:l.old&&!l.bt?th0+1.5:l.fem&&!l.bt?2.6:th0,by=(mood<0?109:mood>0?103:106)-eh*.35,bi=x-q*15,bo=x+q*20,bp=`M${bi} ${by+th*.45}Q${x+q*3} ${by-ar*1.9-th*.5} ${bo} ${by+2}Q${x+q*4} ${by-ar*1.3+th*.8} ${bi+q*1} ${by+th}z`,rt=mood<0?-q*13:mood>0?q*3:l.sad?q*11:0;
  s+=`<g transform="rotate(${rt} ${x} ${by})"><path d="${bp}" fill="${l.brow}" stroke="${l.brow}" stroke-width="1.6" stroke-linejoin="round"/>${Array.from({length:th>4?13:6},(_,i)=>{const u=(i+.5)/(th>4?13:6),xx=bi+(bo-bi)*u,yy=by+th*.6-ar*3.1*u*(1-u);return `<path d="M${xx.toFixed(1)} ${yy.toFixed(1)}l${q*3.5}-${(th*.75*(1-u*.6)+1.5).toFixed(1)}" stroke="${mixc(l.brow,i%2?'#1a0d08':'#ffffff',.25)}" stroke-width="1.2"/>`}).join('')}${l.bt=='slit'?`<path d="M${x+q*10} ${by-ar*1.3-7}l${q*3} 14" stroke="${sk}" stroke-width="3"/>`:''}</g>`});
 if(l.bt=='uni'){const y=(mood<0?109:mood>0?103:106)-eh*.35;s+=P(`M104 ${y+2}Q120 ${y+6} 136 ${y+2}V${y+9}Q120 ${y+11} 104 ${y+9}z`,l.brow,N)+Array.from({length:12},(_,i)=>`<path d="M${105+i*2.7} ${y+10}l${i<6?-1.5:1.5}-8" stroke="${mixc(l.brow,i%2?'#1a0d08':'#ffffff',.25)}" stroke-width="1.2"/>`).join('')}
 if(mood<0)s+=L('M116 106q-2 6 1 10M124 106q2 6-1 10',1.8,dk);
 // الخشم: ظل ونور بدل الخط
 const [nb,nw,,tp,hm]=NOSE[l.nose]||NOSE.slim,nt=nz;
 s+=P(`M${120+nb} 114Q${121+nb+hm} 134 ${120+nw*.8} ${nt-8}Q${121+nw} ${nt} ${120+nw*.5} ${nt+2}Q126 ${nt-4} 122 ${nt-14}L121 114z`,dk,'opacity=".34"')+L(`M118 116Q${118-hm*.5} 138 118 ${nt-11}`,nb*1.1,'#fff',.16)
  +`<ellipse cx="120" cy="${nt-tp*.8}" rx="${tp}" ry="${tp*.85}" fill="url(#ns)" opacity=".85"/>`+(hm>0?L(`M${120+nb+2} 130q4 5 2 11`,1.8,dk):'')
  +L(`M${120-nw*.62} ${nt-9}Q${119-nw} ${nt-5} ${120-nw} ${nt-2}Q${120-nw*.9} ${nt+3} ${120-nw*.5} ${nt+.5}M${120+nw*.62} ${nt-9}Q${121+nw} ${nt-5} ${120+nw} ${nt-2}Q${120+nw*.9} ${nt+3} ${120+nw*.5} ${nt+.5}`,1.9,mixc(dk,ol,.5))+L(`M${120-nw*.5} ${nt+.5}Q${120-nw*.2} ${nt} 120 ${nt+3.5}Q${120+nw*.2} ${nt} ${120+nw*.5} ${nt+.5}`,1.9,mixc(dk,ol,.5))
  +[-1,1].map(q=>`<ellipse cx="${120+q*nw*.45}" cy="${nt-.5}" rx="${(nw*.2+.8).toFixed(1)}" ry="1.8" fill="#2a0f0a" opacity=".8"/>`).join('')+`<ellipse cx="117.5" cy="${nt-tp-1}" rx="2.6" ry="2.2" fill="#fff" opacity=".42"/>`;
 if(l.wart)s+=C(b(wc*.62),ny-14,3.4,mixc(sk,'#5b2417',.5),W2);
 if(l.glass)s+=[101,139].map(x=>l.glass==2?`<path d="M${x-18} 113H${x+18}Q${x+18} 137 ${x} 138 ${x-18} 137 ${x-18} 113z" fill="#17171c" fill-opacity=".92" stroke="#0e0c0e" stroke-width="2.5"/><path d="M${x-11} 117l-3 10M${x-5} 117l-4 13" stroke="#fff" stroke-width="2" opacity=".3"/>`:`<rect x="${x-18}" y="111" width="36" height="27" rx="11" fill="#cfe9ee" fill-opacity=".16" stroke="#2a1c17" stroke-width="2.8"/><path d="M${x-10} 117l-4 7" stroke="#fff" stroke-width="2" opacity=".6"/>`).join('')+L(`M119 ${l.glass==2?116:121}q1-2 2 0M83 119L${a(wb+2)} 116M157 119L${b(wb+2)} 116`,3,'#2a1c17');
 // الراس
 if(scarf){s+=P(`M${a(wb+9)} 106Q${a(wb+34)} 176 ${a(wb+38)} 262L${a(wb+2)} 278Q${a(wb+6)} 190 ${a(wb-3)} 108z`,sc,W2)+P(`M${b(wb+9)} 106Q${b(wb+34)} 176 ${b(wb+38)} 262L${b(wb+2)} 278Q${b(wb+6)} 190 ${b(wb-3)} 108z`,sc,W2)+P(`M${b(wb+9)} 106Q${b(wb+34)} 176 ${b(wb+38)} 262L${b(wb+16)} 270Q${b(wb+16)} 180 ${b(wb)} 108z`,'#2b1a12','opacity=".25"')+P(`M${a(wb+11)} 112Q${a(wb+20)} ${T-22} 120 ${T-24}Q${b(wb+20)} ${T-22} ${b(wb+11)} 112Q${b(wb-6)} 78 120 82Q${a(wb-6)} 78 ${a(wb+11)} 112z`,sc,W2)+L(`M${a(wb+18)} 150Q${a(wb+18)} 210 ${a(wb+22)} 262M${b(wb+20)} 150Q${b(wb+20)} 210 ${b(wb+26)} 260M104 ${T-16}Q92 ${T} 88 74M140 ${T-14}Q150 ${T} 154 78`,2.4,'#2b1a12',.42);
  if(!l.noagal)s+=[0,10].map(y=>L(`M${a(wb+12)} ${84+y}Q${a(wb-4)} ${T+2+y} 120 ${T+2+y}Q${b(wb-4)} ${T+2+y} ${b(wb+12)} ${84+y}`,10)+L(`M${a(wb+8)} ${80+y}Q${a(wb-6)} ${T+1+y} 118 ${T+y}`,2,'#7a675a',.8)).join('')}
 if(h=='hijab')s+=`<path fill-rule="evenodd" d="M120 ${T-20}C${a(wb+30)} ${T-20} ${a(wb+30)} 110 ${a(wc+20)} 170Q${a(wc+40)} 240 ${a(wc+44)} 268Q120 292 ${b(wc+44)} 268Q${b(wc+40)} 240 ${b(wc+20)} 170C${b(wb+30)} 110 ${b(wb+30)} ${T-20} 120 ${T-20}zM120 84C${a(wb)} 84 ${a(wb+2)} 120 ${a(wc-3)} 156Q${a(wj+4)} ${Cn+1} 120 ${Cn+3}Q${b(wj+4)} ${Cn+1} ${b(wc-3)} 156C${b(wb+2)} 120 ${b(wb)} 84 120 84z" fill="${hd}" ${W2}/>`+L(`M${a(wc+4)} 190Q100 236 ${b(wc+22)} 226M${a(wc+20)} 214Q100 258 ${b(wc+30)} 250M92 ${T-8}Q${a(wb+8)} 80 ${a(wb+8)} 130`,2.6,mixc(hd,'#ffffff',.4),.8);
 if((h=='cap'||h=='taq')&&!l.old)s+=[-1,1].map(q=>P(`M${120+q*(wb+1)} 84L${120+q*(wb+1)} 122L${120+q*(wb-6)} 112L${120+q*(wb-9)} 84z`,mixc(l.hair||l.brow,sk,.15),N)).join('');
 if(h=='cap')s+=P(`M${a(wb+4)} 88Q${a(wb+4)} ${T-24} 122 ${T-24}Q${b(wb+4)} ${T-24} ${b(wb+4)} 88Q120 74 ${a(wb+4)} 88z`,hd,W2)+P(`M${a(wb+6)} 90Q120 66 ${b(wb+4)} 86Q${b(wb+40)} 84 ${b(wb+44)} 98Q${b(wb)} 104 ${b(wb-4)} 98Q120 84 ${a(wb+6)} 90z`,mixc(hd,'#2b1a12',.35),W2)+L(`M122 ${T-24}Q104 40 104 80M122 ${T-24}Q146 44 146 78`,2,'#2b1a12',.6)+C(122,T-24,4,hd,W2);
 if(h=='taq'){s+=P(`M${a(wb+3)} 92Q${a(wb)} ${T-10} 120 ${T-12}Q${b(wb)} ${T-10} ${b(wb+3)} 92Q120 78 ${a(wb+3)} 92z`,hd,W2);for(let y=0;y<3;y++)for(let i=-4;i<5;i++)s+=L(`M${120+i*(wb/5)} ${T+2+y*11+Math.abs(i)}l3 4`,2,'#2b1a12',.4)}
 if(h=='curl'){const o=[];for(let i=0;i<46;i++){const t=Math.PI*(1.02+i%23/22*.96),R=i<23?1.04:.74;o.push([120+Math.cos(t)*(wb+6)*R+rr()*6-3,T+46+Math.sin(t)*54*(i<23?1.02:.78)+rr()*6-3,9+rr()*3.5])}s+=o.map(([x,y,q])=>C(x,y,q+1.8,mixc(l.hair,'#1a0d08',.6),N)).join('')+P(`M${a(wb-4)} 92Q${a(wb-6)} ${T-4} 120 ${T-6}Q${b(wb-6)} ${T-4} ${b(wb-4)} 92Q120 70 ${a(wb-4)} 92z`,l.hair,N)+o.map(([x,y,q])=>C(x,y,q,l.hair,N)+L(`M${x-q*.5} ${y}a${q*.5} ${q*.5} 0 1 1 ${q*.6} ${q*.4}`,1.6,mixc(l.hair,'#ffffff',.3),.7)+L(`M${x-q*.2} ${y+q*.7}a${q*.7} ${q*.7} 0 0 0 ${q*.8}-${q*.6}`,1.5,mixc(l.hair,'#1a0d08',.5),.7)).join('')}
 // غرّة البنت: مفرق على الجنب وخصل نازلة على الأطراف
 if(/^(long|pony|bob)$/.test(h)){const lo=h=='long'?252:h=='bob'?186:0,sd=(q,X)=>lo?P(`M${X(wb-6)} 84Q${X(wb+18)} 110 ${X(wb+14)} ${lo-46}Q${X(wb+12)} ${lo-10} ${X(wb-4)} ${lo}Q${X(wb-10)} ${lo-40} ${X(wb-4)} 150Q${X(wb-2)} 116 ${X(wb-16)} 92z`,fh,W2)+L(`M${X(wb+6)} 110Q${X(wb+10)} 150 ${X(wb+4)} ${lo-24}`,2,mixc(fh,'#ffffff',.3),.6):'';
  s+=sd(-1,a)+sd(1,b)+P(`M${a(wb+6)} 118Q${a(wb+14)} ${T-14} 118 ${T-16}Q${b(wb+14)} ${T-16} ${b(wb+6)} 118Q${b(wb-4)} 92 ${b(18)} 74Q${a(8)} 96 ${a(wb-6)} 98Q${a(wb-2)} 106 ${a(wb+6)} 118z`,fh,W2)+Array.from({length:12},(_,i)=>L(`M${138-i*1.2} ${73+i*.5}Q${118-i*4} ${80+i*.6} ${a(wb*(.18+i*.065))} ${93+i*.6}`,1.3,mixc(fh,i%2?'#ffffff':'#1a0d08',i%2?.25:.5),.55)).join('')+L(`M${a(wb-14)} ${T+14}Q104 ${T-4} 130 ${T-3}`,3.4,'#fff',.2)}
 if(l.lh=='capg')s+=[-1,1].map(q=>P(`M${120+q*(wb-6)} 92Q${120+q*(wb+18)} 120 ${120+q*(wb+14)} 206Q${120+q*(wb+10)} 242 ${120+q*(wb-4)} 250Q${120+q*(wb-10)} 190 ${120+q*(wb-4)} 140z`,fh,W2)).join('');
 if(l.niq)s+=P(`M${a(wb-3)} 138Q120 128 ${b(wb-3)} 138Q${b(wb+6)} 190 ${b(wb+4)} 236Q120 262 ${a(wb+4)} 236Q${a(wb+6)} 190 ${a(wb-3)} 138z`,mixc(hd,'#1a0d08',.12),W2)+L(`M${a(wb-14)} 150Q${a(wb-10)} 200 ${a(wb-14)} 234M${b(wb-14)} 150Q${b(wb-10)} 200 ${b(wb-14)} 234M120 142V240`,2.2,mixc(hd,'#ffffff',.3),.45);
 // متلثم بشماغه: طرف الشماغ ملفوف على الخشم والفم ومدخّل بالجنب، وطرفه نازل على كتفه
 if(l.lith){const q=wb+9,f=mixc('#a3222a','#2b1a12',.55);s+=P(`M${a(q)} 128Q${a(wb-12)} 146 120 139Q${b(wb-14)} 131 ${b(q)} 112L${b(q+3)} 176Q${b(wb-4)} 214 126 ${Math.max(222,wb+160)}Q${a(wb-14)} 222 ${a(q+2)} 190z`,sc,W2)
  +P(`M${a(q)} 168Q${a(8)} 184 ${b(q+2)} 138L${b(q+3)} 176Q${b(wb-4)} 214 126 222Q${a(wb-14)} 222 ${a(q+2)} 190z`,'#2b1a12','opacity=".13"')
  +L(`M${a(q-2)} 166Q${a(6)} 184 ${b(q)} 136`,2.6,f,.85)+L(`M${a(q-3)} 148Q${a(10)} 164 ${b(q-4)} 124M${a(q-6)} 190Q${a(6)} 206 ${b(q-2)} 162M${a(wb-22)} 208Q124 212 ${b(wb-8)} 186`,2,f,.5)+L(`M${a(wb-16)} 149Q118 145 ${b(wb-18)} 133`,2.4,'#ffffff',.55)
  +P(`M${b(q-12)} 126Q${b(q+6)} 112 ${b(q+9)} 128L${b(q+12)} 226Q${b(q+2)} 238 ${b(q-12)} 232Q${b(q-6)} 176 ${b(q-12)} 126z`,sc,W2)+L(`M${b(q)} 134Q${b(q+4)} 180 ${b(q)} 226`,1.8,f,.5)}
 if(h=='slick')s+=P(`M${a(wb+2)} 108Q${a(wb+12)} ${T-14} 112 ${T-16}Q${b(wb+14)} ${T-22} ${b(wb+4)} 108Q${b(wb-4)} 82 146 80Q112 88 92 78Q${a(wb-4)} 86 ${a(wb+2)} 108z`,l.hair,W2)+L(`M100 ${T-6}Q118 60 148 72M88 ${T+4}Q106 66 128 76`,2.4,mixc(l.hair,'#ffffff',.4),.8);
 if(h=='slick')s+=Array.from({length:22},(_,i)=>{const x=a(wb-2)+i*(wb*2-6)/21;return L(`M${x.toFixed(1)} ${78+Math.abs(i-10)*1.6}Q${(x+8).toFixed(1)} ${T+2+Math.abs(i-11)*1.3} ${(x+22).toFixed(1)} ${T-4+Math.abs(i-9)*2}`,1.3,mixc(l.hair,i%2?'#ffffff':'#1a0d08',i%2?.22:.5),.55)}).join('');
 if(h=='bald'||h=='buzz'){const bz=`M${a(wb+1)} 108Q${a(wb+5)} ${T-3} 120 ${T-3}Q${b(wb+5)} ${T-3} ${b(wb+1)} 108Q${b(wb-8)} 84 ${b(wb-16)} 80Q120 70 ${a(wb-16)} 80Q${a(wb-8)} 84 ${a(wb+1)} 108z`,hc2=l.hair||l.brow;s+=h=='buzz'?P(bz,mixc(hc2,sk,.22),N)+`<clipPath id="zc"><path d="${bz}"/></clipPath><g clip-path="url(#zc)">${hr(170,a(wb+3),b(wb+3),T-5,106,hc2,.03,3.5)}</g>`:P(`M${a(wb+1)} 118Q${a(wb+3)} 92 ${a(wb-4)} 84L${a(wb-10)} 92Q${a(wb-6)} 104 ${a(wb-1)} 118zM${b(wb+1)} 118Q${b(wb+3)} 92 ${b(wb-4)} 84L${b(wb-10)} 92Q${b(wb-6)} 104 ${b(wb-1)} 118z`,mixc(hc2,sk,.4),N)+`<ellipse cx="102" cy="${T+15}" rx="17" ry="8" fill="#fff" opacity=".26" transform="rotate(-20 102 ${T+15})"/>`}
 s+='</g>';
 return d+`<g>${s}</g>`}
// شخص كامل. pose: stand / walk (ph من 0 إلى 1) / sit متربع / lean متكي / crate على صندوق
const limb=(d,w,c)=>L(d,w+6.5)+L(d,w,mixc(c,'#1a0805',.2))+`<g transform="translate(${-w*.07} ${-w*.05})">${L(d,w*.72,c)}</g><g transform="translate(${-w*.16} ${-w*.1})">${L(d,w*.24,'#fff',.13)}</g>`;
const hand=(x,y,c,d=1)=>`<g transform="translate(${x} ${y}) scale(${d} 1)">${P('M-13-8Q-16 6-12 16Q-9 24-4 23Q0 27 4 23Q9 24 10 17Q14 14 13-8z',c,`stroke="${mixc(c,'#1a0805',.72)}" stroke-width="3" stroke-linejoin="round"`)}${L('M-4 10V21M4 10V21',2,mixc(c,'#1a0805',.5))}${P('M-13-4Q-21 4-17 13Q-13 16-11 9z',c,`stroke="${mixc(c,'#1a0805',.72)}" stroke-width="2.6" stroke-linejoin="round"`)}</g>`;
function figIn(l,pose='stand',mood=0,part=''){
 const sit=/sit|lean|crate/.test(pose),fem=l.fem,pc=l.pc,cl=mixc(l.cloth||'#f4efe2','#2b1a12',.06),lk=pc||cl,shoe=l.kid?'#c8372c':'#4b2c1c';
 const arm=(d,x,y)=>limb(`M${120+d*74} 252Q${120+d*104} ${(250+y)/2} ${x} ${y}`,34,l.vest&&l.sl||(l.jk&&!/no|vest/.test(l.jk)?l.vest:cl))+hand(x,y+6,l.skin,d)+(l.brace?L(`M${x-15} ${y-6}h30`,6,l.brace):'');
 // الثوب وهو جالس: قطعة وحدة من الكتف لين الركب، ما فيها فاصل
 const robe=sit&&!pc&&{sit:'Q214 352 262 380Q300 402 288 428Q276 450 232 442Q176 418 120 420Q64 418 8 442Q-36 450 -48 428Q-60 402 -22 380Q26 352 30 300',lean:'Q212 306 224 300Q256 300 258 334L266 444Q214 454 190 440Q120 424 60 434Q-2 450 -36 444Q-60 436 -46 408Q-30 380 2 366Q28 346 30 300',crate:'Q212 356 226 384Q234 440 224 492Q120 508 16 492Q6 440 14 384Q28 356 30 300'}[pose];
 const end=sit?398:fem&&!pc?560:pc?fem?448:424:582,wd=sit?84:fem&&!pc?100:pc?fem?86:82:88,f=faceIn(l,mood,{end,wd,p:robe,vy:sit?pc?388:372:pc?414:410,fold:!sit});
 if(!sit){ // كل طرف قطعة لحاله: f فخذ ، s ساق وجزمة ، a يد ، b الجسم
  const bare=fem?'#3a2430':l.skin,c=pc&&!l.kid?pc:bare,wk=pc&&!l.kid?44:28,x=d=>120+d*(fem?24:31);
  const G={f:d=>{const w=pc?l.kid?48:46:28,k=pc||bare,y=pc?412:430;return `<path d="M${x(d)} ${y}V488" stroke="#2b1a12" stroke-width="${w+8}"/>`+L(`M${x(d)} ${y}V500`,w,k)},s:d=>limb(`M${x(d)} 502V584`,wk,c)+P(`M${x(d)-22} 590q20-14 54 14v10h-54z`,fem?'#3a2430':shoe,W4),a:d=>arm(d,120+d*102,388),b:()=>f};
  const g=part?G[part[0]](part[1]=='l'?-1:1):G.s(-1)+G.f(-1)+G.s(1)+G.f(1)+G.a(1)+G.b()+G.a(-1);
  const k=l.h||1;return `<g transform="translate(${120*(1-k)} ${614*(1-k)}) scale(${k})">${g}</g>`}
 const dk=mixc(lk,'#2b1a12',.38),toe=(x,y,d)=>`<ellipse cx="${x}" cy="${y}" rx="25" ry="12" transform="rotate(${d*8} ${x} ${y})" fill="${fem?'#3a2430':l.skin}" ${W4}/>`,leg2=(d,c,w=46)=>limb(c,w,lk);
 if(pose=='crate')return `<g transform="translate(0 -62)">${P('M20 392H220L212 512H28z','#c98a4a',W4)+L('M26 430H216M26 470H214',5,'#8a5a2c')+(pc?f+limb('M88 394Q44 396 50 490',46,pc)+limb('M152 394Q196 396 190 490',46,pc):f+L('M34 392Q70 404 108 396M206 392Q170 404 132 396M120 402Q114 450 120 494M50 430Q44 460 48 484M190 430Q196 460 192 484',2.6,dk))+P('M34 494h54v20H22q0-14 12-20zM206 494h-54v20h66q0-14-12-20z',shoe,W4)+arm(-1,58,374)+arm(1,182,374)}</g>`;
 // متربع: ساق فوق ساق من تحت الثوب
 if(pose=='sit')return pc?limb('M150 390L250 398L122 428',46,pc)+toe(92,438,-1)+limb('M90 390L-10 398L128 428',46,pc)+toe(152,438,1)+f+arm(-1,-10,372)+arm(1,250,372):
  limb('M216 420L116 438',24,fem?'#3a2430':l.skin)+toe(88,442,-1)+limb('M24 420L124 438',24,fem?'#3a2430':l.skin)+toe(152,442,1)+f+L('M-22 424Q24 388 92 402M262 424Q216 388 148 402M4 394Q34 378 52 350M236 394Q206 378 188 350',2.6,dk)+arm(-1,-8,368)+arm(1,248,368);
 // متكي: كوع على المركى وركبة مرفوعة والثانية على الأرض
 const mk=P('M-98 446Q-112 440 -110 400 -110 348 -88 344H-8Q14 348 14 400 14 440 2 446z','#a3222a',W4)+P('M-90 344H-8Q4 350 4 362H-102Q-100 348-90 344z','#c8443f',N)+L('M-106 376H12M-108 416H13',8,'#f0d9a6')+L('M-98 395l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8',3,'#f0c04a'),
  elbow=limb('M46 252Q6 282 -26 326L-62 334',34,l.vest&&l.sl||(l.jk&&!/no|vest/.test(l.jk)?l.vest:cl))+hand(-72,330,l.skin,-1)+(l.brace?L('M-58 320v26',6,l.brace):'');
 return mk+(pc?f+limb('M124 408L226 326L226 426',46,pc)+P('M200 432h50q26 2 28 16h-78z',shoe,W4)+toe(146,438,1)+limb('M88 394L-4 404L116 426',46,pc):toe(112,440,1)+P('M214 436h46q24 2 26 14h-72z',shoe,W4)+f+L('M194 342Q176 380 186 438M-34 424Q40 392 176 412M214 326Q206 360 212 380M2 388Q36 378 54 352',2.6,dk))+elbow+arm(1,232,300)}
const fig=(id,l,pose='stand',mood=0,c='')=>/sit|lean|crate/.test(pose)?img(`s-${id}-${pose}-${mood}`,472,512,()=>`<g transform="translate(116 54)">${figIn(l,pose,mood)}</g>`,c,1.4):img(`n-${id}-${mood}`,300,610,()=>`<g transform="translate(30 -12)">${figIn(l,'stand',mood)}</g>`,c,1.2);
// ماشي: قطع منفصلة تتحرك بالـ CSS، فالحركة ناعمة على سرعة الشاشة. c مدة الدورة ، o وين وصل فيها ، left ماشي يسار
// كل ماشي لوحة canvas وحدة بدل 11 طبقة: أخف على الجوال وأنعم. c مدة الخطوتين، o بداية الحركة، end متى يوقف (بالثواني)
const WK={},WB={};
const bit=(key,make,res)=>WB[key]||=(()=>{const B={},m=new Image;m.onload=()=>{const w=Math.ceil(300*res),h=Math.ceil(610*res),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;for(let q=3,n=0;q<d.length;q+=4,n++)if(d[q]){const X=n%w,Y=n/w|0;if(X<a)a=X;if(X>e)e=X;if(Y<b)b=Y;if(Y>f)f=Y}
  const W=Math.max(1,e-a+1),H=Math.max(1,f-b+1),o=document.createElement('canvas');o.width=W;o.height=H;o.getContext('2d').drawImage(c,a,b,W,H,0,0,W,H);B.c=o;B.x=a;B.y=b};
 m.src=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 610" width="${300*res}" height="${610*res}">${make()}</svg>`],{type:'image/svg+xml'}));return B})();
const walkS=(id,l,mood=0,c=1,o=0,left=0,res=.6,end=1e9)=>{const k=`${id}|${mood}|${res}`;if(!WK[k]){const h=l.h||1,P={};for(const p of ['sl','fl','sr','fr','ar','b','al'])P[p]=bit(`${id}${p=='b'?mood:''}${p}|${res}`,()=>`<g transform="translate(30 -12)">${figIn(l,'walk',mood,p)}</g>`,res);WK[k]={P,res,h,k:l.pc?1:.62,y:y=>(y*h+614*(1-h)-12)*res}}
 return `<canvas class="wk ${left?'fl':''}" width="${Math.ceil(300*res)}" height="${Math.ceil(610*res)}" data-w="${k}" data-c="${c.toFixed(3)}" data-o="${o.toFixed(3)}" data-e="${end.toFixed(3)}"></canvas>`};
const KN=[4,4,4.2,5.6,11.2,24.2,39.5,43.3,31.4,16,7.3,4.6,4.1,4,4,4,4],RD=Math.PI/180,stillM=matchMedia('(prefers-reduced-motion:reduce)');
function walkDraw(){const now=performance.now()/1000;for(const e of document.querySelectorAll('canvas.wk')){const K=WK[e.dataset.w],{P,res,k,y}=K,g=e.getContext('2d'),c=+e.dataset.c,go=!stillM.matches&&now<+e.dataset.e;
 if(!go&&e.ok)continue;if(!Object.values(P).every(p=>p.c))continue;e.ok=!go;
 const t=go?(((now-e.dataset.o)/c)%1+1)%1:0,S=t=>go?Math.sin(t*6.2832):0,cx=150*res;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,e.width,e.height);
 const by=go?-.0075*(1+Math.cos(t*12.566))*e.height:0,at=(x,yy,a,sk=0)=>{g.translate(x,yy);g.rotate(a*RD);if(sk)g.transform(1,0,Math.tan(sk*RD),1,0,0);g.translate(-x,-yy)},put=p=>g.drawImage(p.c,p.x,p.y);
 const leg=(d,t)=>{const q=((t%1)+1)%1*16,i=q|0,kn=go?KN[i]+(KN[i+1]-KN[i])*(q-i):0;g.save();at(cx,y(405),16*k*S(t));g.save();at(cx,y(500),kn*k);put(P['s'+d]);g.restore();put(P['f'+d]);g.restore()};
 const arm=(d,t)=>{g.save();at((150+(d=='r'?75:-75)*K.h)*res,y(252),13*S(t));put(P['a'+d]);g.restore()};
 g.translate(0,by);leg('l',t);leg('r',t+.5);arm('r',t);g.save();if(go)at(cx,y(230),1+.5*S(t),1.3*S(t));put(P.b);g.restore();arm('l',t+.5)}}
(function wl(){walkDraw();requestAnimationFrame(wl)})();
// القرفصة: ينزل على ركبه ويميل ويوصل الأرض بيده هو. p من 0 واقف إلى 1 نازل. ترجع مكان كفّه بوحدات الرسمة
// الظهر ينحني شوي شوي من الخصر للصدر: path ترجع نقطة وميل كل شريحة من الجسم
const GX=260,GW=700,BY=[300,470],bendP=(p,robe)=>{const lean=-36*p*RD,hx=150+20*p,hy=420+98*p,low=robe?Math.max(.2,(586-hy)/166):1,ang=y=>{const u=Math.max(0,Math.min(1,(BY[1]-y)/(BY[1]-BY[0])));return lean*u*u*(3-2*u)};
 const pts=[];let x=hx,y=hy+(BY[1]-420)*low;for(let v=BY[1];v>=222;v-=4){pts.push([v,x,y,ang(v)]);const a=ang(v-2),k=v>420?low:1;x+=Math.sin(a)*4*k;y-=Math.cos(a)*4*k}
 const at=(px,v)=>{const q=pts.reduce((m,c)=>Math.abs(c[0]-v)<Math.abs(m[0]-v)?c:m),c=Math.cos(q[3]),n=Math.sin(q[3]);return[q[1]+px*c,q[2]+px*n]},s=at(-75,242),w=9*p*RD,h=[-27*Math.cos(w)-158*Math.sin(w),-27*Math.sin(w)+158*Math.cos(w)];
 return{lean,hx,hy,w,low,pts,at,s,x:s[0]+h[0],y:s[1]+h[1]}};
function bendDraw(c,key,p){const K=WK[key],{P:Q,res:q}=K;if(!Object.values(Q).every(b=>b.c))return;const pants=K.k==1,B=bendP(p,!pants),g=c.getContext('2d');
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.translate(GX*q,0);
 const cut=(b,y0,y1,x,y,a,px,py,kx=1,ky=1)=>{const t=Math.max(0,y0*q-b.y),e=Math.min(b.c.height,y1*q-b.y);if(e<=t)return;g.save();g.translate(x*q,y*q);g.rotate(a);g.scale(kx,ky);g.drawImage(b.c,0,t,b.c.width,e-t,b.x-px*q,b.y+t-py*q,b.c.width,e-t);g.restore()};
 // الرجول: ركبة مفتوحة لبرا والقدم ثابتة على الأرض
 for(const [d,n] of [[-1,'l'],[1,'r']]){const X=150+d*31,hx=B.hx+d*31,hy=B.hy-15,fx=X+d*14*p,fy=576;
  if(pants){const a=95,b=86,dx=fx-hx,dy=fy-hy,L=Math.min(a+b-.01,Math.hypot(dx,dy)),t=Math.atan2(dx,dy),A=Math.acos(Math.min(1,(a*a+L*L-b*b)/(2*a*L))),th=t+d*A,kx=hx+a*Math.sin(th),ky=hy+a*Math.cos(th),sh=Math.atan2(fx-kx,fy-ky);
   cut(Q['s'+n],0,574,kx,ky,-sh,X,490);cut(Q['s'+n],556,640,fx,fy,0,X,576);cut(Q['f'+n],0,640,hx,hy,-th,X,393)}
  else cut(Q['s'+n],0,640,fx,fy,0,X,576)}
 const arm=(n,sx,sy,a)=>cut(Q['a'+n],0,640,sx,sy,a,150+(n=='r'?75:-75),240);
 const R=B.at(75,242);arm('r',R[0],R[1],B.lean*.4);
 if(!pants)cut(Q.b,BY[1]-3,640,B.hx,B.hy+(BY[1]-420)*B.low,0,150,BY[1],1+.1*p,B.low);
 for(const [v,x,y,a] of B.pts){const k=v>420?B.low:1,wd=!pants&&v>380?1+.1*p*(v-380)/90:1;if(v>226)cut(Q.b,v-8,v+.5,x,y,a,150,v,wd,k);else{cut(Q.b,0,v+.5,x,y,a,150,v);break}}
 arm('l',B.s[0],B.s[1],B.w)}
const face=(id,l,mood=0,c='')=>img(`f-${id}-${mood}`,240,290,()=>faceIn(l,mood),c);

/* ---------- الخلفيات ---------- */
const seed=n=>{let s=n;return()=>(s=(s*16807)%2147483647)/2147483647};
function stones(x0,x1,sd,c='#a99a86'){const r=seed(sd);let s=P(`M${x0} -10H${x1}V460H${x0}z`,mixc(c,'#2b1a12',.55),N);for(let y=-12,j=0;y<450;j++){const h=44+r()*22;for(let x=x0-(j%2?34:0);x<x1;){const w=52+r()*46,k=r()*8;s+=P(`M${x+6} ${y+k}Q${x+w*.5} ${y-3} ${x+w-6} ${y+4}Q${x+w} ${y+h*.5} ${x+w-6} ${y+h-6}Q${x+w*.5} ${y+h} ${x+5} ${y+h-5}Q${x-1} ${y+h*.4} ${x+6} ${y+k}z`,mixc(c,r()<.5?'#fff0d8':'#5c4632',r()*.32),'stroke="#3a281c" stroke-width="2.5"')+L(`M${x+w*.25} ${y+h*.3}q9 3 13 10M${x+w-14} ${y+h-15}q-10 6-22 5`,1.8,'#3a281c',.35)+L(`M${x+10} ${y+9}Q${x+w*.4} ${y+4} ${x+w-18} ${y+8}`,3,'#fff6e0',.4);x+=w}y+=h}return s}
const ICON={pause:'M8 5v14M16 5v14',
 haraj:'M3 11Q4 4 12 4t9 7zM12 11v9M6 20h12',stall:'M4 10h16v10H4zM3 10l2-6h14l2 6M9 20v-6h6v6',tools:'M14 6a4 4 0 0 1 5-3l-2 3 2 2 3-2a4 4 0 0 1-5 5L8 20l-4-4 9-9z',book:'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 8h6M9 12h6',gear:'M4 7h16M4 12h16M4 17h16'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
