const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const {spawn}=require('child_process');const fs=require('fs');
const F='node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-';
GlobalFonts.registerFromPath(F+'800-normal.woff2','Big');
GlobalFonts.registerFromPath(F+'600-normal.woff2','Mid');
const W=1080,H=1920,FPS=30,PL=JSON.parse(fs.readFileSync('plan.json')).P,DUR=PL[PL.length-1][1];let TO=0;
const inv=o=>{for(let i=1;i<PL.length;i++)if(o<=PL[i][1]){const[a,b]=PL[i-1],[c2,d]=PL[i];return a+(c2-a)*(o-b)/(d-b)}return PL[PL.length-1][0]};
const BG='#0C3A2D',DEEP='#07271E',CREAM='#FFF4DA',GOLD='#F5C95B',CORAL='#FF6B57';
const TINT=['#F5C95B','#FF8A73','#F7E08A','#F2A65A','#FFB3A1','#E9D36C','#FF9E5E','#FFD98C','#F78F8F','#EBC04B'];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const p=(t,a,b)=>cl((t-a)/(b-a));
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const out=x=>1-Math.pow(1-x,3);
const back=x=>x<=0?0:x>=1?1:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const mix=(a,b,k)=>a+(b-a)*k;
const CX=540,CY=1010,R=360;
const ring=(i,n,r=R)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[CX+r*Math.cos(a),CY+r*Math.sin(a)]};
// 45 clinks
const GD=[2.2,1.7,1.1,.8,.6,.45,.3,.2,.1],START=9.8;
const clinks=[],gStart=[];let tt=START;
for(let i=0;i<9;i++){gStart.push(tt);const n=9-i;for(let k=0;k<n;k++)clinks.push({i,j:i+1+k,t:tt+(k+1)*GD[i]/n});tt+=GD[i]}
const DONE=tt;
fs.writeFileSync('clinks.json',JSON.stringify({clinks,DONE,START}));
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const bub=Array.from({length:46},()=>({x:rnd()*W,y:rnd()*H,r:3+rnd()*11,v:50+rnd()*110,w:rnd()*6}));
const conf=Array.from({length:110},()=>({x:rnd()*W,y:-rnd()*700,v:420+rnd()*420,r:rnd()*6,c:[GOLD,CORAL,CREAM][Math.floor(rnd()*3)],w:12+rnd()*14}));
const cv=createCanvas(W,H),c=cv.getContext('2d');
function text(str,y,size,col=CREAM,o={}){const{a=1,sc=1,font='Big',x=540}=o;if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);c.scale(sc,sc);c.font=`${size}px ${font}`;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(str,0,0);c.restore()}
function flute(x,y,sc,rot,i,t,happy=0){if(sc<=0)return;c.save();c.translate(x,y+90*sc);c.rotate(rot);c.scale(sc,sc);c.translate(0,-90);
 const bowl=()=>{c.beginPath();c.moveTo(-31,-95);c.bezierCurveTo(-38,-30,-28,16,0,28);c.bezierCurveTo(28,16,38,-30,31,-95);c.closePath()};
 c.lineCap='round';c.strokeStyle=CREAM;c.lineWidth=7;c.beginPath();c.moveTo(0,28);c.lineTo(0,86);c.stroke();
 c.beginPath();c.moveTo(-25,88);c.lineTo(25,88);c.stroke();
 bowl();c.fillStyle='#1D5443';c.fill();c.save();bowl();c.clip();c.rotate(-rot);c.fillStyle=TINT[i%10];c.fillRect(-90,-68,180,140);
 c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-90,-68,180,7);c.restore();
 bowl();c.lineWidth=5;c.stroke();
 const bl=((t*1.1+i*.73)%3.1)<.12;c.fillStyle=DEEP;c.strokeStyle=DEEP;c.lineWidth=4;
 for(const e of[-12,12]){if(bl){c.beginPath();c.moveTo(e-5,-34);c.lineTo(e+5,-34);c.stroke()}else{c.beginPath();c.arc(e,-34,5,0,7);c.fill()}}
 if(happy>.3){c.beginPath();c.arc(0,-20,9,0,Math.PI);c.fill()}else{c.beginPath();c.arc(0,-23,8,.25,Math.PI-.25);c.stroke()}
 c.restore()}
function spark(x,y,k,r=1){if(k<=0||k>=1)return;c.save();c.translate(x,y);c.strokeStyle=CREAM;c.lineCap='round';c.lineWidth=9*r*(1-k);for(let a=0;a<8;a++){const an=a*Math.PI/4+.39,r0=mix(20,90,out(k))*r,r1=mix(50,135,out(k))*r;c.beginPath();c.moveTo(Math.cos(an)*r0,Math.sin(an)*r0);c.lineTo(Math.cos(an)*r1,Math.sin(an)*r1);c.stroke()}c.restore()}
const bump=(t,a,d=.28)=>t<a||t>a+d?0:Math.sin((t-a)/d*Math.PI);
function disc(str,size,col,sc=1){c.save();c.translate(CX,CY);c.scale(sc,sc);c.fillStyle=DEEP;c.beginPath();c.arc(0,0,128,0,7);c.fill();c.strokeStyle=GOLD;c.lineWidth=6;c.stroke();c.fillStyle=col;c.font=`${size}px Big`;c.textAlign='center';c.textBaseline='alphabetic';const m=c.measureText(str);c.fillText(str,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);c.restore()}
function draw(t){
 c.globalAlpha=1;c.fillStyle=BG;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(255,244,218,.09)';for(const b of bub){const y=((b.y-b.v*TO)%(H+60)+H+60)%(H+60)-30;c.beginPath();c.arc(b.x+Math.sin(TO*1.4+b.w)*12,y,b.r,0,7);c.fill()}
 if(t>=DONE&&t<20.4){c.save();c.globalAlpha=1-p(t,19.8,20.4);for(const f of conf){const d=t-DONE,y=f.y+f.v*d*1.25;if(y<-20||y>H)continue;c.save();c.translate(f.x+Math.sin(d*3+f.r)*30,y);c.rotate(d*4+f.r);c.fillStyle=f.c;c.fillRect(-f.w/2,-f.w/4,f.w,f.w/2);c.restore()}c.restore()}
 // --- headline
 const seg=(a,b)=>t>=a&&t<b;
 if(t<2.7){const a=1-p(t,2.5,2.7);text('10 Leute stoßen an.',300,96,CREAM,{a});const k=p(t,.45,.7);text('Wie oft macht es',410,82,GOLD,{a});text('KLIRR?',555,158,CORAL,{a:a*p(t,.75,.85),sc:mix(1.5,1,out(p(t,.75,.95)))})}
 if(seg(2.7,5.7)){const a=p(t,2.75,2.95)*(1-p(t,5.5,5.7));text('Jeder mit jedem.',310,108,CREAM,{a});text('Genau einmal.',430,108,GOLD,{a:a*p(t,3.5,3.7)})}
 if(seg(5.7,9.7)){const a=p(t,5.7,5.9)*(1-p(t,9.5,9.7));text('Was tippst du?',310,108,CREAM,{a});text('100, 90 oder 45?',430,96,GOLD,{a:a*p(t,6,6.2)})}
 const g=gStart.filter(x=>t>=x).length-1;
 if(seg(9.7,DONE)){
  if(g<=0){const a=p(t,9.7,9.85);text('Gast 1 stößt mit',290,96,CREAM,{a});text('9 anderen an.',395,96,CREAM,{a})}
  else if(g===1){text('Gast 2 hat nur',290,96);text('noch 8 neue.',395,96)}
  else{text('Und so weiter:',330,96)}
 }
 const sum=Array.from({length:Math.max(0,Math.min(9,g+1))},(_,i)=>9-i).join(' + ');
 if(t>=START&&t<20.1){text(t>=DONE?sum+' = 45':sum,490,56,GOLD,{a:1-p(t,19.9,20.1)})}
 if(seg(DONE,20.1)){const a=1-p(t,19.9,20.1);text('45-mal KLIRR!',360,126,CORAL,{a,sc:mix(1.35,1,back(p(t,DONE,DONE+.35)))})}
 if(seg(20.1,23.8)){const a=p(t,20.1,20.3)*(1-p(t,23.6,23.8));text('Schneller Trick:',260,80,CREAM,{a});text('10 × 9 : 2 = 45',390,132,GOLD,{a:a*p(t,20.6,20.8)});const q=a*p(t,21.3,21.5);text('Durch 2, weil jedes Klirr',462,50,CREAM,{a:q,font:'Mid'});text('zu zwei Gästen gehört.',520,50,CREAM,{a:q,font:'Mid'})}
 if(t>=23.8){const a=p(t,23.8,24);text('Und bei 20 Gästen?',300,94,CREAM,{a});const q=p(t,24.5,24.7);text('Schreib deine Lösung',400,68,GOLD,{a:q});text('in die Kommentare.',478,68,GOLD,{a:q})}
 // --- lines
 const fade=1-p(t,23.6,24);
 if(t>=START&&fade>0){for(const k of clinks){const d=Math.min(.22,GD[k.i]/(9-k.i));const q=p(t,k.t-d,k.t);if(q<=0)continue;const[x1,y1]=ring(k.i,10),[x2,y2]=ring(k.j,10);const act=k.i===g&&t<DONE;c.globalAlpha=(act?1:.6)*fade;c.strokeStyle=act?CORAL:GOLD;c.lineWidth=act?8:4;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(mix(x1,x2,out(q)),mix(y1,y2,out(q)));c.stroke()}c.globalAlpha=1}
 // --- centre
 if(seg(5.9,9.7)){const n=t<6.6?null:3-Math.floor(t-6.6);const sc=back(p(t,5.9,6.2));if(n===null)disc('?',150,CORAL,sc);else{disc(String(Math.max(1,n)),150,CREAM,1);c.strokeStyle=CORAL;c.lineWidth=14;c.lineCap='round';c.beginPath();c.arc(CX,CY,128,-Math.PI/2,-Math.PI/2+2*Math.PI*(1-p(t,6.6,9.6)));c.stroke()}}
 if(t>=9.7&&t<24){const n=clinks.filter(k=>t>=k.t).length;disc(String(n),n>9?140:150,t>=DONE?CORAL:CREAM,t>=DONE?1+.25*bump(t,DONE,.4):1)}
 if(t>=24)disc('?',150,CORAL,1+.06*Math.sin((t-24)*5));
 // --- glasses
 const m=io(p(t,2.35,3.05));
 const swing=t<.4?mix(-.12,.235,io(p(t,0,.4))):t<1.15?mix(.235,-.05,out(p(t,.4,.8))):t<1.45?mix(-.05,.235,io(p(t,1.15,1.45))):mix(.235,0,out(p(t,1.45,1.9)));
 const k20=io(p(t,23.8,24.6));
 for(let i=0;i<10;i++){
  let[x,y]=ring(i,10);let sc=1,rot=Math.sin(t*2+i*1.3)*.035;
  const big=i===9||i===1;
  if(big&&t<3.05){const L=i===9;x=mix(L?340:740,x,m);y=mix(1080,y,m);sc=mix(3,1,m);rot=mix((L?1:-1)*swing,rot,m)}
  else if(t<4.2){const o=(i===0?0:i-1);sc=back(p(t,2.75+o*.09,3.1+o*.09))}
  let hp=big&&t<2.4?1:0;
  if(t>=START-.2&&t<DONE){if(i===g){sc=1.22;hp=1}for(const k of clinks)if(k.j===i){const b=bump(t,k.t);if(b){sc+=.2*b;rot+=.22*b*(x<CX?1:-1);hp=1}}}
  if(t>=DONE&&t<20.1){y-=Math.abs(Math.sin((t-DONE)*6+i))*22;hp=1}
  if(k20>0){[x,y]=[mix(x,ring(i*2,20)[0],k20),mix(y,ring(i*2,20)[1],k20)];sc=mix(sc,.52,k20)}
  flute(x,y,sc,rot,i,t,hp)}
 if(t>=24.2)for(let i=0;i<10;i++){const[x,y]=ring(i*2+1,20);flute(x,y,.52*back(p(t,24.2+i*.07,24.5+i*.07)),Math.sin(t*2+i)*.035,i+3,t)}
 spark(540,805,p(t,.4,.75),1.5);spark(540,805,p(t,1.45,1.8),1.5);
}
const mode=process.argv[2];
if(mode==='stills'){const ts=process.argv.slice(3).map(Number);const n=ts.length,sh=createCanvas(540*Math.min(n,4),960*Math.ceil(n/4)),q=sh.getContext('2d');ts.forEach((t,i)=>{TO=t;draw(inv(t));q.drawImage(cv,540*(i%4),960*Math.floor(i/4),540,960)});fs.writeFileSync('stills.jpg',sh.toBuffer('image/jpeg',88))}
else{(async()=>{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i','audio.wav','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<Math.round(DUR*FPS);f++){TO=f/FPS;draw(inv(TO));const b=Buffer.from(c.getImageData(0,0,W,H).data.buffer);if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();ff.on('close',x=>{if(x===0)fs.renameSync('tmp.mp4','Raetsel-01-Silvester.mp4');console.log('exit',x)})})()}
