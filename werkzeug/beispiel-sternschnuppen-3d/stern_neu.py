import stern_vergleich as V,numpy as np,json,difflib
from scipy.io import wavfile
from scipy.signal import resample_poly
S=V.S;OUT='/home/claude/stern/v/';ln=json.load(open(OUT+'len.json'))
R={0:(["Dieser Brocken ist kleiner als ein Reiskorn!","Dieser Brocken, ist kleiner als ein Reiskorn!","Dieser Brocken ist kleiner, als ein Reiskorn."],(.92,.97,1.02)),1:(["Im Ernst. Oft nur einen Millimeter groß.","Im Ernst! Oft nur einen Millimeter groß!"],(1.0,1.05,1.1)),8:(["Von einem Krümel!","Von einem Krümel.","Von einem, Krümel!","Von einem kleinen Krümel!"],(.78,.84,.9))}
ziel={0:"dieser brocken ist kleiner als ein reiskorn",1:"im ernst oft nur einen millimeter groß",8:"von einem krümel"}
rng=np.random.default_rng(1)
for i,(tx,sp) in R.items():
    C=[]
    for t in tx:
        z=ziel[i] if 'kleinen' not in t else 'von einem kleinen krümel'
        for v in sp:
            for st in (10,14,18,24):
                g=S.so.GenerationConfig();g.sid=5;g.speed=v;g.num_steps=st;g.extra={'lang':'de'};a=S.tts.generate(t,g);s=np.array(a.samples,'float32');r=a.sample_rate
                e=np.where(np.abs(s)>.012)[0];s=s[max(0,e[0]-400):e[-1]+2500];q=[];hs=[]
                for no in (0,.012,.025):
                    x=s/np.abs(s).max()*.7+rng.normal(size=len(s))*no;h=V.hoer(x.astype('float32'),r);hs.append(h);q.append(difflib.SequenceMatcher(None,V.n(h).strip(),z).ratio())
                m,sd=V.f0s(s,r);C.append((np.mean(q)+min(sd,4)*.006,np.mean(q),sd,v,st,s,hs,t))
    C.sort(key=lambda c:-c[0])
    for b in C[:3]:print('=>',i,round(b[1],3),b[2],b[3],b[4],round(len(b[5])/r,2),'alt',round(ln[i],2),b[7],b[6])
    b=C[0];s=resample_poly(b[5],160,147);s[-900:]*=np.linspace(1,0,900);wavfile.write(OUT+f'neu{i}.wav',48000,(s/np.abs(s).max()*.9*32767).astype('int16'))
