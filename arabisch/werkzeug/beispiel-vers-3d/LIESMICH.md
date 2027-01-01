# 3D-Vers-Video „Sure 91, Verse 1-6“ (Vorlage für Quran-Videos)

- Baut auf `werkzeug/beispiel-sternschnuppen-3d/` auf: `mk.py` setzt `film.js` aus dem dortigen Gerüst und `szenen.js` zusammen; `shaders.js` enthält die Welten (Erde, Sonne, Mond, Tal mit Tag und Nacht, Galaxie).
- Texturen: NASA-Erdbilder aus dem npm-Paket `three-globe`; Wolken und Mond aus `examples/textures/planets` von three.js.
- Verstext im Mushaf-Schriftbild mit `@fontsource/amiri-quran` (arabic-400). Text aus `quran-json`, mit quran.com vergleichen, jeden Vers vergrößert prüfen.
- Rezitation: Originaldatei NNN.mp3, Versgrenzen über Stille finden, per Spracherkennung zuordnen. Nur die Pausen zwischen den Versen kürzen, sonst nichts ändern. `pruef.py` vergleicht mit dem Original.
- **Aufbau von Vers-Videos (Wunsch des Nutzers vom 1.1.2027):** KEIN gesprochener Satz davor. Die Rezitation beginnt sofort (nach etwa 0,5 s), Vers 1 steht ab Bild 1 im Bild, das Bild ist von Anfang an voll und bewegt. Nach dem letzten Vers die sehr ruhige KI-Stimme (Sprecher 9, Tempo 0,78): eine echte Frage mit Fragezeichen, kurze Pause, dann der Hinweis, in welchem Vers die Antwort steht, und die Einladung, die Sure zu Ende zu lesen. Die Antwort muss belegt sein.
- Ruhig bleiben: keine Musik, langsame Kamera, weiche Übergänge, Natur mindestens 18 dB leiser als die Rezitation.
- Arabische KI-Stimme: Wörter mit vollen Vokalzeichen klingen manchmal falsch („أطوال“ statt „أطول“), dann ohne Vokalzeichen aufnehmen und mit Spracherkennung prüfen.
