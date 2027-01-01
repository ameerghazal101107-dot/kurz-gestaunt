import os,numpy as np,sherpa_onnx as so
from scipy.io import wavfile
from scipy.signal import correlate,resample_poly
import subprocess
r,x=wavfile.read('audio.wav');m=x.mean(1)/32768;S=109/30
os.chdir('/home/claude/stimme');w='sherpa-onnx-whisper-base/base-';asr=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='ar',num_threads=2)
for a,b in [(4.1-S,8.04-S),(9.25-S,13.51-S),(14.7-S,19.9-S),(21.1-S,25.42-S),(26.6-S,32.8-S),(34-S,38.1-S),(38.85-S,42.7-S),(43.25-S,45.35-S),(45.6-S,48.4-S)]:
    s=asr.create_stream();s.accept_waveform(r,m[int(max(0,a-.1)*r):int((b+.3)*r)].astype('float32'));asr.decode_stream(s);print(round(a,2),s.result.text)
V=[4.1,9.25,14.7,21.1,26.6,34.0];Q=[(10.32,14.26),(16.74,21.0),(23.44,28.64),(31.26,35.58),(38.32,44.52),(47.1,51.2)]
o=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','/home/claude/rez/neu/091.mp3','-ac','1','-ar',str(r),'-f','f32le','-'],capture_output=True).stdout,'<f4')
for p,(a,b) in zip(V,Q):
    A=o[int(a*r):int(b*r)];i=int((p-S)*r);best=max(((np.corrcoef(A,m[i+d:i+d+len(A)])[0,1],d) for d in range(-240,241,8)));print('Vers',p,'Uebereinstimmung',round(best[0],3),'Versatz ms',round(best[1]/r*1000,1))
