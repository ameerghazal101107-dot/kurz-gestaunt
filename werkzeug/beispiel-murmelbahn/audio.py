# Ton der Murmelbahn: jedes Geraeusch sitzt auf einem Ereignis der Physik-Simulation
import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve,sosfiltfilt
SR=48000;P=json.load(open('plan.json'));END=P['END'];N=int(END*SR);rng=np.random.default_rng(5);M=P['M'];T=np.arange(N)/SR
F=lambda x,a,b=None,k='band',o=2:sosfilt(butter(o,[a,b] if k=='band' else a,k,fs=SR,output='sos'),x,axis=0)
lp=lambda x,f,o=2:F(x,f,k='low',o=o);hp=lambda x,f,o=2:F(x,f,k='high',o=o)
hz=lambda m:440*2**((m-69)/12);u_=lambda L:np.arange(int(L*SR))/SR;nz=lambda n:rng.normal(size=int(n));cl=lambda x:np.clip(x,0,1)
sm=lambda a,b,t=T:(lambda k:k*k*(3-2*k))(cl((t-a)/(b-a)))
fx,roll,mus,uhr=[np.zeros((N,2)) for _ in range(4)]
def add(b,t,x,g=1,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)]
    if not len(x):return
    l,r=np.cos((pan+1)*np.pi/4)*1.25,np.sin((pan+1)*np.pi/4)*1.25
    b[i:i+len(x),0]+=x*g*l;b[i:i+len(x),1]+=x*g*r
IR=np.stack([nz(1.6*SR)*np.exp(-u_(1.6)*4.2) for _ in(0,1)],1);IR=lp(IR,4200);IR/=np.sqrt((IR**2).sum(0))
rev=lambda b,g:b+g*np.stack([fftconvolve(b[:,c],IR[:,c])[:N] for c in(0,1)],1)
# --- Klaenge, alle weich: kurze Anstiege, wenig Hoehen
def holz(f,d=34,L=.30,weich=4200):
    t=u_(L);x=np.sin(2*np.pi*f*t)*np.exp(-t*d)+.42*np.sin(2*np.pi*f*2.76*t+.3)*np.exp(-t*d*1.9)+.16*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*d*3.4)+.24*lp(nz(len(t)),2800)*np.exp(-t*170)
    return lp(x*np.minimum(1,t*900),weich)
def glas(m,L=1.8,d=3.2):
    t=u_(L);f=hz(m);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*d*k) for r,a,k in((1,1,1),(2.0,.32,1.8),(3.0,.12,3),(4.2,.05,5)))*np.minimum(1,t*350)
def marimba(m,L=.9,d=7):
    t=u_(L);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*d)+.22*np.sin(2*np.pi*f*4*t)*np.exp(-t*d*3.2)+.05*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*d*6))*np.minimum(1,t*500)
def whoosh(L,a,b,pk=.55):
    n=int(L*SR);t=np.linspace(0,1,n);x=nz(n);o=np.zeros(n);B=8
    for k in range(B): # ueberblendete Baender = weicher Filterlauf
        fc=a*(b/a)**((k+.5)/B);o+=F(x,fc*.7,min(fc*1.4,16000))*np.exp(-((t*B-k-.5)/1.1)**2)
    e=np.where(t<pk,(t/pk)**2,((1-t)/(1-pk))**1.7);o*=e;return o/np.abs(o).max()
# --- Ereignisse in Videozeit umrechnen
S=P['sims'];LV=P['LV'];rolle=np.zeros(N);
def segs(k):
    q=P['SEG'][k];return [(s,(q[i+1]['t0'] if i+1<len(q) else END)) for i,s in enumerate(q)]
ton={'wippe':430,'rampe':330,'pfosten':285,'zulauf':300}
penta=[60,62,64,67,69,72,74,76,79]
zahl=0
for k in range(3):
    for s,e in segs(k):
        if s['rate']<=0:continue
        sim=S[s['sim']];lang=s['rate']/LV[k]['tempo'];last={}
        nb=len(sim['B']);hook=s['sim']==3
        for ev in sim['ev']:
            t=s['t0']+(ev['t']-s['s0'])/s['rate']
            if ev['t']<s['s0'] or t>=e or (hook and t>2.6):continue
            v=min(1,ev['v']/5.5);pan=float(np.clip(ev['x']/5,-.7,.7));kk=ev['k'];klein={0:1,1:1.12,2:1.26}[k]
            if kk in ton:
                key=(ev['b'],kk)
                if t-last.get(key,-9)<.05:continue
                last[key]=t;f=ton[kk]*klein*rng.uniform(.97,1.03);add(fx,t,holz(f),(.10+.30*v**.9),pan);zahl+=1
            elif kk=='kipp':
                add(fx,t-.10*0,holz(560*klein,48,.2,2600),.13,pan);add(fx,t+.075,holz(415*klein,40,.25,2400),.17,pan)
            elif kk=='becher':
                key=(ev['b'],kk)
                if t-last.get(key,-9)<.06:continue
                last[key]=t;add(fx,t,holz(240*klein,20,.35,1700),.10+.22*v,pan)
            elif kk=='klick':add(fx,t,holz(900,60,.15,3000),.10*v+.03,pan)
            elif kk=='imbecher':
                letzt=ev['b']==nb-1 and not hook and s['sim']<3
                if not letzt and s['sim']<3:add(fx,t+.10,glas(72+[0,4,7][ev['b']%3],1.5,3.6),.085,pan)
            elif kk=='start' and s['sim']<3:add(fx,t-.02,holz(620,55,.2,2600),.15,-.1)
        # Rollen: nur bei Kontakt (Beschleunigung weicht vom freien Fall ab), Lautstaerke folgt dem Tempo
        fr=np.array([[b[:2] for b in f['b']] for f in sim['fr']]);L=min(len(fr)-1,int((s['s0']+(e-s['t0'])*s['rate'])*120)) ;a=int(s['s0']*120)
        for j in range(nb):
            x=fr[a:L,j];
            if len(x)<12:continue
            vel=np.gradient(x,axis=0)*120;acc=np.gradient(vel[:,1])*120;sp=np.hypot(*vel.T);kon=np.abs(acc+10.5)>1.6;kon=np.convolve(kon,np.ones(5)/5,'same');am=np.clip(sp/3.2,0,1)**1.2*kon;am[sp<.05]=0
            tt=s['t0']+np.arange(len(am))/120/s['rate'];i0,i1=int(tt[0]*SR),min(N,int(min(tt[-1],2.6 if hook else 1e9)*SR))
            if i1<=i0:continue
            am=np.interp(np.arange(i0,i1)/SR,tt,am);am=lp(am,18);dreh=np.interp(np.arange(i0,i1)/SR,tt,np.cumsum(sp)/120/LV[k]['r']);n=i1-i0
            g=F(nz(n),240,800)*.9+F(nz(n),800,2000)*.30;g*=.75+.25*np.sin(dreh*2);g*=np.clip(am,0,1);p=np.interp(np.arange(i0,i1)/SR,tt,np.clip(x[:,0]/5,-.7,.7));roll[i0:i1,0]+=g*np.sqrt((1-p)/2)*1.3;roll[i0:i1,1]+=g*np.sqrt((1+p)/2)*1.3
print('Aufpraller',zahl)
# --- Fahrten
add(fx,2.9,whoosh(1.5,260,1500,.6),.16)
for t in(M['T'][1]-.1,M['T'][2]-.1):add(fx,t,whoosh(1.25,1400,260,.5),.15)
zA=[v['t'] for v in P['V'] if v['k']=='d1'][0]
for j in range(3):add(fx,zA+.27+j*.28,marimba(76+[0,3,7][j],1.0,5),.13,.3)
add(fx,M['tief']-.25,whoosh(1.5,900,180,.5),.13);add(fx,M['tief']+.9,holz(80,4,1.2,400),.30)
add(fx,M['out']-.2,whoosh(1.9,300,1300,.5),.11);add(fx,M['demo'][1],whoosh(1.1,300,900,.5),.08)
# Kippen in der Erklaerung deutlich hoerbar
# --- Aufloesung
for k,r in enumerate(M['rev']):
    pan=float(np.clip(S[k]['G']['cups'][S[k]['B'][-1]['cup']]['x']/5,-.6,.6));base=[0,2,4][k]
    for j,m in enumerate((72,76,79,84)):add(fx,r-.05+j*.075,glas(m+base,2.4,2.0),(.12,.11,.10,.12)[j],(-.3,.1,.3,0)[j])
    add(fx,r-.05,holz(95,7,.7,500),.38);add(fx,r+.35,glas(91+base,1.6,3),.03,.4)
    n=int(1.1*SR);t=np.arange(n)/SR;add(fx,r+.35,sum(glas(m+base,.5,9)[:0].sum() for m in(0,))+F(nz(n),2500,6000)*np.sin(np.pi*t/1.1)**2,.012)
# --- Stopp-Zeit: ruhige, weiche Uhr und ein Hauch Flaeche
for c0,c1 in M['clean']:
    for i in range(10):
        add(uhr,c0+.02+i*.5,holz((690,560)[i%2],46,.22,2300),.135*(1 if i<8 else 1.25),(-.15,.15)[i%2])
    L=c1-c0+.3;t=u_(L);e=np.minimum(1,t/.7)*np.clip((L-t)/.5,0,1)
    for m,p in((45,-.4),(52,.4),(57,-.2),(60,.3),(64,0)):add(uhr,c0-.1,(np.sin(2*np.pi*hz(m)*t+m)+.2*np.sin(2*np.pi*hz(m+12)*t))*e*(.85+.15*np.sin(2*np.pi*.4*t+m)),.016,p)
# --- Musik: Marimba, 120 Schlaege; in der Stopp-Zeit still, beim Rollen nur wenige Toene
ch=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]];B=.25;k=0
drin=lambda t,I:any(a-.05<=t<b for a,b in I);R=[(a,b) for a,b in zip(M['roll'],M['rev'])]
while k*B<END-.6:
    t=k*B;c=ch[(k//16)%4];i=k%16
    if not drin(t,M['clean']):
        ro=drin(t,R)
        if i%8==0:add(mus,t,marimba(c[0]-12,1.4,3.5),.150 if not ro else .105)
        if i%8==6 and not ro:add(mus,t,marimba(c[0]-12,.9,5),.075)
        muster=[2,None,3,None,1,None,3,None,2,None,3,1,None,2,3,None] if not ro else [3,None,None,None,1,None,None,None,2,None,None,None,1,None,3,None]
        if muster[i] is not None:add(mus,t,marimba(c[muster[i]]+12,.8,8),.072 if not ro else .046,(-.35,.35)[k%2])
        if not ro and i%4==2:add(mus,t,hp(nz(.05*SR),5000)*np.exp(-u_(.05)*110),.010,(.3,-.3)[k%2])
    k+=1
for m in(60,64,67,72):add(mus,END-.62,marimba(m,.6,5),.07)
mus=rev(mus,.22);fx=rev(fx,.16);uhr=rev(uhr,.25);roll=rev(roll,.08)
# --- Stimme
st=np.zeros(N)
for v in P['V']:
    r,x=wavfile.read('v/'+v['k']+'.wav');x=x/32768;x=hp(x,75);x=x+.18*F(x,2600,5200);h=hp(x,4500);eh=np.sqrt(np.convolve(h**2,np.ones(480)/480,'same'))+1e-6;gr=np.sqrt((x**2).mean())*.26;x=x-h*(1-np.convolve(np.minimum(1,gr/eh),np.ones(240)/240,'same'))
    e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'))+1e-6;g=np.minimum(1.6,(e/.16)**-.38)*(e>.006)+(e<=.006);x=x*np.convolve(g,np.ones(480)/480,'same');x/=np.sqrt((x[np.abs(x)>.02]**2).mean());i=int(v['t']*SR);x=x[:N-i]*.19;x=np.where(np.abs(x)>.42,np.sign(x)*(.42+.18*np.tanh((np.abs(x)-.42)/.18)),x);st[i:i+len(x)]+=x
ev=np.sqrt(lp(st**2,6).clip(0))/.15;duck=1-.48*np.clip(np.maximum(ev,np.roll(ev,-int(.06*SR))),0,1)
voc=np.stack([st,st],1);room=np.stack([fftconvolve(st,IR[:int(.4*SR),c]*np.exp(-u_(.4)*8))[:N] for c in(0,1)],1)
bett=(fx*1.38+roll*.85+mus*1.55+uhr*1.9)*duck[:,None];mix=voc+room*.07+bett
mix=np.tanh(mix*1.15)/1.15;mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None];mix[:60]*=np.linspace(0,1,60)[:,None]
wavfile.write('roh.wav',SR,(np.clip(mix/np.abs(mix).max()*.95,-1,1)*32767).astype('int16'))
db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
for v in P['V']:s=slice(int(v['t']*SR),int((v['t']+v['d'])*SR));print(v['k'],'Stimme',db(voc[s]),'Rest',db(bett[s]))
for n,I in(('Stopp',M['clean']),('Rollen',R)):
    for a,b in I:s=slice(int(a*SR),int(b*SR));print(n,'fx',db(fx[s]),'roll',db(roll[s]*.62),'mus',db(mus[s]),'uhr',db(uhr[s]))
# Schaerfe: Anteil ueber 5 kHz im Bett
print('Hoehenanteil Bett',round(float((hp(bett,5000)**2).mean()/(bett**2).mean()),4))
