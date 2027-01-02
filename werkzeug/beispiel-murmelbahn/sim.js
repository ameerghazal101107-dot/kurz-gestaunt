// 2D-Physik der Murmelbahn: Kugeln rollen, springen, Wippen kippen nach jeder Kugel. Gibt Bahn je 1/120 s + Ereignisse aus.
const LV=[
 {n:'einfach',R:2,S:2.75,r:.34,balls:1,y0:2.35,tempo:1.1,init:[[-1],[1,-1]],phi:.583,th:.364,Lp:.725,gap:.566,H:2.632,luft:.14},
 {n:'mittel', R:3,S:2.12,r:.28,balls:2,y0:2.75,tempo:1.28,init:[[1],[1,-1],[1,-1,-1]],phi:.568,th:.357,Lp:.565,gap:.477,H:1.993,luft:.062},
 {n:'schwer', R:4,S:1.70,r:.215,balls:3,y0:3.15,tempo:1.42,init:[[-1],[1,-1],[1,-1,-1],[-1,1,-1,-1]],phi:.592,th:.329,Lp:.417,gap:.372,H:1.593,luft:.076},
 {n:'geheim',R:5,S:1.42,r:.18,balls:4,y0:3.35,tempo:1.4,init:[[1],[-1,1],[1,-1,1],[-1,1,1,-1],[1,-1,-1,1,-1]],phi:.592,th:.329,Lp:.345,gap:.31,H:1.33,luft:.06},
];
const W=.075; // halbe Brettdicke
function geo(L){const seg=[],N=[];const {R,S,H,r,Lp,gap,phi}=L;
 for(let a=0;a<R;a++)for(let c=0;c<=a;c++)N.push({a,c,x:(c-a/2)*S,y:L.y0-a*H,d:L.init[a][c],ang:-L.init[a][c]*L.th});
 const kx=Math.tan(phi),dy=L.Lp*Math.sin(L.th)+r*2+2*W+(L.luft||.07)-kx*L.Lp*Math.cos(L.th); // Dach unter jeder Wippe
 for(const n of N){const e=S/2-gap,yt=n.y-dy,k=Math.tan(phi);
  for(const s of[-1,1])seg.push({a:[n.x,yt],b:[n.x+s*e,yt-k*e],t:'rampe'});
  for(const s of[-1,1])if((s<0&&n.c==0)||(s>0&&n.c==n.a)){const x=n.x+s*(S/2+gap+W);seg.push({a:[x,yt-k*e+.55*H*.62],b:[x,yt-k*e-.06],t:'pfosten'})}}
 // oben: Zulauf mit Warteschlange
 const top=L.y0+r*2+.62,x1=-gap-.02,len=Math.max(1.5,(L.balls*2+1.6)*r),q=.20;
 const ramp={a:[x1-len,top+Math.tan(q)*len],b:[x1,top],t:'zulauf'};seg.push(ramp);
 seg.push({a:[gap+W,top+.62],b:[gap+W,top-.30],t:'pfosten'});
 const cups=[],cy=L.y0-R*H+.30,cw=S/2-.17,ch=Math.min(1.5,r*4.6);
 for(let c=0;c<=R;c++){const x=(c-R/2)*S;cups.push({x,y:cy,w:cw,h:ch});const b=cw*.86;
  seg.push({a:[x-cw,cy],b:[x-b,cy-ch],t:'becher'},{a:[x+cw,cy],b:[x+b,cy-ch],t:'becher'},{a:[x-b,cy-ch],b:[x+b,cy-ch],t:'becher'})}
 return{seg,N,cups,ramp,q,top,x1}}
function sim(L,o={}){const G=geo(L),{N,seg}=G,r=L.r,g=o.g||10.5,e=.22,mu=.45,dt=1/2400;
 const u=[Math.cos(G.q),-Math.sin(G.q)],nn=[Math.sin(G.q),Math.cos(G.q)];
 const qp=k=>{const s=-r*.75-k*(2*r+.012);return[G.x1+u[0]*s+nn[0]*(r+W),G.top+u[1]*s+nn[1]*(r+W)]};
 const B=[];for(let k=0;k<L.balls;k++){const p=qp(k);B.push({x:p[0],y:p[1],vx:0,vy:0,w:0,a:k*1.3,live:false,path:[],cup:-1,i:k})}
 const REL=B.map((_,k)=>k?1e9:(o.first||0));const fr=[],ev=[];const node=n=>N.indexOf(n);let t=0,step=0,rest=0,tief=0,vm=0;const first=o.first||0;
 const wip=N.map(n=>({ang:n.ang,d:n.d,f:-9,from:n.ang,to:n.ang,hit:null}));
 const col=(b,ax,ay,bx,by,R,va,tag)=>{const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy;let s=((b.x-ax)*dx+(b.y-ay)*dy)/l2;s=Math.max(0,Math.min(1,s));const px=ax+dx*s,py=ay+dy*s;let nx=b.x-px,ny=b.y-py;const d=Math.hypot(nx,ny);if(d>=r+R||d<1e-9)return false;nx/=d;ny/=d;tief=Math.max(tief,r+R-d);b.x+=nx*(r+R-d);b.y+=ny*(r+R-d);const vn=b.vx*nx+b.vy*ny;if(vn<0){const j=-(1+(vn<-.5?e:0))*vn;b.vx+=j*nx;b.vy+=j*ny;const tx=-ny,ty=nx;const vt=b.vx*tx+b.vy*ty+b.w*r;let jt=-vt/(1+2.5);const m=mu*j+.002;jt=Math.max(-m,Math.min(m,jt));b.vx+=jt*tx;b.vy+=jt*ty;b.w+=2.5*jt/r;if(vn<-.45)ev.push({t,k:tag,v:-vn,x:b.x,b:b.i})}return true};
 const cols=(va)=>va;
 while(t<60){
  for(const b of B){if(!b.live){const rel=REL[b.i];if(t>=rel){b.live=true;ev.push({t,k:'start',b:b.i,x:b.x,v:1})}else{ // Schlange rueckt nach
     let pos=b.i;const ac=g*Math.sin(G.q)*5/7,d1=2*r+.012;for(let j=0;j<b.i;j++){const z=Math.max(0,t-REL[j]);pos-=Math.min(1,.5*ac*z*z/d1)}const p=qp(pos);b.a+=-(p[0]-b.x)/r/u[0];b.x=p[0];b.y=p[1]}continue}
   b.vy-=g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;vm=Math.max(vm,Math.hypot(b.vx,b.vy));if(b.cup<0){if(Math.hypot(b.vx,b.vy)<.06&&t-REL[b.i]>.3)b.still=(b.still||0)+dt}b.a+=b.w*dt;
   for(const s of seg)col(b,s.a[0],s.a[1],s.b[0],s.b[1],s.t=='becher'?.045:W,0,s.t);
   N.forEach((n,i)=>{const w=wip[i],c=Math.cos(w.ang)*L.Lp,s=Math.sin(w.ang)*L.Lp;if(Math.abs(b.y-n.y)<1.5&&Math.abs(b.x-n.x)<1.5){if(col(b,n.x-c,n.y-s,n.x+c,n.y+s,W,0,'wippe')&&w.hit==null&&t-w.f>.3)w.hit=b.i;
     if(w.hit===b.i&&Math.abs(b.x-n.x)>L.Lp*Math.cos(L.th)+r*.45){b.path.push(Math.sign(b.x-n.x));if(Math.sign(b.x-n.x)!=w.d)b.bad=true;w.hit=null;w.f=t;w.from=w.ang;w.d=-w.d;w.to=-w.d*L.th;ev.push({t:t+.13,k:'kipp',x:n.x,v:1,b:b.i,n:i})}}});
   if(b.cup<0&&b.y<G.cups[0].y-r*.6){b.cup=G.cups.findIndex(c=>Math.abs(b.x-c.x)<c.w);b.tc=t;if(B[b.i+1])REL[b.i+1]=t+(L.pause||.55);ev.push({t,k:'imbecher',x:b.x,b:b.i,v:1,c:b.cup})}}
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(!a.live||!b.live)continue;let nx=b.x-a.x,ny=b.y-a.y;const d=Math.hypot(nx,ny);if(d<2*r){nx/=d;ny/=d;const p=(2*r-d)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn<0){const q=-(1+(vn<-.5?.3:0))*vn/2;a.vx-=q*nx;a.vy-=q*ny;b.vx+=q*nx;b.vy+=q*ny;if(vn<-.5)ev.push({t,k:'klick',v:-vn,x:a.x,b:b.i})}if(a.cup<0||b.cup<0)a.stoss=b.stoss=true}}
  for(const b of B)if(b.cup>=0){b.vx*=1-1.2*dt;b.w*=1-1.5*dt}
  wip.forEach(w=>{const z=(t-w.f)/.26;if(z<1.6&&w.f>=0){const q=Math.min(1,z);let k=q*q*(3-2*q);k+=z>.8?.10*Math.sin((z-.8)*9)*Math.exp(-(z-.8)*5)*-1:0;w.ang=w.from+(w.to-w.from)*k}else if(w.f>=0)w.ang=w.to});
  if(step%20==0)fr.push({b:B.map(b=>[+b.x.toFixed(4),+b.y.toFixed(4),+b.a.toFixed(3),b.live?1:0]),w:wip.map(w=>+w.ang.toFixed(4))});
  if(B.every(b=>b.cup>=0&&Math.hypot(b.vx,b.vy)<.05))rest+=dt;step++;t+=dt;if(rest>1.6)break}
 return{halt:Math.sqrt(2*(2*r+.012)/(g*Math.sin(G.q)*5/7)),REL,tief,vm,G,fr,ev,B:B.map(b=>({cup:b.cup,path:b.path,bad:!!b.bad,tc:b.tc,still:b.still||0,stoss:!!b.stoss})),T:t}}
// reine Logik, ohne Physik
function logik(L){const s=L.init.map(r=>[...r]),out=[];for(let k=0;k<L.balls;k++){let c=0;for(let a=0;a<L.R;a++){const d=s[a][c];s[a][c]=-d;if(d>0)c++}out.push(c)}return out}
module.exports={LV,geo,sim,logik};
if(require.main===module)LV.slice(0,3).forEach(L=>{const R=sim(L);console.log(L.n,'Logik',logik(L).map(c=>c+1).join(' '),'| Physik',R.B.map(b=>(b.cup+1)+(b.bad?'!':'')+(b.stoss?'s':'')+'@'+b.tc?.toFixed(1)+'('+b.path.length+')').join(' '),'T',R.T.toFixed(1),'yUnten',(R.G.cups[0].y-R.G.cups[0].h).toFixed(2),'oben',R.G.ramp.a[1].toFixed(2),R.G.ramp.a[0].toFixed(2))})
if(require.main===module)LV.slice(0,3).forEach(L=>{const R=sim(L);console.log('tief',R.tief.toFixed(5),'vmax',R.vm.toFixed(2),'still',R.B.map(b=>b.still.toFixed(2)).join(),'Stoss',R.B.some(b=>b.stoss))})
