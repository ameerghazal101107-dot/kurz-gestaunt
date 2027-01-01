import super_ar as S,numpy as np,difflib,re,json
from scipy.io import wavfile
strip=lambda s:re.sub(r'[^ء-ي ]','',re.sub(r'[ً-ْٰ]','',s)).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ة','ه').replace('ى','ي').strip()
L={'hook2':['أطول قسم في القرآن يبدأ بالشمس.','أَطوَل قَسَم في القُرآن، يَبدَأ بِالشَّمس.','أطوَلُ قَسَمٍ في القرآن، يبدأُ بالشمس.'],'hook3':['هَلْ تَعْرِفُ أَطْوَلَ قَسَمٍ في القُرْآن؟','هل تعرف أطول قسم في القرآن؟']}
rng=np.random.default_rng(3)
for k,T in L.items():
    C=[]
    for t in T:
        for sp in (.98,1.04,1.10):
            for st in (12,16,20,24):
                s,r=S.sag(t,9,sp,st);e=np.where(np.abs(s)>.012)[0];s=s[max(0,e[0]-500):e[-1]+3000];q=[];hs=[]
                for no in (0,.012):
                    x=(s/np.abs(s).max()*.7+rng.normal(size=len(s))*no).astype('float32');h=S.hoer(x,r);hs.append(h);q.append(difflib.SequenceMatcher(None,strip(h),strip(t)).ratio())
                C.append((np.mean(q),sp,st,s,r,hs,t))
    C.sort(key=lambda c:-c[0])
    for c in C[:3]:print(k,round(c[0],3),c[1],c[2],round(len(c[3])/c[4],2),c[5],c[6])
    c=C[0];wavfile.write(f'/home/claude/vers2/stimme/{k}.wav',c[4],(c[3]/np.abs(c[3]).max()*.9*32767).astype('int16'))
