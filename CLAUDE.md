# Prüfungsvorbereitung

Statische Lernseite auf Deutsch, ohne Build, ohne Server, ohne Abhängigkeiten. Gestaltung nach der Lernapp (`../2026-11_Lernapp`).

## Feste Regeln

- Muss per Doppelklick (`file://`) **und** über https laufen: nur klassische `<script src>`, keine ES-Module, kein `fetch()` auf eigene Dateien.
- Die Seite ist für GitHub Pages gedacht, also öffentlich. Nur selbst formulierte Inhalte und erfundene Firmen, keine Originalseiten aus Prüfungen, keine persönlichen Daten.
- Vor dem Veröffentlichen fragen.
- `<github-name>.github.io` teilt sich den Speicher mit anderen Apps: localStorage-Schlüssel beginnen mit `pv.`, der Cache mit `pruefungsvorbereitung-`.
- Nach Änderungen an Dateien `VERSION` in `app/sw.js` hochzählen, neue Dateien dort in `DATEIEN` eintragen.
- Dunkle Farben stehen in `style.css` zweimal (Media Query und `data-theme="dark"`): immer beide ändern.
- Touch-Ziele mindestens 2.5rem, Eingabefelder mindestens 16 px Schrift (sonst zoomt iOS).

## Dateien

| Datei | Aufgabe |
|---|---|
| `app/kern.js` | `PV`: nimmt Inhalte an, Lernstand, Wiederholung, Tagesziel, Import |
| `app/app.js` | Ansichten, Navigation über `#/…`, Klicks zentral über `data-act` in `AKT` |
| `app/inhalte/teil1–3.js` | Themen mit Zusammenfassung und Fragen |
| `app/inhalte/abkuerzungen.js` | Abkürzungen, werden im Text automatisch antippbar |
| `app/inhalte/tests.js` | Textaufgaben |
| `app/sw.js` | Offline-Betrieb |

## Format der Inhalte

```js
PV.thema({ id, teil: 1, titel, vorjahr: 18, vorjahrText: '…', text: `…`,
  karten: [['Frage', 'Antwort']],
  mc: [['Frage', ['+richtig', 'falsch', 'falsch', 'falsch'], 'Erklärung']],  // + = richtig, mehrere möglich, höchstens 4
  offen: [['Frage', ['Stichpunkt', 'Stichpunkt']]] });
PV.abkuerzungen([['RTO', 'Recovery Time Objective', 'Erklärung', 'Sicherheit']]);
PV.test({ id, teil, titel, minuten, untertitel, situation: `…`,
  aufgaben: [{ titel, text: `…`, loesung: ['…'], bewertung: [['Teilleistung', 5]] }] });  // zusammen 100 Punkte
```

Texte: `##`, `-`, `1.`, `> ` (Hinweis), `**fett**`, `*kursiv*`, Tabellen mit `|` (erste Zeile ist der Kopf, **keine** Trennzeile).

Der Lernstand hängt am Wortlaut der Frage. Wer eine Frage umformuliert, setzt ihren Stand zurück. Antworten lassen sich gefahrlos ändern. Test-`id`s und die Reihenfolge der Aufgaben in einem Test nicht ändern.

## Testen

`python3 -m http.server 8741 --bind 127.0.0.1` in `app/`, dann Desktop und 375 px Breite prüfen, jeweils hell und dunkel.
