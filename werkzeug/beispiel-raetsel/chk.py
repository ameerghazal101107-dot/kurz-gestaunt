import subprocess,os
os.chdir('/home/claude/stimme')
subprocess.run("ffmpeg -y -loglevel error -i ../raetsel/Raetsel-01-Silvester.mp4 -ac 1 -ar 16000 mix.wav",shell=True)
import sherpa_onnx as so;from scipy.io import wavfile
w='sherpa-onnx-whisper-base/base-';r=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de')
sr,x=wavfile.read('mix.wav')
for a in(0,sr*17):
    s=r.create_stream();s.accept_waveform(sr,(x[a:a+17*sr]/32768).astype('float32'));r.decode_stream(s);print('MIX:',s.result.text)
