---
title: Praktikumsmanager
kurz: >-
  Eine Web-Anwendung, mit der ein Bildungsträger die Pflichtpraktika seiner
  Umschulungskurse steuert: Betriebe, Bewerbungen, Vermittlung und Auswertung.
art: Werkzeug
jahr: 2026
stand: Version 0.54, im Betatest bei dama.go
technik:
  - PHP 8.2
  - MySQL
  - React 18
  - htm statt JSX
  - REST-Schnittstelle
  - nginx
bild: /assets/img/projekte/praktikumsmanager.webp
bild_alt: Dashboard des Praktikumsmanagers mit Kennzahlen, Bewerbungen der letzten sechs Monate und Praktikumsstatus
kuerzel: PPM
reihenfolge: 4
---

Zu einer Umschulung gehört ein Pflichtpraktikum im Betrieb. Für einen
einzelnen Teilnehmenden ist das eine Bewerbungsphase. Für den Bildungsträger
sind es mehrere Kurse gleichzeitig, sehr viele Bewerbungen und die Frage, wer
noch keinen Platz hat. Dafür habe ich den Praktikumsmanager gebaut, intern
kurz PPM.

## Was er abbildet

Der ganze Weg vom ersten Anschreiben bis zur Übernahme steckt in einer
Anwendung:

- Teilnehmende und ihre Kurse
- Betriebe mit ihren freien Plätzen, auch per Import
- Bewerbungen mit Zusagen, Absagen und Vertragsangeboten
- laufende, beendete und abgebrochene Praktika samt Grund für den Abbruch
- Feedback zu den Betrieben
- Übernahmen nach dem Praktikum
- ein Archiv

## Vermittlung mit Matching

Wer noch keinen Platz hat, steht in einer eigenen Liste. Wählt man dort
jemanden aus, zeigt das System Betriebe und dazu, wie viele der hinterlegten
Skills zusammenpassen.

Ein Detail dabei: Sind bei einem Betrieb oder einer Person zu wenige Skills
eingetragen, steht dort „Skills unbekannt“ und keine Zahl. Null Treffer würde
wie ein schlechtes Ergebnis aussehen, obwohl einfach nur Daten fehlen. Ab
wann genug Angaben vorliegen, lässt sich einstellen.

## Auswertung

Das Dashboard zeigt auf einen Blick, wie viele Teilnehmende einen Platz
haben, wie die Bewerbungen der letzten Monate gelaufen sind und wo es hakt.
Die Zahlen im Bild oben stammen aus der Testphase.

Dazu kommen 13 fertige Berichte, jeweils als CSV und zum Drucken. Zum
Beispiel:

- Kursübersicht mit Praktikumsstatus
- Abbruchquoten nach Verursacher
- Vorlaufzeit von der Zusage bis zum Beginn
- Übernahme-Statistik

## Datenschutz von Anfang an

In so einem System liegen Bewerbungsdaten, also muss sauber geregelt sein,
wer was sieht und wofür eine Einwilligung vorliegt.

- Einwilligungen sind versioniert und lassen sich widerrufen.
- Es gibt Rollen mit eigenen Rechten, etwa für Dozenten, Verwaltung und
  Systemadministration.
- Die Rechte je Rolle lassen sich in den Einstellungen anpassen.

## Betrieb und Pflege

Updates kommen als ZIP-Paket über die Oberfläche. Dazu gehören ein Backup,
ein Änderungsprotokoll und, wenn etwas schiefgeht, ein Rollback.

Logo und Unternehmensdaten sind konfigurierbar, die Anwendung ist also nicht
auf einen Träger festgelegt. Fehler, Wünsche und Anpassungen melden die
Nutzer direkt aus dem Programm heraus.

## Technik

Der Praktikumsmanager ist bewusst eine klassische Webanwendung. Es gibt
nichts zu installieren, und er ist von überall erreichbar, wo ein Browser
läuft.

Auf dem Server arbeitet PHP 8.2 mit einer MySQL-Datenbank, davor steht nginx.
Die Oberfläche holt und speichert ihre Daten über eine REST-Schnittstelle.

Die Oberfläche selbst ist eine einzige HTML-Datei. React 18 läuft als
ES-Modul im Browser, und statt JSX benutze ich `htm`: Templates in Backticks,
die ohne Übersetzungsschritt auskommen. Kein Bundler, kein `node_modules`.
Eine Änderung ist eine geänderte Datei.
