import sherpa_onnx as so, numpy as np, json
from scipy.io import wavfile
from scipy.signal import resample_poly
m='vits-piper-de_DE-thorsten-high';import glob
onnx=glob.glob(m+'/*.onnx')[0]
from piper import PiperVoice, SynthesisConfig
tts=PiperVoice.load(onnx)
cfg=SynthesisConfig(length_scale=1.08,noise_scale=.6,noise_w_scale=.7)
w='sherpa-onnx-whisper-base/base-'
asr=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de')
L=["Für welchen Propheten teilte sich das Meer?","Musa. Friede sei mit ihm."]
out=[]
for i,x in enumerate(L):
    ch=list(tts.synthesize(x,cfg));s=np.concatenate([c.audio_float_array for c in ch]);r=ch[0].sample_rate
    e=np.where(np.abs(s)>.012)[0];s=s[max(0,e[0]-300):e[-1]+1200]
    st=asr.create_stream();st.accept_waveform(r,s);asr.decode_stream(st)
    s48=resample_poly(s,320,147);wavfile.write(f'../quiz/l{i}.wav',48000,(s48/np.abs(s48).max()*.9*32767).astype('int16'))
    out.append(len(s)/r);print(i,round(len(s)/r,2),x,'=>',st.result.text)
json.dump(out,open('../quiz/len.json','w'))
