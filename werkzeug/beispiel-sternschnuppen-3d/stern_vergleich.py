import super_ar as S,numpy as np,re,difflib,sherpa_onnx as so
from scipy.io import wavfile
w='sherpa-onnx-whisper-base/base-';asr=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de',num_threads=2)
def hoer(s,r):
    st=asr.create_stream();st.accept_waveform(r,np.concatenate([np.zeros(r//4,'float32'),s,np.zeros(r//2,'float32')]).astype('float32'));asr.decode_stream(st);return st.result.text
def f0s(s,r):
    v=[]
    for i in range(0,len(s)-int(.04*r),int(.01*r)):
        x=s[i:i+int(.04*r)]*np.hanning(int(.04*r))
        if np.sqrt((x**2).mean())<.02:continue
        a=np.correlate(x,x,'full')[len(x)-1:];lo,hi=int(r/350),int(r/70);k=lo+a[lo:hi].argmax()
        if a[k]>.4*a[0]:v.append(r/k)
    v=np.array(v);m=np.median(v);return round(m),round(np.std(12*np.log2(v[(v>m*.55)&(v<m*1.8)]/m)),2)
n=lambda s:re.sub(r'[^a-zäöüß0-9 ]','',s.lower())
T=['Dieser Brocken ist kleiner als ein Reiskorn.','So schnell, dass sogar die Luft um ihn herum glüht!','Und dann wünschst du dir etwas. Von einem Krümel.']
if __name__=='__main__':
    import os;os.makedirs('de',exist_ok=True)
    for sid in range(S.tts.num_speakers):
        q=[];c=[]
        for i,t in enumerate(T):
            g=S.so.GenerationConfig();g.sid=sid;g.speed=1.0;g.num_steps=16;g.extra={'lang':'de'};a=S.tts.generate(t,g);s=np.array(a.samples,'float32');r=a.sample_rate
            h=hoer(s,r);q.append(difflib.SequenceMatcher(None,n(h),n(t)).ratio());c.append((round(len(s)/r,2),)+f0s(s,r));wavfile.write(f'de/s{sid}_{i}.wav',r,(s/np.abs(s).max()*.9*32767).astype('int16'))
            if q[-1]<.97:print('   ',sid,h)
        print(sid,[round(x,2) for x in q],c)
