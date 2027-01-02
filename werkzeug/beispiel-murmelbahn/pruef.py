# Unabhaengige Pruefung: Loesung per Logik und Bahn der Kugeln Bild fuer Bild
import json,math,numpy as np
P=json.load(open('plan.json'))
def sd(p,a,b):
    a,b,p=map(np.array,(a,b,p));d=b-a;s=max(0,min(1,float((p-a)@d/(d@d))));return float(np.hypot(*(p-a-d*s)))
for k,name in((0,'Level 1'),(1,'Level 2'),(2,'Level 3'),(3,'Einstieg'),(4,'Erklaerung')):
    S=P['sims'][k];L=P['LV'][{3:2,4:0}.get(k,k)];r=L['r'];G=S['G'];N=G['N'];n=len(S['B'])
    st=[x['d'] for x in N];idx={(x['a'],x['c']):i for i,x in enumerate(N)};erg=[]
    for b in range(n):
        c=0
        for a in range(L['R']):
            i=idx[(a,c)];d=st[i];st[i]=-d
            if d>0:c+=1
        erg.append(c+1)
    F=S['fr'];tief=0;kk=0;sprung=0;dreh=0;v0=None
    for q,f in enumerate(F):
        B=f['b']
        for j,p in enumerate(B):
            for s in G['seg']:
                w=.045 if s['t']=='becher' else .075
                tief=max(tief,r+w-sd(p[:2],s['a'],s['b']))
            for i,x in enumerate(N):
                if abs(p[0]-x['x'])<1.3 and abs(p[1]-x['y'])<1.3:
                    a=f['w'][i];c,z=math.cos(a)*L['Lp'],math.sin(a)*L['Lp'];tief=max(tief,r+.075-sd(p[:2],(x['x']-c,x['y']-z),(x['x']+c,x['y']+z)))
            for m in range(j):kk=max(kk,2*r-math.hypot(p[0]-B[m][0],p[1]-B[m][1]))
            if q:sprung=max(sprung,math.hypot(p[0]-F[q-1]['b'][j][0],p[1]-F[q-1]['b'][j][1]))
    print(name,'Logik',erg,'Bahn',[b['cup']+1 for b in S['B']],'GLEICH' if erg==[b['cup']+1 for b in S['B']] else 'FALSCH','| Eindringen %.4f Kugel-Kugel %.4f (Radius %.3f) | groesster Schritt je 1/120 s %.3f'%(tief,kk,r,sprung),'| Haenger',max(b['still'] for b in S['B']))
# Stopp-Zeit ohne Schrift
import hashlib
for c0,c1 in P['M']['clean']:
    h={hashlib.md5(open(f'tx/f{i:05d}.png','rb').read()).hexdigest() for i in range(math.ceil(c0*30),int(c1*30))};leer=hashlib.md5(open('tx/leer.png','rb').read()).hexdigest();print('Stopp %.2f-%.2f'%(c0,c1),'ohne Schrift:',h=={leer})
