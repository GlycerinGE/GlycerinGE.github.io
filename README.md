# glyceringe.github.io

Der Quelltext meiner Portfolio-Seite. Gebaut mit [Jekyll](https://jekyllrb.com/),
ausgeliefert von GitHub Pages. Kein Theme von der Stange, kein CSS-Framework,
kein Build-Werkzeug außer Jekyll selbst.

Wer sich so etwas selbst bauen will: Schaut euch ruhig alles an und nehmt mit,
was euch hilft. Kopiert aber nicht die Seite, sondern die Idee. Eure Seite soll
nach euch aussehen.

## Was wo liegt

```
_config.yml        Einstellungen: Titel, Adresse, Sammlungen, Plugins
_data/             Inhalte als Listen (Menü, Werdegang, Skills, Kanäle)
_includes/         Bausteine, die in mehrere Seiten eingesetzt werden
_layouts/          Das Gerüst um den Inhalt herum
_projekte/         Ein Projekt pro Markdown-Datei
_sass/             Das Stylesheet, in sechs Teile zerlegt
assets/            Schriften, Bilder, main.scss und main.js
index.html         Startseite
projekte.html      Übersicht mit Filter
ueber-mich.md      Text in Markdown, der Rest kommt aus _data
kontakt.md
datenschutz.md
404.html
```

Die Trennung ist Absicht. Texte stehen in Markdown, Listen in YAML, das
Aussehen in Sass. Will ich eine neue Station im Werdegang eintragen, fasse ich
keine einzige Zeile HTML an.

## Lokal starten

Voraussetzung ist Ruby. Unter Windows nehmt ihr den
[RubyInstaller](https://rubyinstaller.org/) **mit Devkit**, Version 3.3.

```
bundle install
bundle exec jekyll serve
```

Danach läuft die Seite unter <http://localhost:4000> und baut sich bei jeder
Änderung neu.

Falls `bundle install` unter Windows bei `openssl` mit einer langen
Fehlermeldung abbricht: Dann fehlt die Build-Umgebung. `ridk install`
aufrufen, die Punkte 1 und 3 wählen, danach noch einmal `bundle install`.

## Ein Projekt hinzufügen

Neue Datei in `_projekte/` anlegen, zum Beispiel `mein-projekt.md`:

```yaml
---
title: Mein Projekt
kurz: Ein oder zwei Sätze für die Übersicht.
art: Spiel            # daraus entstehen die Filterknöpfe
jahr: 2026
stand: Fertig
technik:
  - HTML
  - CSS
link: https://example.org/      # freiwillig
link_text: Ansehen              # freiwillig
bild: /assets/img/projekte/mein-projekt.webp   # freiwillig, 1200 x 750
kuerzel: html/        # steht auf der Karte, wenn es kein Bild gibt
startseite: false     # true = erscheint groß auf der Startseite
reihenfolge: 10       # kleine Zahlen stehen vorn
---

Ab hier ganz normales Markdown.
```

Mehr ist nicht nötig. Die Karte in der Übersicht, die Detailseite, der Filter
und das Blättern zwischen den Projekten entstehen von allein.

## Worüber ich gestolpert bin

**`_config.yml` wird nur beim Start gelesen.** Jede andere Datei lädt Jekyll
neu, diese nicht. Nach einer Änderung also den Server stoppen und neu starten.

**Links immer durch `relative_url` schicken.** Solange das Repo
`<benutzer>.github.io` heißt, liegt die Seite direkt auf der Hauptadresse. In
jedem anderen Repo liegt sie unter `/reponame/`, und dann zeigt ein Link wie
`/projekte/` ins Leere. Mit `{{ '/projekte/' | relative_url }}` stimmt es in
beiden Fällen, man muss nur `baseurl` in der `_config.yml` setzen.

**Kommas in YAML.** In `_data/skills.yml` stand zuerst
`{ name: Datenschutz (DSGVO, BDSG), stufe: 4 }`. Auf der Seite kam nur
„Datenschutz (DSGVO“ an, weil das Komma in geschweiften Klammern den nächsten
Eintrag einleitet. Mit Anführungszeichen um den Text ist Ruhe.

**Das unsichtbare Theme.** GitHub Pages legt ein Standard-Theme unter jede
Seite, die keins angibt, und liefert dessen Stylesheet mit aus. `theme: null`
in der `_config.yml` schaltet das ab.

## Schriften und Bilder

Titillium Web, Open Sans und JetBrains Mono liegen als Dateien in
`assets/fonts/` und stehen unter der SIL Open Font License. Sie werden nicht
von Google geladen. Das spart beim Aufruf eine Verbindung zu einem fremden
Server und erspart mir eine Diskussion über Einwilligungen.

Die Bildschirmfotos zeigen meine eigenen Projekte.
