import numpy as np,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;SH=109/30;N=3319*1600;rng=np.random.default_rng(21);t=np.arange(N)/SR-SH # t = alte Zeitachse
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
sm=lambda a,b:(lambda k:k*k*(3-2*k))(np.clip((t-a)/(b-a),0,1));nz=lambda n=N:rng.normal(size=n)
win=lambda a,b,f=1.2:sm(a,a+f)*(1-sm(b-f,b))
P=[-3.28,4.1,9.25,14.7,21.1,26.6,34.0,39.3,45.75,52.3,58.9,65.9,71.85,78.1,86.5,100.1]
Q=[(1.16,7.44),(10.32,14.26),(16.74,21.0),(23.44,28.64),(31.26,35.58),(38.32,44.52),(47.1,51.2),(53.78,59.08),(61.96,67.34),(70.14,75.58),(78.2,83.84),(86.3,91.1),(93.74,98.8),(101.32,108.58),(110.84,123.28),(125.42,130.0)]
x=np.zeros((N,2));slow=lambda f,c:.5+.5*np.sin(2*np.pi*f*t+c)
for c in(0,1):
    br=lambda fc:np.clip(1+.35*lp(nz(),fc)/lp(nz(),fc).std(),.25,1.9)
    sonne=(lp(nz(),110)*4.4+bp(nz(),140,900)*.8*br(6))*((1-sm(6.8,9.6))*(.5+.9*np.exp(-np.clip(t+SH,0,None)*3.0)))*.55
    luft=lp(bp(nz(),70,420),300)*(.55+.45*slow(.07,c))*.75*win(8.5,40,2)
    wind=bp(nz(),180,760)*(.4+.6*slow(.12,c*1.3))*.42*win(13.6,27.4)
    bach=bp(nz(),500,2600)*br(5)*.13*win(13.6,27.4)
    # Meer: Wellen, die kommen und gehen
    we=np.clip(np.sin(2*np.pi*.135*t+c*.5+1.1),0,1)**2*.8+np.clip(np.sin(2*np.pi*.098*t+c*.9+3.),0,1)**2*.6+.16
    meer=(bp(nz(),220,1400)*.34+bp(nz(),1400,5200)*.10)*we*win(38.8,65.8,2)
    sturm=(bp(nz(),90,520)*.9*br(1.2)+lp(nz(),90)*3.0)*(win(58.6,66.8,2.5)*.35+win(86.0,97.6,3.5)*.85)
    wued=bp(nz(),240,950)*(.35+.65*slow(.15,c*1.1))*.30*win(65.0,78.4,2)+bp(nz(),900,3800)*.05*br(3)*win(70,98,3)
    still=lp(bp(nz(),80,380),300)*.55*win(96,108.6,2)
    x[:,c]=sonne+luft+wind+bach+meer+sturm+wued+still
def add(b,at,s,g,pan=0):
    i=int((at+SH)*SR);s=s[:max(0,N-i)];b[i:i+len(s),0]+=s*g*(1-max(0,pan));b[i:i+len(s),1]+=s*g*(1+min(0,pan))
def chirp(f0,f1,d,vib=0):
    n=int(d*SR);u=np.arange(n)/SR;k=u/d;f=f0+(f1-f0)*k+vib*np.sin(2*np.pi*28*u);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*k)**1.4
B=np.zeros((N,2));a=15.0
while a<21:
    pan=rng.uniform(-.8,.8);b=rng.uniform(2400,4200);g=rng.uniform(.03,.07)*min(1,(a-14.4)/1.5)*min(1,max(0,(21.6-a)/1.8));k=rng.integers(3)
    if k==0:[add(B,a+j*.12,chirp(b*1.15,b*.88,.075),g,pan) for j in range(rng.integers(3,6))]
    elif k==1:[add(B,a+j*.21,chirp(b*.85,b*1.12,.15,90),g,pan) for j in range(3)]
    else:add(B,a,chirp(b*.9,b*1.05,.42,170),g*.8,pan)
    a+=rng.uniform(.3,1.0)
for lo,hi,gg in((21.3,27.2,1),(98.5,106.6,.75)):
    for pan,f0,per in((-.6,4300,.92),(.55,4750,1.17),(.1,3900,1.43)):
        a=lo
        while a<hi:
            for j in range(4):
                n=int(.028*SR);u=np.arange(n)/SR;add(B,a+j*.045,np.sin(2*np.pi*f0*u)*np.sin(np.pi*u/.028),.026*gg*float(np.interp(a,[lo,lo+1.8,hi-1.3,hi],[0,1,1,0])),pan)
            a+=per*rng.uniform(.9,1.1)
# Wassertropfen in der Felsschlucht (Vers 13)
a=78.0
while a<85.8:
    f=rng.uniform(620,1250);n=int(.16*SR);u=np.arange(n)/SR;add(B,a,np.sin(2*np.pi*(f*u+f*1.1*u*u))*np.exp(-u*30)*np.minimum(1,u*900),rng.uniform(.05,.11),rng.uniform(-.6,.6));a+=rng.uniform(.35,1.1)
ir=np.stack([nz(int(1.8*SR))*np.exp(-np.arange(int(1.8*SR))/SR*3.4) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
B=B+.6*np.stack([fftconvolve(B[:,c],ir[:,c])[:N] for c in(0,1)],1)
y=x+B*2.4
# Rezitation: Original, nur Pausen gekuerzt
rez=np.zeros((N,2));kr=np.zeros(N)
for p,(a,b) in zip(P,Q):
    pre=.16;post=.95;raw=subprocess.run(['ffmpeg','-v','error','-ss',str(a-pre),'-t',str(b-a+pre+post),'-i','/home/claude/rez/neu/091.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    v=np.frombuffer(raw,'<f4').reshape(-1,2).astype(float).copy();g=int(.10*SR);v[:g]*=np.linspace(0,1,g)[:,None];g=int(.80*SR);v[-g:]*=(np.cos(np.linspace(0,np.pi,g))*.5+.5)[:,None];i=int(round((p-pre+SH)*SR));rez[i:i+len(v)]+=v;kr=np.maximum(kr,sm(p-.5,p)*(1-sm(p+b-a+.3,p+b-a+.95)))
rez*=10**(-17.0/20)/np.sqrt((rez[np.abs(rez).max(1)>.01]**2).mean())
# Natur: gleichmaessig leise, unter der Rezitation noch leiser
e=np.sqrt(np.maximum(lp((y**2).mean(1),.8),1e-9));soll=-37-4*kr;gain=10**(soll/20)/np.maximum(e,1e-4);gain=np.minimum(gain,10**(10/20)*np.median(gain));gain=np.maximum(lp(gain,1.0),0)
st=np.exp(-np.clip(t+SH,0,None)*4.0);bed=y*(gain*(1+st*3.2))[:,None]
mix=bed+rez;f=int(.6*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];h=int(.008*SR);mix[:h]*=np.linspace(0,1,h)[:,None]
db=lambda z:round(float(20*np.log10(np.sqrt((z**2).mean())+1e-9)),1)
for k,(p,(a,b)) in enumerate(zip(P,Q)):s=slice(int((p+SH)*SR),int((p+SH+b-a)*SR));print(k,round(p+SH,2),'Rez',db(rez[s]),'Natur',db(bed[s]))
print('Start',db(mix[:int(.3*SR)]),'Spitze',np.abs(mix).max().round(3));wavfile.write('roh3.wav',SR,(np.clip(mix,-1,1)*32767).astype('int16'))
