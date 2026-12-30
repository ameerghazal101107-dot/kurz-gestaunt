const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const fs=require('fs');const {spawn}=require('child_process');
const F='node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-';
GlobalFonts.registerFromPath(F+'800-normal.woff2','Big');GlobalFonts.registerFromPath(F+'600-normal.woff2','Mid');
const W=1080,H=1920,FPS=30,{S,B,END}=JSON.parse(fs.readFileSync('plan.json'));const HZ=1330;
const COL={blue:[[190,215,255],[62,112,255]],red:[[255,205,190],[255,52,58]],green:[[215,255,215],[40,224,110]],gold:[[255,240,200],[255,176,52]],violet:[[240,210,255],[176,84,255]],white:[[255,255,255],[214,226,255]],fade:[[190,215,255],[62,112,255]]};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,out=x=>1-Math.pow(1-x,3);
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(const b of B){const n=b.k==='big'?190:b.k==='willow'?95:b.k==='ring'?56:120;b.P=[];b.life=b.k==='willow'?3.3:b.k==='big'?2.5:2.1;
 for(let i=0;i<n;i++){let vx,vy,m;if(b.k==='ring'){const a=i/n*2*Math.PI;vx=Math.cos(a);vy=Math.sin(a)*.55+Math.cos(a)*.22;m=780}
  else{const z=1-2*(i+.5)/n,a=i*2.39996,r=Math.sqrt(1-z*z);vx=r*Math.cos(a);vy=z;const inner=b.k==='big'&&i%4===0;m=(inner?430:880)*(0.93+rnd()*.12);if(b.k==='willow')m=680*(.75+rnd()*.35)}
  b.P.push({vx:vx*m*b.r,vy:vy*m*b.r-40,l:b.life*(.72+rnd()*.28),tw:rnd()*6.28,in:b.k==='big'&&i%4===0})}
 b.sx=b.x+(rnd()-.5)*120}
const stars=Array.from({length:120},()=>({x:rnd()*W,y:rnd()*1150,r:.8+rnd()*1.7,w:rnd()*6}));
const L=createCanvas(W,HZ),g=L.getContext('2d'),sm=createCanvas(W/8,Math.ceil(HZ/8)),q=sm.getContext('2d');
const cv=createCanvas(W,H),c=cv.getContext('2d');
function pos(b,P,a){const k=b.k==='willow'?1.7:2.5,e=(1-Math.exp(-k*a))/k,gr=b.k==='willow'?120:62;return[b.x+P.vx*e,b.y+P.vy*e+gr*a*a*.5*(b.k==='willow'?1.25:1)]}
// Stadt
const houses=[];let hx=-20;while(hx<W+40){const w=70+rnd()*70,h=46+rnd()*66;houses.push({x:hx,w,h,g:rnd()>.35,win:Array.from({length:5},()=>rnd()>.5)});hx+=w-2}
function city(){c.fillStyle='#070A18';for(const h of houses){c.fillRect(h.x,HZ-h.h,h.w,h.h+2);if(h.g){c.beginPath();c.moveTo(h.x-5,HZ-h.h+1);c.lineTo(h.x+h.w/2,HZ-h.h-h.w*.42);c.lineTo(h.x+h.w+5,HZ-h.h+1);c.fill()}}
 c.fillRect(926,HZ-140,52,142);c.beginPath();c.moveTo(918,HZ-138);c.lineTo(952,HZ-228);c.lineTo(986,HZ-138);c.fill();
 c.fillStyle='#FFC978';for(const h of houses)h.win.forEach((w,i)=>{if(w){const x=h.x+14+(i%3)*22,y=HZ-h.h+14+Math.floor(i/3)*24;if(x<h.x+h.w-14&&y<HZ-14)c.fillRect(x,y,7,10)}})}
function person(x,y,s,arm){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.arc(0,-112,25,0,7);c.fill();c.beginPath();c.moveTo(-36,0);c.bezierCurveTo(-44,-62,-30,-86,0,-86);c.bezierCurveTo(30,-86,44,-62,36,0);c.fill();c.restore()}
function layer(t){g.globalCompositeOperation='source-over';g.clearRect(0,0,W,HZ);g.globalCompositeOperation='lighter';g.lineCap='round';let light=0,lc=[0,0,0];
 for(const b of B){const a=t-b.t,[c0,c1]=COL[b.c];
  if(a<0&&a>-.85){const k=(a+.85)/.85;const Y=u=>mix(HZ-30,b.y,1-Math.pow(1-u,1.9)),X=u=>mix(b.sx,b.x,u);for(let i=0;i<9;i++){const u=k-i*.022;if(u<0)break;const v=Math.max(0,u-.022);g.strokeStyle=`rgba(255,214,150,${(.75*(1-i/9)).toFixed(3)})`;g.lineWidth=5-i*.4;g.beginPath();g.moveTo(X(u),Y(u));g.lineTo(X(v),Y(v));g.stroke()}continue}
  if(a<0||a>b.life)continue;
  const fl=Math.exp(-a*3.2)*b.r;light+=fl;for(let i=0;i<3;i++)lc[i]+=c1[i]*fl;
  if(a<.16){g.fillStyle=`rgba(255,255,255,${(1-a/.16).toFixed(3)})`;g.beginPath();g.arc(b.x,b.y,70*b.r,0,7);g.fill()}
  for(const P of b.P){if(a>P.l)continue;const f=a/P.l;let al=f<.6?1:1-(f-.6)/.4;if(f>.55)al*=.55+.45*Math.sin(t*34+P.tw);
   const w=p(a,.0,.35);let col=[0,1,2].map(i=>mix(c0[i],(P.in?c0:c1)[i],w));
   if(b.c==='fade'){const v=p(a,.45,1.15);col=col.map((x,i)=>mix(x,[205,208,220][i],v));al*=mix(1,.62,v)}
   const n=b.k==='willow'?11:6,dt=b.k==='willow'?.055:.035;let[x,y]=pos(b,P,a);
   for(let i=1;i<=n;i++){const aa=a-i*dt;if(aa<0)break;const[x2,y2]=pos(b,P,aa);g.strokeStyle=`rgba(${col.map(v=>v|0).join()},${(al*Math.pow(1-(i-1)/n,1.3)*.85).toFixed(3)})`;g.lineWidth=(b.k==='willow'?4:5.5)*(1-(i-1)/n*.6)*(1-f*.35);g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();x=x2;y=y2}}}
 q.globalCompositeOperation='source-over';q.clearRect(0,0,sm.width,sm.height);q.filter='blur(3px)';q.drawImage(L,0,0,sm.width,sm.height);q.filter='none';
 return[light,lc]}
const CAP=[["Blau ist beim Feuerwerk","die schwierigste Farbe."],["Jede Farbe kommt von","einem anderen Metall."],["Strontium","leuchtet rot",'#FF6A66'],["Barium","leuchtet grün",'#4FE88C'],["Natrium","leuchtet goldgelb",'#FFC24D'],["Kupfer","leuchtet blau",'#7FA3FF'],["Aber nur bei der","richtigen Temperatur."],["Zu heiß?","Das Blau verblasst."],["Siehst du an Silvester","ein richtig sattes Blau,"],["dann ist das","echte Kunst."],["Guten Rutsch!",""]];
function cap(t){for(let i=0;i<S.length;i++){const st=i===0?0:S[i][1]-.12,en=i<S.length-1?S[i+1][1]-.14:END-.5;if(t<st||t>en)continue;const a=(i===0?1:out(p(t,st,st+.22)))*(1-p(t,en-.14,en));if(a<=0)return;
 const[A,Z,k]=CAP[i];c.save();c.globalAlpha=a;c.textAlign='center';c.shadowColor='rgba(3,5,16,.95)';c.shadowBlur=26;const y=(1-out(p(t,st,st+.3)))*(i?16:0);
 if(k){c.fillStyle=k;c.font='138px Big';c.fillText(A,540,1100+y);c.fillStyle='#F4F1E8';c.font='68px Mid';c.fillText(Z,540,1190+y)}
 else if(!Z){c.fillStyle='#F4F1E8';c.font='132px Big';c.fillText(A,540,1120+y)}
 else{c.fillStyle='#F4F1E8';c.font='76px Big';c.fillText(A,540,1090+y);c.fillText(Z,540,1180+y)}
 c.restore()}}
function draw(t){const[li,lc]=layer(t);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 let G=c.createLinearGradient(0,0,0,HZ);G.addColorStop(0,'#060818');G.addColorStop(.65,'#101A3C');G.addColorStop(1,'#2B2F5C');c.fillStyle=G;c.fillRect(0,0,W,HZ);
 c.fillStyle='#DDE4FF';for(const s of stars){c.globalAlpha=.35+.3*Math.sin(t*1.5+s.w);c.beginPath();c.arc(s.x,s.y,s.r,0,7);c.fill()}c.globalAlpha=1;
 c.globalCompositeOperation='lighter';
 if(li>.01){const R=c.createRadialGradient(540,640,0,540,640,1100),m=Math.min(.42,li*.36);const k=lc.map(v=>Math.min(255,v/li)|0).join();R.addColorStop(0,`rgba(${k},${m.toFixed(3)})`);R.addColorStop(1,`rgba(${k},0)`);c.fillStyle=R;c.fillRect(0,0,W,HZ)}
 c.globalAlpha=.95;c.drawImage(sm,0,0,W,HZ);c.globalAlpha=1;c.drawImage(L,0,0);
 c.globalCompositeOperation='source-over';city();
 G=c.createLinearGradient(0,HZ,0,H);G.addColorStop(0,'#1C2248');G.addColorStop(.5,'#0C1130');G.addColorStop(1,'#05071A');c.fillStyle=G;c.fillRect(0,HZ,W,H-HZ);
 c.globalCompositeOperation='lighter';const hh=H-HZ,n=59;for(let i=0;i<n;i++){const y0=i*hh/n,sy=HZ-(i+1)*(HZ/n)*.98;const amp=3+i*.55;const dx=Math.sin(i*.9+t*2.1)*amp+Math.sin(i*2.3-t*1.3)*amp*.5;c.globalAlpha=.85*(1-i/n*.5);c.drawImage(sm,0,Math.max(0,sy/8),sm.width,Math.max(.5,HZ/n/8),dx-12,HZ+y0,W+24,hh/n+1);c.globalAlpha=.55*(1-i/n*.6);c.drawImage(L,0,Math.max(0,sy),W,HZ/n,dx*1.4,HZ+y0,W,hh/n+.5)}
 c.globalAlpha=.10;c.strokeStyle='#9FB2FF';c.lineWidth=2;for(let i=0;i<34;i++){const y=HZ+14+i*17,x=((i*211+t*(8+i%5*3))%1200)-60,w=60+(i*37)%90;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke()}
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 c.fillStyle='#03040E';c.fillRect(0,1560,500,20);for(const x of[60,220,380,470])c.fillRect(x,1575,16,130);
 person(215,1562,1);person(300,1562,.86);
 cap(t);const f=Math.max(p(t,END-.6,END));if(f){c.globalAlpha=f;c.fillStyle='#060818';c.fillRect(0,0,W,H);c.globalAlpha=1}}
if(process.argv[2]==='stills'){const ts=process.argv.slice(3).map(Number),n=ts.length,sh=createCanvas(540*4,960*Math.ceil(n/4)),z=sh.getContext('2d');ts.forEach((t,i)=>{draw(t);z.drawImage(cv,540*(i%4),960*Math.floor(i/4),540,960)});fs.writeFileSync('stills.jpg',sh.toBuffer('image/jpeg',88))}
else(async()=>{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i','audio.wav','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<Math.round(END*FPS);f++){draw(f/FPS);if(!ff.stdin.write(Buffer.from(c.getImageData(0,0,W,H).data.buffer)))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();ff.on('close',x=>{if(!x)fs.renameSync('tmp.mp4','Staunen-01-Feuerwerk.mp4');console.log('exit',x)})})()
