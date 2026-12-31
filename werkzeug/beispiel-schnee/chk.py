import subprocess,os,json,numpy as np
S=json.load(open('plan.json'))['S'];os.chdir('/home/claude/stimme')
subprocess.run("ffmpeg -y -loglevel error -i ../schnee/Staunen-02-Schnee.mp4 -ac 1 -ar 16000 mix.wav",shell=True)
import sherpa_onnx as so;from scipy.io import wavfile
w='sherpa-onnx-whisper-base/base-';r=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de',num_threads=2)
sr,x=wavfile.read('mix.wav')
for i,a,b in S:
    s=r.create_stream();s.accept_waveform(sr,np.concatenate([x[int(max(0,a-.2)*sr):int((b+.3)*sr)]/32768,np.zeros(8000)]).astype('float32'));r.decode_stream(s);print('=>',i,s.result.text)
