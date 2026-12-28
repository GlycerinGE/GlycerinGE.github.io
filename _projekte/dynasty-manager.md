---
title: Dynasty Manager
kurz: >-
  Ein Planungswerkzeug für das Spiel Medieval Dynasty. Es liest den
  Spielstand ein und zeigt, wo im Dorf etwas fehlt.
art: Werkzeug
jahr: 2026
stand: Fertig und im Einsatz
technik:
  - React 19
  - TypeScript
  - Vite
  - Vitest
bild: /assets/img/projekte/dynasty-manager.webp
bild_alt: Übersicht des Dynasty Managers mit Kennzahlen, Versorgung pro Tag und einer Liste der Engpässe
startseite: true
reihenfolge: 3
---

In Medieval Dynasty baut man ein Dorf auf und muss dafür sorgen, dass alle
Bewohner Essen, Wasser und Brennholz haben. Ab einer gewissen Größe wird das
zur Rechenaufgabe. Dafür ist der Dynasty Manager da.

## Erst Tabelle, dann Neuanfang

Die erste Fassung war der Nachbau einer Excel-Tabelle als Web-App: Werte
eintippen, Ergebnis ablesen. Das hat funktioniert, war aber mühsam, weil man
sein ganzes Dorf von Hand übertragen musste.

Die zweite Fassung habe ich deshalb von Grund auf neu geschrieben. Sie liest
die Spielstand-Datei direkt ein und übernimmt daraus Gebäude, Bewohner,
Tiere, Felder, Lager und Steuern. Die Datei verlässt dabei den Rechner
nicht, alles passiert im Browser.

## Was er kann

- **Ist-Stand:** Bilanz für das ganze Dorf, mit Hinweisen auf Engpässe.
- **Zielplaner:** vom gewünschten Ergebnis aus rückwärts rechnen.
- **Was-wäre-wenn:** Änderungen durchrechnen, ohne sie im Spiel zu machen.
- Module für Versorgung, Werkzeugverschleiß, Steuern, Handel, Felder,
  Tierhaltung und Lager.

## Technik

Der Rechenkern ist reines TypeScript und weiß nichts von der Oberfläche. So
lässt er sich testen, ohne einen Browser zu starten. Aktuell laufen 37
automatische Tests.

Die Spielwerte stammen aus den Dateien des Spiels. Intern rechne ich mit
32-Bit-Zahlen, gerundet wird nur für die Anzeige. Nur so stimmen die
Ergebnisse exakt mit dem überein, was das Spiel anzeigt.

Am Ende fällt aus dem Build eine einzige `index.html` mit etwa 725 KB. Die
kann man auf den Desktop legen und ohne Internet benutzen.
