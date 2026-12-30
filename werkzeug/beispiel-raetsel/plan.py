import json
l=json.load(open('../stimme/len.json'));S=[];o=.15;g=.12
def say(i,at):S.append((i,round(at,3)));return at+l[i]
P=[(0,0)]
e=say(1,say(0,.15)+g);P+=[(2.5,e+.15),(2.85,e+.5)]
e=say(2,e+.5);P+=[(5.6,e+.3),(5.9,e+.6)]
e=say(3,e+.5);e=say(4,e+.2);e=say(5,e+.12);e=say(6,e+.12)
c=e+.15;P+=[(6.6,c),(9.6,c+2.7),(9.8,c+2.9)]
e=say(7,c+2.9);P+=[(12.0,e+.15)]
e=say(8,e+.15);P+=[(13.7,e+.15)];r=e+.15
say(9,r+.05);P+=[(17.25,r+3.5)];e=say(10,r+3.75);P+=[(19.9,e+.6),(20.3,e+1)]
e=say(11,e+.95);P+=[(20.6,e-l[11]+.75),(21.3,e+.1)]
e=say(12,e+.15);P+=[(23.6,e+.25),(24.0,e+.65)]
e=say(13,e+.55);P+=[(24.5,e+.05)]
e=say(14,e+.15);P+=[(27.5,e+1.1)]
assert all(a[0]<b[0] and a[1]<b[1] for a,b in zip(P,P[1:])),P
json.dump({'P':P,'S':S},open('plan.json','w'));print(P,S)
