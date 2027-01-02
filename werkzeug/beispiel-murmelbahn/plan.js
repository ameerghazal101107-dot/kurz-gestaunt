const fs=require('fs'),{LV,sim}=require('./sim.js');const ln=JSON.parse(fs.readFileSync('v/len.json'));
const sims=LV.slice(0,3).map(L=>sim(L));const geheim=sim(LV[3]);const hookL={...LV[2],balls:1,init:[[1],[-1,1],[-1,-1,1],[1,1,-1,-1]]};const hook=sim(hookL);const demo=sim({...LV[0],init:[[1],[1,1]]});
const V=[],add=(t,k,txt)=>{V.push({t:+t.toFixed(3),k,d:ln[k]||1.5,txt});return t+(ln[k]||1.5)};const SEG=[[],[],[],[]],M={roll:[],land:[],clean:[],rev:[]};
let t=add(.12,'h1','Wo landet diese *Kugel?*');t=add(Math.max(1.62,t+.3),'h2','3 Level. Und das dritte|ist richtig *fies!*');M.fly=t-.55;
SEG[2].push({t0:0,sim:3,s0:.98,rate:.62},{t0:1.45,sim:3,s0:.98+1.45*.62,rate:1.12});
const level=(k,list,los,rev,los_txt,T0)=>{let t=T0;for(const[x,txt,gap]of list)t=add(t+gap,x,txt);const c0=t+.2;M.clean.push([c0,c0+5]);t=add(c0+5.08,los,los_txt);const roll=t-.18;M.roll.push(roll);SEG[k].push({t0:roll,sim:k,s0:0,rate:LV[k].tempo});const n=LV[k].balls;if(n>1)add(roll+(sims[k].REL[n-1]-.42)/LV[k].tempo,'o'+(k+1),k==1?'Und jetzt: die *orange!*':'Jetzt kommt die *orange!*');const o=sims[k].B.at(-1).tc/LV[k].tempo;const land=roll+o;M.land.push(land);t=add(land+.42,rev,'Becher *'+(sims[k].B.at(-1).cup+1)+'!*');M.rev.push(land+.3);return t};
const W=['eins','zwei','drei','vier','fünf'],r=k=>'e'+(k+1);
// Regeln: eine Kugel macht es auf der ersten Bahn vor (Endstand der Wippen = Startstellung von Level 1)
M.T=[t+.3];const ek=demo.ev.find(e=>e.k=='kipp').t;M.demo=[t+.3];
t=add(t+.5,'g1','x');V.at(-1).teile=[[0,'So geht’s: Die *Wippe*|zeigt, wohin die Kugel rollt.']];const g2=t+.22;const rate=.5,t0=g2+.45-(ek-.0)/rate*1;
{const q=.62,los=g2+.5-(ek-.02)/q;SEG[0].push({t0:0,sim:4,s0:0,rate:0},{t0:los,sim:4,s0:0,rate:q});M.dlos=los;M.kipp=g2+.5}
t=add(g2,'g2','Danach *kippt* sie um!');M.demo.push(t+.2);{const z=ek-.02+(M.demo[1]-M.kipp)*.62;SEG[0].push({t0:M.demo[1],sim:4,s0:z,rate:1.05})}
t=add(t+.5,'g3','Ratet, in welchem Becher|die *orange* Kugel landet!');M.cut=t+.28;SEG[0].push({t0:M.cut,sim:0,s0:0,rate:0});
t=add(t+.4,'g4','x');V.at(-1).teile=[[0,'Vor jedem Start|gibt es eine *Pause.*'],[.5,'Da könnt ihr|das Video *stoppen.*']];M.L1=t+.3;
t=level(0,[['a1','Level 1: *einfach*',.35],['a3','Jetzt habt ihr Zeit,|das Video zu *stoppen!*',.3]],'los1',r(0),'Und *los!*',t);
t+=.9;
M.T.push(t+.35);
t=level(1,[['b1','Level 2: *mittel*',.75],['b2','x',.3],['b3','Jetzt habt ihr Zeit,|das Video zu *stoppen!*',.3]],'los2',r(1),'Achtung … und *los!*',t+.35);
V.find(v=>v.k=='b2').teile=[[0,'2 Kugeln!|Wo landet die *orange?*'],[.53,'Denkt dran: Die Wippen|kippen *um!*']];
M.T.push(t+1.35);
t=level(2,[['c1','Level 3: *schwer*',.75],['c2','3 Kugeln, 10 Wippen.|Wo landet die *orange?*',.3],['c3','Jetzt habt ihr Zeit,|das Video zu *stoppen.*',.3]],'los3',r(2),'Los *geht’s!*',t+1.35);V.find(v=>v.k=='c3').teile=[[0,'Jetzt habt ihr Zeit,|das Video zu *stoppen.*'],[.6,'Die werdet ihr *brauchen!*']];
SEG[2].splice(2,0,{t0:M.fly+1.6,sim:2,s0:0,rate:0});
M.out=t+.9;t=add(t+1.15,'d1','x');V.at(-1).teile=[[0,'Wie viele Level|habt ihr *geschafft?*'],[.5,'Schreibt es in die|*Kommentare!*']];t=add(t+.35,'d2','x');V.at(-1).teile=[[0,'Wollt ihr|*schwierigere* Level?'],[.5,'Schreibt mir|eure *Tipps!*']];
M.tief=V.at(-1).t;t=add(t+.35,'d3','x');V.at(-1).teile=[[0,'Folgt *Kurz gestaunt*|für das nächste Spiel!']];
const END=Math.ceil((t+.75)*30)/30;
const P={END,V,M,SEG,LV,sims:[...sims,hook,demo,geheim].map(s=>({G:s.G,fr:s.fr,B:s.B,halt:s.halt,REL:s.REL,ev:s.ev}))};fs.writeFileSync('plan.json',JSON.stringify(P));
if(require.main===module){console.log('Länge',END,JSON.stringify(M,(k,v)=>typeof v=='number'?+v.toFixed(2):v));console.log('Demo',JSON.stringify(demo.B),demo.fr.at(-1).w,sims[0].fr[0].w);console.log('Hook',hook.B,hook.ev.filter(e=>e.k=='wippe'||e.k=='kipp').map(e=>e.k+e.t.toFixed(2)).join(' '));V.forEach(v=>console.log(v.t,v.k,v.d.toFixed(2)))}
