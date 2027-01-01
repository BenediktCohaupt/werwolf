# Sicherheit

## Dienste
| Dienst | Zweck | Grenze in der App |
|---|---|---|
| Firebase Realtime Database (Belgien) | Raum, Karten, Stimmen | 12 Anfragen pro Sekunde |
| identitytoolkit / securetoken (Google) | anonyme Anmeldung | 3 Anfragen in 10 Sekunden |

Es werden keine Schriften nachgeladen (Systemschrift). Jede Anfrage bricht nach 8 Sekunden ohne Antwort ab und wird neu versucht.

Bei 429/503 wartet die App (Retry-After, sonst 0,8/1,6/3,2 s), höchstens 3 Wiederholungen.

## Wer darf was?
- Schüler lesen nur den öffentlichen Stand und die **eigene** Karte. Fremde Rollen erreichen ihr Handy nicht.
- Abstimmen können nur Lebende mit Stimmrecht, nur für sich selbst und nur bei offener Abstimmung.
- Nur wer den Raum geöffnet hat, kann ihn verändern. Räume lassen sich nicht auflisten.
- Räume, die älter als 24 Stunden sind, darf jeder Angemeldete löschen.

## Wiedereinstieg über den Namen
In der Datenbank bleibt `pub/phase` immer `lobby`, damit sich Handys auch im laufenden Spiel melden dürfen; die echte Phase steht in `pub/ph`. Eine Meldung allein zeigt keine Rolle: Erst wenn die Spielleitung „Zulassen“ tippt, wandert die Karte auf das neue Handy.

## Überfüllter Warteraum
Die Datenbankregeln können Anmeldungen nicht zählen. Deshalb entscheidet die App der Spielleitung, wer mitspielt (`H.in`): Wer zuerst da war, behält seinen Platz, ab 40 Spielern wartet der Rest. Mit „Einzeln zulassen“ kommt niemand ohne Antippen hinein. Die App zeigt höchstens 300 Anmeldungen.

## QR-Code zum Wiedereinsteigen
Er enthält den anonymen Zugang zu genau einer Karte. Wer ihn scannt, sieht diese Rolle. Deshalb nur der jeweiligen Person zeigen. Die App entfernt den Zugang nach dem Öffnen aus der Adresszeile. Die Codes liegen nur im Arbeitsspeicher der Spielleitung.

## Web-API-Schlüssel
Der Firebase-Schlüssel in `index.html` ist öffentlich vorgesehen und kein Passwort. Den Schutz übernehmen die Regeln in `database.rules.json`. Der PixelLab-Schlüssel gehört **nicht** in dieses Repo.

## Daten
Name, Rolle und Stimmen bleiben, bis die Spielleitung „Raum und Namen löschen“ hält. Beim Öffnen eines neuen Raums wird der vorherige gelöscht. Einen vergessenen Raum löscht die App der Spielleitung beim ersten Öffnen nach 24 Stunden. Schüler bitte nur Vor- oder Spitznamen eingeben lassen.

Die anonyme Anmeldung verarbeitet Google in den USA, die Spieldaten liegen in Belgien. Beides steht in der App unter „Datenschutz“. Ist der Speicher im Browser voll oder gesperrt, meldet die App das.

## Prüfliste vor jedem Push
- `git grep -nE "(ghp_|github_pat_|pixl_|sk-|AKIA)"` findet nichts (außer dieser Zeile)
- Neuer Dienst: in `RL` **und** in der CSP eintragen
- Neuer Dienst oder neue Daten: Text in `DSE` (Datenschutz) anpassen
- Neues gespeichertes Feld: in `cleanG`, `cleanH`, `cleanPub` oder `cleanPriv` aufnehmen
