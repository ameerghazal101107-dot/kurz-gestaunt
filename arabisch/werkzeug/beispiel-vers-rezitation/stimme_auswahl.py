import re,difflib,json,numpy as np
from super_ar import sag,hoer,f0
from scipy.io import wavfile
T={'hook':['إلى كُلِّ مَنْ يَمُرُّ بِوَقْتٍ صَعْب...','إلى كُلِّ مَن يَمُرُّ بِوَقْتٍ صَعْبٍ.'],'ref':['سورةُ الشَّرْح... بِصَوْتِ الشَّيْخ ماهِر المُعَيْقِلي.','سورَةُ الشَّرْحِ، بِصَوْتِ الشَّيْخِ ماهِرِ المُعَيْقِلي.'],'brand':['سُؤالٌ ونور... آيةٌ وعِلْمٌ، كُلَّ أُسبوع.','سُؤالٌ وَنُورٌ. آيَةٌ وَعِلْمٌ كُلَّ أُسْبُوع.']}
Z={'hook':'الي كل من يمر بوقت صعب','ref':'سوره الشرح بصوت الشيخ ماهر المعيقلي','brand':'سؤال ونور ايه وعلم كل اسبوع'}
n=lambda s:' '.join(re.sub(r'[^\u0621-\u064A ]','',re.sub('[\u064B-\u0652\u0640]','',s)).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه').split())
for sid in(9,5,8):
    for k in T:
        best=[]
        for t in T[k]:
            for sp in(.80,.84,.88,.92):
                for st in(12,24):
                    s,r=sag(t,sid,sp,st);h=hoer(s,r);best.append((round(difflib.SequenceMatcher(None,n(h),Z[k]).ratio(),3),-sp,sp,st,T[k].index(t),h,s))
        best.sort(key=lambda b:(-b[0],b[2]))
        for j,b in enumerate(best[:3]):
            wavfile.write(f'ar3/T{sid}_{k}_{j}.wav',44100,(np.clip(b[6]/np.abs(b[6]).max()*.9,-1,1)*32767).astype('int16'))
            print(sid,k,j,'Treffer',b[0],'Tempo',b[2],'Schritte',b[3],'Text',b[4],'Dauer',round(len(b[6])/44100,2),'F0',f0(b[6],44100),b[5])
