---
title: Stau-Puzzle
kurz: >-
  Ein Schiebepuzzle für den Browser. 40 Level, läuft ohne Internet und lässt
  sich wie eine App auf dem Startbildschirm ablegen.
art: Spiel
jahr: 2026
stand: Live
technik:
  - JavaScript ohne Framework
  - Service Worker
  - Web App Manifest
  - Pointer Events
  - localStorage
link: https://www.glycerin-ge.de/game/stau-puzzle/
link_text: Spielen
bild: /assets/img/projekte/stau-puzzle.webp
bild_alt: Levelauswahl des Stau-Puzzles mit den Stufen Leicht, Mittel und Schwer
startseite: true
reihenfolge: 1
---

Das Prinzip kennt man vom Brettspiel: Autos und Laster stehen kreuz und quer
auf einem Raster, und das rote Auto muss zur Ausfahrt. Jedes Fahrzeug lässt
sich nur vor und zurück schieben.

## Wie es gebaut ist

Das Spiel kommt ohne Framework aus. Für die Eingabe nutze ich Pointer Events,
damit Maus und Finger über denselben Code laufen. Getestet habe ich auf einem
Fire-Tablet und auf Android.

Die 40 Level sind nicht von Hand gebaut. Ein Generator würfelt Aufstellungen
aus, und ein Löser mit Breitensuche prüft jede davon: Ist sie überhaupt
lösbar, und wie viele Züge braucht man mindestens? Daraus ergeben sich die
vier Schwierigkeitsstufen, von 3 bis 27 Zügen.

Fortschritt und Sterne liegen im `localStorage`. Es gibt eine
Rückgängig-Funktion, und wer dasselbe Fahrzeug mehrmals hintereinander
schiebt, bekommt dafür nur einen Zug angerechnet.

Ein Service Worker hält alle Dateien im Cache, das Manifest liefert Name und
Icons. Damit ist das Spiel eine vollwertige Progressive Web App.

## Woran ich hängen geblieben bin

**Der Hotlink-Schutz meines Hosters.** Der Server hat Bildanfragen mit
Referer-Header abgelehnt, auch die von meiner eigenen Domain. Die Folge:
kein Installationshinweis, Verknüpfung ohne Icon, und der Service Worker
konnte seine Dateien nicht laden. Geholfen hat
`<meta name="referrer" content="no-referrer">` im Kopf der Seite und im
Service Worker ein `new Request(url, { referrerPolicy: 'no-referrer' })`.

**Der fehlende Schrägstrich.** Die Seite war auch ohne `/` am Ende
erreichbar. Dann zeigen aber alle relativen Pfade ins Leere, also Manifest
und Service Worker. Jetzt leitet ein kleines Skript im Kopf auf die Adresse
mit Schrägstrich um.

**Icons, die sich nicht ändern wollen.** Android speichert das Icon beim
Installieren fest ab, und Chrome bietet die Installation nicht noch einmal
an, solange die App als installiert gilt. Zum Testen hieß das jedes Mal:
Verknüpfung löschen, Websitedaten löschen, neu installieren. Und bei jeder
Änderung die Cache-Version im Service Worker hochzählen.
