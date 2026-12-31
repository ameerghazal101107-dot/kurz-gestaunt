const PRE=`#version 300 es
precision highp float;precision highp sampler3D;out vec4 O;uniform vec2 res;uniform float t;uniform sampler3D N3,W3;uniform sampler2D night,day,hmap,addT;
uniform vec3 ro,ta;uniform float foc,roll;uniform float a0,a1,a2,a3,a4,a5,a6,a7;
#define sat(x) clamp(x,0.,1.)
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(N3,(i+f+.5)/64.).r;}
float wo(vec3 p){return texture(W3,p/8.).r;}
float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
mat3 cam(vec3 o,vec3 a,float r){vec3 f=normalize(a-o),s=normalize(cross(f,vec3(sin(r),cos(r),0))),u=cross(s,f);return mat3(s,u,f);}
vec2 UV(){return (gl_FragCoord.xy*2.-res)/res.y;}
float stars(vec3 d,float dens){float s=0.;for(int k=0;k<2;k++){float sc=k==0?90.:170.;vec3 q=d*sc,i=floor(q);float r=h3(i+float(k)*17.);if(r>dens){vec3 c=i+.5+(vec3(h3(i+1.3),h3(i+2.7),h3(i+5.1))-.5)*.6;float l=length(q-c);float m=pow(h3(i+9.),6.)*3.+.25;s+=1.7*m*exp(-l*l*(k==0?60.:42.))*(.75+.25*sin(t*5.+r*900.));}}return s;}
`;
const ROCK=PRE+`
uniform mat3 rot;uniform vec2 wc;uniform vec3 W;// W = Richtung des Schweifs
// a0 Feuer, a1 Studio-Radius, a2 Reis-Hoehe, a3 Reis-Neigung, a4 Zeit Feuer, a5 Palette Luft, a6 Stein-Hoehe, a7 Reis an
const vec3 RP=vec3(3.6,0.,-1.6);
float rockD(vec3 p,bool hi){float l=length(p-vec3(0,a6,0));if(l>1.75)return l-1.45;p=rot*(p-vec3(0,a6,0));float w=wo(p*.95+3.),d=length(p*vec3(1.,1.1,.95))-1.+ (w-.45)*.42;d+=(wo(p*2.6+1.)-.4)*.13;if(hi){d+=(n3(p*8.)-.5)*.060+(n3(p*19.+5.)-.5)*.040+(n3(p*43.)-.5)*.020+(wo(p*6.)-.4)*.05;}return d*.72;}
vec3 riceQ(vec3 p){p-=RP+vec3(0,a2,0);float c=cos(a3),s=sin(a3);p.xy=mat2(c,-s,s,c)*p.xy;p.y-=5.35;return p;}
float riceD(vec3 p){p=riceQ(p);float bb=length(p*vec3(1.,.42,1.))-3.6;if(bb>1.2)return bb*.8;p.x+=.035*p.y*p.y*.35;float y=p.y/6.2;float a=atan(p.z,p.x);float rr=length(p.xz*vec2(1.,1.12));float env=pow(max(1.-pow(abs(y),2.35),0.),.56)*(2.42-.12*y);
 float d=rr-env;d=abs(y)<1.?d*.62:max(d*.62,(abs(p.y)-6.2)*.8);d+=.022*sin(a*7.+.8+p.y*.05)+.05*(n3(vec3(p.x*1.4,p.y*.25,p.z*1.4))-.5);
 float cut=dot(p-vec3(-1.05,4.15,.5),normalize(vec3(-.80,.55,.32)))+.06*(n3(p*2.2)-.5)*3.;d=max(d,cut*.8);return d*.85;}
vec2 map(vec3 p){vec2 r=vec2(rockD(p,false),1.);if(a7>.5){float d=riceD(p);if(d<r.x)r=vec2(d,2.);}if(a1>0.){float d=p.y+.86;if(d<r.x)r=vec2(d,3.);}return r;}
vec3 nor(vec3 p,float id){vec2 e=vec2(id<1.5?.004:.02,0);if(id>2.5)return vec3(0,1,0);
 if(id<1.5)return normalize(vec3(rockD(p+e.xyy,true)-rockD(p-e.xyy,true),rockD(p+e.yxy,true)-rockD(p-e.yxy,true),rockD(p+e.yyx,true)-rockD(p-e.yyx,true)));
 return normalize(vec3(riceD(p+e.xyy)-riceD(p-e.xyy),riceD(p+e.yxy)-riceD(p-e.yxy),riceD(p+e.yyx)-riceD(p-e.yyx)));}
float shadow(vec3 o,vec3 d){float r=1.,s=.08;for(int i=0;i<30;i++){float h=map(o+d*s).x;r=min(r,7.*h/s);s+=clamp(h,.06,1.6);if(r<.01||s>26.)break;}return sat(r);}
float ao(vec3 p,vec3 n){float o=0.,k=1.;for(int i=1;i<5;i++){float h=.18*float(i*i)*.6;o+=(h-map(p+n*h).x)*k;k*=.55;}return sat(1.-o*.75);}
vec3 studio(vec3 rd){float y=rd.y;return mix(vec3(1.25,.50,.035),vec3(1.35,.62,.07),sat(y*2.2+.4));}
vec3 sky(vec3 rd){// hohe Atmosphaere mit Erdrand
 float b=rd.y+.30+.16*rd.x*rd.x*3.;vec3 c=vec3(.004,.007,.020)+stars(rd,.93)*vec3(.8,.9,1.);float g=exp(-max(b,0.)*16.);c+=vec3(.03,.20,.62)*g*.75+vec3(.35,.75,1.)*exp(-abs(b)*70.)*.55;
 if(b<0.){vec2 q=rd.xz/max(-rd.y-.20,.03);q.y-=t*.8;float cl=smoothstep(.45,.8,n3(vec3(q*1.6,1.))*.55+n3(vec3(q*3.7,2.))*.3+n3(vec3(q*8.,3.))*.15);vec3 e=mix(vec3(.002,.009,.028),vec3(.045,.085,.15),cl);c=mix(e,vec3(.05,.26,.66),exp(b*15.)*.8);}return c;}
vec3 fireCol(float T,float air){vec3 a=mix(vec3(.55,.06,.22),vec3(1.,.27,.035),smoothstep(.05,.4,T));a=mix(a,vec3(1.,.62,.18),smoothstep(.35,.7,T));a=mix(a,vec3(1.,.93,.75),smoothstep(.7,1.,T));
 vec3 b=mix(vec3(.22,.12,.95),vec3(.05,.75,1.),smoothstep(.05,.45,T));b=mix(b,vec3(.35,1.,.75),smoothstep(.4,.75,T));b=mix(b,vec3(.95,1.,.95),smoothstep(.75,1.,T));return mix(a,b,air);}
vec4 fire(vec3 o,vec3 d,float tm){vec3 c=W*3.2-o+0.*W;float b=dot(c,d),q=b*b-dot(c,c)+36.;if(q<0.)return vec4(0);q=sqrt(q);float s0=max(b-q,0.),s1=min(b+q,tm);if(s1<=s0)return vec4(0);
 const int S=46;float ds=(s1-s0)/float(S),x=s0+ds*h2(gl_FragCoord.xy+fract(t)*91.);vec3 L=vec3(0);float T=1.;
 for(int i=0;i<S;i++){vec3 p=o+d*x;x+=ds;p.y-=a6;float s=dot(p,W);vec3 qv=p-s*W;float r=length(qv),u=s+1.42;if(u<0.)continue;
  float R=1.42*sqrt(1.-exp(-u*1.15))*(1.+.045*max(s,0.));if(r>R*1.75)continue;
  vec3 A=qv*1.15+W*(s*.42-a4*6.);float f=n3(A*1.5)*.5+n3(A*3.4+4.)*.3+n3(A*7.5)*.2;float wild=smoothstep(-1.,2.2,s);
  float e=(R-r)/R+(f-.52)*(.35+2.1*wild);float back=smoothstep(.15,1.9,s);
  float shell=exp(-pow((r-R*(1.+(f-.5)*.12))/.10,2.))*(1.-smoothstep(-.9,1.6,s));
  float body=smoothstep(.02,.5,e)*back*exp(-max(s,0.)*.24);
  float front=1.-smoothstep(-.6,1.4,s);if(r<R*.86&&s<.9&&dot(p-W*dot(p,W),d)<.2)shell*=.25;shell*=mix(1.,smoothstep(.55,1.02,r/R),front*.97);float den=body*1.05+shell*1.05;if(den<.004)continue;
  float Tm=sat(e*.95*exp(-max(s,0.)*.10)+.12+shell*.55);
  float air=sat(a5*(shell*1.3+.25*smoothstep(1.2,-1.,s)));vec3 em=fireCol(Tm,air)*(.75+3.1*Tm*Tm*Tm);
  float al=1.-exp(-den*ds*1.25);L+=T*al*em*1.35;T*=1.-al*.62;if(T<.03)break;}
 // weicher Saum
 return vec4(L,1.-T);}
void main(){vec2 uv=UV();mat3 C=cam(ro,ta,roll);vec3 rd=normalize(C*vec3(uv,foc));float x=0.;vec2 h=vec2(1e3,0);bool hit=false;float sm=a1;vec2 su=uv-wc;float edge=1.;bool st=length(su)<sm;
 float tb=-1e3;{vec3 oc=ro-vec3(0,a6,0);float b=dot(oc,rd);tb=b*b-dot(oc,oc)+2.6;}
 if(st||tb>0.){for(int i=0;i<90;i++){vec3 p=ro+rd*x;h=st?map(p):vec2(rockD(p,false),1.);if(h.x<.0012*x*.3+.0008){hit=true;break;}x+=h.x;if(x>90.)break;}}
 vec3 M=-W,col;vec3 key=normalize(vec3(-.55,.95,.62));
 if(!hit){col=st?studio(rd):sky(rd);x=90.;}
 else{vec3 p=ro+rd*x,n=nor(p,h.y),v=-rd;
  if(h.y<1.5){vec3 q=rot*(p-vec3(0,a6,0));float g=n3(q*5.)*.6+n3(q*17.)*.4;vec3 al=mix(vec3(.030,.026,.026),vec3(.20,.155,.13),g*g*1.5);float cr=smoothstep(.62,.80,wo(q*2.6+1.));al*=1.-.45*cr;
   if(!st){float w=dot(n,M);float hot=smoothstep(.05,1.05,w+(n3(q*3.+vec3(0,0,t*.5))-.5)*.7);float oc=ao(p,n);vec3 l=al*oc*(vec3(1.,.36,.09)*.75*pow(sat(w*.6+.4),2.)+vec3(1.,.55,.22)*3.2*pow(sat(dot(n,normalize(W+vec3(0,.5,.3)))),1.5));
     l+=al*vec3(.2,.45,1.)*1.1*sat(dot(n,normalize(vec3(-.8,.5,.2))));
     float c1=1.-abs(n3(q*2.1+7.)*2.-1.),c2=1.-abs(n3(q*4.7+2.)*2.-1.);c1=pow(c1,22.);c2=pow(c2,16.);float vein=(c1+.45*c2)*(.4+1.1*g);float gl=smoothstep(.55,.85,n3(q*1.3+4.))*g;vein+=gl*.35;l+=vec3(1.,.17,.012)*(hot*.85+.15)*vein*2.6+vec3(1.,.42,.08)*hot*vein*vein*3.2+vec3(1.,.13,.006)*hot*hot*.035;col=mix(l,l*vec3(.75,1.05,1.15),a5*.5);
     float fr=pow(1.-sat(dot(n,v)),3.);edge=mix(.13,1.,sat(fr*1.6));col+=mix(vec3(1.,.45,.15),vec3(.2,.8,1.),a5*sat(w+.4))*fr*.55;}
   else{float sh=shadow(p+n*.03,key),o=ao(p,n);col=al*(vec3(1.,.92,.8)*4.6*sat(dot(n,key))*sh+vec3(1.,.55,.15)*1.1*(.5-.5*n.y)+vec3(.55,.62,.8)*.8*(.5+.5*n.y))*o;vec3 H=normalize(key+v);col+=vec3(.35)*pow(sat(dot(n,H)),26.)*sh*(.3+g);col+=vec3(1.,.7,.35)*.35*pow(1.-sat(dot(n,v)),3.);
     float k1=pow(1.-abs(n3(q*2.1+7.)*2.-1.),mix(26.,6.,sat(a5*.4))),k2=pow(1.-abs(n3(q*4.7+2.)*2.-1.),18.);col+=(vec3(1.,.15,.01)*(k1+.5*k2)*1.7+vec3(.5,.05,0.)*.12)*a5;}}
  else if(h.y<2.5){float sh=shadow(p+n*.06,key),o=ao(p,n);float nl=dot(n,key);vec3 rq=riceQ(p);float ch=smoothstep(-.10,.0,dot(rq-vec3(-1.05,4.15,.5),normalize(vec3(-.80,.55,.32)))+.06*(n3(rq*2.2)-.5)*3.);float core=smoothstep(1.9,.2,abs(rq.x+.4))*smoothstep(5.,1.,abs(rq.y+.6));vec3 al=mix(vec3(.80,.70,.55),vec3(.93,.90,.84),core);float str=n3(vec3(rq.x*5.,rq.y*.35,rq.z*5.))*.6+n3(rq*14.)*.4;al*=.84+.26*str;float wrap=sat(nl*.6+.4);
     
     col=al*(vec3(1.,.96,.90)*1.05*pow(wrap,1.5)*mix(sh,1.,.2)+vec3(1.,.50,.10)*.42*(.55-.45*n.y)*(1.2-wrap)+vec3(.8,.85,1.)*.13*(.5+.5*n.y))*mix(1.,o,.7);col=mix(col,col*vec3(1.12,1.10,1.05),ch);col+=vec3(1.,.75,.45)*.22*pow(1.-sat(dot(n,v)),2.);vec3 H=normalize(key+v);col+=vec3(.55)*pow(sat(dot(n,H)),60.)*sh+vec3(.12)*pow(sat(dot(n,H)),10.);}
  else{float sh=shadow(p+vec3(0,.03,0),key),o=ao(p,vec3(0,1,0));float f=exp(-x*.018);vec3 b=vec3(1.28,.52,.040);float dd=length(p.xz);col=b*(.40+.62*sh)*mix(.6,1.,o);col=mix(studio(rd),col,sat(1.35-dd*.028));
     col=mix(col,b*1.02,sat(dd*.03-.4));}}
 if(a0>0.&&!st){vec4 F=fire(ro,rd,hit?x:60.);col=col*(1.-F.a*.8*edge)+F.rgb*a0*edge;}
 if(!st){vec2 q=gl_FragCoord.xy/res;col+=texture(addT,q).rgb*2.2;}
 if(sm>0.&&!st){col+=vec3(1.,.8,.4)*3.*exp(-(length(su)-sm)*26.);}
 O=vec4(col,1);}`;
const EARTH=PRE+`
// a0 Laengendrehung, a1 Leuchten, a2 Wolkenzeit
vec2 ll(vec3 p){return vec2(atan(p.x,p.z)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5);}
void main(){vec2 uv=UV();vec3 rd=normalize(cam(ro,ta,roll)*vec3(uv,foc));vec3 up=normalize(ta);
 // eigene Kamera: oben = Norden
 vec3 f=normalize(ta-ro),s=normalize(cross(f,normalize(vec3(sin(roll),cos(roll),0)))),u=cross(s,f);rd=normalize(s*uv.x+u*uv.y+f*foc);
 float b=dot(ro,rd),c=dot(ro,ro)-1.,q=b*b-c;vec3 col=vec3(0);float ca=length(ro-rd*b);
 if(q>0.&&b<0.){float x=-b-sqrt(q);vec3 p=ro+rd*x,n=p;vec2 e=ll(p);vec2 dx=vec2(1./4096.,1./2048.);
  vec3 L=textureLod(night,e,0.).rgb;float l=max(L.r*.7+L.g*.3-L.b*.55,0.);vec3 D=textureLod(day,e,0.).rgb;float land=smoothstep(-.02,.06,D.r+D.g*.5-D.b*.95);
  col=mix(vec3(.004,.016,.036),D*D*vec3(.16,.19,.22)+vec3(.010,.016,.022),land);
  // Staedte: Punkte, Dichte aus den NASA-Lichtern
  float cl=n3(p*46.+a2)*.5+n3(p*110.)*.3+n3(p*260.)*.2;cl=smoothstep(.50,.74,cl)*.75;
  vec3 sp=vec3(0);for(int k=0;k<3;k++){float sc=k==0?900.:(k==1?1900.:3600.);vec3 g=p*sc,i=floor(g);float mn=0.;for(int a=0;a<8;a++){vec3 o=vec3(a&1,(a>>1)&1,(a>>2)&1)-step(fract(g),vec3(.5));vec3 j=i+o;float r=h3(j+float(k)*7.);vec3 cc=j+.5+(vec3(h3(j+1.),h3(j+2.),h3(j+3.))-.5)*.8;float d=length(g-cc);mn+=step(1.-sat(l*(k==0?1.5:3.0)),r)*exp(-d*d*9.)*(.4+1.6*r*r*r);}sp+=mn*mix(vec3(1.,.55,.18),vec3(1.,.86,.62),h3(i))*(k==0?1.5:(k==1?1.0:.6));}
  col+=(sp*(.35+l*2.6)+vec3(1.,.52,.16)*l*l*1.4)*(1.-cl*.85)*a1;col=mix(col,vec3(.035,.055,.085)+vec3(.5,.27,.1)*l*.35,cl*.6);
  float fr=1.-sat(dot(n,-rd));col=mix(col,vec3(.05,.22,.55),pow(fr,3.2)*.85);col+=vec3(.1,.5,.95)*pow(fr,9.)*.8;}
 else{col=stars(rd,.93)*vec3(.85,.92,1.);float a=(ca-1.);col+=vec3(.08,.38,.9)*exp(-a*95.)*1.05+vec3(.15,.85,.45)*exp(-pow((a-.016)*260.,2.))*.16+vec3(.4,.8,1.)*exp(-a*420.)*.5;}
 col+=texture(addT,gl_FragCoord.xy/res).rgb*2.2;O=vec4(col,1);}`;
const LAND=PRE+`
uniform vec3 fl;uniform vec3 fc;// Blitzrichtung, Blitzfarbe
float H(vec2 p){float r=texture(hmap,p/42.+.5).r;float d=length((p-vec2(0.,5.))*vec2(.62,.50));float v=smoothstep(2.2,5.2,d);return -.12+v*(r*3.4)+ .35*smoothstep(1.9,2.6,d)*r;}
vec3 sky(vec3 d,bool st){float y=max(d.y,0.);vec3 c=mix(vec3(.018,.062,.12),vec3(.0022,.0055,.021),pow(sat(y*1.7),.55));c+=vec3(.02,.13,.13)*exp(-y*7.)*(.8+.5*n3(vec3(d.x*4.,y*9.,1.)));
 // Milchstrasse
 vec3 ax=normalize(vec3(.75,.42,.30));float m=dot(d,ax);float g=exp(-m*m*24.);float f=n3(d*7.)*.5+n3(d*15.)*.3+n3(d*33.)*.2;float du=smoothstep(.42,.62,n3(d*9.+3.)*.6+n3(d*21.)*.4)*exp(-m*m*120.);c+=(vec3(.045,.060,.12)*g*f*1.2+vec3(.15,.095,.085)*exp(-m*m*85.)*f*f*1.3)*(1.-.88*du);
 if(st)c+=stars(d,.90-.05*g)*vec3(.85,.92,1.)*(1.+.8*g)*smoothstep(0.,.12,y);c+=fc*.018*pow(sat(dot(d,fl)),10.);return c;}
bool hitT(vec3 o,vec3 d,out float x){x=.3;float lh=0.,lx=x;for(int i=0;i<130;i++){vec3 p=o+d*x;if(p.y>3.8&&d.y>0.)return false;float h=p.y-H(p.xz);if(h<.0015*x){x=mix(lx,x,lh/(lh-h+1e-5));return true;}lh=h;lx=x;x+=max(h*.42,.004*x);if(x>30.)return false;}return false;}
vec3 shade(vec3 p,vec3 d,float x){vec2 e=vec2(.012+.002*x,0);vec3 n=normalize(vec3(H(p.xz-e.xy)-H(p.xz+e.xy),2.*e.x,H(p.xz-e.yx)-H(p.xz+e.yx))+vec3(n3(p*22.)-.5,0.,n3(p*22.+9.)-.5)*.018+vec3(n3(p*60.)-.5,0.,n3(p*60.+9.)-.5)*.010);float sn=smoothstep(.60,.84,n.y+(n3(p*9.)-.5)*.35+(n3(p*31.)-.5)*.22);vec3 al=mix(vec3(.05,.055,.07),vec3(.62,.72,.88),sn);
 // Wald am Ufer
 float fo=smoothstep(.75,.18,p.y+(n3(p*3.)-.5)*.5)*smoothstep(.45,.62,n.y);al=mix(al,vec3(.016,.026,.030)*(.6+n3(p*26.)*1.3),fo*.92);
 float dl=sat(dot(n,normalize(vec3(-.75,.42,.25))));vec3 l=vec3(.020,.040,.085)*(.5+.5*n.y)+vec3(.085,.150,.215)*pow(dl,1.4)*1.5;l+=fc*sat(dot(n,fl)*.8+.2)*.9;vec3 c=al*l;return mix(c,vec3(.012,.045,.085)+fc*.012,1.-exp(-x*.055));}
vec3 scene(vec3 o,vec3 d,out bool h){float x;h=hitT(o,d,x);return h?shade(o+d*x,d,x):sky(d,false);}
void main(){vec2 uv=UV();vec3 d=normalize(cam(ro,ta,roll)*vec3(uv,foc));vec3 col;float x;bool h=hitT(ro,d,x);float w=d.y<0.?-ro.y/d.y:1e4;
 if(d.y<0.&&(!h||w<x)){vec3 p=ro+d*w;float a=1./(1.+w*.35);vec3 n=normalize(vec3((n3(vec3(p.xz*vec2(5.,14.),t*.5))-.5)*.06*a+(n3(vec3(p.xz*vec2(17.,42.),t*.9))-.5)*.035*a,1.,(n3(vec3(p.xz*vec2(6.,15.)+9.,t*.5))-.5)*.10*a));vec3 r=reflect(d,n);r.y=abs(r.y)+.002;bool hh;vec3 c=scene(p+vec3(0,.004,0),r,hh);float fr=.10+.90*pow(1.-sat(-d.y),4.);col=c*fr*.92+vec3(.002,.008,.016);
  vec2 q=vec2(gl_FragCoord.x/res.x+n.x*.5,a0-(gl_FragCoord.y/res.y-a0)*1.0+n.z*.6);vec3 rf=vec3(0);for(int i=0;i<7;i++){float j=float(i)-3.;vec2 z=vec2(q.x*1.+ (gl_FragCoord.x/res.x-q.x)*.72+n3(vec3(p.xz*vec2(4.,9.),t+j))*.004-.002,q.y+j*.006);rf+=texture(addT,z).rgb*step(a0,z.y);}col+=rf/7.*.75;}
 else col=h?shade(ro+d*x,d,x):sky(d,true)+texture(addT,gl_FragCoord.xy/res).rgb*2.2;
 {vec2 P=gl_FragCoord.xy/res*vec2(1080.,1920.)-vec2(a1,a2);float fk=.92+.08*sin(t*9.)*sin(t*3.7);// Huette: Dach, Wand, zwei Fenster
  float wall=step(abs(P.x),25.)*step(0.,P.y)*step(P.y,22.),ro_=step(P.y,22.+(31.-abs(P.x))*.72)*step(20.,P.y)*step(abs(P.x),31.);if(wall>0.)col=vec3(.012,.010,.012);if(ro_>0.)col=vec3(.16,.21,.28)*.8;
  float win=step(abs(abs(P.x)-11.),5.5)*step(abs(P.y-11.),5.5);col+=win*vec3(1.,.55,.16)*3.2*fk;vec2 G=P-vec2(0,10);col+=vec3(1.,.42,.10)*(.32*exp(-dot(G,G)/900.)+.10*exp(-length(G)/60.))*fk;
  float y=-P.y-14.;if(y>0.){float wv=(n3(vec3(P.y*.13,t*1.4,2.))-.5)*(6.+y*.10);float X=P.x+wv;col+=vec3(1.,.45,.12)*(exp(-pow((abs(X)-11.)/7.,2.))*.9+exp(-X*X/900.)*.25)*exp(-y/85.)*fk*(.45+.55*smoothstep(.35,.65,n3(vec3(P.x*.02,P.y*.22,t*1.1))));}}
 O=vec4(col,1);}`;
const BLUR=PRE+`uniform sampler2D src;uniform vec2 dir;void main(){vec2 q=gl_FragCoord.xy/res;vec3 c=vec3(0);float s=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/14.);vec3 v=texture(src,q+dir*float(i)).rgb;c+=w*(a0>.5?max(v-a1,0.)*step(0.,v)/(1.+max(v-6.,0.)*.12):v);s+=w;}O=vec4(c/s,1);}`;
const POST=PRE+`uniform sampler2D src,b1,b2;void main(){vec2 q=gl_FragCoord.xy/res,z=q-.5;float ab=a0*dot(z,z);vec3 c=vec3(texture(src,q+z*ab).r,texture(src,q).g,texture(src,q-z*ab).b);vec3 s=c;
 if(a4>0.){vec3 m=vec3(0);for(int i=0;i<10;i++){m+=texture(src,.5+z*(1.-a4*(float(i)+h2(gl_FragCoord.xy))/10.)).rgb;}c=m/10.;}
 c+=texture(b1,q).rgb*.42*a1+texture(b2,q).rgb*.60*a1;c*=a2;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(sat(c),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.55);c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.16),0.);c*=1.-a3*dot(z,z)*1.1;c+=(h2(gl_FragCoord.xy+fract(t*7.)*300.)-.5)*.022;O=vec4(1.-(1.-sat(c))*(1.-a5*vec3(1.,.62,.26)),1);}`;
