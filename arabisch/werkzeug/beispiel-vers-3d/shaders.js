const PRE=require('fs').readFileSync('/home/claude/stern/shaders.js','utf8').match(/const PRE=`([\s\S]*?)`;/)[1]+`
uniform sampler2D clouds,moon,topo;uniform vec3 upv,sd;
mat3 cm(vec3 o,vec3 a,vec3 up){vec3 f=normalize(a-o),s=normalize(cross(f,up)),u=cross(s,f);return mat3(s,u,f);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03+7.)*.25+n3(p*4.1+3.)*.125+n3(p*8.3)*.0625;}
`;
const GLOBE=PRE+`
// a0 Wolkenversatz, a1 Sonnenstaerke, a2 Stadtlichter, a3 Strahlen
vec2 ll(vec3 p){return vec2(atan(p.x,p.z)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5);}
vec4 tx(sampler2D s,vec2 e){return textureLod(s,e,0.);}
float cld(vec3 p){vec2 e=ll(p);float c=tx(clouds,e+vec2(a0,0.)).a;float f=fb(p*38.)*1.07,g=fb(p*120.);c=c+(f-.5)*.55*smoothstep(.04,.35,c)+(g-.5)*.25*smoothstep(.1,.4,c);return smoothstep(.16,.80,c);}
void main(){vec2 uv=UV();mat3 C=cm(ro,ta,upv);vec3 rd=normalize(C*vec3(uv,foc));float b=dot(ro,rd),c=dot(ro,ro)-1.,q=b*b-c;vec3 col=vec3(0);float ca=length(ro-rd*b);bool hit=q>0.&&b<0.;
 if(hit){vec3 p=ro+rd*(-b-sqrt(q)),n=p;vec2 e=ll(p);vec3 D=tx(day,e).rgb;D=pow(D,vec3(1.9));float land=smoothstep(-.01,.05,D.r+D.g*.5-D.b*.95);
  vec3 E=normalize(cross(vec3(0,1,0),n)),N=cross(n,E);vec2 h=vec2(1./2048.,1./1024.);float t0=tx(topo,e).r;vec3 nb=normalize(n-E*(tx(topo,e+vec2(h.x,0)).r-t0)*1.6*land-N*(tx(topo,e+vec2(0,h.y)).r-t0)*1.6*land+(vec3(n3(p*260.),n3(p*260.+9.),n3(p*260.+5.))-.5)*.05*land);
  float nl=dot(n,sd),nb_=dot(nb,sd);float lit=smoothstep(-.06,.16,nl);vec3 sc=mix(vec3(1.,.40,.14),vec3(1.,.96,.90),smoothstep(.0,.38,nl));
  vec3 al=mix(vec3(.006,.030,.075),D*1.25,land);al*=.86+.28*fb(p*90.);float df=max(nb_,0.);
  float cl=cld(p),sh=cld(normalize(p+sd*.006));col=al*sc*df*(1.-.6*sh)*1.45;
  vec3 v=-rd,H=normalize(v+sd);float w=1.-land;col+=sc*w*(pow(max(dot(n,H),0.),160.)*.34+pow(max(dot(n,H),0.),24.)*.05)*(1.-cl)*lit;
  col=mix(col,sc*(max(nl,0.)*.95+.03*lit)*vec3(1.,1.,1.02)*(.72+.32*cl),cl*.90);
  // Staedte auf der Nachtseite
  float ng=1.-smoothstep(-.16,.03,nl);if(ng>0.&&a2>0.){vec3 L=tx(night,e).rgb;float l=max(L.r*.7+L.g*.3-L.b*.55,0.);vec3 sp=vec3(0);for(int k=0;k<2;k++){float s=k==0?900.:1900.;vec3 g=p*s,i=floor(g);float m=0.;for(int a=0;a<8;a++){vec3 o=vec3(a&1,(a>>1)&1,(a>>2)&1)-step(fract(g),vec3(.5));vec3 j=i+o;float r=h3(j+float(k)*7.);vec3 cc=j+.5+(vec3(h3(j+1.),h3(j+2.),h3(j+3.))-.5)*.8;float d=length(g-cc);m+=step(1.-sat(l*(k==0?1.5:3.)),r)*exp(-d*d*9.)*(.4+1.6*r*r*r);}sp+=m*mix(vec3(1.,.55,.18),vec3(1.,.86,.62),h3(i))*(k==0?1.4:.9);}
   col+=(sp*(.35+l*2.4)+vec3(1.,.52,.16)*l*l*1.2)*ng*a2*(1.-cl*.8);col+=(D*vec3(.018,.028,.050)+vec3(.0010,.0032,.0085))*ng+cl*vec3(.010,.016,.028)*ng;}
  float fr=1.-sat(dot(n,v));float al2=smoothstep(-.22,.18,nl);vec3 hz=mix(vec3(1.,.42,.14),vec3(.22,.50,1.),smoothstep(-.06,.20,nl));col=mix(col,hz*(.12+.55*sat(nl+.15)),pow(fr,2.8)*.62*al2);col+=hz*pow(fr,9.)*.6*al2;}
 else col=stars(rd,.93)*vec3(.85,.92,1.)*.9;
 if(!hit){vec3 tp=normalize(ro-rd*b);float al2=smoothstep(-.26,.10,dot(tp,sd));float h=ca-1.;float toS=sat(dot(rd,sd));float fw=pow(toS,24.);vec3 lo=mix(vec3(.20,.50,1.),vec3(1.,.38,.10),exp(-max(dot(tp,sd)+.02,0.)*14.)*.9);
  col+=(lo*exp(-h*150.)*1.7+vec3(.10,.34,1.)*exp(-h*62.)*.75)*al2*(.35+1.9*fw)+vec3(1.,.55,.22)*exp(-h*240.)*pow(toS,90.)*2.5;}
 {// Sonne mit Glanz
  float d=acos(clamp(dot(rd,sd),-1.,1.));float vis=hit?0.:1.;vec3 sl=vec3(dot(sd,C[0]),dot(sd,C[1]),dot(sd,C[2]));if(sl.z>0.){vec2 z=uv-sl.xy/sl.z*foc;float r=length(z),an=atan(z.y,z.x);col+=vis*vec3(1.,.93,.80)*smoothstep(.0245,.0205,d)*14.*min(a1*2.,1.);
   float ry=pow(n3(vec3(cos(an)*5.,sin(an)*5.,t*.25)),3.)*1.3+.35*pow(n3(vec3(cos(an)*13.,sin(an)*13.,t*.3+4.)),3.);col+=a1*vec3(1.,.72,.40)*(hit?.30:1.)*(.016/(r*r*6.+.012)*.55+ry*a3*exp(-r*3.4)*.34+exp(-r*2.6)*.055);col+=a1*vec3(1.,.80,.55)*.16*exp(-abs(z.y)*90.)*exp(-abs(z.x)*3.);}}
 O=vec4(col,1);}`;
const SUN=PRE+`
void main(){vec2 uv=UV();vec3 rd=normalize(cm(ro,ta,upv)*vec3(uv,foc));float b=dot(ro,rd),q=b*b-dot(ro,ro)+1.;vec3 cp=ro-rd*b;float ca=length(cp);vec3 col;vec3 dr=cp/ca;
 if(q>0.){vec3 n=ro+rd*(-b-sqrt(q));float mu=dot(n,-rd);float c=cos(t*.035),s=sin(t*.035);vec3 p=vec3(c*n.x+s*n.z,n.y,c*n.z-s*n.x);
  vec3 w=vec3(fb(p*3.+t*.05),fb(p*3.+5.2+t*.04),fb(p*3.+9.1))-.47;vec3 k=p+w*.34;float f=fb(k*7.+t*.10)*1.07,g=fb(k*19.-t*.16)*1.07;float gr=n3(k*31.+t*.25);gr=gr*.6+n3(k*67.-t*.3)*.4;float gr2=pow(1.-abs(n3(k*44.-t*.2)*2.-1.),3.);
  float fil=pow(1.-abs(n3(k*5.3+2.)*2.-1.),5.);float sp=smoothstep(.30,.20,fb(p*2.6+11.)*1.07);
  float nz_=0.,ri=0.;if(a0>0.){nz_=(n3(k*130.+t*.5)-.5)*.5+(n3(k*260.-t*.7)-.5)*.3;ri=pow(1.-abs(n3(k*15.+t*.15)*2.-1.),7.)*.55+pow(1.-abs(n3(k*36.-t*.2)*2.-1.),6.)*.35;}
  float T=.16+.66*f+.30*(g-.5)+.26*(gr-.5)+.10*gr2-.26*fil-.50*sp;T=T*(.60+.48*mu);if(a0>0.){float T2=.53+(f-.5)*.95+(g-.5)*.60+nz_*.75-ri*.42-.16*sp;T2=.10+nz_*.10+(g-.5)*.16+log(1.+exp((T2-.14)*7.))/7.;T2*=mix(1.,.62+.42*mu,.35)*(.80+.25*smoothstep(0.,.5,mu));T=mix(T,T2,a0);}
  col=mix(vec3(.42,.045,.002),vec3(1.,.26,.02),smoothstep(.18,.50,T));col=mix(col,vec3(1.35,.62,.10),smoothstep(.45,.76,T));col=mix(col,vec3(1.9,1.35,.62),smoothstep(.72,1.05,T));col*=.80+.9*pow(sat(T),3.);
  col*=1.-.28*a0;col+=vec3(1.,.28,.05)*pow(1.-mu,3.)*1.4*(1.-.65*a0);}
 else{float h=ca-1.;float st=fb(vec3(dr*3.2)+t*.03)*1.07,s2=fb(vec3(dr*9.)+h*1.5-t*.10)*1.07;col=vec3(1.,.42,.11)*exp(-h*6.)*(.22+1.2*st*st)+vec3(1.,.66,.36)*exp(-h*2.0)*pow(st,3.)*.9*(.5+s2)+vec3(1.,.30,.06)*exp(-h*26.)*1.6;
  float pr=n3(vec3(dr*7.)+vec3(0,0,h*6.-t*.12))*.6+n3(vec3(dr*19.)+h*16.-t*.3)*.4;float ma=smoothstep(.50,.72,n3(dr*3.3+4.));col+=vec3(1.5,.34,.06)*smoothstep(.48,.72,pr)*exp(-h*11.)*ma*2.6;if(a0>0.){col=mix(col,col*.35+vec3(1.4,.30,.05)*pow(smoothstep(.34,.80,fb(vec3(dr*11.)+vec3(h*9.-t*.45,h*4.,h*6.))*1.07),1.6)*(.5+1.1*n3(vec3(dr*60.)+h*50.-t*1.1))*exp(-h*9.)*2.6,a0);}
  col+=stars(rd,.94)*.7*smoothstep(.25,1.2,h);}
 O=vec4(col,1);}`;
const MOON=PRE+`
vec2 ll(vec3 p){return vec2(atan(p.x,p.z)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5);}
float cr(float d,float r){float x=d/r;return x<1.?(x*x*x*x-1.)*.9+.35*x*x*x:.35*exp(-(x-1.)*3.6);}
float Hm(vec3 p){float l=textureLod(moon,ll(p),0.).r;float h=l*.012;h+=cr(wo(p*3.1+2.),.30)*.0042*smoothstep(.35,.6,n3(p*3.+1.));h+=cr(wo(p*7.3+5.),.30)*.0016*smoothstep(.30,.7,n3(p*5.+8.));h+=cr(wo(p*17.+1.),.32)*.00062;h+=cr(wo(p*41.+3.),.34)*.00026;h+=fb(p*16.)*.0030+fb(p*46.)*.0010;return h;}
void main(){vec2 uv=UV();vec3 rd=normalize(cm(ro,ta,upv)*vec3(uv,foc));float b=dot(ro,rd),q=b*b-dot(ro,ro)+1.;vec3 col=stars(rd,.925)*vec3(.9,.94,1.);float ca=length(ro-rd*b);
 if(q>0.){vec3 n=ro+rd*(-b-sqrt(q));float c=cos(a0),s=sin(a0);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=R*n;vec3 L=R*sd;float e=.0016;float h=Hm(p);vec3 T=normalize(cross(vec3(0,1,0),p)),B=cross(p,T);vec3 nb=normalize(p-T*(Hm(normalize(p+T*e))-h)/e*1.15-B*(Hm(normalize(p+B*e))-h)/e*1.15);
  float l=textureLod(moon,ll(p),0.).r;vec3 al=vec3(1.,.965,.91)*(.03+.95*pow(l,2.1))*(.84+.32*fb(p*48.));float nl=dot(nb,L),g=dot(p,L);float df=sat(nl)*smoothstep(-.05,.10,g);float v=sat(dot(n,-rd));float ls=df/(df+v+.05)*1.5;
  // kurzer Schattenwurf
  float sh=1.;for(int i=1;i<7;i++){float x=float(i)*.0045;vec3 z=normalize(p+L*x);float lift=dot(L,p)*x;sh=min(sh,smoothstep(-.0016,.0008,lift+h-Hm(z)));}
  col=al*(vec3(1.,.97,.92)*ls*sh*1.75+vec3(.05,.085,.15)*.34*(.4+.6*v));}
 else col+=vec3(.55,.66,.9)*exp(-(ca-1.)*9.)*.045*a1;
 O=vec4(col+vec3(1.,.55,.25)*a2*exp(-length(uv-vec2(-1.05,.1))*3.2),1);}`;
const LAND=PRE+`
// a0 Wolkenzeit, a1 Nacht
float riv(float z){return .55*sin(z*.33+.6)+.35*sin(z*.71);}
float H(vec2 p){float r=texture(hmap,p/46.+vec2(.18,.63)).r;float r2=texture(hmap,p/13.+vec2(.4,.1)).r;float d=abs(p.x-riv(p.y));float v=smoothstep(.75,4.2,d)*(.80+.35*smoothstep(4.,-6.,p.y))+.9*smoothstep(-5.,-12.,p.y);v=min(v,1.45);return -.05+smoothstep(.10,.75,d)*.075+smoothstep(.35,1.9,d)*(r2*.24)+v*(r*4.3+r2*.35);}
vec3 sky3(vec3 d,bool st,float su){float y=max(d.y,0.),e=sd.y;float kd=smoothstep(-.14,.30,e),kn=1.-smoothstep(-.20,.02,e),ku=exp(-pow((e-.02)/.13,2.));
 vec3 nt=mix(vec3(.016,.050,.10),vec3(.0022,.0055,.021),pow(sat(y*1.7),.55));vec3 dy=mix(vec3(.34,.52,.74),vec3(.030,.115,.36),pow(sat(y*1.25),.62));vec3 c=mix(nt,dy,kd);
 float az=dot(normalize(d.xz+1e-4),normalize(sd.xz+1e-4))*.5+.5;c=mix(c,c*vec3(.75,.62,.85)+vec3(.30,.10,.14)*exp(-y*3.2),ku*.6);c+=vec3(1.,.34,.08)*exp(-y*5.5)*pow(az,4.)*ku*.62+vec3(.9,.50,.20)*exp(-y*12.)*pow(az,10.)*ku*.55;
 float sz=dot(d,sd);c+=vec3(1.,.72,.42)*(pow(sat(sz),9.)*.12+pow(sat(sz),110.)*.45*su+smoothstep(.99945,.9997,sz)*11.*su)*smoothstep(-.10,.02,e);
 if(kn>0.&&st){vec3 ax=normalize(vec3(.62,.50,.42));float m=dot(d,ax);float g=exp(-m*m*26.);float f=n3(d*7.)*.5+n3(d*15.)*.3+n3(d*33.)*.2;float du=smoothstep(.42,.62,n3(d*9.+3.)*.6+n3(d*21.)*.4)*exp(-m*m*120.);c+=((vec3(.050,.066,.13)*g*f*1.3+vec3(.17,.105,.09)*exp(-m*m*85.)*f*f*1.5)*(1.-.88*du)+stars(d,.90-.05*g)*vec3(.85,.92,1.)*(1.+.8*g)*smoothstep(0.,.12,y))*kn;}
 if(d.y>.015){vec2 q=d.xz/(d.y+.10)*1.1+vec2(a0*.9,a0*.35);float f=fb(vec3(q*1.1,a0*.35))*1.07;float f2=fb(vec3(q*1.1+normalize(sd.xz+1e-4)*.10,a0*.35))*1.07;float k=smoothstep(.50,.74,f)*smoothstep(.015,.16,d.y)*(1.-kn*.80);float li=sat(.55+(f-f2)*5.);vec3 cc=mix(vec3(.030,.040,.065),mix(vec3(.48,.55,.66),vec3(1.05,1.,.95),li),kd);cc+=vec3(1.3,.42,.14)*ku*(.25+li*.9)*(.25+.75*az)*.9;c=mix(c,cc,k*.86);}
 return c;}
vec3 sky(vec3 d,bool st){return sky3(d,st,1.);}
bool hitT(vec3 o,vec3 d,out float x){x=.15;float lh=0.,lx=x;for(int i=0;i<150;i++){vec3 p=o+d*x;if(p.y>6.5&&d.y>0.)return false;float h=p.y-H(p.xz);if(h<.0012*x){x=mix(lx,x,lh/(lh-h+1e-5));return true;}lh=h;lx=x;x+=max(h*.40,.0035*x);if(x>40.)return false;}return false;}
float shT(vec3 p){float r=1.,x=.06;for(int i=0;i<30;i++){vec3 q=p+sd*x;float h=q.y-H(q.xz);r=min(r,9.*h/x);x+=clamp(h*.5,.05,.8);if(r<.01||q.y>6.5)break;}return smoothstep(0.,1.,sat(r));}
vec3 fogc(vec3 d){return sky3(normalize(vec3(d.x,.05,d.z)),false,0.);}
vec3 shade(vec3 p,vec3 d,float x){vec2 e=vec2(.010+.002*x,0);vec3 n=normalize(vec3(H(p.xz-e.xy)-H(p.xz+e.xy),2.*e.x,H(p.xz-e.yx)-H(p.xz+e.yx))+vec3(n3(p*22.)-.5,0.,n3(p*22.+9.)-.5)*.020+vec3(n3(p*60.)-.5,0.,n3(p*60.+9.)-.5)*.014);
 float no=n3(p*7.)*.6+n3(p*23.)*.4;vec3 rk=mix(vec3(.15,.13,.115),vec3(.30,.27,.235),no);vec3 gr=mix(vec3(.060,.105,.022),vec3(.15,.19,.045),no);float fo=smoothstep(.46,.60,n3(p*1.7+3.)*.6+n3(p*6.)*.4);gr=mix(gr,vec3(.018,.040,.016)*(.55+1.1*n3(p*48.)),fo*smoothstep(.05,.16,p.y));
 float sl=smoothstep(.58,.80,n.y+(no-.5)*.25)*(1.-smoothstep(1.0,1.9,p.y+(no-.5)*.8));vec3 al=mix(rk,gr,sl);float sn=smoothstep(1.75,2.35,p.y+(no-.5)*.9)*smoothstep(.48,.72,n.y+(no-.5)*.3);al=mix(al,vec3(.80,.84,.90),sn);al=mix(vec3(.19,.165,.12),al,smoothstep(.015,.06,p.y));
 float el=sd.y;float kd=smoothstep(-.10,.25,el),kn=1.-smoothstep(-.20,.02,el);vec3 sc=mix(vec3(1.25,.40,.10),vec3(1.,.93,.82),smoothstep(.02,.38,el))*smoothstep(-.03,.10,el)*2.9;float df=sat(dot(n,sd));float sh=df>0.&&el>-.03?shT(p):0.;
 vec3 am=mix(vec3(.012,.022,.045),vec3(.24,.34,.50),kd)*(.45+.55*n.y)+vec3(.20,.10,.08)*exp(-pow((el-.03)/.12,2.))*.5;vec3 c=al*(sc*df*sh+am);c+=al*kn*vec3(.07,.12,.18)*pow(sat(dot(n,normalize(vec3(-.6,.5,.3)))),1.4)*1.3;float fg=1.-exp(-x*.026-max(.0,.5-p.y)*x*.012);return mix(c,fogc(d),fg*.88);}
vec3 scene(vec3 o,vec3 d){float x;return hitT(o,d,x)?shade(o+d*x,d,x):sky(d,false);}
void main(){vec2 uv=UV();vec3 d=normalize(cam(ro,ta,roll)*vec3(uv,foc));vec3 col;float x;bool h=hitT(ro,d,x);float w=d.y<0.?-ro.y/d.y:1e4;
 if(d.y<0.&&(!h||w<x)){vec3 p=ro+d*w;float a=1./(1.+w*.35);vec3 n=normalize(vec3((n3(vec3(p.xz*vec2(6.,15.),t*.7))-.5)*.07*a+(n3(vec3(p.xz*vec2(19.,46.),t*1.1))-.5)*.04*a,1.,(n3(vec3(p.xz*vec2(6.,16.)+9.,t*.7))-.5)*.10*a));vec3 r=reflect(d,n);r.y=abs(r.y)+.002;vec3 c=scene(p+vec3(0,.004,0),r);float fr=.08+.92*pow(1.-sat(-d.y),4.);col=c*fr*.95+mix(vec3(.002,.008,.016),vec3(.018,.060,.062),smoothstep(-.05,.3,sd.y));}
 else col=h?shade(ro+d*x,d,x):sky(d,true);O=vec4(col,1);}`;
const GAL=PRE+`
// a0 Drehung
void main(){vec2 uv=UV();vec3 rd=normalize(cm(ro,ta,upv)*vec3(uv,foc));vec3 col=stars(rd,.915)*vec3(.85,.92,1.);float n=n3(rd*5.)*.6+n3(rd*13.)*.4;col+=vec3(.010,.012,.030)*n;
 float h0=.34;float ta_=(h0*sign(ro.y)-ro.y)/rd.y,tb=(-h0*sign(ro.y)-ro.y)/rd.y;float s0=max(min(ta_,tb),0.),s1=max(ta_,tb);if(s1>0.&&s1<60.){const int S=40;float ds=(s1-s0)/float(S);float x=s0+ds*h2(gl_FragCoord.xy+fract(t)*77.);float T=1.;vec3 L=vec3(0);
  for(int i=0;i<S;i++){vec3 p=ro+rd*x;x+=ds;float r=length(p.xz);if(r>4.6)continue;float a=atan(p.z,p.x)+a0;float lr=log(r+.12);float ph=a*2.-lr*5.2;float ca=cos(a0),sa=sin(a0);vec3 q=vec3(ca*p.x-sa*p.z,p.y*2.2,sa*p.x+ca*p.z);vec3 wq=q+.35*(vec3(n3(q*1.7),n3(q*1.7+5.),n3(q*1.7+9.))-.5);
   float f=fb(wq*3.1)*1.07,f2=n3(wq*11.)*.6+n3(wq*25.)*.4;float ph2=ph+(f-.5)*2.6;float arm=pow(.5+.5*cos(ph2),2.2);float th=.050+.10*exp(-r*2.6);float vy=exp(-abs(p.y)/th);float fall=exp(-r*.72)*smoothstep(4.5,2.6,r);
   float core=exp(-(r*r+p.y*p.y*5.)*9.);float d=(.16+1.5*arm)*fall*vy*(.25+1.6*f*f2*1.6);float dust=pow(.5+.5*cos(ph2+1.15),5.)*vy*fall*smoothstep(.25,.7,r)*smoothstep(.35,.65,f2+f*.3)*3.4*exp(-abs(p.y)*16.);
   vec3 em=d*mix(vec3(1.,.66,.36),vec3(.34,.54,1.),smoothstep(.25,1.5,r+f*.6))*2.9*(.55+.9*smoothstep(.3,1.4,r));float hii=smoothstep(.66,.80,n3(wq*6.3+4.))*arm*fall*vy;em+=hii*vec3(1.,.22,.40)*2.6;em+=core*vec3(1.,.70,.40)*1.25;
   vec3 g=q*vec3(34.,15.,34.),ii=floor(g);float rr=h3(ii);if(rr>.985-.05*arm){float l=length(fract(g)-.5);em+=exp(-l*l*26.)*arm*fall*vy*vec3(.7,.84,1.)*26.;}
   L+=T*em*ds*1.15;T*=exp(-(dust*4.6+d*.22)*ds);}
  col=col*T+L;}
 O=vec4(col,1);}`;
const SEA=PRE+`
// a0 Sturm, a1 Teilung (links Sturm, rechts Licht), a2 Sonnenhoehe, a3 Gold, a4 Zeit, a5 Staub, a6 einzelnes Licht
float stm(vec3 d){float sd_=smoothstep(.24,-.26,d.x/max(length(d.xz),.01)+.05+(n3(vec3(d.x*3.,d.y*4.2,a4*.1))-.5)*.50+(n3(vec3(d.x*9.,d.y*11.,a4*.2))-.5)*.20);return mix(a0,max(a0,sd_),a1);}
vec3 sky(vec3 d,float sun){float y=max(d.y,0.);float S=stm(d);vec3 nt=mix(vec3(.010,.030,.070),vec3(.0016,.0040,.016),pow(sat(y*1.8),.6));vec3 gd=mix(vec3(.78,.33,.085),mix(vec3(.34,.20,.20),vec3(.050,.085,.20),smoothstep(.10,.70,y)),smoothstep(.0,.24,y));
 vec3 c=mix(nt,gd,a3*(1.-S*.93));vec3 L=normalize(vec3(.34*a1,a2,-1.));float sz=sat(dot(d,L));float vis=(1.-S)*a3;c+=vec3(1.,.66,.32)*(pow(sz,7.)*.13+pow(sz,70.)*.34)*vis;c+=sun*vec3(1.,.86,.62)*smoothstep(.99885,.9993,sz)*9.*vis*vis*(1.-S);
 // Strahlen
 vec2 q0=d.xy-L.xy;float an=atan(q0.y,q0.x);c+=vec3(1.,.68,.36)*pow(n3(vec3(cos(an)*4.,sin(an)*4.,a4*.12)),3.)*exp(-length(q0)*1.7)*vis*.62*step(0.,d.y);
 c+=(stars(d,.935)*vec3(.85,.92,1.)*.8)*(1.-a3)*(1.-S)*smoothstep(.02,.25,y);
 if(d.y>.004){vec2 q=d.xz/(d.y+.11)*.95+vec2(a4*.10,-a4*.05);float f=fb(vec3(q*1.0,a4*.05))*1.07,f2=fb(vec3(q*1.0+vec2(.11*clamp((L.x-d.x)*3.,-1.,1.),-.12),a4*.05))*1.07;float k=smoothstep(mix(.55,.20,S),mix(.82,.50,S),f)*smoothstep(.004,.14,d.y);float li=sat(.5+(f-f2)*5.);vec3 cl=mix(vec3(.012,.018,.034),mix(vec3(.20,.105,.105),vec3(1.05,.50,.20),li),a3);cl=mix(cl,mix(vec3(.006,.008,.014),vec3(.085,.100,.130),pow(li,1.6)*.9+.1*f),S);c=mix(c,cl,k*mix(.72*a3+.35,.97,S));}
 vec3 dc=vec3(.30,.205,.125);c=mix(c,dc*(.55+.5*fb(vec3(d.xy*3.+vec2(a4*.25,0.),a4*.1))),a5*.96);
 vec3 P=normalize(vec3(0.,.115,-1.));float pl=dot(d,P);c+=a6*vec3(.80,.90,1.)*(exp((pl-1.)*9000.)*9.+exp((pl-1.)*320.)*.30+exp((pl-1.)*40.)*.05);return c;}
float wv(vec2 p,float S){float w=a4;float h=(n3(vec3(p*vec2(.9,2.1)+vec2(w*.25,w*.55),w*.16))-.5)*1.0+(n3(vec3(p*vec2(2.3,5.1)+vec2(-w*.3,w*.9),w*.3))-.5)*.45+(n3(vec3(p*vec2(6.3,12.)+w*.5,w*.6))-.5)*.18+(n3(vec3(p*vec2(17.,31.)-w*.8,w*.9))-.5)*.07;h*=mix(.030,.46,S);vec2 c0=p-vec2(0.,-3.0);float r=length(c0*vec2(1.,1.));h+=a6*.020*sin(r*15.-w*3.4)*exp(-r*.75)*smoothstep(0.,.3,r);return h;}
void main(){vec2 uv=UV();vec3 d=normalize(cam(ro,ta,roll)*vec3(uv,foc));vec3 col;if(d.y<-.0005){float x=-ro.y/d.y;vec3 p=ro+d*x;float S=stm(normalize(vec3(p.x*1.1,0.,-abs(p.z)-1.5)));float e=.012+x*.004;float h0=wv(p.xz,S);vec2 g=vec2(wv(p.xz+vec2(e,0),S)-h0,wv(p.xz+vec2(0,e),S)-h0)/e;g*=1./(1.+x*.10);vec3 n=normalize(vec3(-g.x,1.,-g.y));vec3 r=reflect(d,n);r.y=abs(r.y)+.001;vec3 R=sky(r,.0);float fr=.03+.97*pow(1.-sat(dot(-d,n)),5.);fr=mix(fr,.9,.30);vec3 dp=mix(mix(vec3(.002,.008,.018),vec3(.022,.030,.040),a3),vec3(.008,.014,.020),S);col=R*fr+dp;
   vec3 L=normalize(vec3(.34*a1,a2,-1.));float sp=pow(sat(dot(r,L)),220.)*3.2+pow(sat(dot(r,L)),26.)*.28;col+=vec3(1.,.66,.30)*sp*(1.-S)*a3;float fo=smoothstep(.62,.86,n3(vec3(p.xz*vec2(3.,7.),a4*.5))*.6+n3(vec3(p.xz*vec2(11.,23.),a4))*.4)*S*smoothstep(.0,.16,h0);col+=vec3(.20,.23,.27)*fo*.5;
   col=mix(col,sky(normalize(vec3(d.x,.012,d.z)),0.),1.-exp(-x*.022));}
 else col=sky(d,1.);O=vec4(col,1);}`;
const DES=PRE+`
uniform sampler2D dmap;
// a0 Zeit, a1 Staub, a2 Felsen (1 stehen, 0 eingeebnet), a3 Dunkelheit, a4 Wasser, a5 Nacht
float pth(float z){return .55*sin(z*.42+.8)+.25*sin(z*.95);}
vec2 PC(){return vec2(pth(-3.2)+.05,-3.2);}
float H(vec2 p){vec3 T=texture(dmap,p/24.+vec2(.31,.47)).rgb;float d=abs(p.x-pth(p.y));float m=T.r*smoothstep(.55,1.5,d+.25*(1.-smoothstep(-9.,-13.,p.y)));m=max(m,T.r*smoothstep(-9.5,-12.5,p.y));float h=T.g*.30*smoothstep(.1,1.6,d)+T.g*.07+m*2.9*a2;if(a4>.0){vec2 q=(p-PC())*vec2(.85,1.);h=mix(h,h*.35,exp(-dot(q,q)*.45));h-=a4*.26*exp(-dot(q,q)*1.15);}return h;}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 dy=mix(vec3(.74,.43,.23),mix(vec3(.32,.34,.42),vec3(.055,.14,.33),smoothstep(.12,.8,y)),smoothstep(0.,.28,y));vec3 dk=mix(vec3(.17,.105,.060),vec3(.022,.020,.026),pow(sat(y*1.5),.6));vec3 c=mix(dy,dk,a3);float sz=sat(dot(d,sd));c+=vec3(1.,.66,.34)*(pow(sz,8.)*.25+pow(sz,90.)*.5+smoothstep(.9992,.9996,sz)*9.)*(1.-a3)*(1.-a5)*(1.-a1*.8);
 vec3 nt=mix(vec3(.060,.055,.085),vec3(.0030,.0060,.020),pow(sat(y*1.5),.55))+vec3(.34,.15,.08)*exp(-y*9.)*.5;nt+=stars(d,.915)*vec3(.9,.93,1.)*smoothstep(.03,.22,y);vec3 ax=normalize(vec3(.55,.55,.35));float mm=dot(d,ax);nt+=vec3(.060,.060,.10)*exp(-mm*mm*26.)*(n3(d*8.)*.6+n3(d*19.)*.5);c=mix(c,nt,a5);
 if(d.y>.01){vec2 q=d.xz/(d.y+.12)*1.2+vec2(a0*.12,a0*.05);float f=fb(vec3(q,a0*.06))*1.07,f2=fb(vec3(q+.12,a0*.06))*1.07;float k=smoothstep(mix(.60,.30,a3),mix(.86,.62,a3),f)*smoothstep(.01,.16,d.y)*(1.-a5);float li=sat(.5+(f-f2)*4.5);c=mix(c,mix(mix(vec3(.55,.40,.34),vec3(1.10,.80,.56),li),mix(vec3(.018,.014,.014),vec3(.15,.095,.060),li),a3),k*.85);}
 return c;}
bool hitT(vec3 o,vec3 d,out float x){x=.12;float lh=0.,lx=x;for(int i=0;i<130;i++){vec3 p=o+d*x;if(p.y>3.6&&d.y>0.)return false;float h=p.y-H(p.xz);if(h<.0012*x){x=mix(lx,x,lh/(lh-h+1e-5));return true;}lh=h;lx=x;x+=clamp(h*.34,.004*x+.003,.9);if(x>26.)return false;}return false;}
float shT(vec3 p){float r=1.,x=.05;for(int i=0;i<24;i++){vec3 q=p+sd*x;float h=q.y-H(q.xz);r=min(r,10.*h/x);x+=clamp(h*.5,.05,.7);if(r<.01||q.y>3.6)break;}return smoothstep(0.,1.,sat(r));}
vec3 shade(vec3 p,vec3 d,float x){vec2 e=vec2(.010+.0016*x,0);vec3 n=normalize(vec3(H(p.xz-e.xy)-H(p.xz+e.xy),2.*e.x,H(p.xz-e.yx)-H(p.xz+e.yx)));float st=smoothstep(.80,.52,n.y);float ba=n3(vec3(p.xz*.7,p.y*9.))*.6+n3(vec3(p.xz*1.7,p.y*27.))*.4;float gr=n3(p*13.)*.6+n3(p*37.)*.4;
 vec3 rk=mix(vec3(.30,.115,.050),vec3(.66,.36,.19),smoothstep(.28,.72,ba));rk=mix(rk,vec3(.78,.58,.40),smoothstep(.66,.80,ba)*.7);rk*=.72+.55*gr;n=normalize(n+st*vec3(n3(p*vec3(9.,30.,9.))-.5,(n3(vec3(p.xz*2.,p.y*34.))-.5)*1.3,n3(p*vec3(9.,30.,9.)+7.)-.5)*.42);
 float rp=sin((p.x*.55+p.z+.5*n3(vec3(p.xz*1.3,2.)))*62.+n3(vec3(p.xz*4.,1.))*5.)*exp(-x*.28);n=normalize(n+(1.-st)*vec3(.35,0.,1.)*rp*.10+(1.-st)*(vec3(n3(p*50.),.5,n3(p*50.+9.))-.5)*.08);vec3 sa=vec3(.66,.42,.235)*(.84+.30*gr);vec3 al=mix(sa,rk,st);if(a4>0.)al*=mix(1.,.55,a4*smoothstep(.10,-.03,p.y)*(1.-st));
 // in den Fels gehauene Oeffnungen, leer
 if(a2>.5&&st>.6){float u=abs(n.x)>abs(n.z)?p.z:p.x;float c=floor(u/.95);float fx=abs(fract(u/.95)-.5)*.95;float pk=step(.42,h1(c*7.3+floor(p.x*.8)+3.));float y0=p.y-.10;float fr=step(fx,.135)*step(0.,y0)*step(y0,.50-fx*.9);float dr=step(fx,.070)*step(0.,y0)*step(y0,.30);al=mix(al,al*1.28+.03,fr*pk*a2);al=mix(al,vec3(.018,.010,.007),dr*pk*a2);}
 float df=sat(dot(n,sd));float sh=df>0.?shT(p+n*.01):0.;float dl=(1.-a3*.93)*(1.-a5);vec3 c=al*(vec3(1.,.70,.42)*2.15*df*sh*dl*(1.-a1*.55)+mix(mix(vec3(.30,.27,.30),vec3(.105,.070,.050),a3),vec3(.050,.060,.095),a5)*(.5+.5*n.y)+vec3(.26,.13,.06)*(.5-.5*n.y)*dl);c+=al*a5*vec3(.07,.10,.16)*sat(dot(n,normalize(vec3(-.5,.6,.3))));return mix(c,sky(normalize(vec3(d.x,.04,d.z))),(1.-exp(-x*.040))*.9);}
void main(){vec2 uv=UV();vec3 d=normalize(cam(ro,ta,roll)*vec3(uv,foc));vec3 col;float x;bool h=hitT(ro,d,x);if(!h)x=26.;
 float yw=-.055;if(a4>0.&&d.y<0.){float w=(yw-ro.y)/d.y;vec3 p=ro+d*w;vec2 q=p.xz-PC();if(length(q)<2.4&&(!h||w<x)){vec2 c0=q-vec2(-.15,.1);float r=length(c0);vec2 g=c0/(r+.01)*cos(r*26.-t*3.6)*exp(-r*1.5)*.055;vec3 n=normalize(vec3(g.x+(n3(vec3(p.xz*9.,t*.5))-.5)*.030,1.,g.y+(n3(vec3(p.xz*9.+5.,t*.5))-.5)*.040));vec3 rr=reflect(d,n);rr.y=abs(rr.y)+.002;float y2;vec3 po=p+vec3(0,.004,0);vec3 R=hitT(po,rr,y2)?shade(po+rr*y2,rr,y2):sky(rr);float fr=.10+.90*pow(1.-sat(-d.y),3.5);float dep=smoothstep(0.,.14,yw-H(p.xz));col=mix(vec3(.30,.20,.12)*.5,vec3(.020,.085,.080),dep)*(1.-a3*.7)+R*fr;x=w;h=false;}else col=h?shade(ro+d*x,d,x):sky(d);}
 else col=h?shade(ro+d*x,d,x):sky(d);
 if(h&&a2<.5)col=mix(col,sky(normalize(vec3(d.x,max(d.y,.002),d.z))),smoothstep(mix(13.,7.5,a5),mix(23.,11.5,a5),x));
 // Staub in der Luft
 if(a1>.001){float m=min(x,11.),T=1.;vec3 A=vec3(0);const int S=16;float ds=m/float(S),z=ds*h2(gl_FragCoord.xy+fract(t)*57.);for(int i=0;i<S;i++){vec3 p=ro+d*z;z+=ds;vec3 w=vec3(a0*1.5,0.,a0*.55);float f=fb(p*vec3(.55,.85,.55)-w*.55)*1.07;float de=smoothstep(mix(.60,.20,a1),mix(.95,.74,a1),f*.7+.3*n3(p*2.4-w*1.6))*a1*exp(-max(p.y,0.)*mix(1.5,.16,a1))*mix(.7,1.35,a1);float al=1.-exp(-de*ds);float g_=fb(p*vec3(1.3,1.9,1.3)-w*1.25+5.)*1.07;vec3 lc=mix(vec3(.66,.38,.19)*(.55+.65*f),mix(vec3(.014,.008,.005),vec3(.185,.092,.042),smoothstep(.32,.70,f*.5+g_*.5)),a3);lc=mix(lc,vec3(.05,.045,.055),a5*.8);A+=T*al*lc;T*=1.-al;}col=col*T+A;}
 O=vec4(col,1);}`;
const MIX=PRE+`uniform sampler2D src,b1;void main(){vec2 q=gl_FragCoord.xy/res;O=vec4(mix(texture(src,q).rgb,texture(b1,q).rgb,a0),1);}`;
const s1=require('fs').readFileSync('/home/claude/stern/shaders.js','utf8');const old=new Function(s1+';return{BLUR,POST}')();
module.exports={globe:GLOBE,sun:SUN,moonS:MOON,land:LAND,gal:GAL,sea:SEA,des:DES,mixp:MIX,blur:old.BLUR,post:old.POST};
