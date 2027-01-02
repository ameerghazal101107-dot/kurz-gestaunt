# 3D-Vers-Video „Sure 91, Verse 1-6“ (Vorlage für Quran-Videos)

- Baut auf `werkzeug/beispiel-sternschnuppen-3d/` auf: `mk.py` setzt `film.js` aus dem dortigen Gerüst und `szenen.js` zusammen; `shaders.js` enthält die Welten (Erde, Sonne, Mond, Tal mit Tag und Nacht, Galaxie).
- Texturen: NASA-Erdbilder aus dem npm-Paket `three-globe`; Wolken und Mond aus `examples/textures/planets` von three.js.
- Verstext im Mushaf-Schriftbild mit `@fontsource/amiri-quran` (arabic-400). Text aus `quran-json`, mit quran.com vergleichen, jeden Vers vergrößert prüfen.
- Rezitation: Originaldatei NNN.mp3, Versgrenzen über Stille finden, per Spracherkennung zuordnen. Nur die Pausen zwischen den Versen kürzen, sonst nichts ändern. `pruef.py` vergleicht mit dem Original.
- **Aufbau von Quran-Videos (Wunsch des Nutzers vom 1.1.2027): ausschließlich die echte Rezitation, KEINE KI-Stimme, weder am Anfang noch am Ende.** Mit Bismillah beginnen, wenn die Sure von Vers 1 an gelesen wird; die Rezitation startet nach etwa 0,35 s, der Text steht ab Bild 1 im Bild. Kein Text und kein Kanalname über oder direkt nach einem Vers. Fragen an die Zuschauer gehören nur in den Beitragstext.
- **Ablauf der Berechnung:** `node run.js base 0 N base.mp4` (Bilder ohne Schrift), `python3 audio3.py` (Ton), dann `node run.js text 0 N base.mp4 audio3.wav fertig.mp4` (Schrift und Ton darüber). So lassen sich Text und Ton ändern, ohne die Bilder neu zu berechnen. Bis etwa 3 s pro Bild (Wüste, Galaxie), für 1:50 Minuten rund 90 Minuten.
- Szenen zusätzlich: stilles Meer mit Licht, Grenze zwischen Dunkel und Licht, Felsenwüste, Oase, Sandsturm, Ebene bei Nacht. Thamud nur als leere Felsen zeigen, nie Menschen, den Propheten oder die Kamelstute.
- Ruhig bleiben: keine Musik, langsame Kamera, weiche Übergänge, Natur mindestens 18 dB leiser als die Rezitation.
- Arabische KI-Stimme: Wörter mit vollen Vokalzeichen klingen manchmal falsch („أطوال“ statt „أطول“), dann ohne Vokalzeichen aufnehmen und mit Spracherkennung prüfen.
