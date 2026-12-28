---
title: AmzAffiliate
kurz: >-
  Ein WordPress-Plugin, das Produktboxen, Datenblätter und Fazit-Kästen in
  Blogartikel bringt und die Daten selbst aktuell hält.
art: Plugin
jahr: 2026
stand: Version 1.1.0, im Einsatz
technik:
  - PHP 8
  - WordPress
  - Gutenberg-Blöcke
  - Elementor
  - Amazon Creators API
bild: /assets/img/projekte/amzaffiliate.webp
bild_alt: Schema des Plugins. Produktdaten laufen von der Amazon Creators API über den Zeitplan in eigene Tabellen und von dort in die Blöcke Einzelprodukt, Technische Daten und Fazit
kuerzel: amzaffiliate/
reihenfolge: 5
---

Auf [glycerin-ge.de](https://www.glycerin-ge.de/) stehen Kaufberatungen, und
zu einer Kaufberatung gehören Produkte mit Bild, Eckdaten und Link. Dieses
Plugin liefert die Bausteine dafür.

## Bausteine

Im Editor gibt es eigene Blöcke, darunter:

- Einzelprodukt mit Bild und Eckdaten
- Liste mit Gutscheinen
- Tabelle mit technischen Daten
- Fazit-Kasten am Ende eines Tests

Wer statt des Block-Editors Elementor benutzt, bekommt dieselben Inhalte als
Widget.

## Unter der Haube

Die Produktdaten kommen über die Amazon Creators API. Ein Zeitplan holt sie
regelmäßig neu, damit keine veralteten Angaben in alten Artikeln stehen
bleiben.

Das Plugin legt bei der Aktivierung eigene Tabellen an und merkt sich deren
Version. Ändert sich das Schema mit einem Update, läuft die Migration
automatisch.

Der Code ist nach Aufgaben getrennt:

```
amzaffiliate/
├── amzaffiliate.php     Start, Konstanten, Autoloader
├── includes/
│   ├── Api/             Client und Zeitplan
│   ├── Admin/           Einstellungen, Produktverwaltung
│   ├── Blocks/          Registrierung der Blöcke
│   └── Elementor/       Widget
├── blocks/              je Block ein Ordner
├── templates/           Seiten im Backend
└── assets/              CSS und JavaScript
```

Alle Klassen liegen im Namensraum `AmzAffiliate\` und werden über
`spl_autoload_register` geladen. Ein `require` pro Datei gibt es nicht.
