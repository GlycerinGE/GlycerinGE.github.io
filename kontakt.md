---
title: Kontakt
permalink: /kontakt/
vorspann: Kontakt
einleitung: >-
  Am zuverlässigsten erreichst du mich per E-Mail. Auf den anderen Kanälen
  bin ich mal mehr, mal weniger aktiv.
description: So erreichst du Ben Modrzejewski.
---

<p class="mail"><a href="mailto:{{ site.email }}">{{ site.email }}</a></p>

Wenn du einen Fehler auf dieser Seite findest, freue ich mich über einen
Hinweis. Der Quelltext liegt offen auf GitHub, ein Issue oder ein Pull
Request ist dort genauso willkommen wie eine Mail.

## Wo du mich sonst findest

<ul class="kanaele">
  {%- for k in site.data.kanaele %}
  <li>
    <a href="{{ k.url }}">{{ k.name }}</a>
    <span>{{ k.hinweis }}</span>
  </li>
  {%- endfor %}
</ul>
