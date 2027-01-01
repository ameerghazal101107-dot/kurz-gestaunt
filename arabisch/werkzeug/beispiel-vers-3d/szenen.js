/* ---------- Ablauf ---------- */
const V=[[4.1,8.04],[9.25,13.51],[14.7,19.9],[21.1,25.42],[26.6,32.8],[34.0,38.1]],END=48.9;
const SH=109/30;// um so viel kuerzer als die alte Zeitachse
const SC_=[['sun',0,9.5],['moon',8.5,14.7],['land',13.7,27.3],['gal',26.2,34.1],['globeB',33.0,END+1]];
const D2=Math.PI/180,add3=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),mul=(a,k)=>a.map(x=>x*k),io=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)};
const slerp=(a,b,k)=>{const d=cl(v3.d(a,b),-1,1),w=Math.acos(d);if(w<1e-4)return a;const s=Math.sin(w);return a.map((x,i)=>(Math.sin((1-k)*w)*x+Math.sin(k*w)*b[i])/s)};
// Blick vom Nachthimmel ueber Nil und Arabien nach Osten: Sonne am Erdrand
function rand(t){const d=1.235+.006*t,c=pos(28.2+.25*t,17.0+.5*t),e=v3.n(v3.x([0,1,0],c)),th=Math.asin(1/d);const dir=a=>add3(mul(c,-Math.cos(a)),e,Math.sin(a));const sun=dir(th+(.55+.62*t+.10*t*t)*D2);const look=dir(th-(7.5-.3*t)*D2);const ro=mul(c,d);return{ro,ta:add3(ro,look),upv:c,foc:1.5,sd:sun,a1:mix(.55,1.0,cl(t/2.5)),a3:.8,a2:1.9*(1-.3*cl(t/4)),a0:.0+t*.0006}}
function tagb(t){// Erde bei Tag, Kamera zieht sich zurueck
 const q=(t-33)/5.2,k=io(q*.92),c=pos(mix(23,17,k),mix(41,29,k));const d=mix(1.42,2.75,k);const e=v3.n(v3.x([0,1,0],c)),n=v3.x(c,e);const ro=mul(c,d);const ta=add3(add3([0,0,0],n,mix(.42,-.30,k)),e,mix(.10,0,k));return{ro,ta,upv:n,foc:1.5,sd:v3.n(pos(6,mix(66,58,k))),a1:0,a3:0,a2:1.1,a0:t*.0011}}
function szene(id,t){if(window.VA&&t-SH<3.4){const T=t-SH,b=rand(eo(T/1.3)*2.6+T*.25);b.t=t;b.a1=mix(1.9,1.0,eo(T/.8));b.a3=1.3;return[P.globe,Object.assign(b,{roll:0}),{ex:1.25,bloom:.9,ab:.004,vig:.7}]}let u={t};const ex={ex:1.25,bloom:.9,ab:.004,vig:.7};
 if(id=='globeA')Object.assign(u,rand(t));
 else if(id=='globeB'){const e0=38.0,a=tagb(Math.min(t,e0+2)),b=rand(Math.min(0,t-END+1.2)*.55),k=io((t-e0-.4)/(END-e0-1.7));if(k<=0)Object.assign(u,a);else{const la=v3.n(v3.s(a.ta,a.ro)),lb=v3.n(v3.s(b.ta,b.ro)),da=Math.hypot(...a.ro),db=Math.hypot(...b.ro);const ro=mul(slerp(v3.n(a.ro),v3.n(b.ro),k),mix(da,db,k));Object.assign(u,{ro,ta:add3(ro,v3.n(v3.m(la,lb,io(k)))),upv:v3.n(v3.m(a.upv,b.upv,k)),foc:1.5,sd:slerp(a.sd,b.sd,io(k*1.02)),a1:b.a1*sm(.80,1,k),a3:.8,a2:mix(1.1,1.9,k),a0:mix(a.a0,b.a0+0,k)})}}
 else if(id=='sun'){const q=t-4,k=io(q/5.5);let ro=[mix(-.25,.18,k),mix(-.86,-.80,k),mix(4.0,2.55,k)],ta=[mix(-.05,.05,k),mix(-.66,-.74,k),0];u.upv=v3.n([.05*(k-.5),1,0]);u.foc=1.55;ex.ex=.95;ex.bloom=.75;
  // Anfang: Flug dicht ueber die Sonnenoberflaeche, dann zurueck
  const T=t-SH;if(T<4.2){const fl=eo(T/2.4),ph=mix(-52,-8,fl)*D2,d=mix(1.30,1.46,sm(0,1.7,T)),c=[Math.sin(.22)*Math.cos(ph),Math.sin(ph),Math.cos(ph)*Math.cos(.22)],cn=v3.n(c),upt=v3.n(add3([0,1,0],cn,-cn[1])),th=Math.asin(1/d),a=th-mix(9,11,sm(0,2,T))*D2;const r0=mul(cn,d),l0=add3(mul(cn,-Math.cos(a)),upt,Math.sin(a));const w=io((T-.30)/3.7);const l1=v3.n(v3.s(ta,ro));ro=add3(mul(r0,1-w),ro,w);const la=slerp(l0,l1,w);ta=add3(ro,la);u.upv=v3.n(add3(mul(v3.n(add3(upt,v3.x(upt,cn),.10*(1-sm(0,2,T)))),1-w),u.upv,w));u.a0=1-sm(1.5,3.9,T);ex.ex=mix(1.0,.95,w);ex.bloom=mix(.45,.75,w);ex.vig=mix(.9,.7,w);ex.zb=.06*Math.exp(-T*6)}
  u.ro=ro;u.ta=ta}
 else if(id=='moon'){const q=t-8.5,k=io(q/6.4);u.ro=[mix(.9,-.35,k),-.55,mix(4.9,3.2,k)];u.ta=[mix(.20,.02,k),-.60,0];u.upv=[0,1,0];u.foc=1.55;const a=mix(-118,-52,io(q/5.6))*D2;u.sd=v3.n([Math.sin(a),.16,Math.cos(a)]);u.a0=mix(3.02,3.22,q/6);u.a1=sm(0,3,q);u.a2=1.3*(1-sm(0,2.2,q));ex.ex=1.3;ex.bloom=.35;ex.vig=.6}
 else if(id=='land'){// 13.7 Daemmerung, 16-20 Tag, 21-24 Abend, danach Nacht
  const e=t<18.4?mix(-7,44,io((t-13.9)/4.6)):mix(44,-19,io((t-18.7)/5.2)),az=t<18.4?mix(-26,-62,io((t-14)/4.4)):mix(-62,24,io((t-18.6)/4.6));u.sd=v3.n([Math.sin(az*D2)*Math.cos(e*D2),Math.sin(e*D2),-Math.cos(az*D2)*Math.cos(e*D2)]);const q=(t-13.7)/13.6,up=io((t-24.3)/3.0);const z=mix(7.6,4.6,q);const rv=.55*Math.sin(z*.33+.6)+.35*Math.sin(z*.71);u.ro=[rv*.8,mix(.62,1.0,q),z];u.ta=[mix(rv*.8,.1,.6),u.ro[1]+mix(-.42,1.6,up),z-3.2];u.foc=mix(1.45,1.35,up);u.roll=0;u.a0=(t-13.7)*.17+3;ex.ex=mix(1.0,1.5,1-sm(-.15,.25,u.sd[1]));ex.bloom=.42;ex.vig=.6;ex.ab=.003}
 else if(id=='gal'){const q=(t-26.2)/7.9,k=io(q);const a=mix(.5,1.05,q),r=mix(5.6,2.35,k),h=mix(3.4,.92,k);u.ro=[Math.sin(a)*r,h,Math.cos(a)*r];u.ta=[0,mix(-1.25,-.52,k),0];u.upv=v3.n([mix(.42,.20,k),1,0]);u.foc=1.5;u.a0=-t*.045;ex.ex=1.3;ex.bloom=.75}
 u.roll=u.roll||0;return[{globeA:P.globe,globeB:P.globe,sun:P.sun,moon:P.moonS,land:P.land,gal:P.gal}[id],u,ex]}
/* ---------- Schrift ---------- */
const VT=['وَٱلشَّمْسِ وَضُحَىٰهَا','وَٱلْقَمَرِ إِذَا تَلَىٰهَا','وَٱلنَّهَارِ إِذَا جَلَّىٰهَا','وَٱلَّيْلِ إِذَا يَغْشَىٰهَا','وَٱلسَّمَآءِ وَمَا بَنَىٰهَا','وَٱلْأَرْضِ وَمَا طَحَىٰهَا'],NR=['١','٢','٣','٤','٥','٦'];
function ar(s,x,y,z,f,col,a,sh=30){if(a<=0)return;o.save();o.globalAlpha=a;o.direction='rtl';o.textAlign='center';o.textBaseline='alphabetic';o.font=`${z}px ${f}`;o.shadowColor='rgba(0,4,14,.92)';o.shadowBlur=sh;o.shadowOffsetY=3;o.fillStyle=col;o.fillText(s,x,y);o.shadowBlur=sh*.45;o.fillText(s,x,y);o.restore()}
const AW=(s,z,f)=>{o.font=`${z}px ${f}`;return o.measureText(s).width};
function zier(y,a,w=150){if(a<=0)return;o.save();o.globalAlpha=a*.85;const G=o.createLinearGradient(W/2-w,0,W/2+w,0);G.addColorStop(0,'rgba(242,206,132,0)');G.addColorStop(.5,'rgba(242,206,132,1)');G.addColorStop(1,'rgba(242,206,132,0)');o.fillStyle=G;o.fillRect(W/2-w,y-1,2*w,2.4);o.translate(W/2,y);o.rotate(Math.PI/4);o.fillStyle='#f2ce84';o.fillRect(-6,-6,12,12);o.restore()}
function overlay(t){o.setTransform(1,0,0,1,0,0);const X=500;
 V.forEach(([p,q],i)=>{const a=(i==0?1:io((t-p+.25)/.9))*(1-io((t-q-.45)/.7));if(a<=0)return;let z=150;const w=AW(VT[i],z,'Vers');z=Math.min(150,z*780/w);const y=1290;
  // ruhiger dunkler Grund hinter dem Vers
  o.save();o.globalAlpha=a*(i==5?.92:i==0?mix(1,.55,sm(1.2,3.4,t-SH)):.55);const G=o.createRadialGradient(X,y-30,40,X,y-30,620);const gc=i==0?'34,5,0':'0,5,16';G.addColorStop(0,`rgba(${gc},.88)`);G.addColorStop(.5,`rgba(${gc},.55)`);G.addColorStop(1,`rgba(${gc},0)`);o.fillStyle=G;const sy=i==0?.62:.42,cy=i==0?y+40:y-30;o.setTransform(1,0,0,sy,0,cy-(y-30)*sy);o.fillRect(-200,y-700,W+400,1400);o.restore();
  ar(VT[i],X,y+(1-a)*0,z,'Vers','#fff8e6',a,26);
  const yy=y+150;o.save();o.globalAlpha=a*.95;o.strokeStyle='#f2ce84';o.lineWidth=3;o.beginPath();o.arc(X,yy,33,0,7);o.stroke();o.restore();ar(NR[i],X,yy+15,42,'Mittel','#f2ce84',a,12)});
 {const a=1-sm(38.3,38.8,t);ar('سورة الشمس  ١–٦   ·   الشيخ ماهر المعيقلي',X,1590,33,'Mittel','rgba(255,255,255,.80)',a,16)}
 {// Schluss: Frage, dann Hinweis auf die Antwort
  const E=[38.85,41.85,43.25,45.6],f1=1-sm(42.95,43.3,t),X0=W/2;
  const a1=sm(E[0]-.1,E[0]+.5,t)*f1,a2=io((t-E[1]+.1)/.45)*f1;if(a1>0){o.save();o.globalAlpha=a1;const G=o.createLinearGradient(0,120,0,960);G.addColorStop(0,'rgba(0,3,12,0)');G.addColorStop(.35,'rgba(0,3,12,.66)');G.addColorStop(.75,'rgba(0,3,12,.58)');G.addColorStop(1,'rgba(0,3,12,0)');o.fillStyle=G;o.fillRect(0,120,W,840);o.restore()}ar('أقسمَ اللهُ',X0,400,122,'Fett','#fff',a1,34);ar('بكلِّ هذا …',X0,550,122,'Fett','#fff',a1*sm(E[0]+.9,E[0]+1.4,t),34);ar('على ماذا؟',X0,760,mix(165,182,a2),'Fett','#ffd583',a2,40);
  const a3=sm(E[2]-.05,E[2]+.45,t)*(1-sm(END-.40,END-.02,t));ar('الجوابُ في الآية',X0,400,112,'Fett','#fff',a3,34);
  const k9=io((t-E[2]-.75)/.5)*a3;if(k9>0){o.save();o.globalAlpha=k9;o.strokeStyle='#ffd583';o.lineWidth=7;o.shadowColor='rgba(0,4,14,.9)';o.shadowBlur=30;o.beginPath();o.arc(X0,590,98,-Math.PI/2,-Math.PI/2+Math.PI*2*k9);o.stroke();o.restore();ar('٩',X0,640,150,'Fett','#ffd583',k9,30)}
  const a4=sm(E[3]-.05,E[3]+.5,t)*(1-sm(END-.40,END-.02,t));if(a4>0){o.save();o.globalAlpha=a4;const w=AW('أكمِلِ السورة … وستعرف',66,'Fett')+110;o.fillStyle='#ffd583';o.shadowColor='rgba(0,4,14,.8)';o.shadowBlur=30;o.beginPath();o.roundRect(X0-w/2-20,1120,w,128,64);o.fill();o.restore();o.save();o.globalAlpha=a4;o.direction='rtl';o.textAlign='center';o.font='66px Fett';o.fillStyle='#14100a';o.fillText('أكمِلِ السورة … وستعرف',X0-20,1206);o.restore()}
  ar('سؤال ونور',X0-20,1340,54,'Mittel','rgba(255,255,255,.92)',a4,18)}
 }
function frame(t,noText){const act=SC_.filter(s=>t>=s[1]&&t<s[2]);const [p,u,q]=szene(act[0][0],t);const Z0=act[0][0]=='gal'?SG:S;let src=Z0,ex={...q};pass(p,Z0,u);
 if(act[1]){const [p2,u2,q2]=szene(act[1][0],t),k=io((t-act[1][1])/(act[0][2]-act[1][1]));const Z1=act[1][0]=='gal'?SG:S2;pass(p2,Z1,u2);for(const z in ex)ex[z]=mix(q[z],q2[z],k);pass(P.mixp,S3,{src:Z0,b1:Z1,a0:k});src=S3}
 pass(P.blur,B1[0],{src,dir:[1.4/270,0],a0:1,a1:.75});pass(P.blur,B1[1],{src:B1[0],dir:[0,1.4/480]});pass(P.blur,B2[0],{src:B1[1],dir:[1.5/90,0]});pass(P.blur,B2[1],{src:B2[0],dir:[0,1.5/160]});
 pass(P.post,null,{src,b1:B1[1],b2:B2[1],t,a0:ex.ab,a1:ex.bloom,a2:ex.ex,a3:ex.vig,a4:ex.zb||0,a5:0});
 o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.drawImage(cv,0,0);if(!noText)overlay(t);return out.toDataURL('image/jpeg',.94).slice(23)}
