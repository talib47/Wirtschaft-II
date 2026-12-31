# Prüfskripte (übernommen aus Politik I, 03.12.)

Die Skripte laden die gebaute `index.html` unter `http://localhost:8766/Wirtschaft-II/`. Einen Server dafür im Ordner über dem Repo starten (z. B. `python3 -m http.server 8766`) oder einen kurzlebigen Server im selben Node-Prozess.

| Skript | prüft | Aufruf |
|---|---|---|
| `inhalt.js` | Fragenqualität (richtige Antwort die längste, Begründung je falscher Option), doppelte IDs, fett gedruckte Begriffe ohne Übung | `node tools/pruefen/inhalt.js` |
| `oberflaeche.js` | alle Ansichten in iPhone, iPad hoch/quer, hell/dunkel, Schrift 80/180 %: Konsolenfehler, Überlauf, Kontrast AA, Tippflächen, fehlende Beschriftungen | `node tools/pruefen/oberflaeche.js Wirtschaft-II <ordner> noshots` |
| `umbruch.js` | Wörter, die mitten im Wort umbrechen, zu breite Tabellen und Text, der aus seiner Zelle ragt (alle Lektionen und Karten, iPad und Handy) | `node tools/pruefen/umbruch.js` |
| `tageseinheit.js` | Tageseinheit für neu (Drehung von Schritt 3 über sechs Tage), mittendrin, nach Pause, Plantag, kurz vor dem Stichtag | `node tools/pruefen/tageseinheit.js` |
| `lernplan.py` | Minuten je Abend bis zum Stichtag | `python3 tools/pruefen/lernplan.py` |
