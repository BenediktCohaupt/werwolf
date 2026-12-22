# Werwolf

Spielleitung und Schülerkarten für Werwolf-Runden in der Klasse.

**App öffnen:** https://benediktcohaupt.github.io/werwolf/

## Funktionen
- **Karten:** 14 Charaktere ein- und ausschalten, Werwölfe werden nach Spielerzahl automatisch verteilt
- **QR-Code:** Schüler scannen, geben einen Vornamen ein und sehen nur ihre eigene Karte
- **Spiel:** führt durch Nacht und Tag, mit Text zum Vorlesen, Auswahl der Personen und Animationen. „Zurück“ macht jeden Schritt rückgängig
- **Abstimmung auf den Handys**, die Stimme des Hauptmanns zählt doppelt
- **Spieler ohne Handy** lassen sich eintragen; ihre Karte zeigt die Spielleitung vor
- Ohne Datenbank läuft alles auf einem Gerät

## Auf dem iPhone installieren
App in Safari öffnen → Share → „Add to Home Screen“

## Firebase einrichten (einmalig)
1. **Realtime Database → Regeln:** Inhalt von `database.rules.json` einfügen → Veröffentlichen
2. **Authentication → Anmeldemethode:** „Anonym“ aktivieren
3. **Projekteinstellungen → Allgemein:** Web-API-Schlüssel in `index.html` bei `FB.key` eintragen

## Dateien
- `index.html` – Oberfläche, `spiel.js` – Spiellogik, `qr.js` – QR-Code (qrcode-generator, MIT)
- `database.rules.json` – Zugriffsregeln der Datenbank
- `img/` – Pixelbilder, erstellt mit PixelLab
- `sw.js`, `manifest.webmanifest`, `icon-*.png` – Installation und Offline-Start. Version in `sw.js` bei jeder Änderung hochzählen

## Rechtliches
Privates, nicht kommerzielles Projekt mit eigenen Texten und Bildern, ohne Verbindung zu den Verlagen der Werwolf-Spiele.
