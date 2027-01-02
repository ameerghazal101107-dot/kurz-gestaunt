# سؤال ونور (soal.wa.noor): arabischer Kanal mit islamischen Videos

**Zuerst QUALITAET.md im Hauptordner lesen: Dieser Standard ist Pflicht und geht älteren Angaben zu Bild und Tempo vor.**

Ziel: den Menschen Wissen bringen, ruhig und schön. Nicht immer nur Fragen. Sprache: Arabisch, von rechts nach links, Schrift Cairo.
Rhythmus: dienstags und freitags, 18:00 Uhr Europe/Berlin. Veröffentlicht wird über Buffer, nie ohne ausdrückliches Ja des Nutzers. Seit 3.1.2027 werden sonntags alle Videos der Woche gebaut und mit einem Ja freigegeben.

## Hochladen: macht der Nutzer selbst (seit 1.1.2027)

Gilt für beide Kanäle und beide Plattformen und geht allen älteren Angaben zu Metricool, Buffer, Entwürfen und Freigabe vor: **nichts einplanen, nichts posten, keine Entwürfe anlegen.** Nur Videos bauen und schicken, jeweils mit fertigem Text zum Kopieren (auch als `.txt` neben dem Video). Metricool und Buffer nur noch zum Lesen der Zahlen nutzen. Grund: Ein von Hand hochgeladenes TikTok-Video bekam in unter einer Stunde 160 Aufrufe, ein automatisch gepostetes blieb bei 0.

## Neue Bildtechnik ab 3.1.2027 (geht älteren Angaben zum Bild vor)

Vorlagen: `werkzeug/beispiel-sternschnuppen-3d/` und für Verse `arabisch/werkzeug/beispiel-vers-3d/` (zuerst die `LIESMICH.md` lesen). Neue Videos mit dieser 3D-Technik bauen, mit eigenen Szenen und eigenem Farbkonzept.
- **Wissen und Prophetengeschichten:** starker erster Blick, Kamerafahrten, Licht, passende Geräusche. Propheten und Engel nie darstellen, auch nicht als Schatten, Licht oder von hinten.
- **Quran-Verse: nur die echte Rezitation, keine KI-Stimme im ganzen Video; sofort mit der Rezitation beginnen** (Aufbau in `werkzeug/beispiel-vers-3d/LIESMICH.md`, geht allen älteren Angaben zu Einstieg, Schluss und Stimme vor). Ruhige Natur in 3D, langsame Kamera, keine Musik, keine Effekte, keine Blitze, keine springenden Wörter. Nur echte Rezitation und Stille. Der Vers steht ruhig und vollständig im Bild.
- Stimme bleibt: Supertonic 3, Sprecher 9, arabisch, ruhig.
- Arabische Schrift im neuen Verfahren erst als Standbild prüfen: Verbindung der Buchstaben, Richtung, Vokalzeichen.

## Vier Arten im Wechsel
1. Wissen: kurze, überraschende, belegte Dinge (z. B. warum der Ramadan jedes Jahr früher beginnt, warum eine Sure "Die Biene" heißt)
2. Geschichten der Propheten, kurz erzählt, nur nach Quran mit Stellenangabe
3. Quran-Vers mit Natur (freitags bevorzugt)
4. Quiz: höchstens jedes vierte Video

## Feste Regeln
- Jede Aussage mit Quelle (Sure:Vers oder verlässliche Seite, mindestens zwei Quellen prüfen); Quelle in den Posttext. Unsichere oder umstrittene Überlieferungen weglassen.
- Keine eigenen Urteile, was erlaubt oder verboten ist. Keine Auslegung, keine "Wunder"-Beweise, nichts gegen andere Gruppen.
- Propheten und Engel nie darstellen, auch nicht als Schatten.
- Nutzer bei jedem Entwurf bitten, Inhalt und arabischen Text genau zu prüfen.
- Bedienfelder von TikTok frei halten: ab y=850 nach unten nichts Wichtiges rechts von x=920.

## Stimme (Wunsch des Nutzers: niemand soll lesen müssen)
- Jeder Text im Bild, der kein Vers ist (Einstieg, Schluss, Wissen, Geschichten), wird vorgelesen: ganz ruhig, warm, langsam, angenehm. Text bleibt zusätzlich im Bild.
- Ausnahme (Wunsch des Nutzers, 31.12.2026): Sure, Versnummer und Name des Rezitators werden NICHT vorgelesen. Sie stehen nur nach dem Vers etwa 4 Sekunden als Text im Bild und im Posttext.
- Stimme: Supertonic 3 (sherpa-onnx, Paket sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 aus den k2-fsa/sherpa-onnx-Releases, tts-models), Sprecher 9, Sprache ar, Tempo 0.80-0.92. Lizenz OpenRAIL-M: Nutzung erlaubt, Video als KI-erzeugt kennzeichnen (isAiGenerated true).
- Text mit Vokalzeichen eingeben, mehrere Aufnahmen machen, mit Whisper prüfen, beste nehmen (stimme_auswahl.py).
- KI-Stimme und Rezitation nie übereinander; nach dem Vers den Nachhall ausklingen lassen. KI-Stimme etwas leiser als die Rezitation.
- Lehnt der Nutzer die Stimme ab oder wünscht er eine andere, hier eintragen. Die Testmodelle kareem und dii nicht verwenden.

## Regeln für Quran-Videos (gehen den allgemeinen Stilregeln vor)
- Arabischen Vers wörtlich aus einer verlässlichen Quelle übernehmen und mit einer zweiten vergleichen; Sure und Versnummer im Bild nennen.
- Übersetzung nur aus einer benannten, frei nutzbaren Ausgabe (z. B. Max Henning, 1901); Übersetzer im Bild oder Text nennen.
- Keine KI-Stimme für Verse, weder für die arabische Rezitation noch für die Übersetzung; nur für die Texte davor und danach. Keine Musik. Vers-Videos mit echter Rezitation, siehe nächster Abschnitt.
- Bilder: Natur, Muster, Schrift. Keine Propheten, keine Menschen.
- Keine eigene Auslegung, keine religiösen Urteile, keine reißerischen Aufhänger, keine angeblichen "Wunder"-Beweise.
- Beim Entwurf den Nutzer ausdrücklich bitten, arabischen Text und Übersetzung zu prüfen.

## Echte Rezitation (Wunsch des Nutzers)
- Rezitator: Maher al-Muaiqly, Hafs. Aufnahme laut Beschreibung im Studio des König-Fahd-Komplexes entstanden; der Komplex stellt seine Rezitationen zur allgemeinen Nutzung frei. Quelle: https://archive.org/details/mushaf-almuaiqly, Datei je Sure: https://archive.org/download/mushaf-almuaiqly/094.mp3 (Nummer = Sure).
- Yasser ad-Dosari (Lieblingsrezitator des Nutzers) erst, wenn eine klare Erlaubnis vorliegt; Kontaktformular: https://safwatulqurra.net/contact
- Woher die Datei kommt: direkt von archive.org laden (curl -sSL -o NNN.mp3 https://archive.org/download/mushaf-almuaiqly/NNN.mp3). Der Nutzer hat archive.org und *.archive.org am 31.12.2026 in seinen Einstellungen freigegeben; getestet, funktioniert. Die Rezitationsdateien nicht in dieses öffentliche Repository legen.
- Geht der Download einmal nicht (Status 403): nicht umgehen und keine fremden Kopien nehmen, sondern dem Nutzer sagen, dass er die Freigabe unter claude.ai/settings/capabilities prüfen soll, und ihm den Link zur Datei geben. Bis dahin ein Wissens-Video ohne Vers machen.
- Nur die Originalaufnahme, nie eine nachgebaute Stimme. Nur zuschneiden und Lautstärke anpassen, keine Effekte, nicht mitten im Vers schneiden, Reihenfolge und Pausen zwischen Versen lassen.
- Prüfen: Pausen zählen (Basmala + Anzahl der Verse) und jeden Vers mit Whisper (Arabisch) abhören; muss zum Text passen.
- Wörter einblenden, wenn sie rezitiert werden (Wortanfänge aus dem Spektrogramm). Naturgeräusche während der Rezitation mindestens 18 dB leiser als die Stimme, kein Vogelgesang über dem Vers.
- Rezitator im Bild und im Posttext nennen, dazu die Quelle.
- Beispiel: werkzeug/beispiel-vers-rezitation/ (draw.js, audio.py; Zeitversatz O = Aufnahmezeit minus Videozeit).

## Regeln für das Propheten-Quiz
- Jede Antwort im Quran nachprüfen und Sure:Vers im Posttext nennen; nur eindeutige Fragen.
- Propheten und Engel nie darstellen, auch nicht als Schatten; nur Orte, Tiere, Gegenstände.
- Zu jedem Namen "Friede sei mit ihm". Keine Musik, nur Naturgeräusche und Ticken. KI-Stimme ist hier erlaubt (Quizfragen, keine Verse).
- Nutzer beim Entwurf bitten, den Inhalt genau zu prüfen.
- Beispielszene in werkzeug/beispiel-quiz/: Musa, das Meer teilt sich (26:63).

## Ramadan 2027 (voraussichtlich 8. Februar bis 8. März, Eid al-Fitr um den 9. März; Datum vorher prüfen)
- 2027-02-07: Ramadan-Video zum Vorabend
- Während des Ramadan: jedes zweite Video ein Quran-Video nach den Regeln oben, dazwischen Staunen und Rätsel (tagsüber nicht mit Essen oder Trinken locken)

## Verse prüfen (Wunsch des Nutzers)
- Pflicht vor jedem Vers-Video: Text mit quran.com und dem Paket quran-json vergleichen. Ist quran.ai (offizielles Plugin der Quran Foundation) verbunden, zusätzlich damit prüfen.
- Ergebnis dem Nutzer nennen: welche Quellen verglichen wurden.

## Technik (Beispiel in werkzeug/beispiel-vers/)
- npm i @napi-rs/canvas @fontsource/amiri @fontsource/cairo quran-json; pip: scipy numpy. draw.js (stills / voll / render) zeichnet, audio.py erzeugt Naturgeräusche.
- Verstext: Paket quran-json zum Nachschlagen, zusätzlich mit quran.com vergleichen. In der Schrift Amiri die übliche Schreibung mit normalem Sukun und Tanwin verwenden; die Sonderzeichen U+06E1 und U+0657 zeigt Amiri falsch an.
- Verszeilen mit viel Abstand setzen (Beispiel: Grundlinien 300 px auseinander), damit Vokalzeichen einer Zeile nicht unter der anderen Zeile stehen. Immer ein Bild in voller Größe vergrößert prüfen.

## Buffer
- Organisation "My organization" 6b359b8ba075dbdab16062d2, TikTok 6b359fe4ff36e1dda24e2f61, Instagram 6b35a187ff36e1dda24e5b74 (beide soal.wa.noor)
- upload_asset mit raw.githubusercontent.com-Link, dann je Kanal create_post als Entwurf (saveToDraft).

## Bisherige Videos
- 2027-01-01 Quran-Vers: Sure 94, Verse 5-6 (Sturm wird Morgen, Baum blüht auf), mit Rezitation: videos/Vers-01-Sure-94.mp4

## Nächste Themen (Vorschläge)
- 2027-01-05 Wissen: Warum beginnt der Ramadan jedes Jahr früher?
- 2027-01-08 Quran-Vers mit Natur: Sure 93, Verse 1-5 (Nacht wird Morgen), Datei 093.mp3
- 2027-01-12 Geschichte: Yunus im Bauch des Fisches
- 2027-01-15 Quran-Vers: neuen Vers wählen (Sure 91 ist fertig: ganze Sure am 2.1.2027, Kurzfassung Verse 1-6 liegt als videos/Vers-02-Sure-91.mp4 bereit, aber noch mit KI-Stimme am Schluss)
- 2027-01-19 Quiz oder Wissen: die Sure "Die Biene"
- 2027-01-22 Quran-Vers mit Natur: Sure 88, Verse 17-20 (Kamele, Himmel, Berge, Erde), Datei 088.mp3
- 2027-01-29 Quran-Vers mit Natur: Sure 78, Verse 6-11 (Erde, Berge, Schlaf, Nacht, Tag), Datei 078.mp3
