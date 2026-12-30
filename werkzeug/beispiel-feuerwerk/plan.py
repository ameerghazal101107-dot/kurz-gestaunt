import json
l=json.load(open('len.json'));t=.6;S=[];gap=[.55,.5,.75,.75,.75,.35,.2,.7,.12,.6,2.6]
for i,d in enumerate(l):S.append([i,round(t,3),round(t+d,3)]);t+=d+gap[i]
s=[x[1] for x in S];e=[x[2] for x in S]
B=[] # burst: t,x,y,color,type,size
def b(t,x,y,c,k='peony',r=1):B.append(dict(t=round(t,3),x=x,y=y,c=c,k=k,r=r))
b(-.22,540,640,'blue','big',1.25);b(1.0,250,480,'blue','peony',.8);b(1.55,835,560,'blue','peony',.85);b(2.5,540,600,'blue','ring',.95)
b(s[1]+.2,300,560,'white','ring',.75);b(s[1]+1.2,800,700,'violet','peony',.8)
b(s[2]+.75,540,620,'red','big',1.2)
b(s[3]+.65,540,620,'green','big',1.2)
b(s[4]+.75,540,560,'gold','willow',1.15)
b(s[5]+.75,540,640,'blue','big',1.25)
b(s[7]+.55,540,640,'fade','big',1.2)
b(s[8]+.4,310,560,'blue','peony',.95);b(s[8]+1.3,770,680,'blue','peony',1.0)
b(s[9]+.75,540,560,'blue','big',1.35)
f=s[10]
for dt,x,y,c,k,r in[(.1,280,600,'red','peony',.8),(.45,800,560,'gold','willow',.8),(.8,540,480,'green','peony',.85),(1.15,260,780,'blue','ring',.8),(1.45,820,800,'violet','peony',.75),(1.75,540,700,'gold','willow',1.1)]:b(f+dt,x,y,c,k,r)
for i,c in((2,'red'),(3,'green')):
    b(s[i]+1.35,235,500,c,'peony',.55);b(s[i]+1.6,850,540,c,'peony',.6)
b(s[6]+.75,820,520,'blue','peony',.65);b(s[6]+.3,250,560,'blue','ring',.6)
b(s[9]+1.0,220,760,'blue','peony',.6);b(s[9]+1.2,870,780,'blue','peony',.6)
B.sort(key=lambda z:z['t'])
END=e[10]+3.3
json.dump(dict(S=S,B=B,END=END),open('plan.json','w'));print(END,S)
