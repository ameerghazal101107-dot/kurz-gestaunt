# Spiel „Murmelbahn“ (Vorlage für Ratespiele)

Kugeln rollen über Wippen in nummerierte Becher, drei Level (1, 2, 3 Kugeln). Gefragt ist immer nur die orange Kugel. Nach jeder Kugel kippt die Wippe um.

- **Wunsch des Nutzers:** Regeln am Anfang erklären; in jedem Level „Jetzt habt ihr Zeit, das Video zu stoppen“, danach 5 Sekunden nur die Bahn **ohne jede Schrift**; Untertitel nur, wenn gesprochen wird; mittel und schwer wirklich knifflig, aber lösbar; nicht zu viele Kugeln (verwirrt), nacheinander statt durcheinander; angenehme weiche Kugelgeräusche; am Ende Kommentare, Tipps und Folgen.
- **Ablauf:** `stimme.py` (Sprecher 5) → `node plan.js` (Physik und Zeitplan) → `node text.js` (Schrift als durchsichtige Bilder) → `bash alles.sh 0 & bash alles.sh 1` (Bilder, rund 35 Minuten) → `python3 audio.py` → mit ffmpeg zusammensetzen.
- **Neue Level:** in `sim.js` bei `LV` die Startstellung `init` ändern (-1 links, 1 rechts). Immer `python3 pruef.py` laufen lassen: Logik und Kugelbahn müssen gleich sein, kein Eindringen, keine Hänger.
- **Gute Level:** Die Antwort ohne Umkippen muss falsch sein, und die orange Kugel muss auf schon umgekippte Wippen treffen.
- **Pakete:** `npm i three esbuild playwright-core @fontsource/bricolage-grotesque`.
- **Achten auf:** Kugel nie in der Luft stehen lassen (Sperre am Zulauf, Zeitlupe nicht zu langsam); Rückstellen der Bahn nur mit Schnitt.
