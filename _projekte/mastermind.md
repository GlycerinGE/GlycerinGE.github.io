---
title: Mastermind
kurz: >-
  Das Brettspiel mit den bunten Stiften als eine einzige HTML-Datei. Kein
  Server, kein Konto, keine Abhängigkeiten.
art: Spiel
jahr: 2026
stand: Fertig
technik:
  - HTML
  - CSS
  - JavaScript
  - alles in einer Datei
bild: /assets/img/projekte/mastermind.webp
bild_alt: Spielfeld von Mastermind mit zehn leeren Reihen und sechs Farben zur Auswahl
reihenfolge: 8
---

Sechs Farben, vier Plätze, zehn Versuche. Der Computer denkt sich eine
Kombination aus, und nach jedem Tipp gibt es Hinweise: Rot für richtige
Farbe am richtigen Platz, Weiß für richtige Farbe am falschen Platz.

## Zwei Modi

Im normalen Modus erfährt man nur, wie viele Treffer es gab, wie beim
Brettspiel. Im einfachen Modus steht der Hinweis direkt unter dem jeweiligen
Platz. Umschalten geht jederzeit, auch mitten in einer Runde.

## Warum nur eine Datei

Das Spiel sollte auf einem Tablet laufen, ohne dass dafür irgendwo ein Server
steht. Also steckt alles in `mastermind.html`: Markup, Styles, Logik und
sogar das Icon, als Base64 eingebettet. Datei aufs Gerät kopieren, im Browser
öffnen, zum Startbildschirm hinzufügen.

Farben, Plätze und Versuche stehen als Konstanten ganz oben im Skript. Wer
es schwerer mag, ändert drei Zahlen.

## Die Grenze dieses Ansatzes

Öffnet man die Datei über `file://`, zeigen manche Android- und
Fire-Versionen auf dem Startbildschirm nur ein Standardsymbol. Das eigene
Icon erscheint zuverlässig erst, wenn die Datei über einen Webserver kommt.
