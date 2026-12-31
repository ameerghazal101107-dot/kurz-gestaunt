import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.ndimage import maximum_filter1d,uniform_filter1d
SR=48000;P=json.load(open('plan.json'));END=P['END'];N=int(END*SR);rng=np.random.default_rng(4);T=np.arange(N)/SR
s=[a for _,a,_ in P['S']];e=[b for _,_,b in P['S']]
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x);bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
sm=lambda a,b:(lambda k:k*k*(3-2*k))(np.clip((T-a)/(b-a),0,1))
def add(b,t,x,g,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
hz=lambda m:440*2**((m-69)/12)
def bell(f,L=3.2,br=1):
    n=int(L*SR);u=np.arange(n)/SR;y=np.zeros(n)
    for r,a,d in((.5,.5,1.0),(1,1,1.3),(1.19,.55,1.7),(1.5,.4,2.1),(2,.6*br,2.4),(2.74,.3*br,3.6),(3.76,.18*br,5),(5.1,.1*br,7)):y+=a*np.sin(2*np.pi*f*r*u+r)*np.exp(-u*d)
    return y*np.minimum(1,u*400)
def ting(f,L=1.6,d=3.2):
    n=int(L*SR);u=np.arange(n)/SR;return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*f*2.76*u)*np.exp(-u*7))*np.exp(-u*d)*np.minimum(1,u*300)
# Dorf: Glocke, Wind, ferne Strasse; wird vom Schnee geschluckt
dorf=np.zeros((N,2));hp=np.pi/4.4
k=0
while k*hp<4.6:add(dorf,k*hp+.05,bell(392 if k%2==0 else 349,3.0),.17*np.exp(-k*hp*.42),(-.25,.25)[k%2]);k+=1
for c in(0,1):dorf[:,c]+=(lp(rng.normal(size=N),240)*1.0+bp(rng.normal(size=N),250,900)*.14*(1+.5*np.sin(2*np.pi*.17*T+c)))*.20*(1-sm(1.2,4.6))
hell=dorf;dumpf=np.stack([lp(lp(dorf[:,c],420),420) for c in(0,1)],1);q=sm(.9,4.4)[:,None];dorf=(hell*(1-q)+dumpf*q*.8)*(1-sm(4.0,5.4))[:,None]
fx=np.zeros((N,2))
def crunch(g=1):
    n=int(.17*SR);u=np.arange(n)/SR;x=np.zeros(n)
    for a in rng.integers(0,int(.10*SR),38):L=rng.integers(40,160);x[a:a+L]+=rng.normal(size=L)*np.exp(-np.arange(L)/(L*.3))*rng.uniform(.2,1)
    return bp(x,900,6000)*np.minimum(1,u*200)*np.exp(-u*9)
for j in range(11):add(fx,.12+j*.436,crunch(),.10*(1-j*.05),-.35+j*.07)
# Eintauchen in den Schnee
n=int(1.1*SR);u=np.arange(n)/SR;w=bp(rng.normal(size=n),300,2600)*np.sin(np.pi*u/1.1)**2;add(fx,s[1]-.75,w,.12)
# Hohlraeume: leise Glastoene
for j in range(7):add(fx,s[2]+.38+j*.22,ting(hz([76,79,83,86,88,91,95][j])),.042,(-.5,.4,-.2,.5,0,-.4,.3)[j])
# Schall im Schnee: weiche dumpfe Schlaege, dann kleine Toene, die verschwinden
I0=s[6]+.5;t=s[3]-.1
while t<I0+.3:
    n=int(.5*SR);u=np.arange(n)/SR;add(fx,t,np.sin(2*np.pi*(120*u-40*u*u))*np.exp(-u*11)*np.minimum(1,u*90),.12)
    for j in range(4):add(fx,t+.12+j*.12+rng.uniform(0,.06),ting(hz(rng.choice([72,76,79,81,84])),.7,6.5+j*1.5),.030*(1-j*.2),rng.uniform(-.7,.7))
    t+=.5
# Eis: klare Toene kommen zurueck
t=s[6]+2.0;j=0
while t<s[8]-1.2:
    for d,g in((0,.055),(.24,.040),(.48,.026)):add(fx,t+d,ting(hz([88,91,86,93][j%4]),1.6,3.4),g,(.5,-.5,.2)[int(d/.24)])
    t+=1.0;j+=1
n=int(1.6*SR);u=np.arange(n)/SR;x=np.zeros(n)
for a in np.sort(rng.integers(0,int(1.1*SR),70)):L=rng.integers(30,220);x[a:a+L]+=rng.normal(size=L)*np.exp(-np.arange(L)/40)*rng.uniform(.1,1)
add(fx,I0,bp(x,2500,9000),.10)
# Musik
pad=np.zeros((N,2));ch=[[45,57,60,64,71],[41,57,60,65,72],[48,55,60,64,67],[43,55,59,62,69]];D=4.4;k=0
while k*D<END:
    n=int((D+2.2)*SR);u=np.arange(n)/SR;env=np.minimum(1,u/1.8)*np.minimum(1,(D+2.2-u)/2.2)
    for j,m in enumerate(ch[k%4]):
        for d,pn in((-.05,-.6),(.05,.6)):add(pad,k*D-.4,(np.sin(2*np.pi*hz(m+d)*u+j)+.22*np.sin(4*np.pi*hz(m+d)*u))*env*(1+.12*np.sin(2*np.pi*.3*u+j)),.033,pn)
    for j in range(5):
        q2=int(2.4*SR);v=np.arange(q2)/SR;m=ch[k%4][1+(j*2)%4]+12;add(pad,k*D+.3+j*.82,(np.sin(2*np.pi*hz(m)*v)+.2*np.sin(6*np.pi*hz(m)*v)*np.exp(-v*8))*np.exp(-v*2.2)*np.minimum(1,v*120),.040,(-.5,.5)[j%2])
    k+=1
still=sm(e[8]+.1,e[9]+.35)*(1-sm(s[10]+.5,s[10]+1.7));pad*=(sm(1.5,5)*(1-.985*still))[:,None]
# Stille: nur ganz feines Rieseln
r=np.zeros((N,2))
for a in rng.integers(int(e[9]*SR),int((s[10]+.2)*SR),420):L=60;pn=rng.uniform(-.8,.8);z=rng.normal(size=L)*np.exp(-np.arange(L)/12)*rng.uniform(.1,.6);r[a:a+L,0]+=z*(1-max(0,pn));r[a:a+L,1]+=z*(1+min(0,pn))
fx+=np.stack([bp(r[:,c],4500,12000) for c in(0,1)],1)*.05
for j,m in enumerate((72,76,79,84)):add(fx,s[10]+1.25+j*.15,ting(hz(m),2.6,1.8),.055,(-.4,.4,-.2,.2)[j])
add(fx,s[10]+1.95,bell(392,2.6,.6),.05)
ir=np.stack([rng.normal(size=int(2.2*SR))*np.exp(-np.arange(int(2.2*SR))/SR*2.7) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=lambda x,g:x+g*np.stack([lp(fftconvolve(x[:,c],ir[:,c])[:N],3600) for c in(0,1)],1)
fx=rev(fx,.45);pad=rev(pad,.4);dorf=rev(dorf,.18)
v=np.zeros(N)
for i,a,_ in P['S']:
    x=wavfile.read(f'l{i}.wav')[1]/32768;x=x*(.185 if i in(8,10) else .165)/np.sqrt((x[np.abs(x)>.02]**2).mean());q3=int(a*SR);v[q3:q3+len(x)]+=x
env=uniform_filter1d(maximum_filter1d((np.abs(v)>.02).astype(float),int(.3*SR)),int(.2*SR))[:,None]
mix=v[:,None]+dorf*.85*(1-.55*env)+fx*(1-.6*env)+pad*.95*(1-.6*env)
f=int(1.2*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];mix/=np.abs(mix).max()/.9
wavfile.write('roh.wav',SR,(mix*32767).astype('int16'))
