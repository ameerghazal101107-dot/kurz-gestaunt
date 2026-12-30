# Kurz gestaunt: so entsteht ein Video

Stil: ruhig, schön anzusehen, nebenbei eine überraschende, belegte Tatsache. Kein Quiz, keine Mathe-Aufgaben, keine Fragen zum Mitdenken.
Format: 1080x1920, 30 fps, 25-35 s, deutsche Untertitel (Bricolage Grotesque), KI-Stimme "Thorsten" (CC0), ruhige selbst erzeugte Musik.
Erste Sekunde: sofort starkes Bild plus Kernaussage. Text zwischen y=200 und y=1500, rechts 100 px frei.

## Einrichten (Arbeitsordner: stimme/ und staunen/ nebeneinander)
- Stimme: https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-de_DE-thorsten-high.tar.bz2 (in stimme/ entpacken)
- Spracherkennung zum Prüfen: https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.tar.bz2 (in stimme/ entpacken)
- pip install --break-system-packages piper-tts sherpa-onnx scipy numpy
- in staunen/: npm i @napi-rs/canvas @fontsource/bricolage-grotesque

## Ablauf (Beispiel in beispiel-feuerwerk/)
1. say.py (aus stimme/ starten): Sätze sprechen, schreibt l0.wav... und len.json nach staunen/, prüft mit Spracherkennung
2. plan.py: Zeitplan aus den Satzlängen -> plan.json
3. audio.py: Stimme + Musik + Geräusche -> audio.wav
4. node draw.js stills 0 3 6 ... -> stills.jpg ansehen; danach node draw.js render
5. chk.py: Verständlichkeit im fertigen Ton prüfen

Für jedes Thema wird die Szene in draw.js neu gezeichnet; Untertitel, Stimme und Musik bleiben im selben Stil.

## Bisherige Themen
- 2026-12-30 Feuerwerk: warum Blau die schwierigste Farbe ist

## Geplante Themen (Vorschläge; bei einem besseren aktuellen Anlass oder schwacher Quellenlage tauschen)
- 2027-01-01: Schnee und Stille
- 2027-01-03: Sternschnuppen im Januar (Quadrantiden, Datum und Sichtbarkeit vorher prüfen)
- 2027-01-05: Polarlichter
- 2027-01-07: Katzen
- 2027-01-09: Eisblumen am Fenster
- 2027-01-11: Leuchten in der Tiefsee
- 2027-01-13: Der Geruch von Regen
- 2027-01-15 (Freitag): Quran-Video, Vers über die Natur (Regeln unten)
- 2027-01-17: Wüstensand
- 2027-01-19: Blitze
- 2027-01-21: Vollmond (Datum vorher prüfen)
- 2027-01-23: Honig
- 2027-01-25: Wale
- 2027-01-27: Nebel
- 2027-01-29 (Freitag): Quran-Video, Vers über die Natur (Regeln unten)
- Reserve: Pinguine, Regenbogen

## Regeln für Quran-Videos (gehen den allgemeinen Stilregeln vor)
- Arabischen Vers wörtlich aus einer verlässlichen Quelle übernehmen und mit einer zweiten vergleichen; Sure und Versnummer im Bild nennen.
- Übersetzung nur aus einer benannten, frei nutzbaren Ausgabe (z. B. Max Henning, 1901); Übersetzer im Bild oder Text nennen.
- Keine KI-Stimme, weder für die arabische Rezitation noch für die Übersetzung. Nur Text und Naturgeräusche, keine Musik. Echte Rezitation nur mit klarer Erlaubnis zur Nutzung.
- Bilder: Natur, Muster, Schrift. Keine Propheten, keine Menschen.
- Keine eigene Auslegung, keine religiösen Urteile, keine reißerischen Aufhänger, keine angeblichen "Wunder"-Beweise.
- Beim Entwurf den Nutzer ausdrücklich bitten, arabischen Text und Übersetzung zu prüfen.

## Ramadan 2027 (voraussichtlich 8. Februar bis 8. März, Eid al-Fitr um den 9. März; Datum vorher prüfen)
- 2027-02-07: Ramadan-Video zum Vorabend
- Während des Ramadan: jedes zweite Video ein Quran-Video nach den Regeln oben, dazwischen normale Themen (tagsüber nicht mit Essen oder Trinken locken)

## Vor jedem Video: Was läuft gerade?
- Per Websuche schauen, worüber in Deutschland gerade gesprochen wird (Wetter, Himmelsereignisse, Feiertage, Tiere, Wissenschaft, Trends auf TikTok und Instagram).
- Passt etwas Aktuelles zum ruhigen Stil, geht es dem geplanten Thema vor; das geplante Thema rückt nach hinten. Dem Nutzer den Tausch kurz nennen.
- Weiterhin tabu: Politik, Unglücke, echte Personen, Gerüchte, fremde Musik, Figuren oder Marken.
