import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const W=1080,H=1920,AB=17;let P,R,S,C,key,key2,fuell,B=[],out,o2,vig,conf,glow,pl,wand;
const rnd=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)},cl=x=>Math.max(0,Math.min(1,x)),sm=(a,b,t)=>{const k=cl((t-a)/(b-a));return k*k*k*(k*(k*6-15)+10)},mix=(a,b,k)=>a+(b-a)*k;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,rep,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
const wood=(base,dark,seed,dens=1)=>cv(1024,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<170*dens;i++){const y=rnd(seed+i)*h,a=.04+.13*rnd(seed+i*3.1);g.strokeStyle=dark;g.globalAlpha=a;g.lineWidth=.6+2.6*rnd(seed+i*1.7);g.beginPath();const p=rnd(seed+i*.3)*6,q=3+9*rnd(seed+i*2.3);for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x/w*5+p)*q+Math.sin(x/w*13+p*2)*q*.25);g.stroke()}g.globalAlpha=.05;for(let i=0;i<2200;i++){g.fillStyle=rnd(i)>.5?'#fff':'#000';g.fillRect(rnd(i*1.3+seed)*w,rnd(i*2.9+seed)*h,2+9*rnd(i),1)}});
const FARB=[{p:'#07534f',p2:'#12807a',wand:'#0b2a2b'},{p:'#1b2580',p2:'#3343b8',wand:'#10143a'},{p:'#6e0d22',p2:'#a81c34',wand:'#2e0a15'},{p:'#0d0a18',p2:'#1d1733',wand:'#0a0612'}];
const BF=['#18c7d4','#ffb01f','#f0479c','#7c5cff','#57c84d'];
const panelTex=f=>cv(1024,1228,(g,w,h)=>{const a=g.createRadialGradient(w*.5,h*.42,60,w*.5,h*.5,h*.72);a.addColorStop(0,f.p2);a.addColorStop(1,f.p);g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){g.fillStyle=rnd(i*.7)>.5?'rgba(255,255,255,.018)':'rgba(0,0,0,.03)';g.fillRect(rnd(i)*w,rnd(i*1.9)*h,1+5*rnd(i*3),1)}
 const d=w/17;for(let y=d/2;y<h;y+=d)for(let x=d/2;x<w;x+=d){g.fillStyle='rgba(0,0,0,.34)';g.beginPath();g.arc(x,y,5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.arc(x,y+2.2,5,.3,2.8);g.lineTo(x,y+1);g.fill()}});
const kugelTex=(a,b,c)=>cv(1024,512,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let k=0;k<3;k++){g.fillStyle=k==1?c:b;g.beginPath();const o=w*(k/3+.06);for(let y=0;y<=h;y+=8)g.lineTo((o+Math.sin(y/h*6.28+k)*90),y);for(let y=h;y>=0;y-=8)g.lineTo(o+Math.sin(y/h*6.28+k)*90+46+34*Math.sin(y/h*9+k*2),y);g.fill()}});
const M={};
function mats(){const w1=tex(wood('#d9a05a','#7a4214',3)),w2=tex(wood('#5a3018','#1c0c05',9,1.3));const ph=(o)=>new T.MeshPhysicalMaterial(o);
 M.rampe=ph({map:tex(wood('#a9703f','#4d2609',3)),roughness:.46,clearcoat:.35,clearcoatRoughness:.3});M.rahmen=ph({map:w2,roughness:.42,clearcoat:.5,clearcoatRoughness:.25});
 M.wippe=()=>ph({color:'#ffc400',roughness:.3,clearcoat:.8,clearcoatRoughness:.15,emissive:'#ff9a00',emissiveIntensity:.05});
 M.metall=new T.MeshStandardMaterial({color:'#e9e4da',metalness:1,roughness:.24});M.dunkel=new T.MeshStandardMaterial({color:'#3a3a40',metalness:.9,roughness:.4});
 M.weiss=ph({map:tex(kugelTex('#f4f4f6','#3f7fd8','#86b4ee')),roughness:.16,clearcoat:1,clearcoatRoughness:.05});
 M.orange=ph({map:tex(kugelTex('#ff7d00','#fff3dc','#ffc04a')),roughness:.18,clearcoat:1,clearcoatRoughness:.05,emissive:'#ff6a00',emissiveIntensity:.30})}
const schatten=(m,c=true,r=true)=>{m.castShadow=c;m.receiveShadow=r;return m};
function brett(s,mat,z0,z1,grp,dicke=.15){const dx=s.b[0]-s.a[0],dy=s.b[1]-s.a[1],l=Math.hypot(dx,dy);const g=new RoundedBoxGeometry(l+dicke,dicke,z1-z0,4,.055);const u=g.attributes.uv,p=g.attributes.position,n=g.attributes.normal,o=rnd(s.a[0]*7+s.a[1]*3);for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+l/2)/4+o,(Math.abs(n.getY(i))>.6?p.getZ(i):p.getY(i))/1.0+o*3);const m=schatten(new T.Mesh(g,mat));m.position.set((s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2,(z0+z1)/2);m.rotation.z=Math.atan2(dy,dx);grp.add(m);return m}
function zahl(n,col){return tex(cv(256,256,(g,w,h)=>{g.font='800 190px Big';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=16;g.shadowOffsetY=5;g.fillStyle='#fff';g.fillText(n,w/2,h/2+10)}))}
function bau(k){const L=P.LV[k],s=P.sims[k==3?5:k],G=s.G,g=new T.Group(),f=FARB[k];g.position.y=-AB*k;S.add(g);const b={k,g,L,G,w:[],kug:[],cup:[]};
 const oben=5.75,unten=-4.65,hw=4.36,mid=(oben+unten)/2,hh=oben-unten;
 const pm=new T.MeshPhysicalMaterial({map:tex(panelTex(f)),roughness:.62,clearcoat:.15,clearcoatRoughness:.5});const pa=schatten(new T.Mesh(new T.PlaneGeometry(hw*2,hh),pm),false);pa.position.set(0,mid,0);g.add(pa);
 for(const q of[{a:[-hw,oben],b:[hw,oben]},{a:[-hw,unten],b:[hw,unten]},{a:[-hw,unten],b:[-hw,oben]},{a:[hw,unten],b:[hw,oben]}])brett(q,M.rahmen,-.5,.62,g,.3);
 for(const x of[-hw,hw])for(const y of[unten,oben]){const m=schatten(new T.Mesh(new T.SphereGeometry(.085,24,16),M.metall));m.scale.z=.5;m.position.set(x,y,.63);g.add(m)}
 for(const q of G.seg)if(q.t!='becher'){brett(q,M.rampe,0,1.0,g);}
 // Sperre am Ende des Zulaufs: haelt die Kugeln, klappt fuer jede Kugel kurz weg
 {const r=L.r,q=G.q,s=.085*r+.05,hb=r*.55,m=schatten(new T.Mesh(new RoundedBoxGeometry(.07,hb,.5,3,.03),M.metall));b.sperre={m,x:G.x1+Math.cos(q)*s,y:G.top-Math.sin(q)*s,hb,q};m.rotation.z=-q;g.add(m)}
 G.N.forEach((n,i)=>{const q=new T.Group();q.position.set(n.x,n.y,0);const mat=M.wippe();const m=brett({a:[-L.Lp,0],b:[L.Lp,0]},mat,.06,1.06,q);g.add(q);
  const r=L.r*.36;const ax=schatten(new T.Mesh(new T.CylinderGeometry(r,r,.14,28),M.metall));ax.rotation.x=Math.PI/2;ax.position.set(n.x,n.y,1.1);g.add(ax);const a2=new T.Mesh(new T.CylinderGeometry(r*.45,r*.45,.16,20),M.dunkel);a2.rotation.x=Math.PI/2;a2.position.set(n.x,n.y,1.11);g.add(a2);b.w.push({q,mat})});
 G.cups.forEach((c,i)=>{const col=new T.Color(BF[i]),d=.48/c.w,pts=[];const wb=c.w*.86,t=.05;pts.push([0,-c.h],[wb-.06,-c.h],[wb,-c.h+.06],[c.w,-.05],[c.w+.05,0],[c.w,.035],[c.w-.06,0],[wb-.07,-c.h+.1],[0,-c.h+.08]);
  const geo=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),72);const mk=(side,op)=>new T.MeshPhysicalMaterial({color:col,transparent:true,opacity:op,side,roughness:.12,clearcoat:1,clearcoatRoughness:.05,depthWrite:false,emissive:col,emissiveIntensity:.18});
  const h=new T.Mesh(geo,mk(T.BackSide,.5)),v=new T.Mesh(geo,mk(T.FrontSide,.30));h.renderOrder=1;v.renderOrder=3;v.castShadow=true;const cg=new T.Group();cg.position.set(c.x,c.y,.56);cg.scale.z=d;cg.add(h,v);
  const ring=schatten(new T.Mesh(new T.TorusGeometry(c.w,.05,16,80),new T.MeshPhysicalMaterial({color:col,roughness:.2,clearcoat:1,emissive:col,emissiveIntensity:.15})));ring.rotation.x=Math.PI/2;cg.add(ring);g.add(cg);
  const z=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:zahl(i+1),transparent:true,depthWrite:false,depthTest:true,toneMapped:false}));z.renderOrder=8;const zs=Math.min(1.25,c.h*1.0);z.scale.setScalar(zs);z.position.set(c.x,c.y-c.h*.54,1.2);g.add(z);
  const gl=new T.Sprite(new T.SpriteMaterial({map:glow,color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,toneMapped:false}));gl.position.set(c.x,c.y-c.h*.4,1.3);gl.scale.setScalar(c.w*5);gl.renderOrder=6;g.add(gl);b.cup.push({h,v,ring,z,zs,gl,cg})});
 for(let i=0;i<Math.max(L.balls,1);i++){const or=i==L.balls-1;const m=schatten(new T.Mesh(new T.SphereGeometry(L.r,48,32),or?M.orange:M.weiss));m.rotation.order='ZYX';g.add(m);b.kug.push(m)}
 b.gl=new T.Sprite(new T.SpriteMaterial({map:glow,color:'#ff8420',transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5,toneMapped:false}));b.gl.scale.setScalar(L.r*5.4);b.gl.renderOrder=4;g.add(b.gl);
 if(k<3){const c=cv(256,256,(o,w)=>{o.fillStyle='#ffb020';o.beginPath();o.arc(w/2,w/2,112,0,7);o.fill();o.lineWidth=12;o.strokeStyle='#fff4d8';o.stroke();o.fillStyle='#1a1208';o.font='800 168px Big';o.textAlign='center';o.textBaseline='middle';o.fillText(k+1,w/2,w/2+10)});b.marke=new T.Sprite(new T.SpriteMaterial({map:tex(c),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));b.marke.renderOrder=9;b.marke.position.set(6.3,.5,1.5);g.add(b.marke)}
 else{const c=cv(512,512,(o,w)=>{o.font='800 430px Big';o.textAlign='center';o.textBaseline='middle';o.shadowColor='#ff8a1e';o.shadowBlur=60;o.fillStyle='#ffb020';o.fillText('?',w/2,w/2+20);o.fillText('?',w/2,w/2+20)});b.frage=new T.Sprite(new T.SpriteMaterial({map:tex(c),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));b.frage.renderOrder=9;b.frage.position.set(0,.6,1.6);g.add(b.frage);
  g.traverse(m=>{if(m.isMesh&&m.material.color&&!m.material.map?.isFrage){m.material=m.material.clone();m.material.color.multiplyScalar(.16);if(m.material.emissive)m.material.emissiveIntensity*=.12;m.material.envMapIntensity=.25}});b.gl.visible=false;return b}
 // Leuchtspur der orangen Kugel
 const j=L.balls-1,pt=[];let lx=9,ly=9;const e=Math.floor((s.B[j].tc-.03)*120);for(let i=Math.floor(s.REL[j]*120);i<e;i++){const q=s.fr[i].b[j];if(Math.hypot(q[0]-lx,q[1]-ly)>.07){pt.push(new T.Vector3(q[0],q[1],1.02));[lx,ly]=q}}
 const cu=new T.CatmullRomCurve3(pt);b.spN=pt.length*3;b.sp=new T.Mesh(new T.TubeGeometry(cu,b.spN,.035,8),new T.MeshBasicMaterial({color:'#fff6e0',transparent:true,opacity:.95,toneMapped:false,depthTest:false,depthWrite:false}));b.sp.renderOrder=7;b.sp2=new T.Mesh(new T.TubeGeometry(cu,b.spN,.095,8),new T.MeshBasicMaterial({color:'#ff7a10',transparent:true,opacity:.92,toneMapped:false,depthTest:false,depthWrite:false}));b.sp2.renderOrder=6;g.add(b.sp,b.sp2);
 return b}
window.init=async p=>{P=p;const f=new FontFace('Big',`url(${p.font})`);document.fonts.add(await f.load());
 R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W*P.sc,H*P.sc,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.06;
 S=new T.Scene();S.background=new T.Color('#05070c');const pg=new T.PMREMGenerator(R);S.environment=pg.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.30;
 C=new T.PerspectiveCamera(24,W/H,5,260);
 glow=tex(cv(256,256,(g,w)=>{const a=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.25,'rgba(255,255,255,.55)');a.addColorStop(.6,'rgba(255,255,255,.12)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,w,w)}));
 mats();
 key=new T.DirectionalLight('#fff0d8',2.5);key.castShadow=true;key.shadow.mapSize.set(3072,3072);key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.02;S.add(key,key.target);
 key2=new T.DirectionalLight('#9fc4ff',.35);S.add(key2,key2.target);pl=new T.PointLight('#ff8a30',0,4,1.5);S.add(pl);
 // Wand dahinter
 const wt=cv(512,2048,(g,w,h)=>{const u=h/3;for(let k=0;k<3;k++){}const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,FARB[0].wand);a.addColorStop(.26,FARB[0].wand);a.addColorStop(.42,FARB[1].wand);a.addColorStop(.58,FARB[1].wand);a.addColorStop(.74,FARB[2].wand);a.addColorStop(.83,FARB[2].wand);a.addColorStop(1,'#0a0612');g.fillStyle=a;g.fillRect(0,0,w,h);for(let k=0;k<3;k++){const y=h*(.5+(k-1)/5)-h*.5/(AB*5),q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(255,214,160,.50)');q.addColorStop(.45,'rgba(255,200,140,.26)');q.addColorStop(1,'rgba(255,190,120,0)');g.save();g.translate(w/2,y);g.scale(w*.19,h*.105);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}for(let i=0;i<30000;i++){g.fillStyle=rnd(i*.7)>.5?'rgba(255,255,255,.02)':'rgba(0,0,0,.05)';g.fillRect(rnd(i)*w,rnd(i*1.9)*h,1+2*rnd(i*3),1+6*rnd(i*5))}});
 const wa=wand=new T.Mesh(new T.PlaneGeometry(60,AB*5),new T.MeshStandardMaterial({map:tex(wt),roughness:.95}));wa.position.set(0,-AB,-.75);wa.receiveShadow=true;S.add(wa);
 for(let k=0;k<4;k++)B.push(bau(k));{const w2=new T.Mesh(new T.PlaneGeometry(90,200),new T.MeshStandardMaterial({color:'#0a0612',roughness:.95}));w2.position.set(0,-AB*2,-1.1);S.add(w2)}
 const cn=150;conf=new T.InstancedMesh(new T.PlaneGeometry(.15,.09),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.5}),cn);for(let i=0;i<cn;i++)conf.setColorAt(i,new T.Color([...BF,'#ffffff','#ff5a14'][i%7]));conf.castShadow=false;conf.frustumCulled=false;S.add(conf);
 out=document.createElement('canvas');out.width=W*P.sc;out.height=H*P.sc;o2=out.getContext('2d');
 vig=cv(270,480,(g,w,h)=>{const a=g.createRadialGradient(w/2,h*.48,h*.3,w/2,h*.5,h*.66);a.addColorStop(0,'rgba(0,0,0,0)');a.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=a;g.fillRect(0,0,w,h)});
 return 'ok '+T.REVISION};
const at=(s,z)=>{const F=s.fr;const i=Math.max(0,Math.min(F.length-1,z*120)),a=Math.floor(i),b=Math.min(F.length-1,a+1),k=i-a;return{b:F[a].b.map((p,j)=>p.map((v,m)=>m<3?mix(v,F[b].b[j][m],k):v)),w:F[a].w.map((v,j)=>mix(v,F[b].w[j],k))}};
function seg(k,t){let r=null;for(const s of P.SEG[k])if(t>=s.t0)r=s;if(!r)return{si:k,z:0};let z=r.s0+(t-r.t0)*r.rate;if(r.bis)z=Math.min(z,r.bis);return{si:r.sim,z}}
const Z0=43.2; // Abstand: etwa 104 Bildpunkte je Einheit
// Kamerafahrt: [Zeit, x, y, Naehe, Neigung, Drehung]
function kamera(t){const Mx=P.M,ci=k=>({x:.45,y:-AB*k+.72,z:1,p:.15,w:0});let c;
 const mixc=(a,b,k)=>{const o={};for(const q in a)o[q]=q=='z'?Math.exp(mix(Math.log(a.z),Math.log(b.z),k)):mix(a[q],b[q],k);return o};
 const kp=(k,t)=>{const s=seg(k,t);let x=0,y=0,n=0;for(let d=-6;d<=3;d++){const q=at(P.sims[s.si],Math.max(0,s.z+d*.05)).b.at(-1);x+=q[0];y+=q[1];n++}return[x/n,y/n-AB*k]};
 if(t<Mx.T[0]){ // Einstieg: ganz nah an der Kugel, dann Flug nach oben
  const q=kp(2,t),nah={x:q[0]+.12,y:q[1]-.28,z:3.5-.5*sm(0,1.6,t),p:.20,w:-.34+.22*sm(0,1.7,t)};const k=sm(1.35,2.5,t);c=mixc(nah,{...ci(2),p:.15},k);const fl=sm(Mx.fly-.5,Mx.T[0],t);if(fl>0){const a=c,N0=P.sims[0].G.N[0],b={x:N0.x+.25,y:N0.y+.12,z:2.75,p:.19,w:-.20};c={...mixc(a,b,fl)};c.z*=1-.45*Math.sin(Math.PI*fl)}return c}
 const k=t<Mx.T[1]?0:t<Mx.T[2]?1:2;c=ci(k);
 const [c0,c1]=Mx.clean[k],ro=Mx.roll[k],la=Mx.land[k],re=Mx.rev[k];
 if(t<c0){const a=sm(Mx.T[k]-.1,Mx.T[k]+1.0,t);c.z*=1+.035*Math.sin(Math.PI*cl((t-Mx.T[k]-.9)/(c0-Mx.T[k]-.9)))*a;if(k>0){const b=sm(Mx.T[k]-.05,Mx.T[k]+1.05,t);const v=ci(k-1);c=mixc(v,c,b);c.z*=1-.14*Math.sin(Math.PI*b)}else if(t<Mx.T[0]+.15){}}
 if(t>ro&&t<la+2.5){const q=kp(k,t),n=P.LV[k].balls;const st=ro+P.sims[k].REL[n-1]/P.LV[k].tempo;const st0=Math.max(st-.3,ro+.2);
  const f=sm(st0,st0+1.3,t),bis=1-sm(re+.25,re+1.2,t);const folg={x:mix(.45,q[0],.55),y:mix(c.y,q[1],.62),z:1.38,p:.17,w:(q[0])*.035};c=mixc(c,folg,f*bis);const nah=sm(la-.75,la+.1,t)*bis;c.z*=1+.42*nah;c.y=mix(c.y,q[1]+.5,nah*.6);c.x=mix(c.x,q[0],nah*.6)}
 const VT=n=>P.V.find(v=>v.k==n),folge=(c,l)=>{for(const[t0,d,z]of l)c=mixc(c,z,sm(t0,t0+d,t));return c};
 if(k==0){if(t<Mx.cut){const[a,b]=Mx.demo,n=P.sims[0].G.N[0],u=cl((t-a)/(b-a)),nah={x:n.x+.25,y:n.y+.12,z:2.75+.3*u,p:.19,w:-.20+.14*u};const q=kp(0,t);c=folge(nah,[[b-.15,1.0,{x:mix(1.1,q[0],.35),y:mix(-2.0,q[1],.3),z:1.95,p:.20,w:.10-.16*sm(b,Mx.cut,t)}]])}
  else if(t<c0){c=ci(0);c.z*=1.10-.10*sm(Mx.cut,c0-.4,t);c.w=.07*(1-sm(Mx.cut,c0-.4,t))}}
 if(k==1&&t<c0){const v=VT('b2'),w=VT('b3');c=folge(c,[[v.t-.3,.9,{x:-.75,y:-AB+3.75,z:2.35,p:.18,w:-.10}],[v.t+v.d*.48,1.0,{x:.1,y:-AB+2.25,z:1.68,p:.20,w:.14}],[w.t-.35,.95,ci(1)]])}
 if(k==2&&t<c0&&t>Mx.T[2]){const v=VT('c2'),w=VT('c3');c=folge(c,[[v.t-.3,.8,{x:-.75,y:-2*AB+3.9,z:2.35,p:.18,w:-.10}],[v.t+v.d*.30,1.1,{x:.3,y:-2*AB+1.35,z:1.5,p:.20,w:.12}],[w.t-.35,.95,ci(2)]])}
 if(t>Mx.out-.3){const a=sm(Mx.out-.2,Mx.out+1.8,t),weit={x:0,y:-AB+2.5,z:.365,p:.10,w:0};weit.z*=1+.05*sm(Mx.out+1.5,Mx.tief,t);c=mixc(c,weit,a);const yg=-AB-2*AB*.715-3;c=mixc(c,{x:.45,y:yg+.9,z:.84+.20*sm(Mx.tief+1,P.END,t),p:.14,w:.10-.14*sm(Mx.tief,P.END,t)},sm(Mx.tief-.25,Mx.tief+1.25,t));}
 return c}
window.frame=t=>{const Mx=P.M;
 const c=kamera(t),D=Z0/c.z;C.position.set(c.x+Math.sin(c.w)*D,c.y+Math.sin(c.p)*D,.5+Math.cos(c.p)*Math.cos(c.w)*D);C.lookAt(c.x,c.y,.5);C.updateProjectionMatrix();
 const weit=c.z<.8,sh=weit?30:Math.min(8.2,8.4/c.z*1.0+1.2);key.target.position.set(c.x*.5,c.y,0);key.position.set(c.x*.5-7,c.y+12,17);const sc=key.shadow.camera;if(sc.right!==sh){sc.left=-sh;sc.right=sh;sc.top=sh;sc.bottom=-sh;sc.near=1;sc.far=70;sc.updateProjectionMatrix()}key2.target.position.set(0,c.y,0);key2.position.set(9,c.y-2,12);
 pl.intensity=0;const eng=1-.285*sm(Mx.out-.1,Mx.out+1.8,t);B.forEach((b,k)=>b.g.position.y=-AB+(1-k)*AB*eng-(k==3?3:0));wand.scale.y=eng;
 const zA=P.V.find(v=>v.k=='d1').t;B.forEach((b,k)=>{if(b.marke){const u=t-zA-.25-k*.28,q=sm(0,.28,u)*(1+.35*Math.sin(Math.PI*cl(u/.42)));b.marke.visible=u>0;b.marke.scale.setScalar(2.6*q+.001)}});{const f=B[3].frage;f.scale.setScalar(7.2+.35*Math.sin(t*3.2));f.material.opacity=.86+.14*Math.sin(t*3.2)}
 B.forEach((b,k)=>{b.g.visible=weit||Math.abs(-AB*k-c.y)<AB*1.35/Math.min(1,c.z);if(!b.g.visible)return;if(k==3){b.kug.forEach((m,j)=>{const p=P.sims[5].fr[0].b[j];m.position.set(p[0],p[1],.55)});P.sims[5].fr[0].w.forEach((a,i)=>b.w[i].q.rotation.z=a);return}const s=seg(k,t),si=P.sims[s.si],q=at(si,s.z);const hook=s.si==3;
  b.kug.forEach((m,j)=>{const nr=hook?j-(b.L.balls-1):j;m.visible=nr>=0;if(nr<0)return;const p=q.b[nr];m.position.set(p[0],p[1],.55);m.rotation.set(0,.5,p[2])});
  {const u=b.sperre,z=s.z;let o=0;for(const r of si.REL){const d=z-r;o=Math.max(o,sm(-.02,.07,d)*(1-sm(si.halt-.10,si.halt-.02,d)))}const h=.075+u.hb/2-o*(u.hb+.03);u.m.position.set(u.x+Math.sin(u.q)*h,u.y+Math.cos(u.q)*h,.56)}
  const or=b.kug.at(-1);b.gl.position.copy(or.position);b.gl.position.z=.5;b.gl.material.opacity=.42+.05*Math.sin(t*5);if(Math.abs(-AB*k-c.y)<9&&!weit&&t<Mx.out){pl.position.set(or.position.x,or.position.y-AB*k,.16);pl.intensity=(hook?.55:1.1)*b.L.r/.3}
  q.w.forEach((a,i)=>{b.w[i].q.rotation.z=a;let e=.05;if(k==0&&i==0&&t<Mx.demo[1]+.6)e=.05+.5*sm(Mx.kipp-.1,Mx.kipp+.15,t)*(1-sm(Mx.demo[1]-.1,Mx.demo[1]+.5,t));b.w[i].mat.emissiveIntensity=e});
  const re=Mx.rev[k],an=sm(re-.28,re+.1,t),win=si.B.at(-1).cup;
  b.cup.forEach((u,i)=>{const a=hook?0:an,g=i==win,pu=a*(.5+.5*Math.sin((t-re)*6)*Math.exp(-Math.max(0,t-re)*.8));u.gl.material.opacity=g?.62*a*(.75+.25*Math.sin((t-re)*5)):0;for(const m of[u.h,u.v])m.material.emissiveIntensity=g?.18+.75*a:.18*(1-.7*a);u.z.scale.setScalar(u.zs*(g?1+.32*a+.10*pu:1));u.z.material.opacity=g?1:1-.55*a;u.ring.material.emissiveIntensity=g?.15+1.1*a:.15});
  const sp=cl((t-re-.35)/1.1),zeig=sp>0;b.sp.visible=b.sp2.visible=zeig;if(zeig){const n=Math.floor(b.spN*sp*sp*(3-2*sp))*8*6;b.sp.geometry.setDrawRange(0,n);b.sp2.geometry.setDrawRange(0,n)}});
 // Konfetti
 const kk=Mx.rev.findLast?Mx.rev.findLastIndex(x=>t>=x-.02):-1;conf.visible=kk>=0&&t-Mx.rev[kk]<3.4;if(conf.visible){const d=t-Mx.rev[kk]+.02,cu=P.sims[kk].G.cups[P.sims[kk].B.at(-1).cup],o=new T.Object3D();for(let i=0;i<conf.count;i++){const a=(rnd(i+kk*50)-.5)*1.5,v=7+9*rnd(i*2.3+kk),l=.34+.1*rnd(i*3),vx=Math.sin(a)*v,vy=Math.cos(a)*v,e=(1-Math.exp(-d/l))*l;o.position.set(cu.x+vx*e*1.25+Math.sin(d*3+i)*.16,cu.y+.1-AB*kk+(vy*e*1.5)-1.9*Math.max(0,d-.15)*(.7+.6*rnd(i*7)),1.5+1.4*rnd(i*5)+.4*Math.sin(d*2+i));o.rotation.set(d*(3+5*rnd(i))+i,d*(2+4*rnd(i*9)),i);const q=1-sm(2.2,3.3,d);o.scale.setScalar(.6+.8*rnd(i*4)*1).multiplyScalar(q+.001);o.updateMatrix();conf.setMatrixAt(i,o.matrix)}conf.instanceMatrix.needsUpdate=true}
 R.render(S,C);o2.globalCompositeOperation='source-over';o2.drawImage(R.domElement,0,0);o2.drawImage(vig,0,0,out.width,out.height);
 return out.toDataURL('image/jpeg',.95).split(',')[1]};
// Bildschirmlage zum Pruefen
window.proj=(k,x,y,z=.55)=>{const v=new T.Vector3(x,y-AB*k,z).project(C);return[(v.x+1)*540,(1-v.y)*960]};
