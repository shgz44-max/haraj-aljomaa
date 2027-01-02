// يرسم الخلفيات الثقيلة مرة وحدة ويحفظها صور في bg ويكتب bgs.js. شغّله بعد أي تعديل على lux.js:
// node tools/bake.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');
(async()=>{const s=http.createServer((q,r)=>{let f=path.join(D,q.url=='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':{'.js':'text/javascript','.html':'text/html','.css':'text/css'}[path.extname(f)]||'application/octet-stream'});r.end(/bgs\.js$/.test(f)?'self.BGS={};':d)})}).listen(0);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('خطأ',e.message));await p.goto('http://localhost:'+s.address().port+'/');await p.waitForTimeout(1500);
const L=await p.evaluate(()=>{const A=self.BAKEL={},W=(t,c)=>A['w-'+t+c]=[1000,450,()=>wallIn(t,c)],C=(k,f)=>A['c-'+k]=[1000,190,f];
 for(const s of SELLERS){W(s.wall,s.tarp);W('zinc',TINT[s.id]);C(TINT[s.id],()=>counterIn(1,TINT[s.id]));A['aw'+TINT[s.id]]=[1000,62,()=>lux(awnIn(TINT[s.id]),1.2)]}
 W('sadu','#5a3d3f');W('tarp','#a5473a');W('zinc','#4f7f8f');W('tile','#3f7484');for(const c of ['#e2dac6','#b83a3f','#8d979f'])C(c,()=>counterIn(1,c));C(0,()=>counterIn(0));C(1,()=>counterIn(1));
 for(const z of [0,1,2])for(const q of [0,1,2])if(z<2||q==2)A[`t-${z}${q}`]=[1000,450,()=>placeIn(z,q)];
 for(const c of [...DCR.find(d=>d.k=='mat').o.map(o=>o.x),...Object.values(TINT)])A['g-'+c]=[1000,250,()=>gmatIn(c)];
 for(let c=0;c<10;c++)A['road'+c]=[1000,450,()=>roadIn(c)];return Object.keys(A)});
fs.rmSync(path.join(D,'bg'),{recursive:true,force:true});fs.mkdirSync(path.join(D,'bg'));const M={};let sum=0;
for(const k of L){const u=await p.evaluate(async k=>{const [w,h,f]=BAKEL[k],q=2,m=new Image;m.src=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*q}" height="${h*q}">${f()}</svg>`],{type:'image/svg+xml'}));await m.decode();const c=document.createElement('canvas');c.width=w*q;c.height=h*q;c.getContext('2d').drawImage(m,0,0,w*q,h*q);return c.toDataURL('image/webp',.86)},k);
 const n=k.replace(/#/g,''),d=Buffer.from(u.split(',')[1],'base64');sum+=d.length;M[k]=n;fs.writeFileSync(path.join(D,'bg',n+'.webp'),d)}
fs.writeFileSync(path.join(D,'bgs.js'),'// مكتوب آليًا من tools/bake.js\nself.BGS='+JSON.stringify(M)+';\n');console.log(L.length,'صورة',(sum/1e6).toFixed(1),'ميجا');await b.close();s.close()})()
