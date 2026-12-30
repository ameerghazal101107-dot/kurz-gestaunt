import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;T=json.load(open('times.json'));N=int(T['END']*SR);rng=np.random.default_rng(4);tt=np.arange(N)/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
x=np.zeros((N,2))
for c in(0,1):x[:,c]+=bp(rng.normal(size=N),120,900)*(.55+.45*np.sin(2*np.pi*.17*tt+c*.8))*.10
def add(t,s,g):
    i=int(t*SR);s=s[:N-i];x[i:i+len(s)]+=(s*g)[:,None] if s.ndim==1 else s*g
def tick(f):
    t=np.arange(int(.18*SR))/SR;return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*32)
for i in range(3):add(T['CD']+i,tick(880),.22);add(T['CD']+i+.5,tick(660),.09)
R=T['REV'];n=int(4.2*SR);t=np.arange(n)/SR
env=np.minimum(1,t/.35)*np.exp(-np.maximum(0,t-.6)*1.0)
add(R-.12,np.stack([bp(rng.normal(size=n),150,5200)*env for _ in(0,1)],1),.30)
add(R,(np.sin(2*np.pi*(42*t+30*(1-np.exp(-t*9))/9))*np.exp(-t*2.6)),.42)
v=np.zeros(N)
for i,a in((0,T['T0']),(1,R+.35)):
    w=wavfile.read(f'l{i}.wav')[1]/32768;q=int(a*SR);v[q:q+len(w)]+=w
from scipy.ndimage import maximum_filter1d,uniform_filter1d
e=uniform_filter1d(maximum_filter1d((np.abs(v)>.02).astype(float),int(.25*SR)),int(.15*SR))[:,None]
y=v[:,None]*.85+x*(1-.5*e);f=int(.6*SR);y[-f:]*=np.linspace(1,0,f)[:,None];y=np.tanh(y*1.1);y*=.89/np.abs(y).max()
wavfile.write('audio.wav',SR,(y*32767).astype('int16'))
