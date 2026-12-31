import sherpa_onnx as so,numpy as np,json,glob,re,difflib
from scipy.io import wavfile
from scipy.signal import resample_poly
from piper import PiperVoice,SynthesisConfig
tts=PiperVoice.load(glob.glob('vits-piper-de_DE-thorsten-high/*.onnx')[0])
w='sherpa-onnx-whisper-base/base-';asr=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='de',num_threads=2)
L=["Das ist keine Einbildung: Frischer Schnee macht die Welt leiser.","Denn er besteht zu etwa neunzig Prozent aus Luft.","Zwischen den Kristallen sind lauter kleine Hohlräume.","Der Schall dringt dort hinein","und verliert sich darin.","So schluckt der Schnee die Geräusche, fast wie ein weiches Kissen.","Wird er später hart und eisig, ist der Zauber vorbei.","Dann wirft er den Schall einfach zurück.","Wenn es wieder schneit, geh doch mal nach draußen","und hör einfach mal hin.","Ein frohes neues Jahr!"]
n=lambda s:re.sub(r'[^a-zäöüß0-9 ]','',s.lower().replace('90%','neunzig prozent').replace('90 prozent','neunzig prozent'))
out=[]
for i,x in enumerate(L):
    best=None
    for ls in(1.28,1.34,1.40):
        for ns,nw in((.55,.6),(.667,.8),(.45,.5)):
            ch=list(tts.synthesize(x,SynthesisConfig(length_scale=ls,noise_scale=ns,noise_w_scale=nw)));s=np.concatenate([c.audio_float_array for c in ch]);r=ch[0].sample_rate
            e=np.where(np.abs(s)>.012)[0];s=s[max(0,e[0]-300):e[-1]+1500]
            st=asr.create_stream();st.accept_waveform(r,np.concatenate([np.zeros(r//4,'float32'),s,np.zeros(r//2,'float32')]).astype('float32'));asr.decode_stream(st);q=difflib.SequenceMatcher(None,n(st.result.text),n(x)).ratio()
            if best is None or q>best[0]+.004:best=(q,ls,s,r,st.result.text)
    q,ls,s,r,h=best;s48=resample_poly(s,320,147);wavfile.write(f'../schnee/l{i}.wav',48000,(s48/np.abs(s48).max()*.9*32767).astype('int16'));out.append(len(s)/r);print('=>',i,round(q,3),ls,round(len(s)/r,2),h)
json.dump(out,open('../schnee/len.json','w'))
