# Arbeitsprotokoll Werwolf-App

## Projektauftrag
Eine Web-App, mit der eine Lehrkraft Werwolf in der Klasse leitet. Sie sagt der Spielleitung jeden Schritt vor, die Schüler sehen auf dem eigenen Handy ihre Karte und stimmen dort ab.

## Messlatte
- Schüler sind in wenigen Sekunden per QR-Code dabei, ohne Konto und ohne Installation.
- Niemand sieht fremde Rollen oder stimmt für andere ab.
- Ein ganzes Spiel mit 28 Spielern läuft ohne Hänger, auch bei schlechtem WLAN.
- Die Spielleitung weiß immer, was als Nächstes zu tun und vorzulesen ist, und kann jeden Schritt zurücknehmen.
- Auf keinen Fall: Namen bleiben unbemerkt gespeichert, ein Spiel geht verloren.

## Getan
- 22.–25.12.2026: Grundspiel, 56 Charaktere, Abstimmung am Handy, Wiedereinstieg, Rollen neu mischen
- 26.12.2026: Zeitlimit und Hinweis bei gestörter Verbindung, automatisches Löschen vergessener Räume, „Design 2“
- 29.12.2026: Gesten folgen dem Finger, Bewegungsregeln, Impressum und Datenschutz, Hinweis bei vollem Speicher, Scrollposition je Tab
- 31.12.2026 (nach Praxistest mit 8 Spielern): Einsteige-Frage kam nach „Zulassen“ immer wieder, behoben; Tab Spiel mit eigenem Scrollbereich; Nachzügler per Plus
- 01.01.2027 (Testrunde mit simulierten Schülern): Wer aus dem Warteraum entfernt wurde, blieb unbemerkt gesperrt. Jetzt sagt das Handy Bescheid, und eine neue Anmeldung geht. Vorauswahl nach „Abstimmung beenden“ folgt jetzt auch Stimmen, die noch knapp eintreffen. Massenhafte Anmeldungen verdrängen niemanden mehr, neue Handys lassen sich einzeln zulassen

## Entscheidungen
- Gegen Fantasie-Anmeldungen hilft eine Warteliste zum Antippen statt einer automatischen Sperre: Auch eine echte Klasse meldet sich fast gleichzeitig an.
- Entfernen sperrt niemanden dauerhaft: Meist geht es um einen falschen Namen, und eine Sperre ließe sich mit einem privaten Tab ohnehin umgehen.
- Nachzügler nur bis zum Ende des ersten Tages: Danach wäre der Vorteil durch Zuschauen zu groß. Auch ein Werwolf ist möglich, damit Neue nicht automatisch als unschuldig gelten.
- Der Hauptknopf im Tab Spiel steht außerhalb des Scrollbereichs statt mit `position: sticky` darin.
- Meldungen erscheinen oben statt über der Leiste, weil sie dort im Spiel Knöpfe verdecken würden.
- Rechtsstufe B („für andere“): Impressum mit Name und Anschrift, Datenschutzerklärung. Technischer Check, keine Rechtsberatung.
- Vor dem Mitspielen verbindet sich das Schülerhandy mit Firebase, weil der gescannte QR-Code genau dafür da ist. Die Seite der Spielleitung lädt beim Öffnen nichts Fremdes.
- Tempo nicht weiter optimiert: Alle Richtwerte sind erreicht (erstes Bild 0,8 s auf gebremstem Handy).

## Offen
- Echtes iPhone und Safari-Engine testen
- Unsicher: Rechtsgrundlage und Verantwortlicher beim Einsatz im Unterricht, mit der Schule klären
