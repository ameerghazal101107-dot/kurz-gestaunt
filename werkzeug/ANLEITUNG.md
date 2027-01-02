# Kurz gestaunt: so entsteht ein Video

**Zuerst QUALITAET.md im Hauptordner lesen: Dieser Standard ist Pflicht und geht älteren Angaben zu Bild und Tempo vor.**

Zwei Arten von Videos im Wechsel: Staunen (häufigste) und Rätsel. Islamische Themen laufen seit 31.12.2026 auf einem eigenen arabischen Kanal (Ordner arabisch/), hier also keine Quran-Videos und kein Propheten-Quiz mehr. Alle ruhig und schön anzusehen.
- Staunen: nebenbei eine überraschende, belegte Tatsache, nichts zum Mitdenken.
- Rätsel: siehe eigene Regeln unten.
Länge: nach Thema, von etwa 30 Sekunden bis 2 Minuten. Rätsel eher 30-45 s. Länger als 1 Minute nur, wenn die Geschichte es trägt: dann mehrere Szenen und alle 5-10 Sekunden ein neues Bild. Datei höchstens etwa 50 MB (bei langen Videos stärker komprimieren).
Rhythmus: ungerade Tage (1. bis 29.), 18:00 Uhr. Seit 3.1.2027 werden sonntags alle Videos der Woche gebaut und vom Nutzer mit einem Ja freigegeben.
Format: 1080x1920, 30 fps, deutsche Untertitel (Bricolage Grotesque), KI-Stimme (siehe „Neue Technik“), ruhige selbst erzeugte Musik.
Erste Sekunde: sofort starkes Bild plus Kernaussage. Bedienfelder von TikTok frei halten: Text nur zwischen y=200 und y=1600; ab y=850 nach unten darf rechts von x=920 weder Text noch Wichtiges stehen (Herz, Kommentare usw. liegen darüber). Untertitel also schmaler setzen (höchstens etwa 800 px breit, Mitte bei x=500) als im Feuerwerk-Beispiel, dort war der Text zu breit.

## Hochladen: macht der Nutzer selbst (seit 1.1.2027)

Gilt für beide Kanäle und beide Plattformen und geht allen älteren Angaben zu Metricool, Buffer, Entwürfen und Freigabe vor: **nichts einplanen, nichts posten, keine Entwürfe anlegen.** Nur Videos bauen und schicken, jeweils mit fertigem Text zum Kopieren (auch als `.txt` neben dem Video). Metricool und Buffer nur noch zum Lesen der Zahlen nutzen. Grund: Ein von Hand hochgeladenes TikTok-Video bekam in unter einer Stunde 160 Aufrufe, ein automatisch gepostetes blieb bei 0.

## Neue Technik ab 3.1.2027 (geht älteren Angaben zu Bild und Stimme vor)

Vorlage: `werkzeug/beispiel-sternschnuppen-3d/` (zuerst `LIESMICH.md` lesen). Neue Videos mit dieser 3D-Technik bauen: eigene Szenen, eigenes Farbkonzept, nicht das Sternschnuppen-Video nachbauen. Deutsche Stimme: Supertonic 3, Sprecher 5 (vom Nutzer am 31.12.2026 als „perfekt“ bestätigt, nicht mehr wechseln).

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

Stimme ruhig und langsam (length_scale etwa 1.28-1.4), je Satz mehrere Aufnahmen, beste per Spracherkennung wählen (beispiel-schnee/say.py). Fertigen Ton satzweise prüfen; geht ein Satz in der Musik unter, Musik unter der Stimme weiter absenken oder Satz umformulieren.

## Bisherige Themen
- 2026-12-30 Feuerwerk: warum Blau die schwierigste Farbe ist
- 2026-12-31 Rätsel: 10 Leute stoßen an, wie oft klirrt es (Skripte in beispiel-raetsel/)
- 2027-01-01 Staunen: Schnee und Stille (Skripte in beispiel-schnee/, gutes Vorbild: ein Dorf, eine Nahaufnahme, zurück ins Dorf; Figur Fuchs)

## Geplante Themen (Vorschläge; bei einem besseren aktuellen Anlass oder schwacher Quellenlage tauschen)
- 2027-01-03 Staunen: Sternschnuppen im Januar (Quadrantiden, Datum und Sichtbarkeit vorher prüfen)
- 2027-01-02 gebaut: Spiel „Murmelbahn“ mit 3 Leveln (Vorlage beispiel-murmelbahn/); der Nutzer lädt es am 3. oder 4.1. hoch
- 2027-01-05 Rätsel (gern wieder ein Spiel, siehe unten; oder verschieben, falls die Murmelbahn erst am 4.1. kam): Quiz-Format (Grundlage beispiel-quiz/) zu Tieren, Ländern oder Planeten
- 2027-01-07 Staunen: Honig
- 2027-01-09 Staunen: Polarlichter
- 2027-01-11 Rätsel
- 2027-01-13 Staunen: Katzen
- 2027-01-15 Staunen: Pinguine
- 2027-01-17 Staunen: Eisblumen am Fenster
- 2027-01-19 Rätsel
- 2027-01-21 Staunen: Vollmond (Datum vorher prüfen)
- 2027-01-23 Staunen: Wüstensand
- 2027-01-25 Staunen: Leuchten in der Tiefsee
- 2027-01-27 Rätsel
- 2027-01-29 Staunen: Regenbogen
- Reserve Staunen: Geruch von Regen, Blitze, Wale, Nebel

## Spiele (Wunsch des Nutzers vom 2.1.2027)
Mitmach-Spiele halten wach und bringen Kommentare; eine eigene Reihe auf diesem Kanal, für die Rätsel-Termine bevorzugt. Vorlage und Regeln: beispiel-murmelbahn/LIESMICH.md. Weitere Ideen: Folge dem Glühwürmchen, Was hat sich verändert, Finde den Falschen, Merk dir die Reihenfolge, Schätz mal, Stopp genau in der Mitte. Immer eigene Gestaltung, nichts nachbauen.

## Regeln für Rätsel-Videos
- Leicht und entspannt, wenig oder keine Mathe: optische Täuschung, Suchbild, Finde den Fehler, Fangfrage, kleine Logik.
- Eine einzige Frage, kurze Pause zum Schauen (etwa 3-5 Sekunden), Lösung immer im selben Video, schön aufgelöst.
- Lösung vor dem Rendern nachprüfen: eindeutig und richtig. Eigene Rätsel und eigene Zeichnungen, nichts abkupfern.
- Keine Rätsel über Religion.

## Quiz-Format (Beispielszene in beispiel-quiz/, bereits vom Nutzer gewünscht)
- 7 kurze Fragen von leicht bis unmöglich, 60-90 Sekunden, erste Frage in der ersten Sekunde.
- Vor der Antwort ist das Bild grau, dann 3 Sekunden Countdown, bei der Lösung wird es farbig und bewegt sich. Unten Liste, die sich füllt. "Folgen"-Hinweis kurz vor der letzten Frage.
- Jede Frage braucht eine eigene, detailreiche Zeichnung in der Qualität der Beispielszene. Keine fremden Videos nachbauen.
- Auch für Tiere, Länder, Planeten geeignet.

## Vor jedem Video: Was läuft gerade?
- Per Websuche schauen, worüber in Deutschland gerade gesprochen wird (Wetter, Himmelsereignisse, Feiertage, Tiere, Wissenschaft, Trends auf TikTok und Instagram).
- Passt etwas Aktuelles zum ruhigen Stil, geht es dem geplanten Thema vor; das geplante Thema rückt nach hinten. Dem Nutzer den Tausch kurz nennen.
- Weiterhin tabu: Politik, Unglücke, echte Personen, Gerüchte, fremde Musik, Figuren oder Marken.
