import numpy as np, json
from scipy.io import wavfile
SR=48000;pl=json.load(open('plan.json'));D,O=zip(*pl['P']);END=O[-1];N=int(END*SR);a=np.zeros(N);W=lambda t:float(np.interp(t,D,O));d=json.load(open('clinks.json'));rng=np.random.default_rng(3)
def add(t,s,g=1):
    i=int(t*SR);e=min(N,i+len(s));a[i:e]+=g*s[:e-i]
def clink(f,L=.9):
    t=np.arange(int(L*SR))/SR
    s=sum(g*np.sin(2*np.pi*f*r*t+i)*np.exp(-t*k) for i,(r,g,k) in enumerate([(1,1,6),(2.32,.6,9),(4.25,.35,15),(6.63,.2,25)]))
    s[:200]+=rng.normal(size=200)*np.linspace(.6,0,200);return s*.5
def pluck(f,L=.5):
    t=np.arange(int(L*SR))/SR;return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*np.exp(-t*7)*np.minimum(1,t*300)
def kick():
    t=np.arange(int(.22*SR))/SR;return np.sin(2*np.pi*(48*t+60*(1-np.exp(-t*30))/30))*np.exp(-t*16)
hz=lambda m:440*2**((m-69)/12)
for t in(.4,1.45):add(W(t),clink(1500,1.6),.6);add(W(t),clink(1890,1.6),.4)
# leiser Groove, 120 bpm
prog=[45,41,48,43];b=0;t=0
while t<END-.6:
    root=prog[int(t//2)%4]
    if True:
        add(t,kick(),.33)
        for k,iv in enumerate([12,19,24,19] if int(t*2)%2==0 else [15 if root==45 else 16,19,24,28]):add(t+k*.125,pluck(hz(root+iv+12)),.05)
        if int(t*2)%2==0:add(t,pluck(hz(root),.9),.2)
    t+=.5
for i in range(10):add(W(2.8+i*.09),pluck(hz(72+[0,2,4,7,9][i%5]+12*(i//5)),.3),.18)
for i in range(3):add(W(6.6+i),pluck(hz(76),.25),.4)
add(W(9.6),pluck(hz(83),.5),.4)
sc=[0,2,4,7,9]
for n,k in enumerate(d['clinks']):add(W(k['t']),clink(hz(79+sc[n%5]+12*((n//5)%3)),.7),.26 if n<17 else .17)
for m in(69,73,76,81,88):add(W(d['DONE']),clink(hz(m),2),.22)
for tt in(20.6,21.3):add(W(tt),pluck(hz(81),.4),.25)
for i in range(10):add(W(24.2+i*.07),pluck(hz(74+[0,2,4,7,9][i%5]+12*(i//5)),.3),.15)
add(W(26.6),clink(1500,.9),.5)
voice=np.zeros(N)
for i,at in pl['S']:
    v=wavfile.read(f'../stimme/l{i}.wav')[1]/32768;q=int(at*SR);v=v[:N-q];voice[q:q+len(v)]+=v
from scipy.ndimage import maximum_filter1d,uniform_filter1d
env=uniform_filter1d(maximum_filter1d((np.abs(voice)>.02).astype(float),int(.25*SR)),int(.12*SR))
f=int(.5*SR);a[-f:]*=np.linspace(1,0,f);a=np.tanh(a*1.2);a*=.8/np.abs(a).max()
x=voice*.85+a*(1-.72*env)*.75;x=np.tanh(x);x*=.89/np.abs(x).max()
wavfile.write('audio.wav',SR,(np.stack([x,x],1)*32767).astype('int16'))
