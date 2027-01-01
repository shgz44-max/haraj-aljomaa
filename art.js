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
// res: دقة الصورة مقارنة بمقاسها
function img(key,w,h,make,cls='',res=2){
 if(!cache[key])cache[key]=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${Math.round(w*res)}" height="${Math.round(h*res)}" preserveAspectRatio="xMidYMax slice">${make()}</svg>`],{type:'image/svg+xml'}));
 return `<img class="${cls}" src="${cache[key]}" width="${w}" height="${h}" alt="" decoding="sync" draggable="false">`}
const itemIn=t=>SH+`<g>${ART[t]}</g>`;
const pic=(t,c='')=>img('i-'+t,100,100,()=>itemIn(t),c);
const L=(d,w=2,c='#2b1a12',o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const W4='stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';const W2='stroke="#2b1a12" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const SHAPE={long:[50,42,38,24,216],wide:[60,52,62,46,206],egg:[52,50,46,28,210],pear:[62,42,58,50,210],thin:[46,38,33,20,220],square:[52,50,51,58,208],round:[54,55,57,34,202],tri:[50,57,44,12,212],kid:[62,54,57,32,200]};
const NOSE={btn:'M107 150Q105 166 120 167Q135 166 133 150',slim:'M114 124Q113 146 109 157Q106 170 120 171Q134 170 131 157Q127 146 126 124',hook:'M113 120Q104 138 100 152Q96 168 110 167Q118 178 128 169Q136 164 130 152Q127 138 127 120',drop:'M115 126Q110 146 105 156Q100 174 120 175Q140 174 135 156Q130 146 125 126',wide:'M106 148Q96 152 96 161Q97 171 110 168Q120 174 130 168Q143 171 144 161Q144 152 134 148',flat:'M103 156Q102 166 112 166Q120 171 128 166Q138 166 137 156',ball:'M108 146A15 15 0 1 0 132 146',up:'M116 130Q115 146 106 154Q102 164 112 166Q120 162 128 166Q138 164 134 154Q125 146 124 130'};
function faceIn(l,mood=0,B){
 const [T,wb,wc,wj,Cn]=SHAPE[l.shape||'egg'],a=x=>120-x,b=x=>120+x,sk=l.skin,dk=mixc(sk,'#4a1f10',.42),li=mixc(sk,'#fff0cf',.35),ny=Cn-19;
 const head=`M120 ${T}C${a(wb*.9)} ${T} ${a(wb+5)} ${T+30} ${a(wb)} 114C${a(wb)} 132 ${a(wc)} 138 ${a(wc)} 156C${a(wc)} 182 ${a(wj+8)} ${Cn} 120 ${Cn}C${b(wj+8)} ${Cn} ${b(wc)} 182 ${b(wc)} 156C${b(wc)} 138 ${b(wb)} 132 ${b(wb)} 114C${b(wb+5)} ${T+30} ${b(wb*.9)} ${T} 120 ${T}z`;
 const cl=l.cloth||'#f4efe2',h=l.head,hd=l.headc||'#f6f1e4',scarf=h=='shemagh'||h=='ghutra',sc=h=='shemagh'?'url(#chk)':hd;
 let d=`<defs><radialGradient id="sk" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="${li}"/><stop offset=".5" stop-color="${sk}"/><stop offset="1" stop-color="${mixc(sk,dk,.75)}"/></radialGradient><radialGradient id="ns" cx=".4" cy=".6" r=".6"><stop offset="0" stop-color="${mixc(li,'#ff9d86',l.red||.18)}"/><stop offset="1" stop-color="${mixc(sk,'#b23f2c',l.red||.16)}"/></radialGradient><linearGradient id="bd" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${mixc(cl,'#ffffff',.18)}"/><stop offset="1" stop-color="${mixc(cl,'#2b1a12',.38)}"/></linearGradient><pattern id="chk" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><path fill="#f1e7d6" d="M0 0h10v10H0z"/><path fill="#b3262a" d="M0 0h5v5H0zM5 5h5v5H5z"/></pattern><clipPath id="hc"><path d="${head}"/></clipPath><clipPath id="e1"><circle cx="100" cy="122" r="17.5"/></clipPath><clipPath id="e2"><circle cx="140" cy="122" r="17.5"/></clipPath></defs>`;
 let s='';
 if(scarf)s+=P(`M${a(wb+12)} 90Q${a(wb+34)} 170 ${a(wb+40)} 250L${b(wb+40)} 250Q${b(wb+34)} 170 ${b(wb+12)} 90z`,sc,W2)+P(`M${a(wb+12)} 90Q${a(wb+34)} 170 ${a(wb+40)} 250L${b(wb+40)} 250Q${b(wb+34)} 170 ${b(wb+12)} 90z`,'#2b1a12','opacity=".28"');
 if(h=='wild')s+=P(`M${a(wb-6)} 150Q${a(wb+44)} 150 ${a(wb+22)} 124Q${a(wb+52)} 104 ${a(wb+18)} 88Q${a(wb+32)} 58 ${a(wb-10)} 60Q92 26 118 46Q150 22 ${b(wb-12)} 58Q${b(wb+36)} 54 ${b(wb+18)} 88Q${b(wb+54)} 108 ${b(wb+20)} 126Q${b(wb+42)} 152 ${b(wb-6)} 150z`,l.hair,W2);
 // الجسم
 if(B){const{end,wd,vy}=B;s+=P(`M54 224L94 214Q120 236 146 214L186 224Q208 232 210 300${B.p||`L${120+wd} ${end}Q120 ${end+12} ${120-wd} ${end}`}L30 300Q32 232 54 224z`,'url(#bd)',W4);
  s+=l.vest?P(`M54 224L94 214Q98 260 102 ${vy}H${121-wd}L30 300Q32 232 54 224zM186 224L146 214Q142 260 138 ${vy}H${119+wd}L210 300Q208 232 186 224z`,l.vest,W4)+L('M100 222Q106 260 108 290',4,'#d9a53a')+L('M140 222Q134 260 132 290',4,'#d9a53a'):l.pc?'':L('M120 232V330M112 230Q120 242 128 230',2.6)+[252,272,292].map(y=>C(120,y,3,'#2b1a12',N)).join('');
  if(B.fold&&!l.pc)s+=L(`M84 ${end-90}Q78 ${end-40} 84 ${end}M160 ${end-110}Q166 ${end-50} 160 ${end}`,2.4,'#2b1a12',.4)}
 else{ s+=P('M6 292Q8 236 54 224L94 214Q120 236 146 214L186 224Q232 236 234 292z','url(#bd)',W2);
 s+=l.vest?P('M54 224L94 214Q98 250 104 292H14Q14 244 54 224zM186 224L146 214Q142 250 136 292H226Q226 244 186 224z',l.vest,W2)+L('M100 222Q106 260 108 290',4,'#d9a53a')+L('M140 222Q134 260 132 290',4,'#d9a53a'):L('M120 232V290',2)+L('M112 230Q120 242 128 230',2)+C(120,256,2.5,'#2b1a12',N)+C(120,276,2.5,'#2b1a12',N);
 s+=L('M40 246Q48 266 44 290M200 246Q192 266 196 290M66 240Q70 254 68 268M176 242Q170 252 172 266',2,'#2b1a12',.45);}
 s+=P(`M97 ${Cn-28}h46v32q-23 22-46 0z`,dk,W2);
 // الأذان
 if(h!='hijab'&&!scarf)s+=[-1,1].map(q=>`<g transform="translate(${120+q*(wb+5)} 130) scale(${q} 1)"><path d="M-6-14Q12-26 15-6 15 12 4 18-4 20-7 10z" fill="${sk}" ${W2}/><path d="M0-9Q9-13 9-3 8 6 1 7" fill="none" stroke="${dk}" stroke-width="2.4"/></g>`).join('');
 s+=P(head,'url(#sk)',W2);
 // ظل الخد وتجاعيد
 s+=`<g clip-path="url(#hc)">${P(`M${b(wb*.45)} ${T}Q${b(wc*.8)} 130 ${b(wc*.45)} 170Q${b(wj*.6)} ${Cn-6} 120 ${Cn+4}H220V${T}z`,dk,'opacity=".3"')}<ellipse cx="${a(wc*.68)}" cy="164" rx="13" ry="10" fill="#d2573a" opacity=".26"/><ellipse cx="${b(wc*.68)}" cy="164" rx="13" ry="10" fill="#d2573a" opacity=".3"/>${l.stub?Array.from({length:70},(_,i)=>`<path d="M${a(wc)+(i*37%(wc*2))} ${168+(i*23%(Cn-166))}l1 3" stroke="#2b1a12" stroke-width="1.5" opacity=".6"/>`).join(''):''}</g>`;
 if(l.old||l.wr)s+=L('M98 82Q120 75 142 82M102 90Q120 85 138 90',1.8,dk);
 s+=L(`M${a(wc-10)} 160Q${a(wc-17)} 172 ${a(wc-13)} 182M${b(wc-10)} 160Q${b(wc-17)} 172 ${b(wc-13)} 182`,1.8,dk);
 // اللحية
 if(l.beard){const q=l.blen||18;s+=P(`M${a(wb-1)} 128Q${a(wc+3)} 150 ${a(wc+4)} 166Q${a(wc-2)} ${Cn} 104 ${Cn+q-4}L112 ${Cn+q-7}L120 ${Cn+q+5}L129 ${Cn+q-6}L138 ${Cn+q-3}Q${b(wc-2)} ${Cn} ${b(wc+4)} 166Q${b(wc+3)} 150 ${b(wb-1)} 128Q${b(wc-12)} 166 146 172Q120 166 94 172Q${a(wc-12)} 166 ${a(wb-1)} 128z`,l.beard,W2);for(let i=-4;i<5;i++)s+=L(`M${120+i*9} ${Cn-6-Math.abs(i)*4}q${i} 8 ${i*.4} 14`,1.6,mixc(l.beard,'#2b1a12',.55),.8)}
 // الفم
 const lip=l.fem?'#a93b3f':mixc(sk,'#8c2f2a',.5);
 s+=mood>0?P(`M96 ${ny-6}Q120 ${ny+4} 146 ${ny-9}Q142 ${ny+13} 120 ${ny+13}Q102 ${ny+12} 96 ${ny-6}z`,'#5b1a1a',W2)+P(`M108 ${ny-2}l11 2-1 9-9-2zM122 ${ny}l11-2-1 ${l.gap?3:8}-9 2z`,'#f4e6bd','stroke="#2b1a12" stroke-width="1.6"'):mood<0?P(`M98 ${ny+5}Q120 ${ny-10} 143 ${ny+4}Q121 ${ny+1} 98 ${ny+5}z`,lip,W2)+L(`M108 ${ny+10}q12-4 24 0`,1.8,dk):P(`M99 ${ny-1}Q110 ${ny-7} 120 ${ny-3}Q132 ${ny-7} 143 ${ny-4}Q136 ${ny+8} 120 ${ny+8}Q104 ${ny+8} 99 ${ny-1}z`,lip,W2)+L(`M101 ${ny}q20 4 40-3`,2);
 if(l.mus)s+=P(l.mus2?`M120 173Q104 166 84 182Q74 188 68 180Q72 198 92 194Q110 192 120 184Q130 192 148 194Q168 198 172 180Q166 188 156 182Q136 166 120 173z`:`M120 172Q100 166 86 188Q104 190 120 183Q136 190 154 188Q140 166 120 172z`,l.mus,W2);
 // العيون
 const lid=(l.lid??.42)+(mood<0?.08:mood>0?-.12:0),ly=104.5+35*lid;
 [[100,'e1',-1],[140,'e2',1]].forEach(([x,id,q])=>{const til=mood<0?q*-5:q*2;
  s+=C(x,122,17.5,'#f6eed8',W2)+`<g clip-path="url(#${id})"><path d="M${x-20} 100h40v44h-40z" fill="#2b1a12" opacity=".08"/>${C(x+(l.look||2),ly+5.5,5,'#2b1a12',N)}${C(x+(l.look||2)-1.5,ly+4,1.5,'#fff',N)}<path d="M${x-20} 98h40V${ly+til}L${x-20} ${ly-til}z" fill="${mixc(sk,dk,.25)}" stroke="#2b1a12" stroke-width="2.8"/></g>`+L(`M${x-15} 143q14 8 28-1M${x-11} 149q10 5 20 0`,1.8,dk);
  const y=mood<0?96:mood>0?88:94;s+=`<path transform="rotate(${mood<0?-q*17:mood>0?q*8:q*(l.sad?14:4)} ${x} ${y})" d="M${x-21} ${y+3}Q${x-6} ${y-13} ${x+21} ${y-2}L${x+18} ${y+6}Q${x} ${y-3} ${x-17} ${y+9}z" fill="${l.brow}" ${W2}/>`;
  if(l.fem)s+=L(`M${x+q*15} 113l${q*7}-5M${x+q*17} 119l${q*7}-2`,2.4)});
 const no=NOSE[l.nose]||NOSE.slim;s+=P(no,'url(#ns)',N)+L(no,2.6)+`<ellipse cx="114" cy="156" rx="4" ry="3" fill="#fff" opacity=".4"/>`;
 if(l.wart)s+=C(b(wc*.62),176,4,mixc(sk,'#5b2417',.5),W2);
 if(l.glass)s+=[100,140].map(x=>`<circle cx="${x}" cy="123" r="21" fill="#bfe4ea" fill-opacity=".22" stroke="#33211a" stroke-width="4.5"/>`).join('')+L('M118 119q2-3 4 0',4,'#33211a')+L('M86 114l8-8M126 114l8-8',2.5,'#fff',.7);
 // الراس
 if(scarf){s+=P(`M${a(wb+9)} 106Q${a(wb+34)} 176 ${a(wb+38)} 262L${a(wb+2)} 278Q${a(wb+6)} 190 ${a(wb-3)} 108z`,sc,W2)+P(`M${b(wb+9)} 106Q${b(wb+34)} 176 ${b(wb+38)} 262L${b(wb+2)} 278Q${b(wb+6)} 190 ${b(wb-3)} 108z`,sc,W2)+P(`M${b(wb+9)} 106Q${b(wb+34)} 176 ${b(wb+38)} 262L${b(wb+16)} 270Q${b(wb+16)} 180 ${b(wb)} 108z`,'#2b1a12','opacity=".25"')+P(`M${a(wb+11)} 112Q${a(wb+20)} ${T-22} 120 ${T-24}Q${b(wb+20)} ${T-22} ${b(wb+11)} 112Q${b(wb-6)} 78 120 82Q${a(wb-6)} 78 ${a(wb+11)} 112z`,sc,W2)+L(`M${a(wb+18)} 150Q${a(wb+18)} 210 ${a(wb+22)} 262M${b(wb+20)} 150Q${b(wb+20)} 210 ${b(wb+26)} 260M104 ${T-16}Q92 ${T} 88 74M140 ${T-14}Q150 ${T} 154 78`,2.4,'#2b1a12',.42);
  if(!l.noagal)s+=[0,10].map(y=>L(`M${a(wb+12)} ${84+y}Q${a(wb-4)} ${T+2+y} 120 ${T+2+y}Q${b(wb-4)} ${T+2+y} ${b(wb+12)} ${84+y}`,10)+L(`M${a(wb+8)} ${80+y}Q${a(wb-6)} ${T+1+y} 118 ${T+y}`,2,'#7a675a',.8)).join('')}
 if(h=='hijab')s+=`<path fill-rule="evenodd" d="M120 ${T-20}C${a(wb+30)} ${T-20} ${a(wb+30)} 110 ${a(wc+20)} 170Q${a(wc+40)} 240 ${a(wc+44)} 268Q120 292 ${b(wc+44)} 268Q${b(wc+40)} 240 ${b(wc+20)} 170C${b(wb+30)} 110 ${b(wb+30)} ${T-20} 120 ${T-20}zM120 84C${a(wb)} 84 ${a(wb+2)} 120 ${a(wc-3)} 156Q${a(wj+4)} ${Cn+1} 120 ${Cn+3}Q${b(wj+4)} ${Cn+1} ${b(wc-3)} 156C${b(wb+2)} 120 ${b(wb)} 84 120 84z" fill="${hd}" ${W2}/>`+L(`M${a(wc+4)} 190Q100 236 ${b(wc+22)} 226M${a(wc+20)} 214Q100 258 ${b(wc+30)} 250M92 ${T-8}Q${a(wb+8)} 80 ${a(wb+8)} 130`,2.6,mixc(hd,'#ffffff',.4),.8);
 if(h=='cap')s+=P(`M${a(wb+4)} 88Q${a(wb+4)} ${T-24} 122 ${T-24}Q${b(wb+4)} ${T-24} ${b(wb+4)} 88Q120 74 ${a(wb+4)} 88z`,hd,W2)+P(`M${a(wb+6)} 90Q120 66 ${b(wb+4)} 86Q${b(wb+40)} 84 ${b(wb+44)} 98Q${b(wb)} 104 ${b(wb-4)} 98Q120 84 ${a(wb+6)} 90z`,mixc(hd,'#2b1a12',.35),W2)+L(`M122 ${T-24}Q104 40 104 80M122 ${T-24}Q146 44 146 78`,2,'#2b1a12',.6)+C(122,T-24,4,hd,W2);
 if(h=='taq'){s+=P(`M${a(wb+3)} 92Q${a(wb)} ${T-10} 120 ${T-12}Q${b(wb)} ${T-10} ${b(wb+3)} 92Q120 78 ${a(wb+3)} 92z`,hd,W2);for(let y=0;y<3;y++)for(let i=-4;i<5;i++)s+=L(`M${120+i*(wb/5)} ${T+2+y*11+Math.abs(i)}l3 4`,2,'#2b1a12',.4)}
 if(h=='curl')s+=[[-1,70,17],[-.8,54,16],[-.45,44,18],[0,40,18],[.45,43,18],[.8,54,17],[1.02,70,16],[-.6,72,13],[-.2,66,14],[.22,66,14],[.62,72,13],[-1.1,90,12],[1.12,90,12]].map(([x,y,r])=>C(120+x*wb,y+T-48,r,l.hair,W2)+L(`M${116+x*wb} ${y+T-48}q4-7 8 0`,2,mixc(l.hair,'#ffffff',.35))).join('');
 if(h=='slick')s+=P(`M${a(wb+2)} 108Q${a(wb+12)} ${T-14} 112 ${T-16}Q${b(wb+14)} ${T-22} ${b(wb+4)} 108Q${b(wb-4)} 82 146 80Q112 88 92 78Q${a(wb-4)} 86 ${a(wb+2)} 108z`,l.hair,W2)+L(`M100 ${T-6}Q118 60 148 72M88 ${T+4}Q106 66 128 76`,2.4,mixc(l.hair,'#ffffff',.4),.8);
 if(h=='bald')s+=[-34,-22,-10,2,14,26,36].map((x,i)=>L(`M${120+x} ${T+Math.abs(x)*.28+3}q${x*.12}-9 ${x*.25}-${15-i%3*3}`,2.6)).join('')+`<ellipse cx="100" cy="${T+16}" rx="13" ry="7" fill="#fff" opacity=".35" transform="rotate(-20 100 ${T+16})"/>`;
 return d+`<g>${s}</g>`}
// شخص كامل. pose: stand / walk (ph من 0 إلى 1) / sit متربع / lean متكي / crate على صندوق
const limb=(d,w,c)=>L(d,w+8)+L(d,w,c);
function figIn(l,pose='stand',mood=0,ph=0){
 const sit=/sit|lean|crate/.test(pose),fem=l.fem,pc=l.pc,cl=mixc(l.cloth||'#f4efe2','#2b1a12',.06),sw=pose=='walk'?Math.sin(ph*6.283):0,lk=pc||cl,shoe=l.kid?'#c8372c':'#4b2c1c';
 const rot=(a,x,y,g)=>a?`<g transform="rotate(${a.toFixed(1)} ${x} ${y})">${g}</g>`:g,arm=(d,x,y)=>limb(`M${120+d*74} 252Q${120+d*104} ${(250+y)/2} ${x} ${y}`,34,l.vest&&l.sl||cl)+C(x,y+8,16,l.skin,W4)+(l.brace?L(`M${x-15} ${y-6}h30`,6,l.brace):'');
 // الثوب وهو جالس: قطعة وحدة من الكتف لين الركب، ما فيها فاصل
 const robe=sit&&!pc&&{sit:'Q214 352 262 380Q300 402 288 428Q276 450 232 442Q176 418 120 420Q64 418 8 442Q-36 450 -48 428Q-60 402 -22 380Q26 352 30 300',lean:'Q212 306 224 300Q256 300 258 334L266 444Q214 454 190 440Q120 424 60 434Q-2 450 -36 444Q-60 436 -46 408Q-30 380 2 366Q28 346 30 300',crate:'Q212 356 226 384Q234 440 224 492Q120 508 16 492Q6 440 14 384Q28 356 30 300'}[pose];
 const end=sit?398:fem?560:pc?424:582,wd=sit?84:fem?100:pc?82:88,f=faceIn(l,mood,{end,wd,p:robe,vy:sit?pc?388:372:pc?414:410,fold:!sit});
 if(!sit){const leg=d=>rot(d*sw*17,120,pc?400:440,(pc?(l.kid?limb(`M${120+d*30} 420V590`,28,l.skin)+limb(`M${120+d*32} 420V510`,48,pc):limb(`M${120+d*32} 420V584`,44,pc)):limb(`M${120+d*30} 480V590`,28,l.skin))+P(`M${120+d*30-22} 590q20-14 54 14v10h-54z`,shoe,W4));
  const g=fem?rot(sw*3,120,300,P('M70 560h40v22H56q0-16 14-22zM170 560h-40v22h54q0-16-14-22z','#3a2430',W4))+rot(-sw*9,194,250,arm(1,222,388))+f+rot(sw*9,46,250,arm(-1,18,388)):leg(-1)+leg(1)+rot(-sw*14,194,250,arm(1,222,388))+f+rot(sw*14,46,250,arm(-1,18,388));
  const k=l.h||1;return `<g transform="translate(0 ${-Math.abs(sw)*7}) translate(${120*(1-k)} ${614*(1-k)}) scale(${k})">${fem?`<g transform="translate(0 32)">${g}</g>`:g}</g>`}
 const dk=mixc(lk,'#2b1a12',.38),toe=(x,y,d)=>`<ellipse cx="${x}" cy="${y}" rx="25" ry="12" transform="rotate(${d*8} ${x} ${y})" fill="${fem?'#3a2430':l.skin}" ${W4}/>`,leg2=(d,c,w=46)=>limb(c,w,lk);
 if(pose=='crate')return `<g transform="translate(0 -62)">${P('M20 392H220L212 512H28z','#c98a4a',W4)+L('M26 430H216M26 470H214',5,'#8a5a2c')+(pc?f+limb('M88 394Q44 396 50 490',46,pc)+limb('M152 394Q196 396 190 490',46,pc):f+L('M34 392Q70 404 108 396M206 392Q170 404 132 396M120 402Q114 450 120 494M50 430Q44 460 48 484M190 430Q196 460 192 484',2.6,dk))+P('M34 494h54v20H22q0-14 12-20zM206 494h-54v20h66q0-14-12-20z',shoe,W4)+arm(-1,58,374)+arm(1,182,374)}</g>`;
 // متربع: ساق فوق ساق من تحت الثوب
 if(pose=='sit')return pc?limb('M150 390L250 398L122 428',46,pc)+toe(92,438,-1)+limb('M90 390L-10 398L128 428',46,pc)+toe(152,438,1)+f+arm(-1,-10,372)+arm(1,250,372):
  limb('M216 420L116 438',24,fem?'#3a2430':l.skin)+toe(88,442,-1)+limb('M24 420L124 438',24,fem?'#3a2430':l.skin)+toe(152,442,1)+f+L('M-22 424Q24 388 92 402M262 424Q216 388 148 402M4 394Q34 378 52 350M236 394Q206 378 188 350',2.6,dk)+arm(-1,-8,368)+arm(1,248,368);
 // متكي: كوع على المركى وركبة مرفوعة والثانية على الأرض
 const mk=P('M-98 446Q-112 440 -110 400 -110 348 -88 344H-8Q14 348 14 400 14 440 2 446z','#a3222a',W4)+P('M-90 344H-8Q4 350 4 362H-102Q-100 348-90 344z','#c8443f',N)+L('M-106 376H12M-108 416H13',8,'#f0d9a6')+L('M-98 395l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8',3,'#f0c04a'),
  elbow=limb('M46 252Q6 282 -26 326L-62 334',34,l.vest&&l.sl||cl)+C(-74,334,15,l.skin,W4)+(l.brace?L('M-58 320v26',6,l.brace):'');
 return mk+(pc?f+limb('M124 408L226 326L226 426',46,pc)+P('M200 432h50q26 2 28 16h-78z',shoe,W4)+toe(146,438,1)+limb('M88 394L-4 404L116 426',46,pc):toe(112,440,1)+P('M214 436h46q24 2 26 14h-72z',shoe,W4)+f+L('M194 342Q176 380 186 438M-34 424Q40 392 176 412M214 326Q206 360 212 380M2 388Q36 378 54 352',2.6,dk))+elbow+arm(1,232,300)}
const fig=(id,l,pose='stand',mood=0,c='')=>/sit|lean|crate/.test(pose)?img(`s-${id}-${pose}-${mood}`,472,512,()=>`<g transform="translate(116 54)">${figIn(l,pose,mood)}</g>`,c,1.4):img(`n-${id}-${mood}`,300,610,()=>`<g transform="translate(30 -12)">${figIn(l,'stand',mood)}</g>`,c,1.2);
// شريط من 8 لقطات مشي، يتحرك بالـ CSS
const walkS=(id,l,mood=0,res=.6)=>`<div class="wk">${img(`k-${id}-${mood}-${res}`,2400,610,()=>[0,1,2,3,4,5,6,7].map(i=>`<g transform="translate(${30+i*300} -12)">${figIn(l,'walk',mood,i/8)}</g>`).join(''),'',res)}</div>`;
const face=(id,l,mood=0,c='')=>img(`f-${id}-${mood}`,240,290,()=>faceIn(l,mood),c);

/* ---------- الخلفيات ---------- */
const seed=n=>{let s=n;return()=>(s=(s*16807)%2147483647)/2147483647};
function stones(x0,x1,sd,c='#a99a86'){const r=seed(sd);let s=P(`M${x0} -10H${x1}V460H${x0}z`,mixc(c,'#2b1a12',.55),N);for(let y=-12,j=0;y<450;j++){const h=44+r()*22;for(let x=x0-(j%2?34:0);x<x1;){const w=52+r()*46,k=r()*8;s+=P(`M${x+6} ${y+k}Q${x+w*.5} ${y-3} ${x+w-6} ${y+4}Q${x+w} ${y+h*.5} ${x+w-6} ${y+h-6}Q${x+w*.5} ${y+h} ${x+5} ${y+h-5}Q${x-1} ${y+h*.4} ${x+6} ${y+k}z`,mixc(c,r()<.5?'#fff0d8':'#5c4632',r()*.32),'stroke="#3a281c" stroke-width="2.5"')+L(`M${x+w*.25} ${y+h*.3}q9 3 13 10M${x+w-14} ${y+h-15}q-10 6-22 5`,1.8,'#3a281c',.35)+L(`M${x+10} ${y+9}Q${x+w*.4} ${y+4} ${x+w-18} ${y+8}`,3,'#fff6e0',.4);x+=w}y+=h}return s}
function wallIn(type,c){const r=seed(type.length*97+parseInt(c.slice(1),16)%9973);let s='<defs><radialGradient id="vg" cx=".5" cy=".42" r=".72"><stop offset=".45" stop-color="#1c0d05" stop-opacity="0"/><stop offset="1" stop-color="#1c0d05" stop-opacity=".62"/></radialGradient><linearGradient id="fl" x1="0" x2="1"><stop offset="0" stop-color="#1c0d05" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#1c0d05" stop-opacity=".3"/></linearGradient></defs>'+P('M0 0h1000v450H0z',c,N);
 if(type=='tarp'){for(let x=130,i=0;x<880;i++){const w=44+r()*34;s+=`<path d="M${x} 0h${w}q${8-r()*16} 160 ${r()*8} 320H${x+3}q${r()*14-7}-150-3-320z" fill="url(#fl)"/>`+L(`M${x} 0q${r()*14-7} 150 3 320`,2,'#2b1a12',.5);x+=w}s+=P('M640 120l52-6 5 46-50 8z',mixc(c,'#fff0c8',.45),'stroke="#2b1a12" stroke-width="2" stroke-dasharray="6 4"')}
 if(type=='zinc'){for(let x=120;x<890;x+=26)s+=`<path d="M${x} 0h26v320h-26z" fill="url(#fl)"/>`;s+=L('M120 96h770M120 212h770',3,'#2b1a12',.45);for(let i=0;i<9;i++){const x=150+r()*690,y=r()*230;s+=P(`M${x} ${y}q14 6 9 26 8 24-6 44-12-20-8-38-9-18 5-32z`,'#8a4320','opacity=".45"')}s+=[200,430,700,820].map(x=>C(x,96,3.5,'#e6dcc8',W2)+C(x,212,3.5,'#e6dcc8',W2)).join('')}
 if(type=='tile'){for(let y=0,j=0;y<320;y+=44,j++)for(let x=120;x<890;x+=44){const q=r();s+=P(`M${x+1} ${y+1}h41v41h-41z`,q<.035?'#4a2f20':mixc(c,q<.5?'#ffffff':'#0a1a24',q<.5?q*.28:(q-.5)*.5),'stroke="#16242b" stroke-width="2"')+(q>.035?L(`M${x+5} ${y+6}h22`,2.5,'#fff',.22):'');if(q>.94)s+=L(`M${x+6} ${y+3}l9 15-5 9 14 13`,1.8)}}
 if(type=='mud'){for(let i=0;i<70;i++){const x=120+r()*770,y=r()*310;s+=L(`M${x} ${y}l${r()*16-8} ${r()*6}`,2,r()<.5?'#5b3518':'#f1cd92',.5)}s+=L('M210 0q22 60 6 96t24 80M770 30q-26 60 0 100t-14 90',2.6,'#4a2a14',.7)+[330,390,450,510,570,630,690].map(x=>P(`M${x} 34l17-24 17 24z`,'#4a2a14',W2)).join('')+L('M120 60h770',8,mixc(c,'#fff0c8',.5),.7)}
 if(type=='sadu'){const B=['#a3222a','#20140f','#e9dcc0','#c9731e'];for(let y=0,j=0;y<320;y+=38,j++){s+=P(`M120 ${y}h770v38H120z`,B[j%4],N);for(let x=120;x<890;x+=38)s+=j%2?P(`M${x} ${y+4}l19 30 19-30z`,B[(j+1)%4],N):P(`M${x+19} ${y+4}l14 15-14 15-14-15z`,B[(j+3)%4],N)+P(`M${x+19} ${y+13}l6 6-6 6-6-6z`,B[(j+2)%4],N)}s+=[...Array(10)].map((_,i)=>`<path d="M${120+i*77} 0h77v320h-77z" fill="url(#fl)" opacity=".8"/>`).join('')}
 s=`<g>${s}${P('M120-10q46 60 30 150t22 190H120zM880-10q-46 60-30 150t-22 190h52z','#1c0d05','opacity=".45"')}${stones(-60,140,type.length*31)}${stones(860,1060,type.length*57)}</g><path d="M0 0h1000v450H0z" fill="url(#vg)"/>`;return s}
function counterIn(wood){const r=seed(77),c=wood?'#a8683a':'#a7a59f';let s=`<defs><linearGradient id="tp" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${mixc(c,'#fff4dc',.42)}"/><stop offset="1" stop-color="${mixc(c,'#2b1a12',.12)}"/></linearGradient><clipPath id="tc"><path d="M64 18H936L990 124H10z"/></clipPath></defs>`;
 let t=P('M0 118h1000v72H0z','#5a3219',N);for(let x=-20;x<1000;x+=74)t+=P(`M${x} 126h72l${(x-500)*.05} 64h-74z`,mixc('#7a4726','#2b1a12',r()*.35),W2);
 t+=P('M56 0H944L952 22H48z','#d9bd92',W2)+P('M64 18H936L990 124H10z','url(#tp)',W2);
 t+='<g clip-path="url(#tc)">';for(let i=0;i<80;i++){const x=r()*1000,y=22+r()*98,w=60+r()*170;t+=L(`M${x} ${y}q${w/2} ${r()*14-7} ${w} ${r()*8-4}`,1.4,r()<.5?'#fff':'#3a281c',.24)}if(wood)t+=L('M52 44H948M38 74H962M20 100H980',2.4,'#4a2814',.75);t+='</g>';
 t+=P('M10 124H990V142Q500 150 10 142z',mixc(c,'#2b1a12',.35),W2)+L('M16 129H984',2.5,'#fff',.4);return s+`<g>${t}</g>`}
const ICON={pause:'M8 5v14M16 5v14',
 haraj:'M3 11Q4 4 12 4t9 7zM12 11v9M6 20h12',stall:'M4 10h16v10H4zM3 10l2-6h14l2 6M9 20v-6h6v6',tools:'M14 6a4 4 0 0 1 5-3l-2 3 2 2 3-2a4 4 0 0 1-5 5L8 20l-4-4 9-9z',book:'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 8h6M9 12h6',gear:'M4 7h16M4 12h16M4 17h16'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
