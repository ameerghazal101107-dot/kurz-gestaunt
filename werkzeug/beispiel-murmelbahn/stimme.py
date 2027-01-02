import stern_vergleich as V,numpy as np,json,difflib,os,sys
from scipy.io import wavfile
from scipy.signal import resample_poly
S=V.S;SID=5;OUT='/home/claude/murmel/v/'
E=(1.02,1.07,1.12)
L={'h1':("Wo landet diese Kugel?",(1.0,1.05,1.1)),'h2':("Drei Level. Und das dritte ist richtig fies!",E),
'a1':("Level eins: einfach!",(1.0,1.06)),'a2':("Die Wippen zeigen, wohin die Kugel rollt.",E),'a3':("Jetzt habt ihr Zeit, das Video zu stoppen!",E),
'los1':("Und los!",(.95,1.0,1.05)),'los2':("Achtung, und los!",(.95,1.0,1.05)),'los3':("Los geht's!",(.95,1.0,1.05)),
'a6':("Aber habt ihr gesehen? Nach jeder Kugel kippt die Wippe um!",E),
'b1':("Level zwei: mittel!",(1.0,1.06)),'b2':("Zwei Kugeln! Wo landet die orange? Denkt dran: Die Wippen kippen um!",E),'b3':("Jetzt habt ihr Zeit, das Video zu stoppen!",(.98,1.04,1.09)),
'c1':("Level drei: schwer!",(.95,1.0)),'c2':("Drei Kugeln, zehn Wippen. Wo landet die orange?",E),'c3':("Jetzt habt ihr Zeit, das Video zu stoppen. Die werdet ihr brauchen!",E),
'g1':("So geht's: Die Wippe zeigt, wohin die Kugel rollt.",E),'g2':("Und danach kippt sie um!",(.98,1.03,1.08)),'g3':("Ratet, in welchem Becher die orange Kugel landet!",E),'g4':("Vor jedem Start gibt es eine Pause. Da könnt ihr das Video stoppen.",E),'d3':("Und folgt Kurz gestaunt, für das nächste Spiel!",E),'o2':("Und jetzt: die orange!",(.95,1.0,1.05)),'o3':("Jetzt kommt die orange!",(.95,1.0,1.05)),'e1':("Es ist Becher zwei!",(.95,1.0,1.05)),'e2':("Es ist Becher drei!",(.95,1.0,1.05)),'e3':("Und es ist Becher zwei!",(.95,1.0,1.05)),'d1':("Wie viele Level habt ihr geschafft? Schreibt es in die Kommentare!",E),'d2':("Und wollt ihr schwierigere Level? Dann schreibt mir eure Tipps!",E)}
for k,w in enumerate(['eins','zwei','drei','vier','fünf'],1):L[f'r{k}']=(f"Becher {w}!",(.92,.98,1.04))
def n(s):
    s=s.lower()
    for a,b in(('bächer','becher'),('1','eins'),('2','zwei'),('3','drei'),('4','vier'),('5','fünf'),('10','zehn'),('geht’s','gehts'),('levels','level')):s=s.replace(a,b)
    return V.n(s).strip()
rng=np.random.default_rng(3);ln={}
if os.path.exists(OUT+'len.json'):ln=json.load(open(OUT+'len.json'))
for i in (sys.argv[1:] or L):
    t,sp=L[i];C=[]
    for v in sp:
        for st in (12,16,20):
            g=S.so.GenerationConfig();g.sid=SID;g.speed=v;g.num_steps=st;g.extra={'lang':'de'};a=S.tts.generate(t,g);s=np.array(a.samples,'float32');r=a.sample_rate
            e=np.where(np.abs(s)>.012)[0];s=s[max(0,e[0]-400):e[-1]+2500];q=[];hs=[]
            for no in(0,.015):
                x=s/np.abs(s).max()*.7+rng.normal(size=len(s))*no;h=V.hoer(x.astype('float32'),r);hs.append(h);q.append(difflib.SequenceMatcher(None,n(h),n(t)).ratio())
            m,sd=V.f0s(s,r);C.append((np.mean(q)+min(sd,4)*.012,np.mean(q),sd,m,v,st,s,hs))
    b=max(C,key=lambda c:c[0]);s=resample_poly(b[6],160,147);s[-900:]*=np.linspace(1,0,900);wavfile.write(OUT+i+'.wav',48000,(s/np.abs(s).max()*.9*32767).astype('int16'));ln[i]=len(s)/48000
    print('=>',i,round(b[1],3),'Leben',b[2],b[3],'Hz',b[4],b[5],round(ln[i],2),b[7],flush=True)
    json.dump(ln,open(OUT+'len.json','w'))
