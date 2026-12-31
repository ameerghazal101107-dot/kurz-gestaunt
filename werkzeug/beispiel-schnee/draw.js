const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const fs=require('fs');const {spawn}=require('child_process');
const F='node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-';
GlobalFonts.registerFromPath(F+'800-normal.woff2','Big');GlobalFonts.registerFromPath(F+'600-normal.woff2','Mid');
const W=1080,H=1920,FPS=30,{S,END}=JSON.parse(fs.readFileSync('plan.json'));const s=S.map(x=>x[1]),e=S.map(x=>x[2]);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>x*x*(3-2*x),out=x=>1-Math.pow(1-x,3);
let sd=77;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,R=(a,b)=>a+rnd()*(b-a);
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const M=(a,b,k,al=1)=>{const x=hx(a),y=hx(b);return`rgba(${x.map((v,i)=>mix(v,y[i],k)|0).join()},${al})`};
const cv=createCanvas(W,H),c=cv.getContext('2d');
const layer=(w,h,f)=>{const q=createCanvas(w,h);f(q.getContext('2d'),w,h);return q};
// ---------- Bausteine ----------
function blob(g,pts){g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}g.lineTo(...pts[pts.length-1])}
function fir(g,x,y,h,dk,sn,hi,k=1){const n=6,w=h*.44;g.fillStyle='#2A1E22';g.fillRect(x-h*.022,y-h*.1,h*.044,h*.12);
 for(let i=0;i<n;i++){const u=i/n,ty=y-h*.06-h*.94*(1-Math.pow(1-u,1.0))*.86,ww=w*(1-u*.86)*.5,hh=h*.27*(1-u*.35);
  // Nadeln
  g.fillStyle=dk;g.beginPath();g.moveTo(x,ty-hh);const m=9;for(let j=0;j<=m;j++){const v=j/m,px=x+ww*(1-2*v),py=ty+Math.sin(v*Math.PI)*h*.022+(j%2?-h*.018:h*.008);g.lineTo(px,py)}g.closePath();g.fill();
  // Schnee auf den Aesten
  g.fillStyle=sn;g.beginPath();g.moveTo(x-ww*.05,ty-hh*1.02);g.quadraticCurveTo(x+ww*.42,ty-hh*.45,x+ww*.98,ty-h*.012);for(let j=1;j<7;j++){const v=j/7;g.quadraticCurveTo(x+ww*(.98-1.96*(v-.07)),ty-h*(.01+.045*Math.sin(v*Math.PI)+(j%2?.016:0)),x+ww*(.98-1.96*v),ty-h*(.018+.05*Math.sin(v*Math.PI)))}g.lineTo(x-ww*.98,ty-h*.012);g.quadraticCurveTo(x-ww*.42,ty-hh*.45,x-ww*.05,ty-hh*1.02);g.closePath();g.fill();
  g.fillStyle=hi;g.globalAlpha=.55*k;g.beginPath();g.moveTo(x-ww*.02,ty-hh);g.quadraticCurveTo(x-ww*.5,ty-hh*.42,x-ww*.95,ty-h*.02);g.quadraticCurveTo(x-ww*.5,ty-hh*.3,x-ww*.1,ty-hh*.62);g.closePath();g.fill();g.globalAlpha=1}
}
function house(g,x,y,w,h,col,o={}){ // y = Boden
 const rh=w*.52,ov=w*.13;
 let G=g.createLinearGradient(x,0,x+w,0);G.addColorStop(0,col[0]);G.addColorStop(1,col[1]);g.fillStyle=G;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y-h-rh);g.lineTo(x+w,y-h);g.lineTo(x+w,y);g.closePath();g.fill();
 // Balken
 g.strokeStyle=col[2];g.lineWidth=w*.026;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+w,y-h);g.moveTo(x,y-h*.52);g.lineTo(x+w,y-h*.52);for(const u of[.02,.34,.66,.98]){g.moveTo(x+w*u,y);g.lineTo(x+w*u,y-h)}g.moveTo(x+w*.02,y-h*.52);g.lineTo(x+w*.34,y-h);g.moveTo(x+w*.98,y-h*.52);g.lineTo(x+w*.66,y-h);g.moveTo(x+w*.5,y-h);g.lineTo(x+w*.5,y-h-rh*.9);g.moveTo(x+w*.24,y-h);g.lineTo(x+w*.5,y-h-rh*.52);g.lineTo(x+w*.76,y-h);g.stroke();
 const win=(cx,cy,ww,hh)=>{g.fillStyle='#FFE2A0';g.fillRect(cx-ww/2,cy-hh/2,ww,hh);let Q=g.createLinearGradient(0,cy-hh/2,0,cy+hh/2);Q.addColorStop(0,'#FFF2C4');Q.addColorStop(1,'#FFB347');g.fillStyle=Q;g.fillRect(cx-ww/2,cy-hh/2,ww,hh);g.strokeStyle=col[2];g.lineWidth=w*.018;g.strokeRect(cx-ww/2,cy-hh/2,ww,hh);g.beginPath();g.moveTo(cx,cy-hh/2);g.lineTo(cx,cy+hh/2);g.moveTo(cx-ww/2,cy-hh*.1);g.lineTo(cx+ww/2,cy-hh*.1);g.stroke();
  g.fillStyle=o.sh||'#7A3B34';g.fillRect(cx-ww*.86,cy-hh/2,ww*.32,hh);g.fillRect(cx+ww*.54,cy-hh/2,ww*.32,hh);g.fillStyle='#F4F8FF';g.beginPath();g.ellipse(cx,cy+hh/2+w*.012,ww*.72,w*.026,0,Math.PI,0);g.fill();g.fillRect(cx-ww*.72,cy+hh/2+w*.01,ww*1.44,w*.02)};
 win(x+w*.18,y-h*.76,w*.15,h*.24);win(x+w*.82,y-h*.76,w*.15,h*.24);win(x+w*.5,y-h*.76,w*.15,h*.24);win(x+w*.18,y-h*.28,w*.15,h*.24);if(o.door!==0){g.fillStyle='#5A2E2A';g.beginPath();g.roundRect(x+w*.42,y-h*.42,w*.17,h*.42,[w*.08,w*.08,0,0]);g.fill();g.fillStyle='#FFD98A';g.beginPath();g.arc(x+w*.505,y-h*.29,w*.032,0,7);g.fill()}win(x+w*.82,y-h*.28,w*.15,h*.24);win(x+w*.5,y-h-rh*.24,w*.12,h*.2);
 // Schornstein und dickes Schneedach
 g.fillStyle='#8A4B40';g.fillRect(x+w*.7,y-h-rh*.86,w*.11,rh*.5);g.fillStyle='#F7FAFF';g.beginPath();g.roundRect(x+w*.68,y-h-rh*.95,w*.15,w*.07,w*.035);g.fill();
 const th=w*.105;g.fillStyle='#C9D6EE';g.beginPath();g.moveTo(x-ov,y-h+rh*.22+th*.5);g.quadraticCurveTo(x-ov-th*.3,y-h+rh*.22-th*.6,x-ov+th*.4,y-h+rh*.14-th*.7);g.lineTo(x+w/2-th*.3,y-h-rh-th*.75);g.quadraticCurveTo(x+w/2,y-h-rh-th*1.25,x+w/2+th*.3,y-h-rh-th*.75);g.lineTo(x+w+ov-th*.4,y-h+rh*.14-th*.7);g.quadraticCurveTo(x+w+ov+th*.3,y-h+rh*.22-th*.6,x+w+ov,y-h+rh*.22+th*.5);g.lineTo(x+w/2,y-h-rh+th*.55);g.closePath();g.fill();
 g.fillStyle='#F7FAFF';g.beginPath();g.moveTo(x-ov,y-h+rh*.22+th*.1);g.quadraticCurveTo(x-ov-th*.3,y-h+rh*.22-th*.6,x-ov+th*.4,y-h+rh*.14-th*.7);g.lineTo(x+w/2-th*.3,y-h-rh-th*.75);g.quadraticCurveTo(x+w/2,y-h-rh-th*1.25,x+w/2+th*.3,y-h-rh-th*.75);g.lineTo(x+w+ov-th*.4,y-h+rh*.14-th*.7);g.lineTo(x+w+ov*.7,y-h+rh*.12);g.lineTo(x+w/2,y-h-rh+th*.05);g.closePath();g.fill();
 // Eiszapfen
 g.fillStyle='rgba(222,238,255,.85)';for(let i=0;i<9;i++){const u=i/8,px=x-ov*.8+u*(w*.5),py=y-h+rh*(.22-1.12*u*.98)+th*.5,L=w*(.03+.05*((i*37%10)/10));g.beginPath();g.moveTo(px-w*.011,py);g.lineTo(px+w*.011,py-w*.012);g.lineTo(px,py+L);g.fill()}}
// ---------- Dorf (Lagen) ----------
const HZ=1210;
const far=layer(1500,900,(g,w,h)=>{for(const[b,a,cA,cB,sn,seed]of[[560,300,'#5C73B0','#8DA0CF','#DCE6FA',1.3],[640,250,'#43599A','#7389C2','#E8F0FF',3.7]]){const Y=x=>b-a*(.62*Math.abs(Math.sin(x*.0047+seed))+.26*Math.abs(Math.sin(x*.0131+seed*2))+.1*Math.abs(Math.sin(x*.037+seed)));let G=g.createLinearGradient(0,b-a,0,b+80);G.addColorStop(0,cA);G.addColorStop(1,cB);g.fillStyle=G;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,Y(x));g.lineTo(w,h);g.fill();
  g.fillStyle=sn;g.beginPath();for(let x=0;x<=w;x+=6)g.lineTo(x,Y(x)-1);for(let x=w;x>=0;x-=6){const y=Y(x),k=cl((b-60-y)/(a*.55));g.lineTo(x,y+k*(46+34*Math.sin(x*.05+seed)+22*Math.sin(x*.13)))}g.closePath();g.globalAlpha=.9;g.fill();g.globalAlpha=1}});
const wood=layer(1500,560,(g,w)=>{for(let i=0;i<54;i++)fir(g,i*29+R(-10,10),400+R(-14,16),R(130,215),'#2B3F78','#A9BCE4','#D5E2FA',.5);for(let i=0;i<34;i++)fir(g,i*46+R(-14,14),470+R(-12,18),R(190,290),'#1D2F5E','#BFD0F0','#EAF1FF',.7)});
const town=layer(1500,900,(g,w)=>{
 // Kirche
 let x=742,y=640;let G=g.createLinearGradient(x,0,x+110,0);G.addColorStop(0,'#E9DCCB');G.addColorStop(1,'#A995A5');g.fillStyle=G;g.fillRect(x,y-330,110,330);g.fillStyle='#4A3650';g.beginPath();g.moveTo(x-14,y-326);g.lineTo(x+55,y-560);g.lineTo(x+124,y-326);g.fill();g.fillStyle='#F7FAFF';g.beginPath();g.moveTo(x-18,y-318);g.lineTo(x+52,y-566);g.quadraticCurveTo(x+56,y-578,x+60,y-566);g.lineTo(x+66,y-520);g.lineTo(x+30,y-400);g.quadraticCurveTo(x+14,y-352,x+34,y-330);g.quadraticCurveTo(x+8,y-316,x-18,y-318);g.fill();g.strokeStyle='#E8C478';g.lineWidth=5;g.beginPath();g.moveTo(x+56,y-574);g.lineTo(x+56,y-616);g.moveTo(x+44,y-600);g.lineTo(x+68,y-600);g.stroke();
 g.fillStyle='#33264A';g.beginPath();g.roundRect(x+28,y-296,54,82,[27,27,0,0]);g.fill();g.fillStyle='#F6F1E2';g.beginPath();g.arc(x+55,y-168,25,0,7);g.fill();g.strokeStyle='#5A4460';g.lineWidth=4;g.stroke();g.beginPath();g.moveTo(x+55,y-168);g.lineTo(x+55,y-186);g.moveTo(x+55,y-168);g.lineTo(x+68,y-161);g.stroke();g.fillStyle='#FFD98A';g.beginPath();g.roundRect(x+38,y-108,34,66,[17,17,0,0]);g.fill();
 house(g,60,650,235,165,['#EAD6BC','#C6A58F','#6B4238']);house(g,520,640,205,150,['#D9C2D0','#9F8AAE','#5B3E58'],{sh:'#3E5A78'});house(g,900,652,230,168,['#E6C9A8','#B98E78','#6A3E34'],{sh:'#2F6358'});house(g,1190,660,240,170,['#D8D3E2','#A7A2C4','#54486E'],{sh:'#7A3B44'});
 house(g,285,690,265,190,['#F2E3C8','#D2B294','#74473A'],{sh:'#8A3A34'});});
const near=layer(1500,900,(g,w)=>{fir(g,70,560,470,'#122349','#D3E0F8','#FFFFFF');fir(g,1395,600,520,'#122349','#D3E0F8','#FFFFFF');fir(g,1240,560,360,'#172A55','#CADAF5','#FFFFFF')});
const sparkle=Array.from({length:170},()=>({x:R(0,1080),y:R(1330,1900),r:R(1,2.8),w:R(0,6),v:R(1.5,4)}));
const flakes=[[260,3.2,95,.75],[120,6.5,150,.85],[34,14,240,.55]].map(([n,r,v,a])=>Array.from({length:n},()=>({x:R(-60,W+60),y:R(0,H),r:r*R(.6,1.25),v:v*R(.75,1.25),a:a*R(.6,1),w:R(0,6),s:R(.4,1.3)})));
const soft=[2,1,0].map(k=>layer(64,64,g=>{const G=g.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop([.45,.3,.12][k],'rgba(250,252,255,.85)');G.addColorStop(1,'rgba(240,246,255,0)');g.fillStyle=G;g.fillRect(0,0,64,64)}));
function snow(t,dens,only){flakes.forEach((L,k)=>{if(only!==undefined&&k!==only)return;const n=L.length*dens|0;for(let i=0;i<n;i++){const f=L[i],y=((f.y+t*f.v)%(H+80))-40,x=f.x+Math.sin(t*f.s+f.w)*(14+k*16)+t*(6+k*6)%1;c.globalAlpha=f.a;const r=f.r*1.9;c.drawImage(soft[2-k],x-r,y-r,r*2,r*2)}});c.globalAlpha=1}
const hillY=(x,o)=>1395+o+Math.sin(x*.0043+1.2+o*.01)*34+Math.sin(x*.011+o)*10;
// Fuchs, aus Kurven gezeichnet
function fox(x,y,k,t,sit,look=0){c.save();c.translate(x,y);c.scale(k,k);const o='#E8793A',d='#B9532A',w='#FFF6EC',b='#3A2430';
 if(!sit){const ph=t*7.2,bob=Math.sin(ph*2)*3;c.translate(0,bob);
  c.save();c.translate(-92,-92);c.rotate(-.12+Math.sin(ph)*.07);c.fillStyle=o;c.beginPath();c.moveTo(8,6);c.bezierCurveTo(-46,-34,-122,-30,-166,8);c.bezierCurveTo(-120,40,-50,44,6,30);c.closePath();c.fill();c.fillStyle=w;c.beginPath();c.moveTo(-166,8);c.bezierCurveTo(-146,-8,-132,-15,-116,-17);c.quadraticCurveTo(-124,6,-112,30);c.bezierCurveTo(-134,28,-152,20,-166,8);c.fill();c.restore();
  const leg=(lx,a,col)=>{c.save();c.translate(lx,-58);c.rotate(Math.sin(ph+a)*.55);c.fillStyle=col;c.beginPath();c.roundRect(-10,-8,20,52,9);c.fill();c.translate(0,38);c.rotate(Math.max(0,-Math.cos(ph+a))*.7);c.fillStyle=b;c.beginPath();c.roundRect(-8,-4,17,30,7);c.fill();c.restore()};
  leg(-66,Math.PI,d);leg(58,0,d);
  c.fillStyle=o;c.beginPath();c.moveTo(-104,-88);c.bezierCurveTo(-100,-138,-20,-134,40,-138);c.bezierCurveTo(92,-140,104,-96,84,-66);c.bezierCurveTo(50,-44,-60,-44,-92,-56);c.bezierCurveTo(-104,-64,-106,-74,-104,-88);c.fill();c.fillStyle=w;c.beginPath();c.moveTo(94,-104);c.bezierCurveTo(98,-70,74,-54,44,-54);c.bezierCurveTo(60,-72,70,-88,74,-108);c.fill();
  leg(-80,0,o);leg(72,Math.PI,o);c.translate(96,-134)}
 else{c.save();c.translate(-50,-26);c.rotate(Math.sin(t*1.6)*.05);c.fillStyle=o;c.beginPath();c.moveTo(20,16);c.bezierCurveTo(-40,-40,-120,-30,-140,14);c.bezierCurveTo(-104,42,-30,40,20,30);c.fill();c.fillStyle=w;c.beginPath();c.moveTo(-140,14);c.bezierCurveTo(-132,-4,-118,-14,-102,-18);c.quadraticCurveTo(-112,6,-96,33);c.bezierCurveTo(-116,30,-130,24,-140,14);c.fill();c.restore();
  c.fillStyle=o;c.beginPath();c.moveTo(-62,2);c.bezierCurveTo(-76,-70,-34,-150,20,-166);c.bezierCurveTo(66,-160,62,-60,52,2);c.closePath();c.fill();c.fillStyle=w;c.beginPath();c.moveTo(54,-138);c.bezierCurveTo(66,-90,58,-50,36,-34);c.bezierCurveTo(18,-70,20,-110,30,-140);c.fill();c.fillStyle=d;c.beginPath();c.ellipse(-26,-18,38,30,0,0,7);c.fill();c.fillStyle=b;c.beginPath();c.roundRect(20,-46,17,50,8);c.fill();c.beginPath();c.roundRect(42,-46,17,50,8);c.fill();c.beginPath();c.roundRect(-34,-6,44,14,7);c.fill();c.translate(34,-172+Math.sin(t*1.5)*1.5)}
 // Kopf
 c.rotate(look);c.fillStyle=d;c.beginPath();c.moveTo(-34,-34);c.lineTo(-30,-86);c.quadraticCurveTo(-24,-90,-4,-50);c.fill();c.fillStyle=o;const ear=Math.sin(t*2.1)>.93?-.14:0;c.save();c.translate(14,-46);c.rotate(ear);c.beginPath();c.moveTo(-18,6);c.lineTo(-2,-46);c.quadraticCurveTo(4,-50,24,8);c.fill();c.fillStyle=b;c.beginPath();c.moveTo(-6,-22);c.lineTo(-2,-46);c.quadraticCurveTo(3,-49,9,-26);c.fill();c.restore();
 c.fillStyle=o;c.beginPath();c.moveTo(-48,-14);c.bezierCurveTo(-50,-54,14,-62,36,-34);c.bezierCurveTo(52,-24,76,-10,92,2);c.bezierCurveTo(80,18,30,30,0,28);c.bezierCurveTo(-30,26,-48,8,-48,-14);c.fill();c.fillStyle=w;c.beginPath();c.moveTo(92,2);c.bezierCurveTo(80,18,30,30,0,28);c.bezierCurveTo(-20,26,-34,18,-42,6);c.bezierCurveTo(-10,14,20,-6,50,-4);c.bezierCurveTo(66,-6,80,-4,92,2);c.fill();
 c.fillStyle=b;c.beginPath();c.ellipse(91,0,9,7,.2,0,7);c.fill();const bl=(t%3.7)<.13;if(bl){c.strokeStyle=b;c.lineWidth=5;c.beginPath();c.moveTo(20,-18);c.lineTo(36,-16);c.stroke()}else{c.beginPath();c.ellipse(28,-18,7.5,9,.1,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(30.5,-21.5,2.8,0,7);c.fill()}
 c.restore()}
function village(t,d,o){ // d: 0 Abend, 1 Morgen
 const cam=o.cam;let G=c.createLinearGradient(0,0,0,HZ+120);G.addColorStop(0,M('#0B1636','#3F6FB5',d));G.addColorStop(.42,M('#24407F','#8FB4E0',d));G.addColorStop(.72,M('#6C79B8','#F6C9B4',d));G.addColorStop(.92,M('#E7A98F','#FFE3B8',d));c.fillStyle=G;c.fillRect(0,0,W,H);
 c.fillStyle='#fff';for(let i=0;i<90;i++){const x=(i*397)%W,y=(i*229)%720;c.globalAlpha=(1-d)*(.25+.35*Math.abs(Math.sin(t*.9+i)));c.beginPath();c.arc(x,y,1+(i%3)*.6,0,7);c.fill()}c.globalAlpha=1;
 if(d>.02){const sy=mix(1240,905,d),sx=300;G=c.createRadialGradient(sx,sy,0,sx,sy,620);G.addColorStop(0,`rgba(255,244,210,${d})`);G.addColorStop(.12,`rgba(255,226,170,${.75*d})`);G.addColorStop(1,'rgba(255,214,170,0)');c.fillStyle=G;c.fillRect(0,0,W,H)}
 c.save();c.globalAlpha=1;c.drawImage(far,-140-cam*30,430);G=c.createLinearGradient(0,760,0,1160);G.addColorStop(0,'rgba(255,214,196,0)');G.addColorStop(1,M('#D9A6A8','#FFE9D2',d,.65));c.fillStyle=G;c.fillRect(0,760,W,420);
 c.drawImage(wood,-170-cam*60,735);G=c.createLinearGradient(0,1000,0,1230);G.addColorStop(0,'rgba(190,200,240,0)');G.addColorStop(1,M('#97A5DA','#F4E6EA',d,.55));c.fillStyle=G;c.fillRect(0,1000,W,240);
 // Schneeflaeche hinter den Haeusern
 G=c.createLinearGradient(0,1170,0,1400);G.addColorStop(0,M('#A7B7E2','#F3E8EE',d));G.addColorStop(1,M('#C9D6F4','#FDF4F0',d));c.fillStyle=G;c.beginPath();c.moveTo(0,1215);c.quadraticCurveTo(300,1175,620,1205);c.quadraticCurveTo(860,1228,W,1190);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 const tx=-190-cam*110,ty=610;c.drawImage(town,tx,ty);
 // Rauch
 for(const[hx,hy]of[[60+235*.755,650-165-235*.52],[285+265*.755,690-190-265*.52],[900+230*.755,652-168-230*.52]])for(let i=0;i<9;i++){const u=((t*.16+i/9)%1),x=tx+hx+Math.sin(u*5+hx)*22*u+u*46,y=ty+hy-14-u*190;c.globalAlpha=.34*(1-u)*Math.min(1,u*8);c.fillStyle=M('#D8DDF2','#FFFFFF',d);c.beginPath();c.arc(x,y,9+u*34,0,7);c.fill()}c.globalAlpha=1;
 // Fensterlicht
 c.globalCompositeOperation='lighter';for(const[x,y,r]of[[177,560,170],[417,585,215],[622,560,150],[1015,560,170],[1310,565,170]]){G=c.createRadialGradient(tx+x,ty+y,0,tx+x,ty+y,r);G.addColorStop(0,`rgba(255,176,84,${.30*(1-d*.75)})`);G.addColorStop(1,'rgba(255,160,70,0)');c.fillStyle=G;c.fillRect(tx+x-r,ty+y-r,r*2,r*2)}c.globalCompositeOperation='source-over';
 // Glocke
 const bx=tx+797,by=ty+640-262,sw=Math.sin(t*4.4)*.42*o.bell;c.save();c.translate(bx,by-22);c.rotate(sw);c.fillStyle='#E9B44C';c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-13,6,-15,26);c.quadraticCurveTo(-17,38,-23,43);c.lineTo(23,43);c.quadraticCurveTo(17,38,15,26);c.quadraticCurveTo(13,6,5,0);c.fill();c.fillStyle='#8C5A24';c.beginPath();c.arc(Math.sin(t*4.4-.9)*7*o.bell,47,6,0,7);c.fill();c.restore();
 // Schallringe der Glocke
 if(o.ring>0){for(let i=0;i<7;i++){const T=Math.PI/4.4,u=((t/T/2+i)/7)%1,r=40+u*760,a=o.ring*Math.pow(1-u,1.5)*(o.mute?Math.pow(1-u,o.mute*3):1);if(a<.02)continue;c.strokeStyle=`rgba(255,218,140,${Math.min(1,a*1.25)})`;c.lineWidth=10*(1-u)+3;for(const[a0,a1]of[[-.62,.62],[Math.PI-.62,Math.PI+.62]]){c.beginPath();c.arc(bx,by,r,a0,a1);c.stroke()}}}
 // Vordergrund
 c.drawImage(near,-210-cam*190,1000);
 G=c.createLinearGradient(0,1380,0,H);G.addColorStop(0,M('#D8E3FB','#FFF9F4',d));G.addColorStop(.35,M('#A9BCE8','#F0E6F0',d));G.addColorStop(1,M('#5A72B4','#B9BEE4',d));c.fillStyle=G;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=12)c.lineTo(x,hillY(x+cam*230,0));c.lineTo(W,H);c.fill();
 // warmer Lichtschein auf dem Schnee
 c.globalCompositeOperation='lighter';G=c.createRadialGradient(400,1440,0,400,1440,420);G.addColorStop(0,`rgba(255,170,90,${.22*(1-d*.6)})`);G.addColorStop(1,'rgba(255,160,80,0)');c.fillStyle=G;c.save();c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=12)c.lineTo(x,hillY(x+cam*230,0));c.lineTo(W,H);c.clip();c.fillRect(0,1300,W,500);c.restore();c.globalCompositeOperation='source-over';
 // Zaun
 for(let i=0;i<9;i++){const x=i*150-60-((cam*230)%150),y=hillY(x+cam*230,0)+26;c.fillStyle=M('#4A3550','#7A5A5E',d);c.fillRect(x,y-86,20,96);if(i<8){const y2=hillY(x+150+cam*230,0)+26;for(const q of[-62,-28]){c.beginPath();c.moveTo(x+10,y+q);c.lineTo(x+160,y2+q);c.lineTo(x+160,y2+q+13);c.lineTo(x+10,y+q+13);c.fill();c.fillStyle='#F9FBFF';c.beginPath();c.moveTo(x+18,y+q+2);c.quadraticCurveTo(x+85,(y+y2)/2+q-20,x+152,y2+q+2);c.closePath();c.fill();c.fillStyle=M('#4A3550','#7A5A5E',d)}}c.fillStyle='#F9FBFF';c.beginPath();c.ellipse(x+10,y-86,19,14,0,Math.PI,0);c.fill();c.fillRect(x-9,y-87,38,6)}
 // vordere Schneewehe
 const Y2=x=>1560+Math.sin(x*.0052+cam*1.6+.6)*36+Math.sin(x*.014)*7;G=c.createLinearGradient(0,1520,0,H);G.addColorStop(0,M('#EAF1FF','#FFFDFA',d));G.addColorStop(.3,M('#BDCDF1','#F5EAF1',d));G.addColorStop(1,M('#4E66AC','#A9B2E0',d));c.fillStyle=G;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=12)c.lineTo(x,Y2(x));c.lineTo(W,H);c.fill();
 c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=5;c.beginPath();for(let x=0;x<=W;x+=12)c.lineTo(x,Y2(x)+2);c.stroke();
 for(const q of sparkle){const a=Math.pow(Math.max(0,Math.sin(t*q.v+q.w)),6);if(a<.05||q.y<Y2(q.x)+10)continue;c.globalAlpha=a*.95;c.fillStyle='#fff';const r=q.r*2.6;c.beginPath();c.moveTo(q.x,q.y-r*1.8);c.quadraticCurveTo(q.x,q.y,q.x+r*1.8,q.y);c.quadraticCurveTo(q.x,q.y,q.x,q.y+r*1.8);c.quadraticCurveTo(q.x,q.y,q.x-r*1.8,q.y);c.quadraticCurveTo(q.x,q.y,q.x,q.y-r*1.8);c.fill()}c.globalAlpha=1;
 // Spuren und Fuchs
 if(o.fox){const fx=o.fox.x,fy=Y2(fx)+34;for(let x=o.fox.from;x<fx-60;x+=44){const k=(x/44|0)%2;c.fillStyle=M('#8FA4DA','#C9C4E2',d,.75);c.beginPath();c.ellipse(x,Y2(x)+44+k*15,11,5.5,0,0,7);c.fill()}
  c.fillStyle=M('#5B74BA','#A79FCB',d,.4);c.beginPath();c.ellipse(fx-6,fy+8,128*1.05,15,0,0,7);c.fill();fox(fx,fy+6,o.fox.k||1.05,t,o.fox.sit,o.fox.look||0)}
 c.restore()}
// ---------- Im Schnee: Kristalle ----------
const crys=Array.from({length:9},(_,q)=>layer(340,340,g=>{g.translate(170,170);g.lineCap='round';const n=3+q%3,br=Array.from({length:n},(_,i)=>({u:.26+.6*i/n+rnd()*.06,l:R(.2,.42)*(1-.5*i/n),a:Math.PI/3}));const L=140,pl=q%3===1;
 for(const[lw,col]of[[22,'rgba(150,200,255,.16)'],[11,'rgba(196,226,255,.75)'],[4.5,'rgba(255,255,255,.98)']]){g.strokeStyle=col;g.lineWidth=lw;for(let k=0;k<6;k++){g.save();g.rotate(k*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-L);for(const b of br){for(const d of[-1,1]){g.moveTo(0,-L*b.u);g.lineTo(d*Math.sin(b.a)*L*b.l,-L*b.u-Math.cos(b.a)*L*b.l)}}g.stroke();if(pl){g.beginPath();g.moveTo(0,-L*.3);g.lineTo(L*.13,-L*.2);g.lineTo(0,-L*.08);g.lineTo(-L*.13,-L*.2);g.closePath();g.stroke()}g.restore()}g.beginPath();for(let k=0;k<6;k++)g.lineTo(Math.sin(k*Math.PI/3)*L*.2,-Math.cos(k*Math.PI/3)*L*.2);g.closePath();g.stroke()}
 g.fillStyle='rgba(225,241,255,.28)';g.beginPath();for(let k=0;k<6;k++)g.lineTo(Math.sin(k*Math.PI/3)*L*.2,-Math.cos(k*Math.PI/3)*L*.2);g.fill()}));
const SF=830; // Oberkante der Schneedecke
const place=[];for(let tr=0;tr<26000;tr++){const z=place.filter(q=>!q.z).length<26&&tr<6000?0:1,k=z?R(.42,.86):R(.3,.5),x=R(-30,W+30),y=R(SF+(z?66:90),H+50),r=k*150;if(place.every(q=>q.z!==z||Math.hypot(q.x-x,q.y-y)>(q.r+r)*(z?.93:.9)+(z?10:0)))place.push({x,y,k,r,z,a:R(0,6),q:Math.floor(R(0,9)),h:0});if(place.filter(q=>q.z).length>44)break}
const FR=place.filter(q=>q.z),free=(x,y)=>Math.min(...FR.map(q=>Math.hypot(q.x-x,q.y-y)-q.r*.86));
const HOLE=[];for(let n=0;n<7;n++){let b=null;for(let x=130;x<=890;x+=14)for(let y=SF+150;y<=1590;y+=14){const m=free(x,y);if(HOLE.some(h=>Math.hypot(h[0]-x,h[1]-y)<190))continue;if(!b||m>b[2])b=[x,y,m]}if(b)HOLE.push(b)}HOLE.sort((a,b)=>a[1]-b[1]);
const surf=x=>SF+Math.sin(x*.008+.4)*20+Math.sin(x*.021)*8;
// Schallpunkte: fallen herunter, irren durch die Hohlraeume und werden schwaecher
const dots=Array.from({length:46},(_,i)=>{let x=R(60,W-60),y=surf(x),a=Math.PI/2+R(-.5,.5);const P=[[x,y]];for(let j=0;j<11;j++){const L=R(60,120);let best=null;for(let q=0;q<14;q++){const b=a+R(-1.5,1.5),nx=x+Math.cos(b)*L,ny=y+Math.sin(b)*L;if(nx<20||nx>W-20||ny<surf(nx)+30||ny>H-40)continue;const m=Math.min(free(nx,ny),free((nx+x)/2,(ny+y)/2)+12)+rnd()*16;if(!best||m>best[0])best=[m,nx,ny,b]}if(!best)break;[,x,y,a]=best;P.push([x,y])}return{P,t0:R(0,1),x0:P[0][0]}});
function macro(t,o){let G=c.createLinearGradient(0,0,0,H);const i=o.ice;G.addColorStop(0,'#13265C');G.addColorStop(.36,'#3C63AE');G.addColorStop(.435,M('#7FA9E4','#7FC0E8',i));G.addColorStop(.52,M('#2F569F','#4C9CCB',i));G.addColorStop(.72,M('#1A3577','#2C7CB4',i));G.addColorStop(1,M('#0C1B45','#0C3A66',i));c.fillStyle=G;c.fillRect(0,0,W,H);
 G=c.createRadialGradient(540,SF-60,0,540,SF-60,760);G.addColorStop(0,'rgba(220,238,255,.55)');G.addColorStop(1,'rgba(200,225,255,0)');c.fillStyle=G;c.fillRect(0,0,W,H);
 const z=1+.06*o.zoom;c.save();c.translate(540,1250);c.scale(z,z);c.translate(-540,-1250);
 // Schallwellen von oben
 const W0=o.wave;if(W0>0)for(let k=0;k<4;k++){const u=((t*.5+k/4)%1),y=mix(545,SF+4,u),a=W0*Math.sin(Math.PI*Math.min(1,u*1.02))*.9;c.strokeStyle=`rgba(255,214,130,${a})`;c.lineWidth=11;c.lineCap='round';c.beginPath();for(let x=150;x<=930;x+=20){const yy=y+Math.pow((x-540)/390,2)*-46;x===150?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke();
  if(i>.4){const u2=((t*.5+k/4+.5)%1),y2=mix(SF-6,545,u2),a2=W0*i*Math.sin(Math.PI*u2)*.95;c.strokeStyle=`rgba(255,176,96,${a2})`;c.beginPath();for(let x=150;x<=930;x+=20){const yy=y2+Math.pow((x-540)/390,2)*46;x===150?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}}
 // Kristalle
 if(i<1){for(const q of place){let gl=0;if(o.dots>0)for(const D of dots){if(!D.now)continue;const d=Math.hypot(D.now[0]-q.x,D.now[1]-q.y);if(d<q.r)gl=Math.max(gl,(1-d/q.r)*D.now[2])}q.h=mix(q.h,gl,.25);const sq=1-.34*i,yy=q.y+i*30;c.save();c.translate(q.x,yy);c.rotate(q.a+t*.03*(q.z?1:-1));c.scale(q.k,q.k*sq);c.globalAlpha=(q.z?.97:.20)*(1-i)*cl(1.15-(q.y-SF)/1500);c.drawImage(crys[q.q],-170,-170);if(q.h>.03){c.globalCompositeOperation='lighter';c.globalAlpha=q.h*.22*(1-i);c.drawImage(crys[q.q],-170,-170);c.globalCompositeOperation='source-over'}c.restore()}c.globalAlpha=1}
 // Eisplatte
 if(i>0){c.globalAlpha=i;G=c.createLinearGradient(0,SF-20,0,H);G.addColorStop(0,'#E9FAFF');G.addColorStop(.05,'#B4E2F6');G.addColorStop(.35,'#6DB4DB');G.addColorStop(1,'#1C5488');c.fillStyle=G;c.beginPath();c.moveTo(-40,H+80);c.lineTo(-40,SF+6);for(let x=-40;x<=W+40;x+=30)c.lineTo(x,SF+4+Math.sin(x*.01)*4);c.lineTo(W+40,H+80);c.fill();
  c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=10;c.beginPath();for(let x=-40;x<=W+40;x+=30)c.lineTo(x,SF+4+Math.sin(x*.01)*4);c.stroke();
  let q=5;const r2=()=>(q=(q*48271)%2147483647)/2147483647;for(let k=0;k<17;k++){const x=r2()*1200-60,y=SF+60+r2()*900,w=120+r2()*260,h=60+r2()*180;c.fillStyle=`rgba(255,255,255,${.05+r2()*.13})`;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y-h*.35);c.lineTo(x+w*.7,y+h*.6);c.lineTo(x-w*.15,y+h*.7);c.fill()}
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;for(let k=0;k<9;k++){let x=r2()*W,y=SF+20+r2()*500;c.beginPath();c.moveTo(x,y);for(let j=0;j<6;j++){x+=(r2()-.5)*130;y+=30+r2()*70;c.lineTo(x,y)}c.stroke()}
  c.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<34;k++){c.beginPath();c.arc(r2()*W,SF+50+r2()*980,2+r2()*7,0,7);c.fill()}
  const sh=((t*.22)%1)*1700-300;G=c.createLinearGradient(sh-130,0,sh+130,0);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.28)');G.addColorStop(1,'rgba(255,255,255,0)');c.save();c.transform(1,0,-.35,1,300,0);c.fillStyle=G;c.fillRect(sh-130,SF+8,260,1200);c.restore();c.globalAlpha=1}
 // lockere Flocken auf der Oberflaeche
 if(i<1){c.globalAlpha=1-i;for(let x=-20;x<=W+20;x+=30){const y=surf(x),r=30+14*Math.sin(x*1.7);c.drawImage(soft[1],x-r,y-r*.8,r*2,r*2)}for(let x=-10;x<=W+20;x+=54){const y=surf(x)+24;const k=.2+.08*Math.sin(x);c.save();c.translate(x,y);c.rotate(x);c.scale(k,k);c.drawImage(crys[(x/54|0)%9<0?0:(x/54|0)%9],-170,-170);c.restore()}c.globalAlpha=1}
 // Punkte im Schnee
 if(o.dots>0){c.lineCap='round';for(const D of dots){const u=((t*.155+D.t0)%1),n=D.P.length-1,v=u*n,f=Math.floor(v),k=v-f,A=D.P[f],B=D.P[Math.min(n,f+1)],x=mix(A[0],B[0],k),y=mix(A[1],B[1],k),a=o.dots*Math.pow(1-u,1.25)*Math.min(1,u*10);D.now=[x,y,a];if(a<.02)continue;
   for(let j=1;j<=10;j++){const v2=v-j*.10;if(v2<0)break;const f2=Math.floor(v2),k2=v2-f2,A2=D.P[f2],B2=D.P[Math.min(n,f2+1)];const v3=v2+.10,f3=Math.floor(v3),k3=v3-f3,A3=D.P[f3],B3=D.P[Math.min(n,f3+1)];c.strokeStyle=`rgba(255,196,84,${a*(1-j/11)*.9})`;c.lineWidth=10*(1-j/13);c.beginPath();c.moveTo(mix(A2[0],B2[0],k2),mix(A2[1],B2[1],k2));c.lineTo(mix(A3[0],B3[0],k3),mix(A3[1],B3[1],k3));c.stroke()}
   const r=30*(.6+.4*(1-u));G=c.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(255,248,222,${a})`);G.addColorStop(.24,`rgba(255,214,120,${a})`);G.addColorStop(.42,`rgba(255,176,60,${a*.5})`);G.addColorStop(1,'rgba(255,160,50,0)');c.fillStyle=G;c.fillRect(x-r,y-r,r*2,r*2)}}else for(const D of dots)D.now=null;
 // Hohlraeume zeigen
 if(o.holes>0)HOLE.forEach((q,k)=>{const a=o.holes*sm(p(t,s[2]+.35+k*.22,s[2]+.95+k*.22));if(a<=0)return;const r=Math.max(44,Math.min(96,q[2]+16))*(1+.035*Math.sin(t*2+k))*mix(.6,1,a);c.globalAlpha=a;let G=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r);G.addColorStop(0,'rgba(255,226,160,.34)');G.addColorStop(.75,'rgba(255,214,130,.16)');G.addColorStop(1,'rgba(255,214,130,.05)');c.fillStyle=G;c.beginPath();c.arc(q[0],q[1],r,0,7);c.fill();c.strokeStyle='#FFD98A';c.lineWidth=6;c.setLineDash([15,13]);c.lineDashOffset=-t*20;c.beginPath();c.arc(q[0],q[1],r,0,7);c.stroke();c.setLineDash([]);c.globalAlpha=1})
 c.restore()}
// ---------- Text ----------
const CAP=[["Frischer Schnee macht","die Welt leiser."],["Er ist zu etwa","90 % Luft",1],["Zwischen den Kristallen:","lauter kleine Hohlräume"],["Der Schall dringt ein…",""],["…und verliert sich.",""],["Schnee schluckt Geräusche","wie ein weiches Kissen."],["Hart und eisig?","Zauber vorbei."],["Eis wirft den Schall","zurück."],["Wenn es wieder schneit:","geh mal nach draußen…"],["…und einfach mal","hinhören."],["Frohes neues Jahr!","",2]];
function cap(t){for(let i=0;i<S.length;i++){const st=i===0?0:s[i]-.15,en=i<S.length-1?(i===9?e[9]+.9:s[i+1]-.16):END-.55;if(t<st||t>en)continue;const a=(i===0?1:out(p(t,st,st+.28)))*(1-p(t,en-.18,en));if(a<=0)return;const[A,Z,k]=CAP[i],y=(1-out(p(t,st,st+.35)))*(i?16:0);c.save();c.globalAlpha=a;c.textAlign='center';c.shadowColor='rgba(8,18,52,.9)';c.shadowBlur=30;c.fillStyle='#FFFDF6';
 const fit=(tx,f,m,mw)=>{let z=m;c.font=`${z}px ${f}`;const w=c.measureText(tx).width;if(w>mw)z*=mw/w;c.font=`${z}px ${f}`};
 if(k===1){fit(A,'Mid',66,860);c.fillText(A,540,330+y);c.fillStyle='#FFE2A0';fit(Z,'Big',170,860);c.fillText(Z,540,500+y)}else if(k===2){fit(A,'Big',104,880);c.fillText(A,540,430+y)}else if(!Z){fit(A,'Big',84,880);c.fillText(A,540,420+y)}else{fit(A,'Big',78,880);c.fillText(A,540,365+y);c.fillStyle=i===0||i===5?'#FFE2A0':'#FFFDF6';fit(Z,'Big',78,880);c.fillText(Z,540,460+y)}c.restore()}}
// ---------- Ablauf ----------
const A1=s[1]-.55,B1=s[1]+.05,I0=s[6]+.5,I1=s[6]+1.9,A2=s[8]-.85,B2=s[8]-.15;
function draw(t){c.globalAlpha=1;c.globalCompositeOperation='source-over';
 if(t<B1){village(t,0,{cam:.10+.16*p(t,0,B1),bell:1-.7*p(t,1.6,B1),ring:1-.55*p(t,1.2,B1),mute:.12+2.2*p(t,1.4,B1),fox:{x:mix(130,610,p(t,-.6,B1+.6)),from:-60}});snow(t,1)}
 if(t>=A1&&t<B2){const go=t<B1?sm(p(t,A1,B1)):1;c.save();if(go<1){c.globalAlpha=1;const r=go*1350;c.beginPath();c.arc(540,1500-go*400,r,0,7);c.clip()}
  macro(t,{ice:sm(p(t,I0,I1)),zoom:p(t,A1,B2),wave:sm(p(t,s[3]-.5,s[3]+.3)),dots:sm(p(t,s[3]+.1,s[3]+.9))*(1-sm(p(t,I0-.2,I0+.7))),holes:sm(p(t,s[2]+.1,s[2]+.6))*(1-sm(p(t,s[3]-.5,s[3]-.05)))});snow(t,.6,0);c.restore();c.globalAlpha=1}
 if(t>=A2){const go=t<B2?sm(p(t,A2,B2)):1;c.save();c.globalAlpha=1;if(go<1){const r=go*1350;c.beginPath();c.arc(540,1100,r,0,7);c.clip()}const d=sm(p(t,A2+.4,s[10]+.6));village(t,d,{cam:.42-.12*p(t,A2,END),bell:0,ring:0,fox:{x:470,from:-60,sit:1,k:1.22,look:-.10*sm(p(t,s[9]+.2,s[9]+.9))}});snow(t,1-.45*d);c.restore();c.globalAlpha=1}
 let G=c.createLinearGradient(0,180,0,620);G.addColorStop(0,'rgba(8,18,52,0)');G.addColorStop(.45,'rgba(8,18,52,.26)');G.addColorStop(1,'rgba(8,18,52,0)');c.fillStyle=G;c.fillRect(0,180,W,440);cap(t);
 const f=p(t,END-.7,END);if(f){c.globalAlpha=f;c.fillStyle='#0B1636';c.fillRect(0,0,W,H);c.globalAlpha=1}}
if(process.argv[2]==='stills'){const ts=process.argv.slice(3).map(Number),n=ts.length,sh=createCanvas(540*4,960*Math.ceil(n/4)),z=sh.getContext('2d');ts.forEach((t,i)=>{for(let k=12;k>0;k--)if(t-k/30>0&&t>A1&&t<B2)draw(t-k/30);draw(t);z.drawImage(cv,540*(i%4),960*Math.floor(i/4),540,960)});fs.writeFileSync('stills.jpg',sh.toBuffer('image/jpeg',88))}
else if(process.argv[2]==='voll'){draw(+process.argv[3]);fs.writeFileSync('voll.png',cv.toBuffer('image/png'))}
else(async()=>{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-i','audio.wav','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<Math.round(END*FPS);f++){draw(f/FPS);if(!ff.stdin.write(Buffer.from(c.getImageData(0,0,W,H).data.buffer)))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();ff.on('close',x=>{if(!x)fs.renameSync('tmp.mp4','Staunen-02-Schnee.mp4');console.log('exit',x)})})()
