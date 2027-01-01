# Werwolf

Web-App, mit der eine Lehrkraft Werwolf in der Klasse leitet. Schüler treten per QR-Code bei, sehen ihre Karte und stimmen am Handy ab. Reines HTML/JS ohne Build und ohne Pakete, veröffentlicht über GitHub Pages. Texte, Kommentare und Commits auf Deutsch.

## Aufbau
- `index.html`: Oberfläche, Styles, Datenbankzugriff. Teil „SPIELLEITUNG“ (Zustand `H`, Spiel `H.G`) und Teil „SCHÜLERANSICHT“ (Zustand `ST`). Mit Raumcode hinter `#` startet die Schüleransicht, sonst die Spielleitung.
- `spiel.js`: Spiellogik ohne Oberfläche, in Node per `require` testbar. Rollen in `ROLES`, Aufrufreihenfolge der Nacht in `ORDER`.
- `database.rules.json`: Firebase-Regeln. Sie wirken erst, wenn sie in der Firebase-Konsole veröffentlicht sind.
- `qr.js`: fremde Bibliothek, nicht ändern.

## Ablauf der Daten
- Die Spielleitung rechnet alles und schreibt `rooms/<code>/pub` (für alle) und `priv/<uid>` (nur eigene Karte). Schüler schreiben nur `join/<uid>` und `votes/<uid>`.
- `pub/phase` bleibt immer `lobby`, die echte Phase steht in `pub/ph`.
- Steigt `pub/rev`, laden die Handys `priv` oder `join` neu. Deshalb `rev` nie vor den Daten erhöhen, auf die es hinweist.

## Regeln
- Geheime Rollen nie in `pubState()` aufnehmen.
- Spielzüge nur über `commit()`, sonst funktioniert „Zurück“ nicht.
- Neue gespeicherte Felder in `cleanG`, `cleanH`, `cleanX`, `cleanPub` oder `cleanPriv` eintragen, sonst fehlen sie nach dem Neuladen.
- Fremden Text (Namen) immer mit `esc()` ausgeben.
- Bei jeder Änderung an App-Dateien die Version `APP` in `sw.js` hochzählen.
- Vor dem Push die Prüfliste in `SECURITY.md` durchgehen, größere Änderungen in `ARBEITSPROTOKOLL.md` notieren.

## Testen
Kein Testpaket im Repo. Logik in Node mit `require('./spiel.js')`, Oberfläche mit Playwright. Nie gegen die echte Datenbank testen, sondern mit dem Firebase-Emulator (Auth und Database) und den Regeln aus `database.rules.json`.
