import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.ndimage import maximum_filter1d,uniform_filter1d
SR=48000;P=json.load(open('plan.json'));N=int(P['END']*SR);rng=np.random.default_rng(5)
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x);bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
fx=np.zeros((N,2));pad=np.zeros((N,2))
def add(b,t,s,g,pan=0):
    i=int(max(0,t)*SR);s=s[:max(0,N-i)]
    b[i:i+len(s),0]+=s*g*(1-max(0,pan));b[i:i+len(s),1]+=s*g*(1+min(0,pan))
for b in P['B']:
    pan=(b['x']-540)/900;r=b['r']
    n=int(.8*SR);t=np.arange(n)/SR;f=700+500*t/.8;w=np.sin(2*np.pi*np.cumsum(f)/SR)*.25+bp(rng.normal(size=n),600,2500)*.5
    add(fx,b['t']-.8,w*np.sin(np.pi*t/.8)**1.5,.05,pan)
    n=int(1.8*SR);t=np.arange(n)/SR
    boom=lp(rng.normal(size=n),170)*np.exp(-t*4.2)*4+np.sin(2*np.pi*(46*t+22*(1-np.exp(-t*14))/14))*np.exp(-t*5)*.9
    add(fx,b['t']+.06,boom*np.minimum(1,t*180),.34*r,pan)
    m=int(1.7*SR);cr=np.zeros(m)
    for k in rng.integers(int(.45*SR),m-500,int(130*r)):cr[k:k+260]+=rng.normal(size=260)*np.exp(-np.arange(260)/45)*rng.uniform(.2,1)
    add(fx,b['t'],bp(cr,2200,8500)*np.linspace(1,.1,m),.13*(2 if b['k']=='willow' else 1),pan)
hz=lambda m:440*2**((m-69)/12);tt=np.arange(N)/SR
ch=[[45,57,60,64,71],[41,57,60,65,72],[48,55,60,64,67],[43,55,59,62,69]];D=4.4;k=0
while k*D<P['END']:
    n=int((D+2.2)*SR);t=np.arange(n)/SR;env=np.minimum(1,t/1.8)*np.minimum(1,(D+2.2-t)/2.2)
    for j,m in enumerate(ch[k%4]):
        for d,pn in((-.05,-.6),(.05,.6)):
            s=np.sin(2*np.pi*hz(m+d)*t+j)+.25*np.sin(4*np.pi*hz(m+d)*t);add(pad,k*D-.4,s*env*(1+.12*np.sin(2*np.pi*.3*t+j)),.035,pn)
    for j in range(5):
        q=int(2.4*SR);u=np.arange(q)/SR;m=ch[k%4][1+(j*2)%4]+12;add(pad,k*D+.3+j*.82,(np.sin(2*np.pi*hz(m)*u)+.2*np.sin(6*np.pi*hz(m)*u)*np.exp(-u*8))*np.exp(-u*2.2)*np.minimum(1,u*120),.045,(-.5,.5)[j%2])
    k+=1
for c in(0,1):pad[:,c]+=lp(rng.normal(size=N),420)*(.5+.5*np.sin(2*np.pi*.13*tt+c))*.045
ir=np.stack([rng.normal(size=int(2.2*SR))*np.exp(-np.arange(int(2.2*SR))/SR*2.6) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=lambda x,g:x+g*np.stack([lp(fftconvolve(x[:,c],ir[:,c])[:N],3200) for c in(0,1)],1)
fx=rev(fx,.55);pad=rev(pad,.4)
v=np.zeros(N)
for i,a,_ in P['S']:
    x=wavfile.read(f'l{i}.wav')[1]/32768;q=int(a*SR);v[q:q+len(x)]+=x
env=uniform_filter1d(maximum_filter1d((np.abs(v)>.02).astype(float),int(.3*SR)),int(.2*SR))[:,None]
x=v[:,None]*.8+np.tanh(fx*1.3)*.62*(1-.5*env)+pad*1.5*(1-.35*env)
f=int(1.2*SR);x[-f:]*=np.linspace(1,0,f)[:,None];x=np.tanh(x*1.05);x*=.89/np.abs(x).max()
wavfile.write('audio.wav',SR,(x*32767).astype('int16'))
r=lambda z:round(20*np.log10(np.sqrt((z**2).mean())+1e-9),1);print('voice',r(v*.8),'fx',r(np.tanh(fx*1.3)*.62),'pad',r(pad*1.5))
