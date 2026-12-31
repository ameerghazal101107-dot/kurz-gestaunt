# سؤال ونور (soal.wa.noor): arabischer Kanal mit islamischen Videos

Ziel: den Menschen Wissen bringen, ruhig und schön. Nicht immer nur Fragen. Sprache: Arabisch, von rechts nach links, Schrift Cairo.
Rhythmus: dienstags und freitags, 18:00 Uhr Europe/Berlin. Veröffentlicht wird über Buffer, nie ohne ausdrückliches Ja des Nutzers.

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

## Stimme
- Noch offen: Der Nutzer klärt Programm und Namen der gewünschten KI-Stimme. Bis dahin nur Videos ohne Stimme (Text, Naturgeräusche). Die Testmodelle kareem und dii nicht für Veröffentlichungen verwenden (Lizenz unklar bzw. nicht kommerziell).

## Regeln für Quran-Videos (gehen den allgemeinen Stilregeln vor)
- Arabischen Vers wörtlich aus einer verlässlichen Quelle übernehmen und mit einer zweiten vergleichen; Sure und Versnummer im Bild nennen.
- Übersetzung nur aus einer benannten, frei nutzbaren Ausgabe (z. B. Max Henning, 1901); Übersetzer im Bild oder Text nennen.
- Keine KI-Stimme, weder für die arabische Rezitation noch für die Übersetzung. Nur Text und Naturgeräusche, keine Musik. Echte Rezitation nur mit klarer Erlaubnis zur Nutzung.
- Bilder: Natur, Muster, Schrift. Keine Propheten, keine Menschen.
- Keine eigene Auslegung, keine religiösen Urteile, keine reißerischen Aufhänger, keine angeblichen "Wunder"-Beweise.
- Beim Entwurf den Nutzer ausdrücklich bitten, arabischen Text und Übersetzung zu prüfen.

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
- 2027-01-01 Quran-Vers: Sure 94, Verse 5-6 (Sturm wird Morgen, Baum blüht auf)

## Nächste Themen (Vorschläge)
- 2027-01-05 Wissen: Warum beginnt der Ramadan jedes Jahr früher?
- 2027-01-08 Quran-Vers mit Natur
- 2027-01-12 Geschichte: Yunus im Bauch des Fisches
- 2027-01-15 Quran-Vers mit Natur
- 2027-01-19 Quiz (nur mit geklärter Stimme, sonst Wissen: die Sure "Die Biene")
