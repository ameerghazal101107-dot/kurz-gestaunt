# 3D-Vers-Video „Sure 91, Verse 1-6“ (Vorlage für Quran-Videos)

- Baut auf `werkzeug/beispiel-sternschnuppen-3d/` auf: `mk.py` setzt `film.js` aus dem dortigen Gerüst und `szenen.js` zusammen; `shaders.js` enthält die Welten (Erde, Sonne, Mond, Tal mit Tag und Nacht, Galaxie).
- Texturen: NASA-Erdbilder aus dem npm-Paket `three-globe`; Wolken und Mond aus `examples/textures/planets` von three.js.
- Verstext im Mushaf-Schriftbild mit `@fontsource/amiri-quran` (arabic-400). Text aus `quran-json`, mit quran.com vergleichen, jeden Vers vergrößert prüfen.
- Rezitation: Originaldatei NNN.mp3, Versgrenzen über Stille finden, per Spracherkennung zuordnen. Nur die Pausen zwischen den Versen kürzen, sonst nichts ändern. `pruef.py` vergleicht mit dem Original.
- Anfang muss sofort fesseln (Wunsch vom 1.1.2027): volles, bewegtes Bild in Bild 1, kurzer Satz mit überraschender, belegter Aussage (höchstens 3 s), Rezitation spätestens nach etwa 3 s. Danach ruhig: keine Musik, langsame Kamera, weiche Übergänge, Natur sehr leise.
- Arabische KI-Stimme: Wörter mit vollen Vokalzeichen klingen manchmal falsch („أطوال“ statt „أطول“), dann ohne Vokalzeichen aufnehmen und mit Spracherkennung prüfen.
