import numpy as np,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;END=48.9;N=int(END*SR);rng=np.random.default_rng(11);t=np.arange(N)/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
sm=lambda a,b:(lambda k:k*k*(3-2*k))(np.clip((t-a)/(b-a),0,1));nz=lambda n=N:rng.normal(size=n)
V=[[4.1,8.04],[9.25,13.51],[14.7,19.9],[21.1,25.42],[26.6,32.8],[34.0,38.1]];Q=[(10.32,14.26),(16.74,21.0),(23.44,28.64),(31.26,35.58),(38.32,44.52),(47.1,51.2)]
# --- leise Natur, keine Musik
x=np.zeros((N,2));tag=sm(14.0,15.6)*(1-sm(20.2,22.0));nacht=sm(21.0,22.6)*(1-sm(26.0,27.3));tal=sm(13.6,14.8)*(1-sm(26.0,27.4))
for c in(0,1):
    luft=lp(bp(nz(),70,420),300)*(.55+.45*np.sin(2*np.pi*.07*t+c))*1.3
    SH=109/30;h_=np.clip(t-SH,0,None);fl_=1+.35*lp(nz(),6)/lp(nz(),6).std()*.6;auf=(lp(nz(),120)*5.2+bp(nz(),140,900)*.95*np.clip(fl_,.3,1.8)+bp(nz(),1500,5200)*.10*np.clip(fl_,.3,1.8))*(t>=SH)*np.minimum(1,h_*25)*(.45+1.0*np.exp(-h_*3.0))*(1-sm(5.2,8.4))*1.25
    sonne=lp(nz(),85)*4.2*sm(4,5.5)*(1-sm(8,9.6))*.45
    wind=bp(nz(),180,760)*(.5+.5*np.sin(2*np.pi*.12*t+c*1.3+np.sin(t*.6)))*.42*tal
    bach=bp(nz(),500,2600)*(.7+.3*lp(nz(),5)/lp(nz(),5).std()*.4)*.13*tal
    x[:,c]=luft*.55+auf+sonne+wind+bach
def add(b,at,s,g,pan=0):
    i=int(at*SR);s=s[:max(0,N-i)];b[i:i+len(s),0]+=s*g*(1-max(0,pan));b[i:i+len(s),1]+=s*g*(1+min(0,pan))
def chirp(f0,f1,d,vib=0):
    n=int(d*SR);u=np.arange(n)/SR;k=u/d;f=f0+(f1-f0)*k+vib*np.sin(2*np.pi*28*u);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*k)**1.4
B=np.zeros((N,2));a=14.9
while a<21:
    pan=rng.uniform(-.8,.8);b=rng.uniform(2400,4200);g=rng.uniform(.03,.08)*min(1,(a-14.4)/1.5)*min(1,max(0,(21.6-a)/1.8));kind=rng.integers(3)
    if kind==0:
        for j in range(rng.integers(3,6)):add(B,a+j*.12,chirp(b*1.15,b*.88,.075),g,pan)
    elif kind==1:
        for j in range(3):add(B,a+j*.21,chirp(b*.85,b*1.12,.15,90),g,pan)
    else:add(B,a,chirp(b*.9,b*1.05,.42,170),g*.8,pan)
    a+=rng.uniform(.3,1.0)
for pan,f0,per in((-.6,4300,.92),(.55,4750,1.17),(.1,3900,1.43)):# Grillen
    a=21.3
    while a<27:
        for j in range(4):
            n=int(.028*SR);u=np.arange(n)/SR;add(B,a+j*.045,np.sin(2*np.pi*f0*u)*np.sin(np.pi*u/.028),.030*float(np.interp(a,[21.3,23,26,27.2],[0,1,1,0])),pan)
        a+=per*rng.uniform(.9,1.1)
ir=np.stack([nz(int(1.4*SR))*np.exp(-np.arange(int(1.4*SR))/SR*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
B=B+.5*np.stack([fftconvolve(B[:,c],ir[:,c])[:N] for c in(0,1)],1)
y=np.tanh((x+B*2.6)*1.0);y/=np.sqrt((y**2).mean())
# --- Stimme
ir2=np.stack([lp(nz(int(1.1*SR))*np.exp(-np.arange(int(1.1*SR))/SR*5.2),4200) for _ in(0,1)],1);ir2/=np.sqrt((ir2**2).sum(0))
st=np.zeros((N,2));kh=np.zeros(N)
for n_,a_ in (('e1',38.85),('e2',41.85),('e3',43.25),('e4',45.6)):
    r,s=wavfile.read(f'stimme/{n_}.wav');s=resample_poly(s/32768,160,147);e=np.where(np.abs(s)>.01)[0];s=s[max(0,e[0]-900):e[-1]+4000].copy();s[-3500:]*=np.linspace(1,0,3500);s[:300]*=np.linspace(0,1,300)
    s=sosfilt(butter(2,70,'high',fs=SR,output='sos'),s);s=s-.30*bp(s,5500,9500);s*=10**(-19.0/20)/np.sqrt((s[np.abs(s)>.01]**2).mean())
    d=np.pad(s,(0,int(1.1*SR)));w=np.stack([fftconvolve(d,ir2[:,c])[:len(d)] for c in(0,1)],1);i=int(a_*SR);L=min(len(d),N-i);st[i:i+L]+=(d[:,None]+.24*w)[:L];kh=np.maximum(kh,sm(a_-.3,a_)*(1-sm(a_+len(s)/SR,a_+len(s)/SR+.7)));print(n_,a_,round(a_+len(s)/SR,2))
# --- Rezitation: Originalaufnahme, nur Pausen zwischen den Versen gekuerzt
rez=np.zeros((N,2));kr=np.zeros(N)
for (p,q),(a,b) in zip(V,Q):
    pre,post=.16,.98;raw=subprocess.run(['ffmpeg','-v','error','-ss',str(a-pre),'-t',str(b-a+pre+post),'-i','/home/claude/rez/neu/091.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    v=np.frombuffer(raw,'<f4').reshape(-1,2).astype(float).copy();g=int(.10*SR);v[:g]*=np.linspace(0,1,g)[:,None];g=int(.85*SR);v[-g:]*=(np.cos(np.linspace(0,np.pi,g))*.5+.5)[:,None];i=int((p-pre)*SR);rez[i:i+len(v)]+=v;kr=np.maximum(kr,sm(p-.5,p)*(1-sm(q+.3,q+1.0)))
lv=np.sqrt((rez[np.abs(rez).max(1)>.01]**2).mean());rez*=10**(-17.0/20)/lv
bed=y*(10**((-30-6*np.maximum(kr,kh)+12*(t>=109/30)*(1-sm(3.72,4.4))-15*(t>=109/30)*(1-sm(6.8,8.6)))/20))[:,None]
mix=bed+st+rez;f=int(.35*SR);mix[-f:]*=np.linspace(1,.25,f)[:,None];c0=int(round(109/30*SR));mix=mix[c0:];mix[:int(.006*SR)]*=np.linspace(0,1,int(.006*SR))[:,None]
print('Spitze',np.abs(mix).max().round(3));wavfile.write('roh.wav',SR,(np.clip(mix,-1,1)*32767).astype('int16'));np.save('rez.npy',rez.astype('float32'))
db=lambda z:round(20*np.log10(np.sqrt((z**2).mean())+1e-9),1)
for p,q in V:s=slice(int(p*SR),int(q*SR));print(p,'Rezitation',db(rez[s]),'Natur',db(bed[s]))
print('Anfang Rauschen',db(bed[c0:c0+int(.12*SR)]),db(bed[c0+int(.3*SR):c0+int(2.6*SR)]),'Stimme',db(st[c0+int(.2*SR):c0+int(2.6*SR)]))
