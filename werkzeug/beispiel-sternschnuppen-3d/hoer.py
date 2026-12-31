import sys;sys.path.insert(0,'/home/claude/stimme')
import os,json,numpy as np,sherpa_onnx as so
from scipy.io import wavfile
os.chdir('/home/claude/stimme');w='sherpa-onnx-whisper-base/base-';asr=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de',num_threads=2)
r,x=wavfile.read('/home/claude/stern/audio.wav');x=x.mean(1)/32768
for a,b in json.load(open('/home/claude/stern/plan.json'))['v']:
    s=asr.create_stream();s.accept_waveform(r,x[int(max(0,a-.1)*r):int((b+.25)*r)].astype('float32'));asr.decode_stream(s);print(round(a,2),s.result.text)
