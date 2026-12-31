import json
L=json.load(open('v/len.json'));T=[.22,3.0,5.95,8.75,11.75,14.75,17.15,22.05,24.0]
json.dump({'v':[[T[i],T[i]+L[i]] for i in range(9)],'END':25.6},open('plan.json','w'));print([(round(a,2),round(a+b,2)) for a,b in zip(T,L)])
