import glob,numpy as np,sherpa_onnx as so
from scipy.io import wavfile
D=glob.glob('super/sherpa*/')[0]
c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2,provider='cpu'))
tts=so.OfflineTts(c);print('Stimmen',tts.num_speakers,'Rate',tts.sample_rate)
def sag(text,sid,speed=.95,steps=16):
    g=so.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':'ar'}
    a=tts.generate(text,g);return np.array(a.samples,'float32'),a.sample_rate
w='sherpa-onnx-whisper-base/base-';asr=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='ar',num_threads=2)
def hoer(s,r):
    st=asr.create_stream();st.accept_waveform(r,np.concatenate([s,np.zeros(r//2,'float32')]));asr.decode_stream(st);return st.result.text
def f0(s,r):
    v=[]
    for i in range(0,len(s)-int(.04*r),int(.02*r)):
        x=s[i:i+int(.04*r)]*np.hanning(int(.04*r))
        if np.sqrt((x**2).mean())<.02:continue
        a=np.correlate(x,x,'full')[len(x)-1:];lo,hi=int(r/350),int(r/70);k=lo+a[lo:hi].argmax()
        if a[k]>.35*a[0]:v.append(r/k)
    return round(np.median(v)) if v else 0
if __name__=='__main__':
    T=['إلى كُلِّ مَنْ يَمُرُّ بِوَقْتٍ صَعْب.','سورةُ الشَّرْح، الآيَتانِ الخامِسةُ والسّادِسة. بِصَوْتِ الشَّيْخ ماهِر المُعَيْقِلي.','سُؤالٌ ونور. آيةٌ وعِلْمٌ كُلَّ أُسبوع.']
    for sid in range(tts.num_speakers):
        for i,t in enumerate(T):
            s,r=sag(t,sid);wavfile.write(f'ar3/s{sid}_{i}.wav',r,(np.clip(s/np.abs(s).max()*.9,-1,1)*32767).astype('int16'));print(sid,i,round(len(s)/r,2),'F0',f0(s,r),hoer(s,r))
