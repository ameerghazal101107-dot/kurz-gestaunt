const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const fs=require('fs');const {spawn}=require('child_process');
const FA='node_modules/@fontsource/';
GlobalFonts.registerFromPath(FA+'amiri/files/amiri-arabic-700-normal.woff2','Vers');GlobalFonts.registerFromPath(FA+'amiri/files/amiri-latin-700-normal.woff2','VersL');
GlobalFonts.registerFromPath(FA+'cairo/files/cairo-arabic-700-normal.woff2','ArMid');GlobalFonts.registerFromPath(FA+'cairo/files/cairo-arabic-900-normal.woff2','ArBig');
const W=1080,H=1920,FPS=30,END=34;
const V1='فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',V2='إِنَّ مَعَ الْعُسْرِ يُسْرًا';
const O=42.0-6.2,Z1=[42.20,43.62,44.00,44.87].map(x=>x-O),Z2=[49.84,51.78,52.15,53.05].map(x=>x-O);
const T={hook:0,hookEnd:5.7,v1:6.4,v2:14.04,ref:20.0,vEnd:27.0,brand:27.4,clear0:6.8,clear1:17.6};
const cv=createCanvas(W,H),c=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>x*x*(3-2*x),out=x=>1-Math.pow(1-x,3),back=x=>x<=0?0:x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);
let sd=21;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
let m=0,fl=0;// m: 0 Sturm, 1 Morgen; fl: Blitz
const C=(a,b,al=1,k=m)=>{const x=hx(a),y=hx(b);return`rgba(${x.map((v,i)=>cl(mix(v,y[i],k)+fl*70,0,255)|0).join()},${al})`};
const HZ=1190,SX=560;
// Baum (fest erzeugt, damit er nicht flackert)
const seg=[],tips=[];(function grow(x,y,a,len,w,d,par){const id=seg.length,x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;seg.push({x,y,x2,y2,w,d,bend:(rnd()-.5)*len*.22});if(d>=3)tips.push({x:x2,y:y2,d,r:rnd(),q:rnd()});if(d>=7)return;const n=d<1?3:2+(rnd()>.62?1:0);for(let i=0;i<n;i++){const s=(i-(n-1)/2)*(.62+rnd()*.22)+(rnd()-.5)*.28;grow(x2,y2,a+s-(a+Math.PI/2)*.12,len*(.70+rnd()*.12),w*.66,d+1,id)}})(330,1505,-Math.PI/2+.05,150,40,0,-1);
const sway=(x,y,t)=>{const h=cl((1505-y)/640),s=mix(26,6,m);return[x+h*h*(s*Math.sin(t*mix(2.6,1.1,m)+y*.004)+s*.5*Math.sin(t*mix(5.3,2.1,m)+x*.01)+mix(26,4,m)),y]};
const rain=Array.from({length:230},()=>({x:rnd()*1400-150,y:rnd()*H,l:34+rnd()*46,v:1500+rnd()*900,a:.18+rnd()*.35}));
const cloudP=Array.from({length:17},(_,i)=>({x:rnd()*1250-80,y:70+rnd()*640,s:.9+rnd()*1.5,sd:rnd()*9,d:i%2?1:-1,z:rnd()}));
const blob=[[0,0,86],[92,-34,108],[205,-20,96],[300,8,72],[-80,18,58],[140,34,92]];
const grass=Array.from({length:620},()=>({x:rnd()*1120-20,k:rnd(),h:26+rnd()*56,s:rnd()*6,c:rnd()}));
const flowers=Array.from({length:120},()=>({x:rnd()*1100-10,k:.12+rnd()*.86,r:7+rnd()*9,c:Math.floor(rnd()*4),d:rnd(),s:rnd()*6}));
const petals=Array.from({length:46},()=>({x:rnd()*1100,y:rnd()*900,s:rnd()*6,v:36+rnd()*50,r:5+rnd()*6,c:rnd()}));
const hill=x=>1505+Math.sin((x-160)/330)*-26+Math.pow((x-330)/520,2)*42;
function mount(base,amp,seed,a,b,al=1){c.fillStyle=C(a,b,al);c.beginPath();c.moveTo(-10,HZ+20);for(let x=-10;x<=W+10;x+=18){const y=base-amp*(.55*Math.abs(Math.sin(x*.0042+seed))+.3*Math.abs(Math.sin(x*.0093+seed*2.1))+.12*Math.sin(x*.027+seed));c.lineTo(x,y)}c.lineTo(W+10,HZ+20);c.closePath();c.fill()}
function flower(x,y,r,col,mid){c.fillStyle=col;for(let k=0;k<5;k++){const a=k*Math.PI*.4-1.2;c.beginPath();c.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.6,r*.42,a,0,7);c.fill()}c.fillStyle=mid;c.beginPath();c.arc(x,y,r*.32,0,7);c.fill()}
function scene(t){
 fl=0;for(const[a,s]of[[.05,1],[.28,.7],[2.35,.95],[2.62,.5]])if(t>=a)fl=Math.max(fl,s*Math.exp(-(t-a)*7));fl*=1-m;
 let G=c.createLinearGradient(0,0,0,HZ);G.addColorStop(0,C('#0E1420','#14527F'));G.addColorStop(.45,C('#1D2838','#3F8FB8'));G.addColorStop(.76,C('#33414F','#F2C08A'));G.addColorStop(1,C('#46545C','#FFDF9E'));c.fillStyle=G;c.fillRect(0,0,W,HZ+10);
 const sun=sm(p(t,T.clear0+1.5,T.clear1+1.5)),sy=mix(1290,960,sun);
 // Strahlen
 if(sun>0){c.save();c.translate(SX,sy);for(let i=0;i<14;i++){const a=i/14*2*Math.PI+t*.03,w=.075+.03*Math.sin(i*2.3+t*.6);G=c.createRadialGradient(0,0,90,0,0,1150);G.addColorStop(0,`rgba(255,240,190,${.30*sun})`);G.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=G;c.beginPath();c.moveTo(0,0);c.arc(0,0,1200,a-w,a+w);c.closePath();c.fill()}
  for(const[r,al]of[[300,.13],[215,.2],[148,.34]]){c.fillStyle=`rgba(255,238,184,${al*sun})`;c.beginPath();c.arc(0,0,r+4*Math.sin(t*1.3+r),0,7);c.fill()}c.fillStyle=`rgba(255,248,222,${cl(sun*1.6)})`;c.beginPath();c.arc(0,0,92,0,7);c.fill();c.restore()}
 // Regenbogen, solange es noch regnet
 const rb=Math.sin(Math.PI*p(m,.18,1))*.55+.12*p(m,.8,1);if(rb>0){['#E8604C','#F39A3E','#F7D154','#6DC36D','#4C9FD8','#7A6BC9'].forEach((k,i)=>{const[r,g,b]=hx(k);c.strokeStyle=`rgba(${r},${g},${b},${rb*.5})`;c.lineWidth=17;c.beginPath();c.arc(660,1330,690-i*16,Math.PI*1.02,Math.PI*1.98);c.stroke()})}
 mount(1120,330,.9,'#2A3644','#8FB7C4');mount(1165,250,2.4,'#222D3A','#5F94A6');mount(1195,170,4.1,'#1A242F','#3C7480');
 // Wolken
 for(const q of cloudP){const go=sm(p(m,.05+q.z*.25,.75+q.z*.25)),x=q.x+q.d*go*(900+300*q.z)+Math.sin(t*.3+q.sd)*16+(1-m)*t*14*q.d*.4,y=q.y-go*(q.y*.72+10);const al=q.z>.5?mix(1,0,sm(p(go,.35,1))):1;if(al<=0)continue;c.fillStyle=C(q.z>.5?'#2B3645':'#212B38',q.z>.25?'#C3CFD8':'#B4C4D0',al);c.beginPath();for(const[dx,dy,r]of blob){c.moveTo(x+dx*q.s+r*q.s,y+dy*q.s);c.arc(x+dx*q.s,y+dy*q.s,r*q.s,0,7)}c.fill();c.fillStyle=C(q.z>.5?'#313D4D':'#283341','#E3E9EC',al);c.beginPath();for(const[dx,dy,r]of blob.slice(0,4)){const R=r*q.s*.62;c.moveTo(x+dx*q.s+R,y+dy*q.s-r*q.s*.24);c.arc(x+dx*q.s,y+dy*q.s-r*q.s*.24,R,0,7)}c.fill()}
 // Blitz
 if(fl>.25){c.strokeStyle=`rgba(236,243,255,${cl(fl*1.2)})`;c.lineJoin='round';const b0=t<1?[[790,250],[752,430],[806,520],[742,700],[782,790],[728,985]]:[[250,300],[292,470],[238,560],[300,740],[262,960]];for(const[w,a]of[[22,.25],[7,1]]){c.globalAlpha=a;c.lineWidth=w;c.beginPath();b0.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}c.globalAlpha=1}
 // See
 G=c.createLinearGradient(0,HZ,0,1560);G.addColorStop(0,C('#3A4852','#FFD79A'));G.addColorStop(.35,C('#26323D','#7DB9C4'));G.addColorStop(1,C('#151E28','#2A7F95'));c.fillStyle=G;c.fillRect(0,HZ,W,400);
 for(let i=0;i<46;i++){const z=Math.pow(i/46,1.5),y=HZ+6+350*z,w=30+z*120;for(let k=0;k<5;k++){const x=((k*271+i*113+t*(16+z*44)*(i%2?1:-1))%1300+1300)%1300-110;c.strokeStyle=C('#5B6B78','#E9FAF6',.32);c.lineWidth=1.5+z*4;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w/2,y-5-z*6,x+w,y);c.stroke()}
  if(sun>.05){const ww=(40+z*150)*(.6+.4*Math.sin(i*2.7+t*3));c.strokeStyle=`rgba(255,240,190,${.6*sun*(1-z*.6)})`;c.lineWidth=3+z*5;c.beginPath();c.moveTo(SX-ww/2,y);c.lineTo(SX+ww/2,y);c.stroke()}}
 // Huegel
 c.fillStyle=C('#141C1E','#3E7A3F');c.beginPath();c.moveTo(0,H);for(let x=-10;x<=W+10;x+=12)c.lineTo(x,hill(x));c.lineTo(W,H);c.closePath();c.fill();
 G=c.createLinearGradient(0,1480,0,H);G.addColorStop(0,C('#1D2829','#77B255',.9));G.addColorStop(.4,C('#141C1E','#3E7A3F',.5));G.addColorStop(1,C('#0A0F12','#173F33',1));c.fillStyle=G;c.beginPath();c.moveTo(0,H);for(let x=-10;x<=W+10;x+=12)c.lineTo(x,hill(x)+3);c.lineTo(W,H);c.closePath();c.fill();
 tree(t);
 for(const g of grass){const y=hill(g.x)+4+g.k*g.k*330,h=g.h*(.7+g.k*.9)*mix(.72,1,m),b=Math.sin(t*mix(4.4,1.5,m)+g.s+g.x*.01)*h*mix(.32,.12,m)+mix(.45,.08,m)*h;c.strokeStyle=C(g.c<.5?'#1C2826':'#263331',g.c<.33?'#8CC65B':g.c<.7?'#5BA04A':'#2F7A48',.95);c.lineWidth=2.5+g.k*3;c.beginPath();c.moveTo(g.x,y);c.quadraticCurveTo(g.x+b*.3,y-h*.6,g.x+b,y-h);c.stroke()}
 const pal=[['#FFFFFF','#F6C445'],['#FF8FA8','#FFF0C2'],['#FFD65C','#C9762B'],['#B79CF0','#FFF0C2']];
 for(const f of flowers){const k=back(p(t,T.v2-.6+f.d*6.5,T.v2+.3+f.d*6.5));if(k<=0)continue;const y=hill(f.x)+16+f.k*f.k*320,h=(24+f.k*36)*k,b=Math.sin(t*1.5+f.s)*5;c.strokeStyle='#3B8A48';c.lineWidth=3;c.beginPath();c.moveTo(f.x,y);c.quadraticCurveTo(f.x,y-h*.6,f.x+b,y-h);c.stroke();flower(f.x+b,y-h,f.r*(1+f.k*.8)*k,...pal[f.c])}
 // Regen
 const ra=1-sm(p(m,.25,.92));if(ra>0){c.lineCap='round';for(const r of rain){const y=(r.y+t*r.v)%(H+160)-80,x=((r.x-t*r.v*.24)%1400+1400)%1400-150;c.strokeStyle=`rgba(${mix(178,255,m)|0},${mix(198,246,m)|0},${mix(218,225,m)|0},${r.a*ra})`;c.lineWidth=2.6;c.beginPath();c.moveTo(x,y);c.lineTo(x-r.l*.24,y+r.l);c.stroke()}}
 // Voegel und Blueten im Wind
 const bi=p(t,15.3,17.3);if(bi>0){c.strokeStyle=`rgba(24,58,78,${bi*.9})`;c.lineWidth=5;c.lineCap='round';for(let i=0;i<7;i++){const x=1180-(t-15.3)*78-i*52+Math.abs(i-3)*8,y=905+Math.abs(i-3)*26+Math.sin(t*1.7+i)*9,f=10+Math.sin(t*8+i*1.3)*8;c.beginPath();c.moveTo(x-20,y-f);c.quadraticCurveTo(x-7,y-3,x,y);c.quadraticCurveTo(x+7,y-3,x+20,y-f);c.stroke()}}
 const pe=p(t,14.8,17.8);if(pe>0)for(const q of petals){const y=780+((q.y+t*q.v)%900),x=((q.x+t*q.v*.9+Math.sin(t*1.4+q.s)*30)%1140+1140)%1140-30;c.save();c.translate(x,y);c.rotate(t*1.2+q.s);c.globalAlpha=pe*.9;c.fillStyle=q.c<.6?'#FFD3DD':'#FFFFFF';c.beginPath();c.ellipse(0,0,q.r,q.r*.55,0,0,7);c.fill();c.restore()}c.globalAlpha=1}
function tree(t){c.lineCap='round';for(const s of seg){const a=sway(s.x,s.y,t),b=sway(s.x2,s.y2,t);c.strokeStyle=C('#0D1316','#5B3A2A');c.lineWidth=Math.max(2,s.w);c.beginPath();c.moveTo(...a);c.quadraticCurveTo((a[0]+b[0])/2+s.bend,(a[1]+b[1])/2,b[0],b[1]);c.stroke();if(s.w>9){c.strokeStyle=C('#1A2226','#8A5C3E',.7);c.lineWidth=s.w*.28;c.beginPath();c.moveTo(a[0]+s.w*.22,a[1]);c.quadraticCurveTo((a[0]+b[0])/2+s.bend+s.w*.2,(a[1]+b[1])/2,b[0]+s.w*.12,b[1]);c.stroke()}}
 // erst Blaetter, dann Blueten
 for(const q of tips){const k=back(p(t,T.v1+1.6+q.r*5.5,T.v1+2.6+q.r*5.5));if(k<=0)continue;const[x,y]=sway(q.x,q.y,t);c.fillStyle=C('#2E4A38',q.q<.5?'#6DB04F':'#4B9447');for(let j=0;j<3;j++){const a=q.q*6+j*2.1;c.beginPath();c.ellipse(x+Math.cos(a)*11*k,y+Math.sin(a)*11*k,13*k,7*k,a,0,7);c.fill()}}
 for(const q of tips){const k=back(p(t,T.v2-.4+q.q*5.2,T.v2+.8+q.q*5.2));if(k<=0||q.d<4)continue;const[x,y]=sway(q.x,q.y,t);flower(x+(q.r-.5)*16,y+(q.q-.5)*14,(11+q.r*9)*k,q.r<.6?'#FFC4D2':'#FFFFFF','#F08BA4')}}
function words(str,y,maxW,z,t,fade){let size=150;c.font=`${size}px Vers`;c.direction='rtl';c.textAlign='right';size*=maxW/c.measureText(str).width;size=Math.min(size,168);c.font=`${size}px Vers`;const total=c.measureText(str).width,ws=str.split(' '),sp=c.measureText(' ').width;let x=W/2-20+total/2;
 ws.forEach((w,i)=>{const a=sm(p(t,z[i]-.14,z[i]+.42))*fade,wd=c.measureText(w).width;if(a>0){c.save();c.globalAlpha=a;c.shadowColor='rgba(6,22,36,.8)';c.shadowBlur=30;c.fillStyle='#FFF9EA';const yy=y+(1-a)*14;c.fillText(w,x,yy);c.shadowBlur=9;c.fillText(w,x,yy);c.restore()}x-=wd+sp})}
function line(s,y,size,col,a,f='ArMid'){if(a<=0)return;c.save();c.globalAlpha=a;c.direction='rtl';c.textAlign='center';c.font=`${size}px ${f}`;c.shadowColor='rgba(6,22,36,.85)';c.shadowBlur=24;c.fillStyle=col;c.fillText(s,W/2-20,y);c.restore()}
function draw(t){m=sm(p(t,T.clear0,T.clear1));c.globalAlpha=1;c.globalCompositeOperation='source-over';scene(t);
 const d=mix(.30,.20,m)*(1-p(t,T.vEnd,T.vEnd+.8)*.5);let G=c.createLinearGradient(0,150,0,940);G.addColorStop(0,'rgba(8,24,38,0)');G.addColorStop(.35,`rgba(8,24,38,${d})`);G.addColorStop(.75,`rgba(8,24,38,${d})`);G.addColorStop(1,'rgba(8,24,38,0)');c.fillStyle=G;c.fillRect(0,150,W,790);
 const ho=(1-p(t,T.hookEnd-.6,T.hookEnd));line('إلى كلِّ مَن يمرُّ',470,92,'#FFF6E2',ho,'ArBig');line('بوقتٍ صعب…',600,92,'#FFD98A',ho*p(t,.5,1.1),'ArBig');
 const f=1-p(t,T.vEnd-.7,T.vEnd);words(V1,425,820,Z1,t,f);words(V2,725,765,Z2,t,f);
 const ra=sm(p(t,T.ref,T.ref+1))*f;if(ra>0){c.fillStyle=`rgba(9,34,52,${.62*ra})`;c.beginPath();c.roundRect(170,826,700,146,46);c.fill()}
 line('سورة الشَّرح · الآيتان ٥ و٦',884,48,'#FFF6E2',sm(p(t,T.ref,T.ref+1))*f);line('تلاوة الشيخ ماهر المعيقلي',946,40,'#FFE2A0',sm(p(t,T.ref+.4,T.ref+1.4))*f);
 line('سؤال ونور',500,120,'#FFF6E2',sm(p(t,T.brand,T.brand+.9)),'ArBig');line('آيةٌ وعلمٌ كلَّ أسبوع',605,54,'#FFE7B0',sm(p(t,T.brand+.5,T.brand+1.4)));
 const e=p(t,END-.7,END);if(e){c.globalAlpha=e;c.fillStyle='#0B1F2E';c.fillRect(0,0,W,H);c.globalAlpha=1}}
if(process.argv[2]==='stills'){const ts=process.argv.slice(3).map(Number),n=ts.length,sh=createCanvas(540*4,960*Math.ceil(n/4)),z=sh.getContext('2d');ts.forEach((t,i)=>{draw(t);z.drawImage(cv,540*(i%4),960*Math.floor(i/4),540,960)});fs.writeFileSync('stills.jpg',sh.toBuffer('image/jpeg',90))}
else if(process.argv[2]==='voll'){draw(+process.argv[3]);fs.writeFileSync('voll.png',cv.toBuffer('image/png'))}
else(async()=>{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i','audio3.wav','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<Math.round(END*FPS);f++){draw(f/FPS);if(!ff.stdin.write(Buffer.from(c.getImageData(0,0,W,H).data.buffer)))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();ff.on('close',x=>{if(!x)fs.renameSync('tmp.mp4','Vers-01-mit-Rezitation.mp4');console.log('exit',x)})})()
