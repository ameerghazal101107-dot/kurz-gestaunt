# 3D-Film „Sternschnuppen“ (Vorlage für den neuen Standard)

- **Bild:** `shaders.js` enthält die 3D-Szenen (Stein mit Feuer, Studio mit Reiskorn, Erde bei Nacht, Bergsee), `film.js` den Zeitplan, die Kamera, Text und Übergänge, `run.js` berechnet über Chrome (WebGL) und schreibt mit ffmpeg.
  - Standbilder: `mkdir -p s; SC=.5 node run.js still 0 2.4 5.6`. Film: `SC=1 node run.js film 0 768 bild.mp4` (rund 1,2 s pro Bild, 26 s Video in etwa 15 Minuten).
  - Nur einen Abschnitt neu: `node run.js film 744 768 teil.mp4`, danach mit ffmpeg einsetzen.
  - Blender (`bpy`) läuft hier auch, braucht aber 5 bis 15 s pro Bild. Nur für einzelne Bilder nehmen.
- **Pakete:** `npm i playwright-core @fontsource/bricolage-grotesque`; Erdbilder `earth-night.jpg` und `earth-blue-marble.jpg` aus dem npm-Paket `three-globe` (`example/img`).
- **Stimme:** Supertonic 3, Sprecher 5, `lang: de`, Tempo 0,84–1,13. Jeden Satz oft aufnehmen, per Whisper prüfen (auch mit Rauschen), die lebendigste klare Aufnahme nehmen. Modell: siehe `arabisch/ANLEITUNG.md`. KI-Kennzeichnung nötig.
- **Ton:** `audio.py` baut alle Geräusche selbst. Stimme mindestens 5 dB über dem Rest, am Ende ca. -14 LUFS. Kein einstufiges `loudnorm` (macht alles gleich laut), nur `volume` und `alimiter`.
- **Bewährt:** Widerspruch als Einstieg (riesiges Bild, winzige Wahrheit); harter Farbwechsel nach 2,4 s; Text nie doppelt; letzter Moment geht in Bild 1 über.
- **Beim Prüfen gefunden, darauf achten:** zu helle Glut verdeckt das Motiv; Untertitel über Beschriftungen; Figuren ohne Farbe wirken schnell bedrohlich; Größensprünge an Übergängen (Bild für Bild ansehen).
- **Fakten und Quellen:** höchstens millimetergroß und glühende Luft (dlr.de), 41 km/s und Maximum 4.1.2027 gegen 4:25 Uhr MEZ (starwalk.space nach IMO, sterngucker.de). Hamburg–München ca. 612 km Luftlinie / 41 km/s = 15 s.
