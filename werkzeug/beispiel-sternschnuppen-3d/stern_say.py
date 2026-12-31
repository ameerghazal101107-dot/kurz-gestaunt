import stern_vergleich as V,numpy as np,json,difflib,os
from scipy.io import wavfile
from scipy.signal import resample_poly
S=V.S;SID=5;OUT='/home/claude/stern/v/';os.makedirs(OUT,exist_ok=True)
L=[("Dieser Brocken ist kleiner als ein Reiskorn!",(1.05,1.1)),
("Im Ernst. Oft nur einen Millimeter groß.",(1.05,1.1)),
("Aber er rast mit einundvierzig Kilometern pro Sekunde!",(1.08,1.13)),
("Von Hamburg nach München? In fünfzehn Sekunden!",(1.06,1.12)),
("So schnell, dass sogar die Luft um ihn herum glüht.",(1.04,1.09)),
("Und genau das ist eine Sternschnuppe.",(.98,1.03)),
("In der Nacht zum vierten Januar kommen besonders viele. Am besten gegen halb fünf.",(1.04,1.08)),
("Und dann wünschst du dir etwas.",(.95,1.0)),
("Von einem Krümel!",(.92,.97))]
n=lambda s:V.n(s.lower().replace('41','einundvierzig').replace('15','fünfzehn').replace('4.','vierten').replace('km','kilometern').replace('4.30','halb fünf'))
out=[]
for i,(t,sp) in enumerate(L):
    C=[]
    for v in sp:
        for st in (12,16,20):
            g=S.so.GenerationConfig();g.sid=SID;g.speed=v;g.num_steps=st;g.extra={'lang':'de'};a=S.tts.generate(t,g);s=np.array(a.samples,'float32');r=a.sample_rate
            e=np.where(np.abs(s)>.012)[0];s=s[max(0,e[0]-400):e[-1]+2500]
            h=V.hoer(s,r);q=difflib.SequenceMatcher(None,n(h),n(t)).ratio();m,sd=V.f0s(s,r);C.append((q+min(sd,4)*.012,q,sd,m,v,st,s,h))
    b=max(C,key=lambda c:c[0]);s=b[6];s48=resample_poly(s,160,147);s48[-900:]*=np.linspace(1,0,900);wavfile.write(OUT+f'l{i}.wav',48000,(s48/np.abs(s48).max()*.9*32767).astype('int16'));out.append(len(s48)/48000);print('=>',i,round(b[1],3),'Leben',b[2],b[3],'Hz',b[4],b[5],round(out[-1],2),b[7])
json.dump(out,open(OUT+'len.json','w'));print('Summe',sum(out))
