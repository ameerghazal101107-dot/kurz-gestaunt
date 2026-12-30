# Kurz gestaunt: so entsteht ein Video

Drei Arten von Videos im Wechsel: Staunen (häufigste), Rätsel, Quran. Alle ruhig und schön anzusehen.
- Staunen: nebenbei eine überraschende, belegte Tatsache, nichts zum Mitdenken.
- Rätsel und Quran: siehe eigene Regeln unten.
Länge: nach Thema, von etwa 30 Sekunden bis 2 Minuten. Rätsel eher 30-45 s. Länger als 1 Minute nur, wenn die Geschichte es trägt: dann mehrere Szenen und alle 5-10 Sekunden ein neues Bild. Datei höchstens etwa 50 MB (bei langen Videos stärker komprimieren).
Format: 1080x1920, 30 fps, deutsche Untertitel (Bricolage Grotesque), KI-Stimme "Thorsten" (CC0), ruhige selbst erzeugte Musik.
Erste Sekunde: sofort starkes Bild plus Kernaussage. Bedienfelder von TikTok frei halten: Text nur zwischen y=200 und y=1600; ab y=850 nach unten darf rechts von x=920 weder Text noch Wichtiges stehen (Herz, Kommentare usw. liegen darüber). Untertitel also schmaler setzen (höchstens etwa 800 px breit, Mitte bei x=500) als im Feuerwerk-Beispiel, dort war der Text zu breit.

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
- 2026-12-31 Rätsel: 10 Leute stoßen an, wie oft klirrt es (Skripte in beispiel-raetsel/)

## Geplante Themen (Vorschläge; bei einem besseren aktuellen Anlass oder schwacher Quellenlage tauschen)
- 2027-01-01 Staunen: Schnee und Stille
- 2027-01-03 Staunen: Sternschnuppen im Januar (Quadrantiden, Datum und Sichtbarkeit vorher prüfen)
- 2027-01-05 Rätsel: Propheten-Quiz, 7 Fragen auf Deutsch (Regeln unten, Grundlage beispiel-quiz/)
- 2027-01-07 Quran: Vers über die Natur
- 2027-01-09 Staunen: Polarlichter
- 2027-01-11 Rätsel
- 2027-01-13 Staunen: Katzen
- 2027-01-15 Quran: Vers über die Natur
- 2027-01-17 Staunen: Eisblumen am Fenster
- 2027-01-19 Rätsel
- 2027-01-21 Staunen: Vollmond (Datum vorher prüfen)
- 2027-01-23 Quran: Vers über die Natur
- 2027-01-25 Staunen: Leuchten in der Tiefsee
- 2027-01-27 Rätsel
- 2027-01-29 Quran: Vers über die Natur
- Reserve Staunen: Geruch von Regen, Wüstensand, Blitze, Honig, Wale, Nebel, Pinguine, Regenbogen

## Regeln für Rätsel-Videos
- Leicht und entspannt, wenig oder keine Mathe: optische Täuschung, Suchbild, Finde den Fehler, Fangfrage, kleine Logik.
- Eine einzige Frage, kurze Pause zum Schauen (etwa 3-5 Sekunden), Lösung immer im selben Video, schön aufgelöst.
- Lösung vor dem Rendern nachprüfen: eindeutig und richtig. Eigene Rätsel und eigene Zeichnungen, nichts abkupfern.
- Religion nur im Propheten-Quiz mit den folgenden Regeln, sonst keine Rätsel über Religion.

## Quiz-Format (Beispielszene in beispiel-quiz/, bereits vom Nutzer gewünscht)
- 7 kurze Fragen von leicht bis unmöglich, 60-90 Sekunden, erste Frage in der ersten Sekunde.
- Vor der Antwort ist das Bild grau, dann 3 Sekunden Countdown, bei der Lösung wird es farbig und bewegt sich. Unten Liste, die sich füllt. "Folgen"-Hinweis kurz vor der letzten Frage.
- Jede Frage braucht eine eigene, detailreiche Zeichnung in der Qualität der Beispielszene. Keine fremden Videos nachbauen.
- Auch für Tiere, Länder, Planeten geeignet.

## Regeln für das Propheten-Quiz
- Jede Antwort im Quran nachprüfen und Sure:Vers im Posttext nennen; nur eindeutige Fragen.
- Propheten und Engel nie darstellen, auch nicht als Schatten; nur Orte, Tiere, Gegenstände.
- Zu jedem Namen "Friede sei mit ihm". Keine Musik, nur Naturgeräusche und Ticken. KI-Stimme ist hier erlaubt (Quizfragen, keine Verse).
- Nutzer beim Entwurf bitten, den Inhalt genau zu prüfen.
- Beispiel fertig: Musa, das Meer teilt sich (26:63).

## Regeln für Quran-Videos (gehen den allgemeinen Stilregeln vor)
- Arabischen Vers wörtlich aus einer verlässlichen Quelle übernehmen und mit einer zweiten vergleichen; Sure und Versnummer im Bild nennen.
- Übersetzung nur aus einer benannten, frei nutzbaren Ausgabe (z. B. Max Henning, 1901); Übersetzer im Bild oder Text nennen.
- Keine KI-Stimme, weder für die arabische Rezitation noch für die Übersetzung. Nur Text und Naturgeräusche, keine Musik. Echte Rezitation nur mit klarer Erlaubnis zur Nutzung.
- Bilder: Natur, Muster, Schrift. Keine Propheten, keine Menschen.
- Keine eigene Auslegung, keine religiösen Urteile, keine reißerischen Aufhänger, keine angeblichen "Wunder"-Beweise.
- Beim Entwurf den Nutzer ausdrücklich bitten, arabischen Text und Übersetzung zu prüfen.

## Ramadan 2027 (voraussichtlich 8. Februar bis 8. März, Eid al-Fitr um den 9. März; Datum vorher prüfen)
- 2027-02-07: Ramadan-Video zum Vorabend
- Während des Ramadan: jedes zweite Video ein Quran-Video nach den Regeln oben, dazwischen Staunen und Rätsel (tagsüber nicht mit Essen oder Trinken locken)

## Vor jedem Video: Was läuft gerade?
- Per Websuche schauen, worüber in Deutschland gerade gesprochen wird (Wetter, Himmelsereignisse, Feiertage, Tiere, Wissenschaft, Trends auf TikTok und Instagram).
- Passt etwas Aktuelles zum ruhigen Stil, geht es dem geplanten Thema vor; das geplante Thema rückt nach hinten. Dem Nutzer den Tausch kurz nennen.
- Weiterhin tabu: Politik, Unglücke, echte Personen, Gerüchte, fremde Musik, Figuren oder Marken.
