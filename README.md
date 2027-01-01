# Werwolf

Spielleitung und Schülerkarten für Werwolf-Runden in der Klasse.

**App öffnen:** https://benediktcohaupt.github.io/werwolf/

## Funktionen
- **Karten:** 56 Charaktere ein- und ausschalten, Werwölfe werden nach Spielerzahl automatisch verteilt
- **QR-Code:** Schüler scannen, geben einen Vornamen ein und sehen nur ihre eigene Karte
- **Spiel:** führt durch Nacht und Tag, mit Text zum Vorlesen, Auswahl der Personen und Animationen. „Zurück“ macht jeden Schritt rückgängig, auch nach dem Neuladen
- **Abstimmung auf den Handys:** Die Spielleitung gibt sie frei und beendet sie, sieht wer noch fehlt und bestätigt das Ergebnis. Auch der Hauptmann wird so gewählt, seine Stimme zählt doppelt
- **Seite verloren?** Normalen QR-Code scannen. Wird das Handy nicht erkannt, den eigenen Namen antippen; die Spielleitung lässt zu. Alternativ: Tab Spieler → Name → QR-Code zum Wiedereinsteigen
- **Falsche Namen im Warteraum?** Tab Spieler → „Einzeln zulassen“: Neue Handys warten, bis du sie antippst. „Alle neu auswählen“ setzt auch die vorhandenen auf die Warteliste. Ab 40 Spielern warten weitere Handys von selbst
- **Gesten:** Karten seitlich durchwischen, Fenster nach unten ziehen, vom linken Rand zurückwischen (geht auch über ×, Leiste und Pfeiltasten)
- **Impressum und Datenschutz:** in den Optionen und auf jedem Schülerhandy ganz unten. Anbieter steht in `ANB` in `index.html`
- **Verbindung gestört?** Ein roter Hinweis erscheint in jedem Tab, die App sendet von selbst weiter
- **Rollen neu mischen:** ein Tipp vor der ersten Nacht verteilt alle Rollen neu
- **Spieler ohne Handy** lassen sich eintragen; ihre Karte zeigt die Spielleitung vor
- **Nachzügler:** Tab Spieler → „+ Spieler“, Name eingeben oder ein wartendes Handy antippen. Die App vergibt eine passende Rolle. Geht bis zum Ende des ersten Tages
- Ohne Datenbank läuft alles auf einem Gerät

## Charaktere

### Grundspiel und Neumond

| Charakter | Aktiv | Fähigkeit |
|---|---|---|
| Werwolf | Jede Nacht | Frisst nachts mit dem Rudel eine Person. |
| Dorfbewohner | Nie | Sucht am Tag nach den Werwölfen. |
| Seherin | Jede Nacht | Sieht jede Nacht die Karte einer Person. |
| Hexe | Jede Nacht | Hat einen Heiltrank und einen Gifttrank. |
| Jäger | Wenn er stirbt | Nimmt beim Sterben eine Person mit. |
| Amor | Erste Nacht | Verliebt zwei Personen ineinander. |
| Leibwächter | Jede Nacht | Schützt nachts eine Person vor den Werwölfen. |
| Kleines Mädchen | Bei den Werwölfen | Darf nachts heimlich blinzeln. |
| Der Alte | Nie | Überlebt den ersten Angriff der Werwölfe. |
| Dieb | Erste Nacht | Darf seine Karte gegen eine von zweien tauschen. |
| Flötenspieler | Jede Nacht | Verzaubert jede Nacht zwei Personen. |
| Sündenbock | Bei Gleichstand | Stirbt, wenn die Abstimmung unentschieden ist. |
| Dorfdepp | Nie | Überlebt eine Verurteilung. |
| Hauptmann | Wahl am ersten Tag | Seine Stimme zählt doppelt. |

### Weitere aus Düsterwald

| Charakter | Aktiv | Fähigkeit |
|---|---|---|
| Großer böser Wolf | Jede Nacht | Frisst eine zweite Person. |
| Urwolf | Jede Nacht | Macht einmal aus einem Opfer einen Werwolf. |
| Weißer Werwolf | Jede Nacht | Will als Einziger übrig bleiben. |
| Wolfshund | Erste Nacht | Wählt: Dorf oder Werwölfe? |
| Wildes Kind | Erste Nacht | Wählt ein Vorbild. |
| Gaukler | Jede Nacht | Leiht sich jede Nacht eine andere Kraft. |
| Ergebene Magd | Bei einer Verurteilung | Darf die Rolle eines Verurteilten übernehmen. |
| Reine Seele | Nie | Alle wissen: Sie ist unschuldig. |
| Zwei Schwestern | Erste Nacht | Zwei, die sich kennen. |
| Drei Brüder | Erste Nacht | Drei, die sich kennen. |
| Fuchs | Jede Nacht | Wittert Werwölfe unter drei Nachbarn. |
| Bärenführer | Am Morgen | Der Bär brummt neben Werwölfen. |
| Stotternder Richter | Erste Nacht | Erzwingt einmal eine zweite Abstimmung. |
| Ritter der rostigen Klinge | Wenn er gefressen wird | Vergiftet den nächsten Werwolf. |
| Verbitterter Greis | Nie | Hasst die andere Hälfte des Dorfes. |
| Engel | Nie | Will sofort ausscheiden. |
| Rabe | Jede Nacht | Gibt jemandem zwei Stimmen extra. |

### Weitere Rollen

| Charakter | Aktiv | Fähigkeit |
|---|---|---|
| Aura-Seherin | Jede Nacht | Spürt besondere Rollen. |
| Seher-Lehrling | Nach dem Tod der Seherin | Wird die nächste Seherin. |
| Paranormaler Ermittler | Jede Nacht, bis benutzt | Prüft einmal drei Nachbarn. |
| Priester | Jede Nacht, bis benutzt | Segnet einmal eine Person. |
| Prinz | Nie | Überlebt die erste Verurteilung. |
| Harter Bursche | Nie | Hält eine Nacht länger durch. |
| Aussätzige | Nie | Verdirbt den Werwölfen den Appetit. |
| Märtyrerin | Bei einer Verurteilung | Darf sich für andere opfern. |
| Alte Vettel | Jede Nacht | Schickt jemanden für einen Tag weg. |
| Beschwörerin | Jede Nacht | Lässt jemanden schweigen. |
| Unruhestifterin | Jede Nacht, bis benutzt | Sorgt einmal für zwei Verurteilungen. |
| Geist | Stirbt in der ersten Nacht | Gibt Hinweise aus dem Jenseits. |
| Alter Mann | Nie | Seine Zeit läuft ab. |
| Heißsporn | Nie | Stimmt immer für eine Verurteilung. |
| Pazifistin | Nie | Stimmt nie für eine Verurteilung. |
| Lykanthropin | Nie | Sieht für die Seherin wie ein Werwolf aus. |
| Verfluchter | Nie | Wird beim Angriff zum Werwolf. |
| Doppelgängerin | Erste Nacht | Übernimmt die Rolle eines Toten. |
| Trunkenbold | Dritte Nacht | Erfährt seine Rolle erst später. |
| Günstling | Erste Nacht | Hilft heimlich den Werwölfen. |
| Zaubermeisterin | Jede Nacht | Sucht die Seherin für die Werwölfe. |
| Wolfsjunges | Jede Nacht | Sein Tod macht das Rudel wütend. |
| Gerber | Nie | Will ausscheiden. |
| Kultführer | Jede Nacht | Sammelt Anhänger. |
| Strolch | Erste Nacht | Will zwei Personen loswerden. |

## Auf dem iPhone installieren
App in Safari öffnen → Share → „Add to Home Screen“

## Firebase (eingerichtet)
Projekt `werwolf-e5ff0`: Realtime Database mit den Regeln aus `database.rules.json`, Anmeldemethode „Anonym“, Web-App „Werwolf“. Werden die Regeln hier geändert, müssen sie auch in der Firebase-Konsole neu veröffentlicht werden.

## Dateien
- `index.html` – Oberfläche, `spiel.js` – Spiellogik, `qr.js` – QR-Code (qrcode-generator, MIT)
- `database.rules.json` – Zugriffsregeln der Datenbank
- `img/` – Pixelbilder, erstellt mit PixelLab
- `sw.js`, `manifest.webmanifest`, `icon-*.png` – Installation und Offline-Start. Version in `sw.js` bei jeder Änderung hochzählen

## Rechtliches
Privates, nicht kommerzielles Projekt mit eigenen Texten und Bildern, ohne Verbindung zu den Verlagen der Werwolf-Spiele.
