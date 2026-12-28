---
title: Streaming-Setup-Konfigurator
kurz: >-
  Ein WordPress-Plugin, das mit sieben Fragen herausfindet, welche Technik
  jemand zum Streamen braucht.
art: Plugin
jahr: 2026
stand: Im Einsatz auf glycerin-ge.de
technik:
  - PHP 8.1
  - WordPress
  - JavaScript
  - CSS
link: https://www.glycerin-ge.de/streaming-setup-konfigurator/
link_text: Ausprobieren
bild: /assets/img/projekte/setup-konfigurator.webp
bild_alt: Erste Frage des Konfigurators mit Fortschrittsbalken
startseite: true
reihenfolge: 2
---

„Was brauche ich zum Streamen?“ lässt sich nicht in einem Satz beantworten.
Es hängt davon ab, ob jemand vom PC oder von der Konsole streamt, wie viel
Geld da ist und ob schon ein Mikrofon auf dem Tisch steht. Der Konfigurator
fragt genau das ab und schlägt am Ende ein passendes Paket vor.

## So funktioniert er

Die Fragen drehen sich um Plattform, Inhalt, Auflösung, Aufbau, Budget,
Licht im Raum und vorhandene Technik. Jede Antwort gibt Punkte für eines von
drei Paketen: Budget, Mid oder High. Am Ende stehen die Pakete nach Passung
sortiert da, jeweils mit ihrer Komponentenliste.

Die Regeln dafür stehen nicht im Code. Fragen, Pakete und Punktevergabe
lassen sich im WordPress-Backend bearbeiten und liegen als Einstellungen in
`wp_options`. Eingebunden wird das Ganze über den Shortcode
`[gg_setup_configurator]`.

## Worauf ich geachtet habe

- Das Plugin speichert keine personenbezogenen Daten.
- Es lässt sich komplett mit der Tastatur bedienen und ist für Screenreader
  ausgezeichnet.
- Fällt JavaScript aus, bleibt die Seite benutzbar.
- Eine Prüfroutine erkennt kaputte Einstellungen und repariert sie selbst.
