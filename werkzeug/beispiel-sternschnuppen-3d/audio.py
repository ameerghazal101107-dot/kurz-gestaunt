import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve,resample
SR=48000;P=json.load(open('plan.json'));V=[list(x) for x in P['v']];END=P['END'];N=int(END*SR);rng=np.random.default_rng(7);T=np.arange(N)/SR
F=lambda x,a,b=None,k='band',o=2:sosfilt(butter(o,[a,b] if k=='band' else a,k,fs=SR,output='sos'),x)
lp=lambda x,f,o=2:F(x,f,k='low',o=o);hp=lambda x,f,o=2:F(x,f,k='high',o=o)
cl=lambda x:np.clip(x,0,1);sm=lambda a,b,t=T:(lambda k:k*k*(3-2*k))(cl((t-a)/(b-a)))
hz=lambda m:440*2**((m-69)/12);nz=lambda n:rng.normal(size=n);u_=lambda L:np.arange(int(L*SR))/SR
fire,fx,mus,luft,see=[np.zeros((N,2)) for _ in range(5)]
def add(b,t,x,g=1,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];
    if x.ndim==1:b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
    else:b[i:i+len(x)]+=x*g
IR=np.stack([nz(int(2.6*SR))*np.exp(-u_(2.6)*2.6) for _ in(0,1)],1);IR[:,0]=lp(IR[:,0],5200);IR[:,1]=lp(IR[:,1],5200);IR/=np.sqrt((IR**2).sum(0))
def rev(b,g):return b+g*np.stack([fftconvolve(b[:,c],IR[:,c])[:N] for c in(0,1)],1)
def var(x,fc,q=.5):# zeitveraenderlicher Bandpass
    y=np.zeros(len(x));l=b=0.;f=2*np.sin(np.pi*np.minimum(fc,SR/6.5)/SR)
    X=x.tolist();Fc=f.tolist();out=[0.]*len(X)
    for i in range(len(X)):
        l+=Fc[i]*b;h=X[i]-l-q*b;b+=Fc[i]*h;out[i]=b
    return np.array(out)
def boom(L=1.6,f0=95,f1=34):
    t=u_(L);ph=np.cumsum(f1+(f0-f1)*np.exp(-t*9))/SR*2*np.pi;return np.tanh(np.sin(ph)*np.exp(-t*3.1)*2.2)*.8+lp(nz(len(t)),700)*np.exp(-t*13)*1.2
def whoosh(L,a,b,pk=.6,q=.55):
    t=u_(L)/L;fc=a*(b/a)**t;e=np.where(t<pk,(t/pk)**2.2,((1-t)/(1-pk))**1.6);y=var(nz(len(t)),fc,q);return y/np.abs(y).max()*e
# Feuer: Grollen, Fauchen, Knistern
def feuer(L):
    n=int(L*SR);t=np.arange(n)/SR;o=[]
    for c in(0,1):
        m=.72+.28*lp(nz(n),7)/lp(nz(n),7).std()*.5;br=lp(nz(n),110)*6.5;mid=F(nz(n),220,1500)*1.0*np.clip(m,.2,1.6);hi=F(nz(n),3000,9000)*.20*np.clip(m,.2,1.6)
        kn=np.zeros(n)
        for a in rng.integers(0,n-400,int(L*34)):k=rng.integers(60,320);kn[a:a+k]+=nz(k)*np.exp(-np.arange(k)/(k*.22))*rng.uniform(.15,1)**2
        o.append(br*.55+mid+hi+hp(kn,1200)*.9)
    return np.tanh(np.stack(o,1)*.55)
f=feuer(2.6);t=u_(2.6)[:len(f)];add(fire,0,f*(np.minimum(1,t*120)*(1-sm(2.36,2.44,t))*(1+.8*np.exp(-t*3)))[:,None],.36)
add(fx,0,boom(1.8,120,36),.62);add(fx,0,whoosh(1.1,2600,240,.10),.34)
# Umschalten: Sog, dann Stille
add(fx,2.06,whoosh(.40,300,3800,.92),.30);t=u_(.22);add(fx,2.42,np.sin(2*np.pi*(520*t-1500*t*t))*np.exp(-t*16),.22)
# Reiskorn kracht herunter
add(fx,2.50,whoosh(.37,2600,420,.88),.22);t=u_(.9)
th=np.sin(2*np.pi*np.cumsum(46+120*np.exp(-t*26))/SR)*np.exp(-t*6.5);kn=F(nz(len(t)),380,1500)*np.exp(-t*42)*2.2;add(fx,2.86,np.tanh((th*1.5+kn)*1.3),.80)
def tock(f=900,g=1):t=u_(.12);return (np.sin(2*np.pi*f*t)*np.exp(-t*55)+.5*np.sin(2*np.pi*f*2.63*t)*np.exp(-t*80)+hp(nz(len(t)),2500)*np.exp(-t*190)*.5)*np.minimum(1,t*3000)*g
for k,g in((.49,.8),(.98,.45),(1.47,.22)):add(fx,2.86+k,tock(780+200*k),.20*g,-.35)
for k,g in((.35,.5),(.70,.25)):add(fx,2.86+k,lp(tock(210),900),.7*g,.3)
def pluck(m,L=.7,d=9,br=.35):t=u_(L);f=hz(m);return (np.sin(2*np.pi*f*t)+br*np.sin(4*np.pi*f*t)*np.exp(-t*8)+br*.5*np.sin(6*np.pi*f*t)*np.exp(-t*16))*np.exp(-t*d)*np.minimum(1,t*700)
def bell(m,L=2.2,d=2.6):t=u_(L);f=hz(m);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*d*k) for r,a,k in((1,1,1),(2.0,.4,1.7),(3.01,.22,2.8),(5.4,.10,5)))*np.minimum(1,t*600)
# freches Zupfen im Studio
for k,m in enumerate([57,None,64,60,None,67,64,None,62,None]):
    if m:add(mus,3.10+k*.235,pluck(m,.6,10),.14,(-.25,.25)[k%2]);add(mus,3.10+k*.235,pluck(m-12,.6,8),.12)
add(fx,4.02,F(nz(int(.18*SR)),2600,6000)*np.sin(np.pi*u_(.18)/.18),.05);add(fx,4.32,bell(88),.10);add(fx,4.32,bell(95),.05)
# Zuenden -> Erde
add(fx,5.36,whoosh(.42,180,2600,.86),.42);add(fx,5.72,boom(1.8,110,33),.62);t=u_(1.0)
# Puls (120 bpm) ueber der Erde
B=.25;k=0;sc=[45,45,45,45,48,48,43,43]
while 5.72+k*B<11.5:
    t0=5.72+k*B;m=sc[(k//4)%8];t=u_(.24);s=np.sin(2*np.pi*hz(m-12)*t)+.5*np.sign(np.sin(2*np.pi*hz(m)*t))*np.exp(-t*20);add(mus,t0,lp(np.tanh(s)*np.exp(-t*9)*np.minimum(1,t*500),900),.20*(1 if k%2==0 else .62))
    a=[69,72,76,79,76,72,81,76][k%8]+(0 if (k//16)%2==0 else -2 if m==43 else 0);add(mus,t0,pluck(a,.5,11,.2),.050+.02*(k/23),(-.6,.6)[k%2]);add(mus,t0,hp(nz(int(.05*SR)),7000)*np.exp(-u_(.05)*90),.05,(.4,-.4)[k%2])
    if k%4==0:t=u_(.3);add(mus,t0,np.sin(2*np.pi*np.cumsum(44+110*np.exp(-t*34))/SR)*np.exp(-t*11),.34)
    k+=1
for t0,L,g,p in((6.15,1.75,.55,(.7,-.9)),(7.35,1.45,.40,(-.7,.8))):
    w=whoosh(L,2600,190,.62,.4);t=np.linspace(p[0],p[1],len(w));lo=lp(nz(len(w)),160)*5*np.interp(np.linspace(0,1,len(w)),[0,.62,1],[0,1,0])**2;w=w+lo*.45;add(fx,t0,np.stack([w*np.sqrt((1-t)/2),w*np.sqrt((1+t)/2)],1),g)
# Zaehler 0..15
for k in range(15):add(fx,9.28+(k+1)*1.62/15,tock(1150+42*k),.105+.004*k,(-.2,.2)[k%2])
t=u_(1.62);add(fx,9.28,F(nz(len(t)),500,3000)*(t/1.62)**2,.13);add(fx,9.28,np.sin(2*np.pi*np.cumsum(180*2**(t/1.62*2))/SR)*(t/1.62)**2*np.minimum(1,(1.62-t)*60),.05)
for m,g in((76,.14),(81,.11),(88,.08)):add(fx,10.9,bell(m,2.0,2.4),g)
t=u_(.5);add(fx,10.9,np.sin(2*np.pi*np.cumsum(50+90*np.exp(-t*24))/SR)*np.exp(-t*8),.42)
# Zeitlupe: tiefes Atmen, flirrende Luft
add(fx,11.30,whoosh(.30,2400,260,.8),.22);add(luft,11.58,boom(2.6,80,30),.62)
n=int(3.3*SR);t=np.arange(n)/SR;e=np.minimum(1,t*3)*(1-sm(2.75,3.25,t));d=[lp(nz(n),150)*4.2+F(nz(n),1800,5200)*.16*(1+.6*np.sin(2*np.pi*.9*t+c)) for c in(0,1)];add(luft,11.58,np.stack(d,1)*e[:,None],.15)
for m,pn in((45,-.3),(52,.3),(57,-.5),(64,.5),(71,.2)):add(luft,11.58,(np.sin(2*np.pi*hz(m)*t+m)+.35*np.sin(2*np.pi*hz(m+.07)*t))*e*(.8+.2*np.sin(2*np.pi*.5*t+m)),.055,pn)
for j in range(46):add(luft,11.75+rng.uniform(0,2.7),bell(rng.choice([88,91,93,96,100,103]),.9,6),rng.uniform(.006,.024),rng.uniform(-.9,.9))
add(fx,14.02,whoosh(.66,240,5200,.9),.26)
# See: Flaeche, Wind, Sternschnuppen-Glitzern
hit=[bell(m,3.4,1.5) for m in(57,64,69,76)];[add(see,14.62,h,g) for h,g in zip(hit,(.12,.09,.08,.05))];add(see,14.62,boom(1.6,70,36),.34)
ch=[[53,60,64,69,72],[55,62,67,71,74],[57,64,67,72,76],[52,59,64,67,71],[53,60,65,69,72]];D=1.95
for k in range(5):
    t0=14.62+k*D;L=min(D+1.1,23.86-t0+.02);
    if L<=.2:continue
    t=u_(L);e=np.minimum(1,t/.6)*np.clip((D+1.1-t)/1.1,0,1)
    for j,m in enumerate(ch[k]):
        for dt,pn in((-.06,-.7),(.06,.7)):add(see,t0,(np.sin(2*np.pi*hz(m+dt)*t+j)+.28*np.sin(4*np.pi*hz(m+dt)*t)+.10*np.sin(6*np.pi*hz(m+dt)*t))*e,.030,pn)
    for j,q in enumerate((2,4,3,5)):add(see,t0+.12+j*D/4,pluck((ch[k]+[ch[k][1]+12])[q]+12,1.6,2.8,.25),.060,(-.5,.45)[j%2])
import re,subprocess
MET=json.loads(subprocess.check_output(['node','-e',"const s=require('fs').readFileSync('film.js','utf8');const a=s.indexOf('const RAD='),b=s.indexOf('let HZ=');const r=new Function('rnd','C3','C4',s.slice(a,b)+';return MET');const rnd=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};console.log(JSON.stringify(r(rnd,14.62,23.86)))"]))
pent=[81,84,86,88,91,93,96]
for j,m in enumerate(MET):
    b=m[6]>5;L=m[1]+(.5 if b else .25);w=whoosh(L,6800,2400,.35,.35);pn=float(np.clip((m[4]-540)/600,-.9,.9));add(see,m[0],w,.115 if b else .045,pn)
    if b or j%3==0:add(see,m[0]+.05,bell(pent[j%7],2.0,2.6),.050 if b else .022,pn)
n=N;see+=np.stack([F(nz(n),180,620)*.050*(1+.5*np.sin(2*np.pi*.13*T+c)) for c in(0,1)],1)*(sm(14.5,15.6)*(1-sm(23.80,23.87)))[:,None]
# Schluss: alles still, Kruemel huepft, zuendet, Feuer schliesst an den Anfang an
C4=23.86;t=u_(.2);add(fx,C4-.04,np.sin(2*np.pi*(700*t-1900*t*t))*np.exp(-t*18),.20)
for k,g in((.449,1),(.898,.5)):add(fx,C4+k,tock(820),.24*g)
add(fx,24.62,whoosh(.42,160,3000,.75),.45);add(fx,24.94,boom(1.2,110,38),.50)
f=feuer(.95);t=np.arange(len(f))/SR;add(fire,24.86,f*(np.minimum(1,t/.12))[:,None],.36)
# Raum
luft=rev(luft,.50);sr=rev(see,.62);cut=(1-sm(23.80,23.87));see=sr*cut[:,None];fx=rev(fx,.10);mus=rev(mus,.14)*(1-sm(11.45,11.62))[:,None] if False else rev(mus,.14)
# Stimme
st=np.zeros(N)
V[0][0]=.17;V[1][0]=2.98
for i,(a,b) in enumerate(V):
    r,x=wavfile.read(f'v/l{i}.wav');x=x/32768;x=hp(x,75);x=x+.28*F(x,2600,6200)+.10*hp(x,8000)
    e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'))+1e-6;g=np.minimum(1.6,(e/.16)**-.38)*(e>.006)+(e<=.006);x=x*np.convolve(g,np.ones(480)/480,'same');x/=np.sqrt((x[np.abs(x)>.02]**2).mean());k=int(a*SR);x=x[:N-k];st[k:k+len(x)]+=x*.205
ev=np.sqrt(lp(st**2,6).clip(0))/.16;duck=1-.60*np.clip(np.maximum(ev,np.roll(ev,-int(.05*SR))),0,1)
bett=(fire*1.25+fx*1.25+mus*1.15+luft*.72+see*1.12);fl=np.clip(duck+.0,0,1)[:,None];bett=bett*fl
vs=np.stack([st,st],1);room=np.stack([fftconvolve(st,IR[:int(.5*SR),c]*np.exp(-u_(.5)*7))[:N] for c in(0,1)],1);mix=vs+room*.10+bett
mix=np.tanh(mix*1.25)/1.25;mix[-240:]*=np.linspace(1,.6,240)[:,None]
wavfile.write('roh.wav',SR,(np.clip(mix/np.abs(mix).max()*.95,-1,1)*32767).astype('int16'))
def db(x):return round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
for i,(a,b) in enumerate(V):s=slice(int(a*SR),int(b*SR));print(i,'Stimme',db(vs[s]),'Bett',db(bett[s]))
