# film.js aus der Sternschnuppen-Vorlage ableiten: nur das Geruest (init, Texturen, pass) uebernehmen
s=open('/home/claude/stern/film.js').read()
i=s.index('/* ---------- Schnitte');head=s[:i]
head=head.replace("const load=s=>","const load=s=>").replace("T.day=tex2(await load(D.day));","T.day=tex2(await load(D.day));for(const k of ['clouds','moon','topo'])T[k]=tex2(await load(D[k]));S2=fbo(Math.round(W*SC/2)*2,Math.round(H*SC/2)*2);S3=fbo(Math.round(W*SC/2)*2,Math.round(H*SC/2)*2);SG=fbo(Math.round(W*SC*.35)*2,Math.round(H*SC*.35)*2);")
head=head.replace("let g,T={}","let S2,S3,SG,g,T={}").replace("for(const k of ['N3','W3','night','day','hmap','addT'])","for(const k of ['N3','W3','night','day','hmap','addT','clouds','moon','topo'])").replace("let s=6;","let s=9;")
a=head.index("const ff=new FontFace");b=head.index("return g.getError()");head=head[:a]+"for(const k in D.fonts){const ff=new FontFace(k,`url(${D.fonts[k]})`);await ff.load();document.fonts.add(ff)}"+head[b:]
assert "'topo'])" in head
open('film.js','w').write(head+open('szenen.js').read())
