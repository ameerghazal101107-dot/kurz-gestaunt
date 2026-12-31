import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;END=34;N=END*SR;rng=np.random.default_rng(8);t=np.arange(N)/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
sm=lambda a,b:(lambda k:k*k*(3-2*k))(np.clip((t-a)/(b-a),0,1))
clear=sm(6.8,17.3);x=np.zeros((N,2))
for c in(0,1):
    n=rng.normal(size=N)
    rain=(bp(n,900,7500)*.30+bp(rng.normal(size=N),250,900)*.18)*(1-sm(10,16.8))
    drops=np.zeros(N)
    for k in rng.integers(0,int(16.5*SR),5200):
        L=rng.integers(60,170);drops[k:k+L]+=rng.normal(size=L)*np.exp(-np.arange(L)/22)*rng.uniform(.1,.7)
    drops=bp(drops,1800,9000)*.35*(1-sm(10,16.8))
    wind=lp(bp(rng.normal(size=N),90,520),420)*(.5+.5*np.sin(2*np.pi*.11*t+c*1.1+np.sin(t*.7)))*1.0*(1-.82*clear)
    lake=bp(rng.normal(size=N),180,800)*(.5+.5*np.sin(2*np.pi*.23*t+c))*.42*clear
    x[:,c]+=(rain+drops+wind+lake)*.5
def add(at,s,g,pan=0):
    i=int(at*SR);s=s[:N-i];x[i:i+len(s),0]+=s*g*(1-max(0,pan));x[i:i+len(s),1]+=s*g*(1+min(0,pan))
def thunder(L=4.5):
    n=int(L*SR);u=np.arange(n)/SR;e=np.minimum(1,u/.12)*np.exp(-u*1.1)*(1+.7*np.sin(2*np.pi*1.7*u+1)*np.exp(-u*.5))
    return lp(rng.normal(size=n),130)*e*5+lp(rng.normal(size=n),60)*e*6
add(.35,thunder(),.42,.2);add(2.7,thunder(3.5),.26,-.3)
def chirp(f0,f1,d,vib=0):
    n=int(d*SR);u=np.arange(n)/SR;k=u/d;f=f0+(f1-f0)*k+vib*np.sin(2*np.pi*28*u);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*k)**1.4
birds=np.zeros((N,2));keep=x.copy();x=np.zeros((N,2))
tt=19.5
while tt<33:
    pan=rng.uniform(-.8,.8);b=rng.uniform(2400,4300);g=rng.uniform(.03,.09)*min(1,(tt-18.6)/3);kind=rng.integers(3)
    if kind==0:
        for j in range(rng.integers(3,7)):add(min(tt+j*.12,33.8),chirp(b*1.15,b*.88,.075),g,pan)
    elif kind==1:
        for j in range(3):add(min(tt+j*.21,33.6),chirp(b*.85,b*1.12,.15,90),g,pan)
    else:add(tt,chirp(b*.9,b*1.05,.42,170),g*.8,pan);add(min(tt+.5,33.5),chirp(b*1.1,b*.8,.2),g*.8,pan)
    tt+=rng.uniform(.28,1.0)
ir=np.stack([rng.normal(size=int(1.4*SR))*np.exp(-np.arange(int(1.4*SR))/SR*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
birds=x+.45*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1);y=keep+birds*3.6

# Naturgeraeusche: waehrend der Rezitation weit nach hinten
y=np.tanh(y*1.2);y/=np.abs(y).max()
k=sm(5.2,6.2)*(1-sm(19.0,20.4))
AN=dict(hook=.55,ref=20.6,brand=27.7);ST={}
from scipy.signal import resample_poly
kh=np.zeros(N)
for n_,a_ in AN.items():
    r_,s_=wavfile.read(f'stimme/{n_}.wav');s_=resample_poly(s_/32768,160,147);e_=np.where(np.abs(s_)>.01)[0];s_=s_[max(0,e_[0]-900):e_[-1]+4000].copy();s_[-3500:]*=np.linspace(1,0,3500);s_[:300]*=np.linspace(0,1,300)
    s_=sosfilt(butter(2,70,'high',fs=SR,output='sos'),s_);s_=s_-.30*bp(s_,5500,9500);s_*=10**(-20.5/20)/np.sqrt((s_[np.abs(s_)>.01]**2).mean());ST[n_]=(a_,s_)
    kh=np.maximum(kh,sm(a_-.4,a_)*(1-sm(a_+len(s_)/SR,a_+len(s_)/SR+.8)));print(n_,a_,round(a_+len(s_)/SR,2))
bed=y*(10**((-8-11*k-7*kh)/20))[:,None]
# Rezitation: Originalaufnahme, nur zugeschnitten und in der Lautstaerke angepasst
import subprocess
raw=subprocess.run(['ffmpeg','-v','error','-ss','42.0','-t','15.6','-i','/home/claude/rez/094.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
v=np.frombuffer(raw,'<f4').reshape(-1,2).astype(float).copy();g=int(.05*SR);v[:g]*=np.linspace(0,1,g)[:,None];g=int(1.2*SR);v[-g:]*=np.linspace(1,0,g)[:,None]
o=int(6.2*SR);mix=bed.copy();mix[o:o+len(v)]+=v*.80
ir2=np.stack([rng.normal(size=int(.9*SR))*np.exp(-np.arange(int(.9*SR))/SR*6.5) for _ in(0,1)],1);ir2=np.stack([lp(ir2[:,c],4500) for c in(0,1)],1);ir2/=np.sqrt((ir2**2).sum(0))
for a_,s_ in ST.values():
    i=int(a_*SR);d=np.pad(s_,(0,int(.9*SR)));w=np.stack([fftconvolve(d,ir2[:,c])[:len(d)] for c in(0,1)],1);L=min(len(d),N-i);mix[i:i+L]+=(d[:,None]+.16*w)[:L]
f=int(1.3*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];h=int(.03*SR);mix[:h]*=np.linspace(0,1,h)[:,None]
print('Spitze',np.abs(mix).max().round(3))
wavfile.write('a3r.wav',SR,(np.clip(mix,-1,1)*32767).astype('int16'))
