// يطلّع نص كل الأصوات من بيانات اللعبة: node tools/script.js
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
const src=['data','art','items','lines','people'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n');
const {SELLERS,ITEMS,FL,SHOUT,ID}=new Function(src+';return{SELLERS,ITEMS,FL,SHOUT,ID}')();
// صياغة بدون أرقام للجمل اللي السعر في وسطها
const V={
 "saad_ask_1": "هذا سعره قدامك، وما عليه زود.",
 "saad_counter_1": "لا يا وليدي، قرّب شوي وتوكل على الله.",
 "saad_counter_2": "نزّلت لك شوي، والله إنه زين.",
 "saad_come_1": "تعال تعال! نزّلت لك، ولا تزعل.",
 "saad_last_1": "هذا آخر كلام، والهرج خلص.",
 "saad_flawy_1": "صدقت، ما أقدر أنكر. بنزّل لك عشان العيب.",
 "majid_ask_1": "هالسعر لأنك غالي بس! غيرك أقول له الضعف.",
 "majid_counter_1": "تكفى لا تكسرني! خذها بهالسعر وأنا الخسران.",
 "majid_counter_2": "عشان وجهك السمح، نزّلت لك وخلصنا.",
 "majid_come_1": "وين رايح؟! ارجع، نزّلت لك ولا أحد يدري!",
 "majid_last_1": "آخر آخر آخر شي! وربي ما فيها ربح.",
 "majid_flawy_1": "أوف، صادك عينك. طيب، بنزّل لك ومشّها.",
 "jaber_ask_1": "هذا سعره. تبي ولا ما تبي؟",
 "jaber_counter_1": "هاتها بهذا وخلّصنا يا رفيقي.",
 "jaber_counter_2": "هذا سعري، والشغل ورانا.",
 "jaber_come_1": "هيه! تعال، نزّلت لك وشيله.",
 "jaber_last_1": "هذا سعري، وغيره ما عندي كلام.",
 "jaber_flawy_1": "عينك فنّي! بنزّل لك وصلّحه أنت.",
 "umw_ask_1": "هذا سعره، وعشانك إنت كمان.",
 "umw_counter_1": "لا يا حبيبي، دحين اسمعني، خلّيها كدا.",
 "umw_counter_2": "طيب طيب، نزّلت لك ولا تزعّلني.",
 "umw_come_1": "استنى استنى! نزّلت لك وخلاص.",
 "umw_last_1": "هذا آخر كلام عندي، وبس.",
 "umw_flawy_1": "معاك حق. خلّيني أنزّل لك.",
 "saleh_ask_1": "سألته كم يسوى، وقال لي هالسعر.",
 "saleh_counter_1": "لحظة أشاوره... يقول خلاص، ننزّل له.",
 "saleh_counter_2": "طيب، بس توعدني تسولف معاه كل ليلة.",
 "saleh_come_1": "تعال، ناداك! يقول بينزّل لك.",
 "saleh_last_1": "هذا آخر شي، والقمر شاهد.",
 "saleh_flawy_1": "لا تفضحه جدام الناس... بنزّل لك."
};
const T={saad:['شايب','صوت خشن وهادي، لهجة نجدية، بطيء وواثق'],majid:['شاب','صوت حماسي وسريع، لهجة شبابية بيضاء، سمسار يبالغ في كل شي'],jaber:['رجال','صوت قوي وجاف، لهجة جنوبية، مستعجل'],umw:['امرأة كبيرة','صوت دافي وواثق، لهجة حجازية، حنونة لكن شاطرة'],saleh:['شايب','صوت رفيع ومهزوز، لهجة شرقاوية، غريب الأطوار']};
const H={greet:'ترحيب',good:'القطعة نظيفة',mid:'القطعة مستعملة',worn:'القطعة تعبانة',flaw:'يعترف بالعيب',ask:'يقول السعر',counter:'ينزّل السعر',low:'سومك قليل مرة',yes:'تمت البيعة',no:'زعل ورفض',praise:'مدحت بضاعته',come:'يناديك ترجع',go:'خلّاك تمشي',last:'آخر كلام',flawy:'طلّعت عيب صحيح',noflaw:'اتهمته بعيب مو موجود'};
const HC={hi:'يسلّم ويسأل',offer:'يعرض سعر',up:'يزيد السعر',yes:'وافق',bye:'مشى وما اشترى',far:'السعر غالي مرة',rare:'شاف قطعة نادرة',told:'صارحته بالعيب',angry:'رجع معصّب'};
const all=[],clean=t=>t.replace(/\s*:?\s*\{p\}$/,'').trim();
const add=(n,vt,vd,rows)=>all.push({n,vt,vd,rows});
for(const s of SELLERS){const r=[];for(const k in H)s[k].forEach((t,i)=>{const id=`${s.id}_${k}_${i+1}`;r.push([H[k],V[id]||clean(t),id])});for(const t in ITEMS)if(ITEMS[t].o==s.id)r.push(['عن '+ITEMS[t].n,ITEMS[t].say,`${s.id}_item_${t}`]);add(s.n,...T[s.id],r)}
for(const c of FL){const r=[];for(const k in HC)c[k].forEach((t,i)=>r.push([HC[k],clean(t),`${c.id}_${k}_${i+1}`]));add(c.n,c.vt,c.vd+'. طبعه: '+ID[c.id].tr,r)}
add('أنت (اللاعب)','شاب','صوت شاب نشيط، ينادي بصوت عالي',SHOUT.map((t,i)=>['ينادي الزباين',t,`you_call_${i+1}`]));
const n=all.reduce((a,c)=>a+c.rows.length,0),ids=all.flatMap(c=>c.rows.map(r=>r[2]));
if(new Set(ids).size!=n||all.some(c=>c.rows.some(r=>/[{}]/.test(r[1]))))throw Error('تكرار أو سعر باقي في النص');
fs.writeFileSync('نص-الأصوات.md',`# نص أصوات حراج الجمعة\n\n${all.length} شخصية و${n} جملة. كل سطر ملف mp3 لحاله، باسم الملف المكتوب جنبه.\nالأسعار ما تنقال بالصوت لأنها تتغير، وتظهر مكتوبة على الشاشة.\n\n| الشخصية | الصوت | عدد الجمل |\n|---|---|---|\n${all.map(c=>`| ${c.n} | ${c.vt} | ${c.rows.length} |`).join('\n')}\n`+all.map(c=>`\n## ${c.n}\n\n**الصوت:** ${c.vt}. ${c.vd}.\n\n| الموقف | النص | اسم الملف |\n|---|---|---|\n${c.rows.map(r=>`| ${r[0]} | ${r[1]} | \`${r[2]}\` |`).join('\n')}\n`).join(''));
const q=s=>`"${s.replace(/"/g,'""')}"`;
fs.writeFileSync('الأصوات-جدول.csv','\ufeff'+[['الشخصية','نوع الصوت','وصف الصوت','الموقف','النص','اسم الملف'],...all.flatMap(c=>c.rows.map(r=>[c.n,c.vt,c.vd,...r]))].map(r=>r.map(q).join(',')).join('\r\n'));
console.log(all.length+' شخصية، '+n+' جملة، '+Object.keys(ITEMS).length+' غرض');
