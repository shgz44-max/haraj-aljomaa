/* ---------- كومة الخردة: مئات القطع فوق بعض، مرسومة كخلفية ---------- */
const HC=['#8c5230','#74483a','#a06a42','#7d858a','#5c666c','#9aa1a3','#6b7478','#4f7276','#7a3f3a','#97814a','#5f6f4a','#8b9094','#b07a48'];
const hp=(d,c,w=2.4)=>`<path d="${d}" fill="${c}" stroke="${mixc(c,'#1a0d08',.62)}" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="url(#hs)"/>`,hl=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,hc=(x,y,r,c,w=2.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${mixc(c,'#1a0d08',.62)}" stroke-width="${w}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#hs)"/>`;
const hd=(c,k=.35)=>mixc(c,'#1a0d08',k),lt=(c,k=.3)=>mixc(c,'#fff1d6',k),tube=(d,c,w)=>hl(d,hd(c,.62),w+4)+hl(d,c,w)+hl(d,lt(c,.35),w*.28);
// كل قطعة حول النقطة 0,0 وعرضها تقريبًا 100
const HP=[
 c=>tube('M-58 8L56-10',c,13)+hc(56,-10,9,hd(c,.5)),
 c=>tube('M-46 24V-4Q-46-20-30-20H30Q46-20 46-36',c,15)+hp('M36-46h20v12H36zM-56 20h20v12h-20z',hd(c,.15)),
 c=>{let t='';for(let i=0;i<10;i++)t+=`<path transform="rotate(${i*36})" d="M-7-44h14v16h-14z" fill="${c}" stroke="${hd(c,.62)}" stroke-width="2.4"/>`;return t+hc(0,0,34,c)+hc(0,0,22,hd(c,.18))+hc(0,0,9,'#2a1712')+[0,1,2,3,4].map(i=>hc(15*Math.cos(i*1.256),15*Math.sin(i*1.256),2.6,'#2a1712',0)).join('')},
 c=>hp('M-52-26L46-34 54 24-48 32z',c)+hl('M-44-14L46-22M-46 2L50-6M-46 18L50 10',hd(c,.3),4)+hp('M-20-12q16-10 26 4t-8 14-24-4z','#9a5428',0),
 c=>hp('M-30-38Q0-50 30-38V38Q0 50-30 38z',c)+`<ellipse cx="0" cy="-38" rx="30" ry="9" fill="${hd(c,.4)}" stroke="${hd(c,.62)}" stroke-width="2.4"/>`+hl('M-30-10Q0 2 30-10M-30 14Q0 26 30 14',hd(c,.35),4)+hl('M-20-28V32',lt(c),5),
 ()=>hc(0,0,42,'#35322f',3)+hc(0,0,24,'#23201f')+hc(0,0,20,'#8b9094')+hc(0,0,7,'#35322f')+hl('M-34-18Q-26-32-12-37M34 16Q26 32 12 37','#5a5550',4),
 c=>hp('M-48-34H48V34H-48z',hd(c,.2))+[-38,-28,-18,-8,2,12,22,32].map(x=>hl(`M${x}-28V28`,lt(c,.1),4)).join('')+hp('M-52-42H52V-30H-52zM-52 30H52V42H-52z',c)+hc(-30,-46,7,hd(c,.3)),
 c=>{let d='M-50 0';for(let i=0;i<9;i++)d+=`q5.5 ${i%2?30:-30} 11 0`;return hl(d,hd(c,.62),9)+hl(d,lt(c,.2),5)},
 c=>hp('M-46-8L-20-30H34L50-6V26H-46z',c)+hp('M-34-8L-16-24H4V-8z',hd(c,.55))+hp('M10-24H30L40-8H10z',hd(c,.55))+hc(-26,26,11,'#35322f')+hc(30,26,11,'#35322f')+hl('M4 2v18',hd(c,.5),2.5),
 c=>hp('M-44-20H44V-10H8V10H44V20H-44V10H-8V-10H-44z',c)+hl('M-40-17H40',lt(c),3),
 c=>hc(0,0,38,'#2a1712',3)+[0,1,2,3].map(i=>`<path transform="rotate(${i*90+20})" d="M0 0Q-18-16-8-32 8-36 14-20 12-8 0 0z" fill="${c}" stroke="${hd(c,.6)}" stroke-width="2.2"/>`).join('')+hc(0,0,7,lt(c))+`<circle r="38" fill="none" stroke="${c}" stroke-width="5"/><circle r="27" fill="none" stroke="${lt(c,.1)}" stroke-width="1.6"/>`,
 c=>hp('M-34-16Q-30-34 0-34T34-16L28 30H-28z',c)+`<ellipse cx="0" cy="-18" rx="34" ry="10" fill="${hd(c,.5)}" stroke="${hd(c,.62)}" stroke-width="2.4"/>`+hl('M-34-18Q0-70 34-18',hd(c,.5),4)+hl('M-20 0L-16 24',lt(c),4),
 c=>[-36,-18,0,18,36].map((x,i)=>`<g transform="translate(${x} ${i%2*6}) rotate(${i%2?70:-10})"><ellipse rx="13" ry="8" fill="none" stroke="${hd(c,.62)}" stroke-width="8"/><ellipse rx="13" ry="8" fill="none" stroke="${lt(c,.1)}" stroke-width="4"/></g>`).join(''),
 c=>hp('M-22-46H22V46H-22z',c)+hp('M-10-58H10V-46H-10z',hd(c,.3))+hl('M-14-38V38',lt(c),5)+hp('M-22-12H22V2H-22z',lt(c,.35),0),
 c=>hp('M-50-30H50V30H-50z',hd(c,.45))+[-36,-22,-8,6,20,34].map(x=>hl(`M${x}-28L${x+12} 28M${x+12}-28L${x} 28`,lt(c,.1),2.4)).join('')+hl('M-50-30H50V30H-50z',c,6),
 c=>hp('M-36-34H30L40-20V36H-36z',c)+hc(-8,2,20,hd(c,.5))+hc(-8,2,12,'#8fa3a5')+hp('M14-26H32V-14H14z',hd(c,.4))+hc(26,0,4,'#c0a050')+hc(26,14,4,'#a9564a'),
 c=>tube('M-50 20L0-22L50 20M-22 0H22',c,8)+hc(-50,20,7,hd(c,.3))+hc(50,20,7,hd(c,.3)),
 c=>hp('M-8 46V-8Q-28-16-26-38L-12-24H12L26-38Q28-16 8-8V46z',c)+hl('M0-4V40',lt(c),3),
 c=>hp('M-44 8Q-44-32 0-32T44 8V22H-44z',c)+hp('M-54 14H54V26H-54z',hd(c,.2))+hc(0,-34,7,hd(c,.3))+hl('M-32 4Q-28-18-8-22',lt(c),5),
 c=>hp('M-40-14L-20-34H20L40-14V14L20 34H-20L-40 14z',c)+hc(0,0,17,'#2a1712')+hl('M-30-14L-18-26H14',lt(c),4)
];
/* v: 1 كومتين على جنب ، 2 جدار خردة ، 3 كومة ملوّنة. h ارتفاعها. الظلال والنور فوق الكل يخلّيها لوحة وحدة */
// side: 1 كومة عالية من اليسار وتنزل لليمين ، -1 العكس
function heapIn(v,sd,W=1000,H=300,side=0,dk=0,fog=.2){if(side<0)return `<g transform="translate(${W} 0) scale(-1 1)">${heapIn(v,sd,W,H,1,dk,fog)}</g>`;const r=seed(Math.abs(sd*97+v*13+5)),top=x=>{const u=x/W;if(side)return Math.min(1,Math.pow(Math.max(0,1-u),1.7)*.95+.05*Math.sin(u*23+sd)+.03)*Math.min(1,(1.02-u)*6);const a=Math.abs(u-.5)*2;
  return v==2?.86+.1*Math.sin(u*19+sd)+.05*Math.sin(u*41):(.3+.62*Math.pow(Math.sin(Math.min(1,Math.max(0,1.18-a)*1.12)*1.57),.8)*(1-.28*Math.exp(-((a/.2)**2)))+.07*Math.sin(u*27+sd))*Math.min(1,(1.03-a)*4.2)};
 const L=[],st=v==3?[.5,.5]:[.46,.42];for(let y=0;y<1;y+=.075)for(let x=-10;x<W+10;x+=40){const X=x+r()*36,t=top(X);if(y>t-.06)continue;L.push([X,side?H-38-y*(H-70)+r()*10:H-14-y*(H-20)-r()*12,y/Math.max(.1,t)])}
 L.sort((a,b)=>a[1]-b[1]);const C3=['#a8433a','#3f7f92','#c79a3a','#5f8a5a','#8a5a86','#c0703a'];
 // ظل الأرض وجسم داكن يسد الفراغات
 const F=side?H-24:H,q=side?H-70:H-16;let bd=`M0 ${F}`;for(let x=0;x<=W;x+=20)bd+=`L${x} ${(F-Math.max(0,top(x)-.05)*q).toFixed(0)}`;bd+=`L${W} ${F}z`;
 let g=(side?`<ellipse cx="${W*.3}" cy="${H-16}" rx="${W*.6}" ry="15" fill="#1a0a08" opacity=".38"/>`:'')+`<path d="${bd}" fill="#2e1c18"/>`;
 for(const [x,y,d] of L){const c=v==3&&r()<.5?C3[r()*6|0]:HC[r()*HC.length|0],k=st[0]+r()*st[1],a=(r()*150-75)|0,p=HP[r()*HP.length|0](mixc(mixc(c,'#3a201a',.3*(1-d)),'#140806',dk));
  g+=`<g transform="translate(${x|0} ${y|0}) rotate(${a}) scale(${k.toFixed(2)})">${d<.7?`<ellipse cx="4" cy="12" rx="50" ry="36" fill="#1a0a08" opacity=".34"/>`:''}${p}</g>`}
 return `<defs><linearGradient id="hs" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".42"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#1a0805" stop-opacity="0"/><stop offset="1" stop-color="#1a0805" stop-opacity=".55"/></linearGradient></defs>`+g+`<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf9e" stop-opacity="${fog}"/><stop offset="1" stop-color="#2a1018" stop-opacity=".45"/></linearGradient></defs><path d="${bd}" fill="url(#hg)"/>`}
