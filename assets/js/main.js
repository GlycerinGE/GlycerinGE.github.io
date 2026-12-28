// Zwei kleine Helfer, mehr braucht die Seite nicht.
// Kein Framework, kein Build-Schritt: Die Datei wird so ausgeliefert, wie sie hier steht.

// ---------- Menü auf kleinen Bildschirmen ----------

const menueKnopf = document.querySelector('.menue-knopf');
const menue = document.querySelector('#hauptmenue');

function menueSchalten(offen) {
  menueKnopf.setAttribute('aria-expanded', String(offen));
  menue.classList.toggle('offen', offen);
}

if (menueKnopf && menue) {
  menueKnopf.addEventListener('click', () => {
    const istOffen = menueKnopf.getAttribute('aria-expanded') === 'true';
    menueSchalten(!istOffen);
  });

  // Escape schließt das Menü und setzt den Fokus zurück auf den Knopf
  document.addEventListener('keydown', (ereignis) => {
    if (ereignis.key === 'Escape' && menue.classList.contains('offen')) {
      menueSchalten(false);
      menueKnopf.focus();
    }
  });
}

// ---------- Filter in der Projektübersicht ----------

const filterKnoepfe = document.querySelectorAll('.filter button');
const karten = document.querySelectorAll('.karten .karte');

filterKnoepfe.forEach((knopf) => {
  knopf.addEventListener('click', () => {
    const art = knopf.dataset.filter;

    filterKnoepfe.forEach((anderer) => {
      const gewaehlt = anderer === knopf;
      anderer.classList.toggle('aktiv', gewaehlt);
      anderer.setAttribute('aria-pressed', String(gewaehlt));
    });

    karten.forEach((karte) => {
      karte.hidden = art !== 'alle' && karte.dataset.art !== art;
    });
  });
});
