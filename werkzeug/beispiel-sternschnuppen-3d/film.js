// laeuft in der Seite. window.frame(t,skala) -> Base64-JPEG
const W=1080,H=1920,FO=1.0;let g,T={},P={},S,B1,B2,B3,add,actx,out,o,PL,cv,SC=1;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),4),ei=x=>Math.pow(cl(x),3);
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const v3={n:a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],s:(a,b)=>a.map((x,i)=>x-b[i]),m:(a,b,k)=>a.map((x,i)=>mix(x,b[i],k))};
function prog(fs){const sh=(t,s)=>{const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(q));return q};const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`));g.attachShader(p,sh(g.FRAGMENT_SHADER,fs));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(p));p.u={};return p}
const U=(p,n)=>p.u[n]!==undefined?p.u[n]:(p.u[n]=g.getUniformLocation(p,n));
function tex3(f,n=64){const d=new Float32Array(n*n*n);let i=0;for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++)d[i++]=f(x,y,z);const q=g.createTexture();g.bindTexture(g.TEXTURE_3D,q);g.texImage3D(g.TEXTURE_3D,0,g.R16F,n,n,n,0,g.RED,g.FLOAT,d);for(const w of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T,g.TEXTURE_WRAP_R])g.texParameteri(g.TEXTURE_3D,w,g.REPEAT);g.texParameteri(g.TEXTURE_3D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_3D,g.TEXTURE_MAG_FILTER,g.LINEAR);return q}
function tex2(img,wrap){const q=g.createTexture();g.bindTexture(g.TEXTURE_2D,q);if(img)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);for(const w of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,wrap||g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);return q}
function fbo(w,h){const q=tex2();g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,q,0);return{f,q,w,h}}
const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
async function init(D){PL=D.plan;SC=D.scale;cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});g.getExtension('EXT_color_buffer_float');g.getExtension('OES_texture_float_linear');
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 T.N3=tex3((x,y,z)=>rnd(x*1.37+y*71.3+z*913.7));
 const C=[];for(let i=0;i<512;i++)C.push([rnd(i+.1),rnd(i+400.2),rnd(i+900.3)]);
 T.W3=tex3((x,y,z)=>{const X=x/8,Y=y/8,Z=z/8,i=X|0,j=Y|0,k=Z|0;let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const p=C[((i+a+8)%8)+8*((j+b+8)%8)+64*((k+c+8)%8)],dx=i+a+p[0]-X,dy=j+b+p[1]-Y,dz=k+c+p[2]-Z;m=Math.min(m,dx*dx+dy*dy+dz*dz)}return Math.sqrt(m)});
 {const n=1024,d=new Float32Array(n*n);const vn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);const h=(a,b)=>rnd(((a%p+p)%p)+((b%p+p)%p)*57.3+s*331.7);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=.52,f=9,s=0,w=1;for(let k=0;k<7;k++){let r=1-Math.abs(vn(x/n*f,y/n*f,f,k)*2-1);r=Math.pow(r,1.7)*w;w=cl(r*1.7);s+=a*r;a*=.47;f*=2}d[y*n+x]=s}
  T.hmap=tex2(null,g.REPEAT);g.texImage2D(g.TEXTURE_2D,0,g.R16F,n,n,0,g.RED,g.FLOAT,d)}
 g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);T.night=tex2(await load(D.night));T.day=tex2(await load(D.day));
 add=document.createElement('canvas');add.width=W;add.height=H;actx=add.getContext('2d',{willReadFrequently:true});T.addT=tex2(add);
 for(const k in D.sh)P[k]=prog(D.sh[k]);
 const w=Math.round(W*SC/2)*2,h=Math.round(H*SC/2)*2;S=fbo(w,h);B1=[fbo(270,480),fbo(270,480)];B2=[fbo(90,160),fbo(90,160)];
 out=document.createElement('canvas');out.width=W;out.height=H;o=out.getContext('2d');
 const ff=new FontFace('Big',`url(${D.font})`);await ff.load();document.fonts.add(ff);return g.getError()}
function bindAll(p){let i=0;for(const k of ['N3','W3','night','day','hmap','addT']){g.activeTexture(g.TEXTURE0+i);g.bindTexture(k[1]=='3'?g.TEXTURE_3D:g.TEXTURE_2D,T[k]);const l=U(p,k);if(l)g.uniform1i(l,i);i++}}
function pass(p,dst,u){g.useProgram(p);g.bindFramebuffer(g.FRAMEBUFFER,dst?dst.f:null);const w=dst?dst.w:W,h=dst?dst.h:H;g.viewport(0,0,w,h);bindAll(p);g.uniform2f(U(p,'res'),w,h);for(let i=0;i<8;i++)if(U(p,'a'+i))g.uniform1f(U(p,'a'+i),0);let s=6;
 for(const k in u){const v=u[k],l=U(p,k);if(!l)continue;if(v&&v.q){g.activeTexture(g.TEXTURE0+s);g.bindTexture(g.TEXTURE_2D,v.q);g.uniform1i(l,s++)}else if(typeof v=='number')g.uniform1f(l,v);else if(v.length==2)g.uniform2fv(l,v);else if(v.length==3)g.uniform3fv(l,v);else g.uniformMatrix3fv(l,false,v)}
 g.drawArrays(g.TRIANGLES,0,3)}
function rotM(ax,a){const [x,y,z]=v3.n(ax),c=Math.cos(a),s=Math.sin(a),k=1-c;return[c+x*x*k,y*x*k+z*s,z*x*k-y*s,x*y*k-z*s,c+y*y*k,z*y*k+x*s,x*z*k+y*s,y*z*k-x*s,c+z*z*k]}
let PJ;function setCam(ro,ta,foc,roll,earth){const f=v3.n(v3.s(ta,ro)),s=v3.n(v3.x(f,v3.n([Math.sin(roll),Math.cos(roll),0]))),u=v3.x(s,f);PJ=p=>{const q=v3.s(p,ro),z=v3.d(q,f);return[W/2+v3.d(q,s)/z*foc*H/2,H/2-v3.d(q,u)/z*foc*H/2,z]}}
function streak(c,x0,y0,x1,y1,w,col,a=1){const G=c.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,`rgba(${col},0)`);G.addColorStop(.6,`rgba(${col},${a*.28})`);G.addColorStop(1,`rgba(${col},${a})`);const d=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/d,ny=(x1-x0)/d;c.fillStyle=G;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1+nx*w,y1+ny*w);c.arc(x1,y1,w,Math.atan2(ny,nx),Math.atan2(-ny,-nx),true);c.closePath();c.fill()}
function glow(c,x,y,r,col,a){const G=c.createRadialGradient(x,y,0,x,y,r);for(let i=0;i<=10;i++){const q=i/10;G.addColorStop(q,`rgba(${col},${a*Math.exp(-q*q*5.5-q*3.2)*(1-q*q)})`)};c.fillStyle=G;c.fillRect(x-r,y-r,2*r,2*r)}
const pos=(la,lo,r=1)=>{la*=Math.PI/180;lo*=Math.PI/180;return[r*Math.cos(la)*Math.sin(lo),r*Math.sin(la),r*Math.cos(la)*Math.cos(lo)]};
const HH=[53.55,9.99],MU=[48.14,11.58];
/* ---------- Schnitte ---------- */
const C1=5.72,C2=11.58,C3=14.62,C4=23.86;// Erde, Luft, See, Kruemel
function shake(t,a){return[a*(Math.sin(t*31)+.6*Math.sin(t*53+1)),a*(Math.sin(t*37+2)+.6*Math.sin(t*61))]}
function rocky(t){// Teil 1 + 2 + Schluss
 const X=2.42;// Umschalten auf Studio
 let u={t},post={};const c=actx;const Wd=v3.n([.50,.52,-.62]);u.W=Wd;u.rot=rotM([.3,1,.2],t*.9+.4);u.a4=t;u.foc=2.2;u.a0=1;
 if(t<C1){
  const k=eo((t-X+.12)/.75),d=mix(mix(6.4,4.9,eo(t/1.6)),21.5,k)-(t>X?mix(0,8.6,sm(3.7,5.5,t)):0),el=mix(.02,.12,k);
  const s=shake(t,t<X?.022+.05*Math.exp(-t*4):.9*Math.exp(-(t-2.86)*7)*(t>2.86?1:0)*.28);
  const cx=mix(mix(.25,.42,cl(t/2)),mix(2.05,.75,sm(3.7,5.5,t)),k),cy=mix(.1,mix(5.0,1.7,sm(3.7,5.5,t)),k);
  u.ro=[cx+s[0]-.5*k,cy+d*el+s[1],d];u.ta=[cx+s[0],cy+s[1]-(k<1?0:0),0];u.roll=(t<X?.05*Math.sin(t*2.1):0);
  if(t>X){u.a1=8*Math.pow(cl((t-X)/.24),1.7)+.001;u.rot=rotM([.3,1,.2],X*.9+.4+.25*eo((t-X)/.6));u.a7=1;const L=2.86,q=t-L;u.a2=q<0?30*(1-Math.pow(cl((t-2.5)/(L-2.5)),2)):.9*Math.abs(Math.sin(q*9))*Math.exp(-q*5.5);u.a3=-.07-.10*Math.exp(-Math.max(q,0)*2.6)*Math.cos(q*10)*(q>0?1:1);u.a6=q>0?1.7*Math.abs(Math.sin(q*6.4))*Math.exp(-q*4.2):0;if(q>0)u.rot=rotM([.3,1,.2],X*.9+.65+1.6*eo(q/.8));u.a5=0}
  if(t>5.42){const z=(t-5.42)/.3;u.a5=z*2.5;u.a6+=Math.random()*0}
 }else{// Schluss: winziger Kruemel, dann zuendet er wieder
  const q=t-C4,I=1.02;u.a1=6;u.a7=0;const k=ei((q-I+.05)/.6);
  const d=mix(30,14,eo(q/.9));u.a6=q<.9?2.6*Math.abs(Math.sin(q*7))*Math.exp(-q*4.5):0;u.rot=rotM([.3,1,.2],q*2.2*Math.exp(-q)+.8);u.ro=[.25,1.6+d*.1,d];u.ta=[.25,mix(2.3,1.5,eo(q/.9)),0];u.roll=0;
  if(q>I){const e=q-I,z=1-ei(e/.22);u.a1=z<=0?0:6*Math.pow(z,1.5);const kk=eo(e/.5),dd=mix(14,6.4,eo(e/.66));u.rot=rotM([.3,1,.2],mix(I*2.2*Math.exp(-I)+.8,.4-(PL.END-t)*.9,kk));u.a4=t-PL.END;u.a6=0;const s=shake(t-PL.END,.022+.05*Math.exp(-(e)*4));u.ro=[.25+s[0],mix(3.0,.1+dd*.02,kk)+s[1],dd];u.ta=[.25+s[0],mix(1.5,.1,kk)+s[1],0];u.a0=1;u.t=t-PL.END}
 }
 // Fahrtwind
 const on=u.a1<5;if(on){const tt=t<C1?t:t-PL.END+0;const dir=[.70,-.72];for(let i=0;i<46;i++){const sp=2600+2600*rnd(i),L=140+420*rnd(i+50),ph=(rnd(i+9)*3000+(tt+5)*sp)%3000-700;const off=(rnd(i+77)-.5)*2600;const x=W/2+dir[0]*(ph-900)-dir[1]*off,y=H/2+dir[1]*(ph-900)+dir[0]*off;const al=.05+.22*rnd(i+3)*rnd(i+4);streak(c,x+dir[0]*L,y+dir[1]*L,x,y,1+2.2*rnd(i+5),i%4?'150,190,255':'255,190,110',al)}
  for(let i=0;i<70;i++){const life=.35+.5*rnd(i+200),ph=((tt+5+rnd(i+300)*life)%life)/life,n=Math.floor((tt+5+rnd(i+300)*life)/life),a=(rnd(i+n*3.1)-.5)*1.5;const R=170+ph*(900+700*rnd(i+400));const an=-Math.PI*.255+a*.62;const x=W*.47+Math.cos(an)*R,y=H*.52+Math.sin(an)*R;streak(c,x-Math.cos(an)*-(30+60*rnd(i))*0-Math.cos(an)*46,y-Math.sin(an)*46,x,y,1.4+2.6*rnd(i+7)*(1-ph),'255,170,70',.95*(1-ph))}}
 setCam(u.ro,u.ta,u.foc,u.roll);{const q=PJ([0,u.a6||0,0]);u.wc=[(q[0]-W/2)/(H/2),-(q[1]-H/2)/(H/2)]}return[P.rock,u,{ex:on?1.1:1.0,bloom:on?.62:.12,ab:.010,vig:on?.85:.45,zb:t<C1?.10*Math.max(0,Math.sin(Math.PI*cl((t-X)/.36))):.12*Math.max(0,Math.sin(Math.PI*cl((t-C4-1.02)/.34)))}]}
function erde(t){const u={t,roll:0,a1:1.25,a2:t*.02},c=actx;const k=sm(8.05,9.25,t);
 const A=pos(33.5+(t-C1)*1.6,7,1.115),B=pos(43.4,9.6,1.165),a2=pos(47+(t-C1)*1.2,10.5,1.01),b2=pos(50.2,10.7,1);
 u.ro=v3.m(A,B,k);u.ta=v3.m(a2,b2,k);u.foc=mix(1.55,2.02+.08*(t-9),k);const s=shake(t,.0009*(1-k));u.ro=u.ro.map((x,i)=>x+s[i%2]);setCam(u.ro,u.ta,u.foc,0);
 // Vorbeiflug: von hinten oben rechts nach vorn
 const q=(t-C1);if(t<8.6){for(const [st,du,la0,lo0,la1,lo1,w] of [[.0,1.5,63,30,37.2,4.6,1],[1.25,1.25,63,-12,37.6,11,.85]]){const z=(q-st)/du;if(z>0&&z<1.5){const p=x=>PJ(pos(mix(la0,la1,x),mix(lo0,lo1,x),1.0157));const e=Math.pow(cl(z),1.5),h=p(e),tl=p(Math.max(0,e-.42));const a=1-sm(1,1.4,z);const wi=(5+22*Math.pow(e,2.5))*w;streak(c,tl[0],tl[1],h[0],h[1],wi*1.5,'255,120,40',.55*a);streak(c,tl[0],tl[1],h[0],h[1],wi*.75,'255,215,150',.95*a);glow(c,h[0],h[1],wi*13,'255,150,70',.55*a);glow(c,h[0],h[1],wi*4,'255,245,225',.95*a)}}}
 // Hamburg -> Muenchen
 const T0=9.28,T1=10.9;if(t>T0-.05){const z=cl((t-T0)/(T1-T0)),p=x=>PJ(pos(mix(HH[0],MU[0],x),mix(HH[1],MU[1],x),1.0157*1+0));const h=p(z);c.lineCap='round';const n=40;for(let i=0;i<n*z;i++){const a=p(i/n),b=p(Math.min(z,(i+1)/n));c.strokeStyle=`rgba(255,${140+80*i/n/z|0},70,${.25+.6*(i/n)/Math.max(z,.01)})`;c.lineWidth=5+7*(i/n)/Math.max(z,.01);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  if(z<1){glow(c,h[0],h[1],150,'255,150,70',.8);glow(c,h[0],h[1],46,'255,245,225',1)}else{const e=t-T1;glow(c,h[0],h[1],150+500*e,'255,180,90',.9*Math.exp(-e*5))}}
 return[P.earth,u,{ex:1.25,bloom:1.0,ab:.008,vig:.8,zb:0}]}
function luft(t){const q=t-C2,c=actx,u={t};const Wd=v3.n([.92,.30,.10]);u.W=Wd;u.rot=rotM([.2,.5,1],q*.35+1.1);u.a4=q*.34+3;u.a0=1.0;u.a5=1;u.foc=2.2;const d=mix(7.6,5.6,eo(q/1.2))-.25*q+3.2*ei((q-2.35)/.7);u.ro=[.15,.4,d];u.ta=[mix(.15,.35,sm(0,3,q)),.05,0];u.roll=-.05+.02*q;setCam(u.ro,u.ta,u.foc,u.roll);
 // Luftteilchen: ruhig vor der Front, leuchten an der Front auf
 const sx=v3.n(v3.x(Wd,[0,1,0])),sy=v3.x(sx,Wd);for(let i=0;i<620;i++){const v=2.6;let s=((rnd(i)*11+q*v)%11)-6.2;const r0=2.5*Math.sqrt(rnd(i+1000)),an=rnd(i+2000)*6.283;let r=r0;const x=s+1.42;let hot=0;if(x>0){const R=1.42*Math.sqrt(1-Math.exp(-x*1.15));const push=R*1.02*Math.exp(-r0*r0*.35);r=Math.sqrt(r0*r0+push*push);hot=Math.exp(-x*.55)*Math.exp(-Math.max(0,r0-.9)*1.7)}
  const p=[0,1,2].map(j=>Wd[j]*s+(sx[j]*Math.cos(an)+sy[j]*Math.sin(an))*r);const a=PJ(p),z=cl(6/a[2],.4,2.2);if(p[2]<0&&Math.hypot(p[0],p[1])<1.02)continue;const col=hot>.12?'150,255,235':'95,140,220';const al=(.20+hot*1.1)*sm(-6.2,-5,s)*sm(4.8,3.4,s);const rr=(2.3+hot*4.2)*z;{const s2=s-(.10+hot*.22),b=PJ([0,1,2].map(j=>Wd[j]*s2+(sx[j]*Math.cos(an)+sy[j]*Math.sin(an))*r));streak(c,b[0],b[1],a[0],a[1],rr,col,cl(al*1.5))}if(hot>.25)glow(c,a[0],a[1],rr*5,'70,220,255',hot*.45)}
 return[P.rock,u,{ex:1.15,bloom:.6,ab:.010,vig:.9,zb:.0}]}
// Meteore am See: Ursprung (Radiant) links oben ausserhalb
const RAD=[250,-260];const MET=[];(()=>{MET.push([C3+.16,1.15,640,120,1010,905,7,1]);let n=0;for(let i=0;i<40;i++){const st=17.0+i*.172+rnd(i+31)*.12;if(st>C4-.35)break;const a=.42+1.45*rnd(i*3.7+2),r0=430+620*rnd(i+5),L=260+430*rnd(i+8);const big=i%7==3;MET.push([st,.40+.3*rnd(i+6),RAD[0]+Math.cos(a)*r0,RAD[1]+Math.sin(a)*r0,RAD[0]+Math.cos(a)*(r0+L),RAD[1]+Math.sin(a)*(r0+L),big?5.5:1.8+1.8*rnd(i+9),big?.6:.12])}})();
let HZ=1010;
function see(t){const q=t-C3,u={t},c=actx;const tilt=sm(16.7,18.0,t)*(1-sm(21.4,22.5,t));u.ro=[mix(-.35,.35,q/9.2),.30+.10*tilt,9.15-.16*q-.0*tilt];u.ta=[u.ro[0]*.4,u.ro[1]+mix(.62,1.75,tilt),4.6];u.foc=mix(1.62,1.45,tilt);u.roll=0;setCam(u.ro,u.ta,u.foc,0);
 const f=v3.n(v3.s(u.ta,u.ro)),sl=Math.asin(f[1]);HZ=H/2+Math.tan(sl)*u.foc*H/2;u.a0=1-HZ/H;let F=0,fd=[.4,.6,-.7];const dy=(HZ-1105)*.62;
 for(const m of MET){const z=(t-m[0])/m[1];if(z<0||z>1.7)continue;const e=Math.pow(cl(z),.9),x=mix(m[2],m[4],e),y=mix(m[3],m[5],e)+dy,b=Math.max(0,e-.62),x0=mix(m[2],m[4],b),y0=mix(m[3],m[5],b)+dy;const a=(1-sm(.9,1.65,z))*sm(0,.12,z);const w=m[6]*(.45+.75*Math.sin(Math.PI*cl(z*.85)));streak(c,x0,y0,x,y,w*1.15,'70,200,255',.55*a);streak(c,x0,y0,x,y,w*.5,'235,250,255',a);if(z<1.05){glow(c,x,y,w*13,'110,200,255',.42*a);glow(c,x,y,w*3.4,'255,250,235',a)}const s=m[7]*Math.sin(Math.PI*cl(z/1.25))*2.6;if(s>F){F=s;fd=v3.n([(x-W/2)/900,.75,-.8])}}
 {const p=PJ([-1.55,.035,2.1]);u.a1=p[0];u.a2=H-p[1]}u.fl=fd;u.fc=[.55*F,.85*F,1.15*F];return[P.land,u,{ex:1.65,bloom:.6,ab:.006,vig:.75,zb:0}]}
/* ---------- Text ---------- */
const big=(s,x,y,z,col,al='center',a=1)=>{o.save();o.globalAlpha=a;o.font=`800 ${z}px Big`;o.textAlign=al;o.textBaseline='alphabetic';o.fillStyle=col;o.fillText(s,x,y);o.restore()};
const wd=(s,z)=>{o.font=`800 ${z}px Big`;return o.measureText(s).width};
// Untertitel: [von, Satz, Gruppen]; Woerter springen einzeln ein, Schluesselwoerter farbig
const CAP=[[0,['Dieser Brocken','ist *kleiner*','als ein *Reiskorn!*']],[1,['Im Ernst.','Oft nur einen','*Millimeter* groß.']],[2,['Aber er rast','mit *41 Kilometern*','*pro Sekunde!*']],[3,['Hamburg –','München?','In *15 Sekunden!*']],[4,['So schnell, dass','sogar *die Luft*','um ihn herum *glüht.*']],[5,['Und genau das','ist eine','*Sternschnuppe.*']],[6,['In der Nacht','zum *4. Januar*','kommen besonders viele.','Am besten gegen','*halb fünf.*']],[7,['Und dann','wünschst du dir','etwas …']],[8,['Von einem','*Krümel!*']]];
function captions(t,st){for(const [i,G] of CAP){const [a,b]=PL.v[i];if(i==0&&t>2.42||t<a-.02||t>b+(i==8?.3:.42))continue;const len=s=>s.replace(/\*/g,'').length+2.5,tot=G.reduce((s,x)=>s+len(x),0);let acc=0;const idx=G.map(x=>{const k=a+(b-a)*acc/tot;acc+=len(x);return k});
  let n=0;while(n+1<G.length&&t>=idx[n+1])n++;const pg=G.length>3?(n<3?[0,1,2]:[3,4]):[...G.keys()];const out_=i==2?1-sm(b+.04,b+.2,t):1-sm(b+.2,b+.4,t);
  let y=st.y;const Z=st.z||104;pg.forEach((j,r)=>{const s=G[j];if(t<idx[j]||(i==3&&j<2))return;const key=/\*/.test(s),w=s.split(' ');let z=key?Z*1.16:Z*.86;const plain=s.replace(/\*/g,'');const low=st.y>=800,mw=low?790:(st.w||900);const q=wd(plain,z);if(q>mw)z*=mw/q;y+=z*1.02;const p=(t-idx[j])/.22,sc=mix(.72,1,back(p));o.save();o.translate(W/2+(st.y>=800?-42:0),y-z*.35);o.scale(sc,sc);o.globalAlpha=cl(p*3)*out_;
    // Farbwechsel im Wort
    let x=-wd(plain,z)/2,on=false;o.font=`800 ${z}px Big`;o.textAlign='left';o.textBaseline='alphabetic';for(const part of s.split('*')){if(part){if(st.sh){o.shadowColor=st.sh;o.shadowBlur=26;o.shadowOffsetY=4}o.fillStyle=on?st.k:st.c;o.fillText(part,x,z*.35);if(st.sh)o.fillText(part,x,z*.35);x+=o.measureText(part).width}on=!on}o.restore()})}}
function pill(s,x,y,z,bg,fg,a=1){o.save();o.globalAlpha=a;const w=wd(s,z)+z*.9;o.fillStyle=bg;o.beginPath();o.roundRect(x-w/2,y-z*.78,w,z*1.56,z*.78);o.fill();o.restore();big(s,x,y+z*.34,z,fg,'center',a)}
function people(t){const a=eo((t-21.7)/1.0);if(a<=0)return;o.save();o.translate(W/2-10,H+26+(1-a)*640);const G='#030810';o.fillStyle=G;
 o.beginPath();o.moveTo(-700,60);o.lineTo(-700,-190);o.bezierCurveTo(-480,-262,-330,-214,-200,-214);o.lineTo(300,-210);o.bezierCurveTo(420,-206,560,-268,760,-196);o.lineTo(760,60);o.fill();
 for(let i=0;i<64;i++){const x=-640+i*21+rnd(i)*14,h=20+50*rnd(i+3);if(Math.abs(x)<290)continue;o.strokeStyle=G;o.lineWidth=4;o.beginPath();o.moveTo(x,-195);o.quadraticCurveTo(x+6*rnd(i+4),-215-h*.6,x+(rnd(i+5)-.5)*30,-215-h);o.stroke()}
 const lg=(x0,y0,x1,y1,a,b)=>{const g=o.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};const rim='rgba(150,215,255,.55)';
 const P1=(x,y,s,rot,coat,hat,scarf)=>{o.save();o.translate(x,y);o.scale(s,s);
  // Jacke
  const B=new Path2D('M-126 14 C-146 -44 -140 -104 -116 -142 C-96 -172 -58 -186 0 -188 C58 -186 96 -172 116 -142 C140 -104 146 -44 126 14 Z');o.fillStyle=lg(-130,-190,90,0,coat[0],coat[1]);o.fill(B);o.save();o.clip(B);o.strokeStyle='rgba(0,0,0,.35)';o.lineWidth=5;for(const yy of [-128,-78,-28]){o.beginPath();o.moveTo(-150,yy+8);o.quadraticCurveTo(0,yy+26,150,yy+8);o.stroke()}o.restore();
  o.save();o.translate(0,-196);o.rotate(rot);
  // Kopf, Haare, Muetze mit Bommel
  o.fillStyle='#1a1218';o.beginPath();o.ellipse(0,-52,50,56,0,0,7);o.fill();
  const M=new Path2D('M-57 -58 C-62 -150 -24 -166 0 -166 C24 -166 62 -150 57 -58 Z');o.fillStyle=lg(-60,-160,50,-50,hat[0],hat[1]);o.fill(M);o.save();o.clip(M);o.strokeStyle='rgba(0,0,0,.22)';o.lineWidth=4;for(let i=-4;i<5;i++){o.beginPath();o.moveTo(i*14,-60);o.quadraticCurveTo(i*15,-120,i*5,-168);o.stroke()}o.restore();
  o.fillStyle=lg(-60,-70,60,-50,hat[2],hat[1]);o.beginPath();o.roundRect(-61,-74,122,31,14);o.fill();
  for(let i=0;i<22;i++){const q=i/22*6.283,rr=16+5*rnd(i);o.fillStyle=i%2?hat[2]:hat[0];o.beginPath();o.arc(Math.cos(q)*rr*.62,-182+Math.sin(q)*rr*.62,13,0,7);o.fill()}
  o.strokeStyle=rim;o.lineWidth=3.5;o.beginPath();o.moveTo(-59,-76);o.bezierCurveTo(-58,-140,-28,-163,-8,-165);o.stroke();o.restore();
  // Schal
  o.fillStyle=lg(-60,-210,60,-170,scarf[0],scarf[1]);o.beginPath();o.roundRect(-66,-214,132,44,22);o.fill();o.beginPath();o.roundRect(20,-190,34,92,10);o.fill();
  o.strokeStyle=rim;o.lineWidth=3.5;o.beginPath();o.moveTo(-64,-184);o.bezierCurveTo(-92,-176,-116,-150,-124,-118);o.bezierCurveTo(-134,-84,-138,-50,-132,-14);o.stroke();o.restore()};
 P1(112,-200,.80,-.16,['#2a4a55','#0b1a22'],['#c98a2b','#5a3508','#e0a748'],['#a83a34','#4a1214']);
 P1(-88,-200,1.14,.07,['#25304e','#0a0f1f'],['#9c3434','#3c0f16','#c0504a'],['#c9b48c','#55452c']);o.restore()}
function overlay(t){o.setTransform(1,0,0,1,0,0);const ink='#1d0f04';
 if(t<2.42)captions(t,{y:1190,c:'#fff',k:'#ffd23d',sh:'rgba(0,0,0,.75)',z:112});
 else if(t<C1){captions(t,{y:225,c:ink,k:'#c42a00',z:104,sh:null});
  if(t>4.0){// Massstab am Stein
   const a=eo((t-4.0)/.35);const p=PJ([0,-1.0,1.0]),l=PJ([-1.05,-1.,1]),r=PJ([1.05,-1.,1]);const y=p[1]+46,m=(l[0]+r[0])/2,h=(r[0]-l[0])/2*a;o.strokeStyle=ink;o.lineWidth=7;o.lineCap='round';o.beginPath();o.moveTo(m-h,y);o.lineTo(m+h,y);o.moveTo(m-h,y-20);o.lineTo(m-h,y+20);o.moveTo(m+h,y-20);o.lineTo(m+h,y+20);o.stroke();pill('1 mm',m,y+84,58,ink,'#ffd23d',a)}
  if(t>3.25&&t<5.4){const p=PJ([3.7,9.4,0]);pill('Reiskorn',cl(p[0],230,820),p[1]+330,54,ink,'#ffd23d',eo((t-3.25)/.3)*(1-sm(4.1,4.35,t)))}}
 else if(t<C2){const s={y:1180,c:'#fff',k:'#ffc53a',sh:'rgba(0,4,16,.9)',z:104};if(t<8.76){captions(t,s);const a=eo((t-6.75)/.3)*(1-sm(8.25,8.5,t));if(a>0){const v=Math.round(41*eo((t-6.75)/.75));o.save();o.shadowColor='rgba(0,4,16,.9)';o.shadowBlur=40;big(''+v,W/2,560,mix(250,330,a),'#fff','center',a);big('km pro Sekunde',W/2,665,74,'#ffc53a','center',a);o.restore()}}
  else{captions(t,{...s,y:1290,z:116});const T0=9.28,T1=10.9;const A=PJ(pos(...HH,1.0157)),B=PJ(pos(...MU,1.0157));const la=(n,p,t0,dx,dy)=>{const a=eo((t-t0)/.3);if(a<=0)return;o.save();o.globalAlpha=a;o.strokeStyle='#fff';o.lineWidth=6;o.beginPath();o.arc(p[0],p[1],16+30*(1-a),0,7);o.stroke();o.fillStyle='#ffc53a';o.beginPath();o.arc(p[0],p[1],8,0,7);o.fill();o.shadowColor='rgba(0,4,16,1)';o.shadowBlur=22;o.restore();o.save();o.shadowColor='rgba(0,4,16,1)';o.shadowBlur=22;big(n,p[0]+dx,p[1]+dy,64,'#fff','left',a);o.restore()};la('Hamburg',A,8.85,44,20);la('München',B,9.2,-300,74);
   const a=eo((t-T0)/.25);if(a>0){const v=Math.min(15,Math.floor(15*cl((t-T0)/(T1-T0))+.001));const pu=t>T1?1+.16*Math.exp(-(t-T1)*9):1;o.save();o.shadowColor='rgba(0,4,16,.9)';o.shadowBlur=36;big(v+' s',W/2,385,250*pu,v>=15?'#ffc53a':'#fff','center',a);o.restore()}}}
 else if(t<C3){captions(t,{y:1240,c:'#fff',k:'#7dffe6',sh:'rgba(0,4,16,.9)',z:102})}
 else if(t<C4){people(t);const s={c:'#fff',k:'#9fe8ff',sh:'rgba(0,6,20,.85)',z:104,y:1230};if(t<16.95)captions(t,s);else if(t<21.95){captions(t,{...s,y:1210});const a=eo((t-18.9)/.35)*(1-sm(21.5,21.8,t));if(a>0){o.save();o.shadowColor='rgba(0,6,20,.8)';o.shadowBlur=30;big('Nacht auf Montag',W/2,290,70,'#9fe8ff','center',a);big('4. Januar',W/2,430,mix(120,158,a),'#fff','center',a);const b=eo((t-20.5)/.3);if(b>0)big('gegen 4:30 Uhr',W/2,540,92,'#9fe8ff','center',a*b);o.restore()}}else captions(t,{...s,y:420})}
 else captions(t,{y:270,c:ink,k:'#c42a00',z:150});
 if(t>.6&&t<PL.END-1){const L=t>2.42&&t<C1||t>C4;big('Kurz gestaunt',W/2,1800,34,L?'rgba(29,15,4,.55)':'rgba(255,255,255,.5)')}}
function frame(t,noText){const c=actx;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#000';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';
 const [p,u,q]=t<C1||t>=C4?rocky(t):t<C2?erde(t):t<C3?luft(t):see(t);setCam(u.ro,u.ta,u.foc,u.roll);
 g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,T.addT);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,add);
 pass(p,S,u);pass(P.blur,B1[0],{src:S,dir:[1.4/270,0],a0:1,a1:.75});pass(P.blur,B1[1],{src:B1[0],dir:[0,1.4/480]});pass(P.blur,B2[0],{src:B1[1],dir:[1.5/90,0]});pass(P.blur,B2[1],{src:B2[0],dir:[0,1.5/160]});
 const fl=x=>Math.exp(-Math.max(0,t-x)*16)*(t>=x?1:0);const white=.0+.55*fl(C1)+.35*fl(C2)+.5*fl(C3)+.0;
 pass(P.post,null,{src:S,b1:B1[1],b2:B2[1],t,a0:q.ab,a1:q.bloom,a2:q.ex,a3:q.vig,a4:q.zb+.10*fl(C1)+.06*fl(C2),a5:cl(white)});
 o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.drawImage(cv,0,0);if(!noText)overlay(t);return out.toDataURL('image/jpeg',.94).slice(23)}
