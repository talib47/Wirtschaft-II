# Wirtschaft II – Lern-App (Makroökonomik)

Vor jeder Arbeit `CLAUDE.md` lesen (Claude-Brücke: gemeinsame Regeln, Aufbau, Bausteine aller Apps, Logbuch).

Live: https://talib47.github.io/Wirtschaft-II/

Eine Datei (`index.html`, Vanilla-JS, kein Framework), gebaut aus den Modulen in `src/`:

```
python3 build.py      # erzeugt index.html neu
```

## Aufbau von `src/`

| Datei | Inhalt |
|---|---|
| `head.html` | Kopf, Icons, Manifest, Bandfarbe Wirtschaft II (`--accent`, `--plate-top`, `--plate-bot`, `--numeral` „II“), Grund-CSS, Knopf „Aa“ |
| `design.css` | Gemeinsames Design aller Apps („Die Reihe“, wortgleich): Farben hell/dunkel, Newsreader-Titel, Platte „Heute“, Tableiste aus Glas mit Symbolen, Knopf „Aa“, Lernkarte mit Stapel. `build.py` setzt sie in `head.html` ein. Schrift in `fonts/` (SIL OFL) |
| `ansicht.css` | Ruhige Ansicht (seit 31.12., in allen Apps wortgleich): keine Trennung im Wort, Kartenrückseite, Zweierkästen, grüne Beispiele. Wird nach `design.css` eingesetzt |
| `core.js` | Speicher (`localStorage`), Geräte-Abgleich über GitHub, Hilfsfunktionen, `judge()` |
| `format.js` | Textformat: Karten-Rückseiten (Listen, Begriff: Erklärung, Formelbox, Vergleichstabelle), Beispielboxen, Kopierhilfe |
| `model.js`, `model2.js` | Rechenaufgaben-Generatoren (Schritte mit Erklärung, 3 Stufen) |
| `content*.js` | Kapitel, Lektionen, Karten, Grafiken, Essays, Rechentypen je Kapitel |
| `cardinfo.js` | Kontextzeile (Vorderseite) und dezente i-Infos (Rückseite) je Karte |
| `wipocc.js` | Links zu passenden Erklärseiten je Lektion |
| `views.js` | Startseite, Kapitel, Lektionen, Karten mit Wiederholungsplan, Statistik |
| `symbols.js` | Symbole und Formeln: Karten in beide Richtungen und Lexikon |
| `recall.js` | Verständnisfragen: erst abrufen, dann Auswahl; eigener Wiederholungsplan (`state.qbox`) |
| `who.js` | „Wer sagt das?“: Aussagen den Denkschulen zuordnen |
| `kreuz.js` | Auswahlkarte `qcRender` mit Gesten (aus BiWi II): Verständnisfragen und „Wer sagt das?“ wie Lernkarten |
| `dump.js`, `auswertung.js`, `aw_daten.js` | Die App wertet eigene Texte aus: „Alles aufschreiben“, Kurzfragen, Essays, Probeklausur; Fachliches nur in `aw_daten.js`, Test: `node tools/auswertung-test.js` |
| `stapel.js`, `stapel_app.js`, `stapel.css` | Lesezeichen auf jeder Seite, Stapel unter Statistik, `STAPEL_OK` für Erledigtes (CLAUDE.md, Regel 13) |
| `glossary.js` | Abkürzungen zum Antippen (`ABBR`): NAIRU, VGR, CME u. a. |
| `session.js` | Tägliche Einheit „Heute“: höchstens vier Schritte, Fragenmix, Plantag mit Probeklausur |
| `plan.js` | Klausurtermin, Probeklausur-Plan, Schwachstellen in der Statistik |
| `gfx2.js` | SVG-Grafiken |
| `exam.js` | Kurzfragen und Probeklausur mit Timer und Selbstbewertung |
| `task.js`, `start.js` | Rechenaufgaben wie Karten mit eigener Zahlentastatur (aus BiWi II), Start, Zoom, Token aus dem Link |
| `export.js`, `pauk.js`, `tools/pdf.py` | „Theorie mitnehmen“: Paukzettel, „Ausführlich“ und Podcast-Auftrag für NotebookLM. Nach jedem `build.py` ausführen: `python3 tools/pdf.py` |
| `check.js` | Vorab-Check für Kurzfragen und Essays nach Schlüsselwörtern, Test: `python3 tools/check-test.py` |

## Geräte-Abgleich

- Fortschritt liegt als `fortschritt.json` im Zweig `fortschritt` dieses Repos (GitHub-Contents-API, neuerer `state.updated` gewinnt, Abgleich alle 30 s).
- Gerät verbinden: `https://talib47.github.io/Wirtschaft-II/#t=<GitHub-Schlüssel>` einmal öffnen.
- Eigene Schlüssel pro App, damit nichts kollidiert: `w2-lernapp-v1`, `w2-gh-token`, `w2-zoom`.

## Neue App nach diesem Muster

1. Neues Repo unter `talib47` anlegen, diesen Inhalt kopieren.
2. In `core.js` `KEY`, `GH.repo`, `GH.tokenKey` und in `start.js` den Zoom-Schlüssel ändern (eigenes Präfix).
3. Titel, Farbe, Icons, `manifest.webmanifest`, Pfade in `head.html` anpassen.
4. `content*.js`, `cardinfo.js`, `wipocc.js`, Generatoren und Grafiken durch eigene Inhalte ersetzen.
5. GitHub Pages aktivieren (Settings → Pages → Branch `main`, Ordner `/`) und dem GitHub-Schlüssel Zugriff auf das neue Repo geben.

## Updates

`build.py` schreibt neben `index.html` auch `version.txt` (Prüfsumme des Inhalts). Die App vergleicht beim Start und beim Zurückkehren ihre Version damit (`src/update.html`): beim Start lädt sie neu, mitten in einer Übung erscheint ein Hinweis zum Antippen. Deshalb immer über `build.py` bauen und `version.txt` mit hochladen.


## Offline

`sw.js` speichert die App-Dateien im Gerät, die App startet auch ohne Internet (Netz höchstens 3 Sekunden, sonst die gespeicherte Kopie). Registrierung am Ende von `src/start.js`. Alle Apps teilen sich `talib47.github.io`: Jede App löscht nur Caches mit eigenem Präfix. Der Lernstand liegt immer zuerst im Gerät und wird abgeglichen, sobald wieder Internet da ist (neuerer Stand gewinnt als Ganzes).

## Prüfskripte

`tools/pruefen/` (aus Politik I): Inhalt, Oberfläche, Tageseinheit, Lernplan. Siehe `tools/pruefen/LIESMICH.md`.
