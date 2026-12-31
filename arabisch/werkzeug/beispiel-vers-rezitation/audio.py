import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;END=27;N=END*SR;rng=np.random.default_rng(8);t=np.arange(N)/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
sm=lambda a,b:(lambda k:k*k*(3-2*k))(np.clip((t-a)/(b-a),0,1))
clear=sm(5.2,15.5);x=np.zeros((N,2))
for c in(0,1):
    n=rng.normal(size=N)
    rain=(bp(n,900,7500)*.30+bp(rng.normal(size=N),250,900)*.18)*(1-sm(8.5,15))
    drops=np.zeros(N)
    for k in rng.integers(0,int(14*SR),5200):
        L=rng.integers(60,170);drops[k:k+L]+=rng.normal(size=L)*np.exp(-np.arange(L)/22)*rng.uniform(.1,.7)
    drops=bp(drops,1800,9000)*.35*(1-sm(8.5,15))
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
tt=17.0
while tt<26:
    pan=rng.uniform(-.8,.8);b=rng.uniform(2400,4300);g=rng.uniform(.03,.09)*min(1,(tt-15.6)/3);kind=rng.integers(3)
    if kind==0:
        for j in range(rng.integers(3,7)):add(min(tt+j*.12,26.8),chirp(b*1.15,b*.88,.075),g,pan)
    elif kind==1:
        for j in range(3):add(min(tt+j*.21,26.6),chirp(b*.85,b*1.12,.15,90),g,pan)
    else:add(tt,chirp(b*.9,b*1.05,.42,170),g*.8,pan);add(min(tt+.5,26.5),chirp(b*1.1,b*.8,.2),g*.8,pan)
    tt+=rng.uniform(.28,1.0)
ir=np.stack([rng.normal(size=int(1.4*SR))*np.exp(-np.arange(int(1.4*SR))/SR*4.2) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
birds=x+.45*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1);y=keep+birds*3.6

# Naturgeraeusche: waehrend der Rezitation weit nach hinten
y=np.tanh(y*1.2);y/=np.abs(y).max()
k=sm(3.6,4.5)*(1-sm(17.2,19.2));bed=y*(10**((-8-11*k)/20))[:,None]
# Rezitation: Originalaufnahme, nur zugeschnitten und in der Lautstaerke angepasst
import subprocess
raw=subprocess.run(['ffmpeg','-v','error','-ss','42.0','-t','15.6','-i','/home/claude/rez/094.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
v=np.frombuffer(raw,'<f4').reshape(-1,2).astype(float).copy();g=int(.05*SR);v[:g]*=np.linspace(0,1,g)[:,None];g=int(1.2*SR);v[-g:]*=np.linspace(1,0,g)[:,None]
o=int(4.4*SR);mix=bed.copy();mix[o:o+len(v)]+=v*.80
f=int(1.3*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];h=int(.03*SR);mix[:h]*=np.linspace(0,1,h)[:,None]
print('Spitze',np.abs(mix).max().round(3))
wavfile.write('audio2.wav',SR,(np.clip(mix,-1,1)*32767).astype('int16'))
R=lambda z,a,b:round(20*np.log10(np.sqrt((z[int(a*SR):int(b*SR)]**2).mean())+1e-9),1)
print('Stimme',R(mix-bed,4.6,8.5),R(mix-bed,12.3,16.6),'| Natur vorher/unter Vers 5/Pause/unter Vers 6/danach',R(bed,.3,3.5),R(bed,4.6,8.5),R(bed,9.5,12),R(bed,12.3,16.6),R(bed,19.5,25))
