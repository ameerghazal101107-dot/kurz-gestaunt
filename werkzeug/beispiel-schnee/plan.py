import json
l=json.load(open('len.json'));t=.45;S=[];gap=[.95,.75,.7,.3,.95,1.15,.45,1.25,.4,3.0,2.8]
for i,d in enumerate(l):S.append([i,round(t,3),round(t+d,3)]);t+=d+gap[i]
END=round(t,2);json.dump(dict(S=S,END=END),open('plan.json','w'));print(END,S)
