/* SAMS Hub - home page layout & navigation pass
   Client-side title filter. No backend, no dependency, no storage.
   Progressive enhancement: the search field ships with the [hidden] attribute
   and is only revealed here, so with JavaScript off the page shows every card
   exactly as before and the jump strip still works as plain anchors. */
(function () {
  'use strict';

  var search = document.getElementById('hubSearch');
  var box = document.getElementById('hubSearchBox');
  var status = document.getElementById('hubSearchStatus');
  if (!search || !box) return;

  var cards = [].slice.call(document.querySelectorAll('.hub-card'));
  /* only sections that actually hold cards take part in filtering, so the
     hidden activity section (#iuaLive) is left alone */
  var sections = [].slice.call(document.querySelectorAll('.hub-section')).filter(function (s) {
    return s.querySelector('.hub-card');
  });
  var seps = [].slice.call(document.querySelectorAll('.group-sep'));
  var chips = [].slice.call(document.querySelectorAll('.hub-jump a'));
  if (!cards.length) return;

  /* Arabic-aware normalisation so a query matches regardless of hamza form,
     diacritics, tatweel or final-yaa spelling. */
  function norm(value) {
    return (value || '')
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* a card matches on its own title plus the title of the section it sits in,
     so "\u0628\u064A\u0627\u0646\u0627\u062A" (the Data section) finds its six cards even though none of
     their own titles carries that word */
  var items = cards.map(function (card) {
    var h = card.querySelector('h3');
    var section = card.closest ? card.closest('.hub-section') : null;
    var heading = section ? section.querySelector('h2') : null;
    return {
      el: card,
      section: section,
      title: norm((h ? h.textContent : '') + ' ' + (heading ? heading.textContent : ''))
    };
  });

  var chipTargets = chips.map(function (chip) {
    var id = (chip.getAttribute('href') || '').replace('#', '');
    var target = id ? document.getElementById(id) : null;
    return { el: chip, section: target && target.closest ? target.closest('.hub-section') : null };
  });

  var total = items.length;

  function setOff(el, off) {
    if (!el) return;
    if (off) el.classList.add('hub-off');
    else el.classList.remove('hub-off');
  }

  function apply(raw) {
    var q = norm(raw);
    var words = q ? q.split(' ') : [];
    var shown = 0;

    items.forEach(function (item) {
      var hit = !words.length || words.every(function (w) { return item.title.indexOf(w) !== -1; });
      if (hit) shown++;
      setOff(item.el, !hit);
    });

    sections.forEach(function (section) {
      var visible = section.querySelector('.hub-card:not(.hub-off)');
      setOff(section, !visible);
    });

    chipTargets.forEach(function (chip) {
      var empty = chip.section && chip.section.classList.contains('hub-off');
      chip.el.classList.toggle('is-off', !!empty);
    });

    /* the decorative dividers only make sense when nothing is filtered out */
    seps.forEach(function (sep) { setOff(sep, !!words.length); });

    if (status) {
      status.textContent = words.length
        ? '\u0628\u064A\u0638\u0647\u0631 ' + shown + ' \u0645\u0646 ' + total
        : '';
    }
  }

  box.hidden = false;
  search.addEventListener('input', function () { apply(search.value); });
  search.addEventListener('search', function () { apply(search.value); });
  search.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      search.value = '';
      apply('');
    }
  });
  apply('');
})();
