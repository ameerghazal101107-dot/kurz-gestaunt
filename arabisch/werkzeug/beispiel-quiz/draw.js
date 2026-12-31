const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const fs=require('fs');const {spawn}=require('child_process');
const F='node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-';
GlobalFonts.registerFromPath(F+'800-normal.woff2','Big');GlobalFonts.registerFromPath(F+'600-normal.woff2','Mid');
const A='node_modules/@fontsource/cairo/files/cairo-arabic-';GlobalFonts.registerFromPath(A+'900-normal.woff2','ArBig');GlobalFonts.registerFromPath(A+'700-normal.woff2','ArMid');
const W=1080,H=1920,FPS=30,L=JSON.parse(fs.readFileSync('len.json'));
const T0=.25,CD=T0+L[0]+.25,REV=CD+3,END=REV+5.2;
fs.writeFileSync('times.json',JSON.stringify({T0,CD,REV,END}));
const cv=createCanvas(W,H),c=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3),back=x=>x<=0?0:x>=1?1:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
let K=0;// 0 grau, 1 farbig
function C(h,a=1){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const l=(r*.3+g*.59+b*.11)*.5+6;return`rgba(${mix(l,r,K)|0},${mix(l,g,K)|0},${mix(l*1.06,b,K)|0},${a})`}
const VX=520,HY=800;let o=0;
const Z=s=>Math.pow(s,1.7);
const base=(s,d)=>{const z=Z(s);return[VX+d*(5*Math.min(1,o*20)+470*o*z),HY+6+560*z]};
const top=(s,d)=>{const z=Z(s);return[VX+d*(5*Math.min(1,o*20)+(470*o+130*o)*z),HY+4+mix(560,-470,o)*z]};
const at=(s,v,d)=>{const a=base(s,d),b=top(s,d);return[mix(a[0],b[0],v),mix(a[1],b[1],v)]};
const SM=1.25;// ueber den Bildrand hinaus
const fish=Array.from({length:30},()=>({s:.5+rnd()*.7,v:.12+rnd()*.7,d:rnd()>.5?1:-1,k:.7+rnd()*.8,sp:.012+rnd()*.02,w:rnd()*6,c:Math.floor(rnd()*3)}));
const drops=Array.from({length:90},()=>({s:.25+rnd()*.95,d:rnd()>.5?1:-1,ph:rnd(),h:30+rnd()*110,x:(rnd()-.5)*90,r:2+rnd()*5}));
const peb=Array.from({length:70},()=>({s:.25+rnd()*.85,u:(rnd()*2-1)*.86,r:2+rnd()*8,c:rnd()}));
const cloud=(x,y,s,a)=>{c.fillStyle=C('#FFE9C9',a);c.beginPath();for(const[dx,dy,r]of[[0,0,34],[42,-16,44],[92,-6,36],[132,4,24],[-36,8,22]]){c.moveTo(x+dx*s+r*s,y+dy*s);c.arc(x+dx*s,y+dy*s,r*s,0,7)}c.rect(x-50*s,y+4*s,200*s,24*s);c.fill()};
function poly(pts,f){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()}
const N=40,ss=Array.from({length:N+1},(_,i)=>i/N*SM);
function sceneSky(t){let G=c.createLinearGradient(0,0,0,HY);G.addColorStop(0,C('#123A5E'));G.addColorStop(.42,C('#2E7C93'));G.addColorStop(.78,C('#F0A860'));G.addColorStop(1,C('#FFD98A'));c.fillStyle=G;c.fillRect(0,0,W,HY+10);
 for(const[r,a]of[[300,.14],[225,.2],[160,.32]]){c.fillStyle=C('#FFE7A6',a);c.beginPath();c.arc(VX,HY-75,r+Math.sin(t*1.4+r)*5,0,7);c.fill()}
 c.fillStyle=C('#FFF4CF');c.beginPath();c.arc(VX,HY-75,104,0,7);c.fill();
 cloud(90+t*5,560,1,.5);cloud(740-t*4,610,.85,.45);cloud(350+t*3,655,.5,.4);
 c.strokeStyle=C('#1B3B4A');c.lineCap='round';c.lineWidth=5;if(o<.25)for(let i=0;i<5;i++){const x=640+i*46+(i%2)*14+t*9,y=575-(i%3)*24,f=9+Math.sin(t*7+i)*7;c.beginPath();c.moveTo(x-17,y-f);c.quadraticCurveTo(x-6,y-3,x,y);c.quadraticCurveTo(x+6,y-3,x+17,y-f);c.stroke()}
 // fernes Ufer
 c.fillStyle=C('#8C5A3C');c.beginPath();c.moveTo(0,HY+8);c.lineTo(0,HY-26);c.quadraticCurveTo(140,HY-74,290,HY-26);c.quadraticCurveTo(400,HY-48,470,HY-14);c.quadraticCurveTo(560,HY-24,640,HY-16);c.quadraticCurveTo(780,HY-84,930,HY-34);c.quadraticCurveTo(1010,HY-58,W,HY-30);c.lineTo(W,HY+8);c.fill();
 c.strokeStyle=C('#4B3428');c.fillStyle=C('#2F5B3C');for(const[x,h]of[[410,52],[436,38],[628,46],[652,60]]){c.lineWidth=5;c.beginPath();c.moveTo(x,HY-8);c.quadraticCurveTo(x+5,HY-h*.6,x+2,HY-h);c.stroke();for(let a=0;a<6;a++){const an=-Math.PI*(a/5);c.beginPath();c.ellipse(x+2+Math.cos(an)*13,HY-h+Math.sin(an)*8,14,4,an*.6,0,7);c.fill()}}}
function sand(t){const l=ss.map(s=>base(s,-1)),r=ss.map(s=>base(s,1));let G=c.createLinearGradient(0,HY,0,HY+640);G.addColorStop(0,C('#FFE2A0'));G.addColorStop(.35,C('#EDBE78'));G.addColorStop(1,C('#B97B49'));poly([...l,...r.reverse()],G);
 if(o<.05)return;c.save();c.beginPath();[...ss.map(s=>base(s,-1)),...ss.map(s=>base(s,1)).reverse()].forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();
 for(let i=2;i<17;i++){const s=i/14,z=Z(s),y=HY+6+560*z;c.strokeStyle=C(i%2?'#CF9558':'#FFD798',.55);c.lineWidth=2+z*9;c.beginPath();for(let k=0;k<=20;k++){const u=k/10-1,x=VX+u*(5+470*o*z);const yy=y+Math.sin(k*1.1+i*1.9)*z*11;k?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke()}
 // Lichtbahn
 G=c.createLinearGradient(0,HY,0,HY+420);G.addColorStop(0,C('#FFF6D2',.85));G.addColorStop(1,C('#FFF6D2',0));poly([[VX-6,HY],[VX+6,HY],[VX+150*o,HY+430],[VX-150*o,HY+430]],G);
 for(const q of peb){const z=Z(q.s),x=VX+q.u*(470*o*z),y=HY+6+560*z,r=q.r*(.35+z*1.2);c.fillStyle=C('#7A4E31',.35);c.beginPath();c.ellipse(x+r*.4,y+r*.5,r*1.3,r*.5,0,0,7);c.fill();c.fillStyle=C(q.c<.4?'#8D7F78':q.c<.75?'#D9C6AE':'#B0634A');c.beginPath();c.ellipse(x,y,r*1.15,r*.8,0,0,7);c.fill()}
 // Seesterne, Muscheln
 for(const[u,s,R,co]of[[-.45,.72,34,'#F0644B'],[.5,.6,24,'#F58B4C'],[.18,.8,20,'#F3E3CF']]){const z=Z(s),x=VX+u*470*o*z,y=HY+6+560*z;c.save();c.translate(x,y);c.scale(o,.62*o);c.rotate(u*3);c.fillStyle=C('#7A4E31',.4);c.beginPath();c.arc(6,10,R*.8,0,7);c.fill();c.fillStyle=C(co);c.strokeStyle=C(co);c.lineJoin='round';c.lineWidth=R*.32;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5,q=k%2?R*.36:R;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();c.stroke();c.fillStyle=C('#FFE3C2',.8);for(let k=0;k<5;k++)for(const q of[.25,.5,.75]){c.beginPath();c.arc(Math.cos(k*Math.PI*.4)*R*q,Math.sin(k*Math.PI*.4)*R*q,R*.06,0,7);c.fill()}c.restore()}
 c.restore()}
function fishy(x,y,sz,dir,co,t,w){c.save();c.translate(x,y);c.scale(dir*sz,sz);c.fillStyle=co;const wag=Math.sin(t*6+w)*5;c.beginPath();c.moveTo(30,0);c.bezierCurveTo(14,-17,-14,-15,-26,-2);c.lineTo(-44,-14+wag);c.lineTo(-39,0+wag*.4);c.lineTo(-44,14+wag);c.lineTo(-26,3);c.bezierCurveTo(-14,15,14,16,30,0);c.fill();c.beginPath();c.moveTo(4,-13);c.lineTo(-10,-23);c.lineTo(-12,-11);c.fill();c.fillStyle=C('#062A3A');c.beginPath();c.arc(18,-3,2.6,0,7);c.fill();c.restore()}
function whale(x,y,sz,t){c.save();c.translate(x,y);c.scale(sz,sz);c.rotate(-.12+Math.sin(t*.8)*.03);c.fillStyle=C('#0C4A6B');c.beginPath();c.moveTo(150,6);c.bezierCurveTo(120,-58,10,-66,-80,-24);c.bezierCurveTo(-120,-8,-150,-10,-172,-20);c.bezierCurveTo(-196,-52,-222,-52,-232,-44);c.bezierCurveTo(-214,-30,-206,-14,-204,-4);c.bezierCurveTo(-216,8,-222,24,-218,36);c.bezierCurveTo(-198,34,-182,20,-172,6);c.bezierCurveTo(-110,34,-20,62,60,54);c.bezierCurveTo(118,48,150,30,150,6);c.fill();
 c.fillStyle=C('#8CC7D2');c.beginPath();c.moveTo(150,10);c.bezierCurveTo(110,26,40,30,-30,34);c.bezierCurveTo(10,56,60,58,86,50);c.bezierCurveTo(124,42,148,28,150,10);c.fill();c.strokeStyle=C('#0C4A6B',.6);c.lineWidth=2.5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(136-i*6,20+i*6);c.quadraticCurveTo(70,34+i*5,-4+i*14,38+i*3.6);c.stroke()}
 c.fillStyle=C('#083A56');c.beginPath();c.moveTo(48,30);c.bezierCurveTo(40,64,14,86,-12,90);c.bezierCurveTo(-8,66,6,42,20,30);c.fill();c.fillStyle=C('#F2FBFF');c.beginPath();c.arc(104,2,5,0,7);c.fill();c.fillStyle=C('#062A3A');c.beginPath();c.arc(105,2,3,0,7);c.fill();c.restore()}
function water(d,t){const B=ss.map(s=>base(s,d)),Tt=ss.map(s=>top(s,d)),ex=d<0?-60:W+60;
 // Meeresoberflaeche (sichtbar, solange das Meer noch niedrig ist)
 let G=c.createLinearGradient(0,HY,0,HY+600);G.addColorStop(0,C('#5FC2C0'));G.addColorStop(.3,C('#1F8FA3'));G.addColorStop(1,C('#0B4A6E'));
 if(Tt[N][1]>HY+3)poly([[VX,HY+2],...Tt,[Tt[N][0],H],[ex,H],[ex,HY+2]],G);
 if(Tt[N][1]>HY+3){c.save();c.beginPath();[[VX,HY+2],...Tt,[Tt[N][0],H],[ex,H],[ex,HY+2]].forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();for(let i=1;i<26;i++){const z=Math.pow(i/25,1.8),y=HY+4+620*z;c.strokeStyle=C(i%3?'#8FDCD6':'#E8FBF7',(.5)*(1-o));c.lineWidth=1.5+z*7;for(let k=0;k<7;k++){const x=((k*263+i*97+t*(14+z*50))%1300)-110,w=40+z*130;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w/2,y-10*z-3,x+w,y);c.stroke()}}c.restore()}
 if(o<.03)return;
 // Wand
 c.save();c.beginPath();[...B,...Tt.slice().reverse()].forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();
 G=c.createLinearGradient(VX,0,d<0?0:W,0);G.addColorStop(0,C('#A6E8D8'));G.addColorStop(.25,C('#3DB4B8'));G.addColorStop(.62,C('#1481A0'));G.addColorStop(1,C('#0A517A'));c.fillStyle=G;c.fillRect(-60,0,W+120,H);
 for(let j=0;j<9;j++){const v0=j/9,v1=v0+.055;poly([...ss.map((s,i)=>at(s,v0+Math.sin(s*8+j*2+t*1.1)*.016,d)),...ss.map((s,i)=>at(s,v1+Math.sin(s*7+j*2.6+t*.9)*.02,d)).reverse()],C(j%2?'#7FDCD6':'#0B5F86',j%2?.22:.24))}
 for(let j=0;j<16;j++){const v=.05+j*.06;c.strokeStyle=C('#D9FBF3',.34);c.lineCap='round';for(let q=0;q<4;q++){const s0=((q*.31+j*.137+t*.05)%1.2)+.06;c.lineWidth=1+Z(s0)*7;c.beginPath();for(let k=0;k<=5;k++){const s=s0+k*.018,pt=at(s,v+Math.sin(s*9+j)*.012,d);k?c.lineTo(...pt):c.moveTo(...pt)}c.stroke()}}
 if(d<0){const q=at(.83,.56,-1);whale(q[0]+4+t*5,q[1],.74,t)}
 for(const f of fish){if(f.d!==d)continue;const s=.42+((f.s+t*f.sp)%.72),[x,y]=at(s,f.v+Math.sin(t+f.w)*.012,d);if(d<0&&x<400&&f.v>.3&&f.v<.82)continue;fishy(x,y,Z(s)*f.k*1.05,-d,C(['#FFB347','#FF7A59','#CFF5EA'][f.c],.95),t,f.w)}
 // Algen und Korallen am Fuss
 for(let i=0;i<9;i++){const s=.5+i*.075,[x,y]=base(s,d),z=Z(s);c.strokeStyle=C(i%3===0?'#E8664F':i%3===1?'#2F8F62':'#1D6E58');c.lineWidth=4+z*9;for(let k=-1;k<2;k++){const h=(60+((i*37)%50))*z*1.4;c.beginPath();c.moveTo(x+d*(12+k*10*z),y);c.bezierCurveTo(x+d*(12+k*16*z)+Math.sin(t*2+i+k)*7,y-h*.4,x+d*(22+k*22*z)-Math.sin(t*2+i)*9,y-h*.7,x+d*(16+k*26*z)+Math.sin(t*2+i+k)*13,y-h);c.stroke()}}
 G=c.createLinearGradient(0,HY-420,0,HY+500);G.addColorStop(0,C('#F6FFFA',.22));G.addColorStop(.5,C('#F6FFFA',0));G.addColorStop(1,C('#04263C',.5));c.fillStyle=G;c.fillRect(-60,0,W+120,H);c.restore();
 // Schaumkrone und Schaum am Fuss
 for(const[co,off,k]of[['#8EDFDA',9,1.18],['#FFFFFF',0,1]]){c.fillStyle=C(co);c.beginPath();for(let i=0;i<72;i++){const s=.03+i/72*1.2,z=Z(s),q=top(s,d),r=(3+z*40)*k*o*(.78+.3*Math.sin(i*2.3)+.1*Math.sin(t*5+i));const x=q[0]-d*(r*.42)+Math.sin(t*3+i)*2*z,y=q[1]+off*z+Math.sin(i*1.7+t*4)*4*z;c.moveTo(x+r,y);c.arc(x,y,Math.max(.5,r),0,7)}c.fill()}
 c.fillStyle=C('#DDF7F2');c.beginPath();for(let i=0;i<72;i++){const s=.03+i/72*1.2,z=Z(s),q=top(s,d),r=(1.5+z*17)*o*(.7+.3*Math.sin(i*3.1));const x=q[0]-d*(z*20)+Math.sin(i)*9*z,y=q[1]+z*13;c.moveTo(x+r,y);c.arc(x,y,Math.max(.4,r),0,7)}c.fill();
 c.fillStyle=C('#F4FFFC');c.beginPath();for(let i=0;i<64;i++){const s=.05+i/64*1.2,z=Z(s),q=base(s,d),r=(1.5+z*17)*(.7+.3*Math.sin(i*2.9+t*3));c.moveTo(q[0]+r,q[1]);c.arc(q[0]-d*2,q[1],Math.max(.4,r),0,7)}c.fill();
 c.fillStyle=C('#FFFFFF',.9);for(const q of drops){if(q.d!==d)continue;const k=(q.ph+t*.55)%1,z=Z(q.s),b=top(q.s,d);c.globalAlpha=1-k;c.beginPath();c.arc(b[0]+q.x*z*k-d*30*z*k,b[1]-Math.sin(k*Math.PI)*q.h*z*o,q.r*(.4+z*.8)*o,0,7);c.fill()}c.globalAlpha=1}
function txt(s,x,y,size,col,f='Big',al='center',a=1,sc=1){if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);c.scale(sc,sc);c.font=`${size}px ${f==='Big'?'ArBig, Big':'ArMid, Mid'}`;c.direction='rtl';c.textAlign=al;c.shadowColor='rgba(4,16,26,.85)';c.shadowBlur=20;c.fillStyle=col;c.fillText(s,0,0);c.restore()}
const DK='#07141F';
function draw(t){o=t<REV?0:io(p(t,REV,REV+1.7));K=io(p(t,REV,REV+.9));c.globalAlpha=1;
 sceneSky(t);sand(t);water(-1,t);water(1,t);
 // heller Riss kuendigt sich an
 if(t<REV+.4){const k=.35+.35*Math.sin(t*4)**2;c.strokeStyle=`rgba(255,236,180,${k*(1-p(t,REV,REV+.4))})`;c.fillStyle=c.strokeStyle;c.beginPath();c.moveTo(VX,HY+4);c.lineTo(VX+9,HY+330);c.lineTo(VX-9,HY+330);c.fill()}
 if(t>=REV&&t<REV+.5){c.fillStyle=`rgba(255,248,220,${.55*(1-p(t,REV,REV+.5))})`;c.fillRect(0,0,W,H)}
 let G=c.createLinearGradient(0,0,0,560);G.addColorStop(0,'rgba(7,20,31,.93)');G.addColorStop(.62,'rgba(7,20,31,.62)');G.addColorStop(1,'rgba(7,20,31,0)');c.fillStyle=G;c.fillRect(0,0,W,560);
 G=c.createLinearGradient(0,1110,0,1330);G.addColorStop(0,'rgba(7,20,31,0)');G.addColorStop(1,'rgba(7,20,31,1)');c.fillStyle=G;c.fillRect(0,1110,W,220);c.fillStyle='rgba(7,20,31,1)';c.fillRect(0,1330,W,H);
 txt('مين النبي اللي',540,275,88,'#FFF6E2');txt('انشقّ له البحر؟',540,385,88,'#FFF6E2');
 if(t>=REV){const k=p(t,REV+.05,REV+.45);txt('موسى',540,530,150,'#FFD25E','Big','center',cl(k*3),mix(.6,1,back(k)));txt('عليه السلام',540,604,50,'#FFF6E2','Mid','center',p(t,REV+.5,REV+.8))}
 if(t>=CD-.2&&t<REV){const n=Math.max(1,3-Math.floor(Math.max(0,t-CD)));c.fillStyle='rgba(7,20,31,.88)';c.beginPath();c.arc(VX+20,1180,62,0,7);c.fill();c.strokeStyle='#38505F';c.lineWidth=10;c.stroke();c.strokeStyle='#FFD25E';c.lineCap='round';c.beginPath();c.arc(VX+20,1180,62,-Math.PI/2,-Math.PI/2+2*Math.PI*(1-p(t,CD,REV)));c.stroke();txt(String(n),VX+20,1203,64,'#FFF6E2')}
 if(process.env.ST){c.fillStyle='rgba(255,210,94,.95)';c.beginPath();c.roundRect(400,1690,280,70,35);c.fill();c.save();c.direction='ltr';c.font='40px Big';c.textAlign='center';c.fillStyle='#07141F';c.fillText('Stimme '+process.env.ST,540,1739);c.restore()}
 // Liste, von rechts nach links; rechts bleibt Platz fuer die TikTok-Knoepfe
 const row=(x,y,n,s,act)=>{if(act){c.fillStyle='rgba(255,210,94,.16)';c.beginPath();c.roundRect(x-370,y-38,386,52,12);c.fill()}txt(String(n),x-4,y,36,s?'#FFD25E':act?'#FFF6E2':'#6F8896','Big','right');if(s)txt(s,x-48,y,38,'#FFF6E2','Big','right',p(t,REV+.4,REV+.7));else{c.strokeStyle=act?'#FFD25E':'#38505F';c.lineWidth=4;c.beginPath();c.moveTo(x-48,y-11);c.lineTo(x-182,y-11);c.stroke()}};
 const X1=885,X2=460;
 txt('سهل',X1,1330,36,'#7FE0A0','Mid','right');row(X1,1384,1,t>=REV+.4?'موسى':null,true);row(X1,1438,2);row(X1,1492,3);
 txt('متوسط',X2,1330,36,'#FFC27A','Mid','right');row(X2,1384,4);row(X2,1438,5);
 txt('صعب',X1,1552,36,'#FF8E72','Mid','right');row(X1,1606,6);txt('مستحيل',X2,1552,36,'#C6A2FF','Mid','right');row(X2,1606,7);
}
if(process.argv[2]==='stills'){const ts=process.argv.slice(3).map(Number),n=ts.length,sh=createCanvas(540*Math.min(4,n),960*Math.ceil(n/4)),z=sh.getContext('2d');ts.forEach((t,i)=>{draw(t);z.drawImage(cv,540*(i%4),960*Math.floor(i/4),540,960)});fs.writeFileSync('stills.jpg',sh.toBuffer('image/jpeg',90))}
else(async()=>{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i','audio.wav','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<Math.round(END*FPS);f++){draw(f/FPS);if(!ff.stdin.write(Buffer.from(c.getImageData(0,0,W,H).data.buffer)))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();ff.on('close',x=>{if(!x)fs.renameSync('tmp.mp4',`teil${process.env.ST}.mp4`);console.log('exit',x)})})()
