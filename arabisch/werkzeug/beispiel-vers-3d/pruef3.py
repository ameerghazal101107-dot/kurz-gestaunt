import numpy as np,subprocess
from scipy.io import wavfile
r,x=wavfile.read('audio3.wav');m=x.mean(1)/32768;S=-109/30
P=[-3.28,4.1,9.25,14.7,21.1,26.6,34.0,39.3,45.75,52.3,58.9,65.9,71.85,78.1,86.5,100.1]
Q=[(1.16,7.44),(10.32,14.26),(16.74,21.0),(23.44,28.64),(31.26,35.58),(38.32,44.52),(47.1,51.2),(53.78,59.08),(61.96,67.34),(70.14,75.58),(78.2,83.84),(86.3,91.1),(93.74,98.8),(101.32,108.58),(110.84,123.28),(125.42,130.0)]
o=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','/home/claude/rez/neu/091.mp3','-ac','1','-ar',str(r),'-f','f32le','-'],capture_output=True).stdout,'<f4');e=[]
for p,(a,b) in zip(P,Q):
    A=o[int(a*r):int(b*r)];i=int((p-S)*r);e.append(round(max((np.corrcoef(A,m[i+d:i+d+len(A)])[0,1]) for d in range(-300,301,6)),3))
print('Uebereinstimmung mit dem Original, Bismillah und Vers 1-15:',e)
