/* DEPI practice exams — 30 technical + 20 English per paper, drawn from pools.
   Questions are practice built from the Round 6 catalog's own contents; they are not
   the ministry's exam and no official paper is published.
   A visitor's seen items are remembered, so a repeat only happens once a bank runs out. */
(function () {
  var D = window.DEPI_DATA;
  var listEl = document.getElementById('dpList');
  var examEl = document.getElementById('dpExam');
  if (!D || !listEl || !examEl) return;

  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function shuffle(a) { var x = a.slice(), i, j, t; for (i = x.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function pick(a, n) { return shuffle(a).slice(0, n); }

  var TECH = D.tech || 30, ENG = D.eng || 20, FROM_TRACK = D.fromTrack || 24, FROM_PROF = D.fromProfile || 6, MINUTES = D.minutes || 60;

  var byId = {};
  D.tracks.forEach(function (t) { (t.profiles || []).forEach(function (p) { byId[p.id] = { t: t, p: p }; }); });

  function idOf(q) { var h = 5381, i; for (i = 0; i < q.q.length; i++) h = ((h * 33) ^ q.q.charCodeAt(i)) >>> 0; return h.toString(36); }

  var SKEY = 'depi-seen-v1';
  function loadSeen() { try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } }
  function saveSeen(s) { try { localStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) {} }

  /* Draw n items preferring ones this visitor has not seen. When a bank runs out of
     unseen items the bank is reset for the next round, so a repeat only happens then. */
  function draw(pool, n, bucket, seen) {
    var used = seen[bucket] || [], chosen = [], i;
    var fresh = [], stale = [];
    for (i = 0; i < pool.length; i++) (used.indexOf(idOf(pool[i])) < 0 ? fresh : stale).push(pool[i]);
    if (fresh.length >= n) {
      chosen = pick(fresh, n);
      used = used.concat(chosen.map(idOf));
    } else {
      chosen = fresh.slice();
      chosen = chosen.concat(pick(stale, n - chosen.length));
      used = chosen.map(idOf);
    }
    seen[bucket] = used;
    return chosen;
  }

  function makePaper(t, p) {
    var seen = loadSeen();
    var tech = draw(t.pool, FROM_TRACK, 'T:' + t.id, seen).concat(draw(p.pool, FROM_PROF, 'P:' + p.id, seen));
    var eng = draw(D.english, ENG, 'E', seen);
    saveSeen(seen);
    var all = shuffle(tech).concat(shuffle(eng));
    return all.map(function (q, i) {
      var opts = q.o.map(function (text, k) { return { text: text, ok: k === q.a }; });
      opts = shuffle(opts);
      var ans = 0, j;
      for (j = 0; j < opts.length; j++) if (opts[j].ok) ans = j;
      return { q: q.q, o: opts, w: q.w, m: q.m, ans: ans, got: null, sec: i < tech.length ? 'tech' : 'eng' };
    });
  }

  function poolSize(t, p) { return t.pool.length + p.pool.length + (D.english ? D.english.length : 0); }

  function renderList() {
    var h = '';
    D.tracks.forEach(function (t) {
      h += '<section class="dp-track"><div class="dp-thead"><h2>' + esc(t.ar) + '</h2><span class="dp-en" dir="ltr">' + esc(t.en) + '</span></div>';
      if (t.note) h += '<p class="dp-tnote">' + esc(t.note) + '</p>';
      h += '<div class="dp-grid">';
      (t.profiles || []).forEach(function (p) {
        h += '<button type="button" class="dp-card" data-p="' + esc(p.id) + '"><h3>' + esc(p.ar) + '</h3><span class="dp-pen" dir="ltr">' + esc(p.en) + '</span>' +
          '<span class="dp-meta"><span class="dp-pill">' + ar(TECH + ENG) + ' سؤال</span><span class="dp-pill">' + ar(MINUTES) + ' دقيقة</span><span class="dp-pill">بنك ' + ar(poolSize(t, p)) + ' سؤال</span></span>' +
          '<span class="dp-go"><span>ابدأ النموذج</span><span aria-hidden="true">←</span></span></button>';
      });
      h += '</div></section>';
    });
    listEl.innerHTML = h;
  }

  var S = null, tick = null;

  function stopClock() { if (tick) { clearInterval(tick); tick = null; } }

  function scrollToExam() {
    try { examEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { window.scrollTo(0, examEl.offsetTop - 80); }
  }

  function start(id, silentHash) {
    var e = byId[id];
    if (!e) return;
    stopClock();
    S = { id: id, t: e.t, p: e.p, paper: makePaper(e.t, e.p), i: 0, left: MINUTES * 60, done: false };
    if (!silentHash) { try { history.pushState(null, '', '#' + id); } catch (err) {} }
    listEl.hidden = true;
    examEl.hidden = false;
    renderQ();
    tick = setInterval(function () {
      if (!S || S.done) return;
      S.left--;
      var c = document.getElementById('dpClock');
      if (c) { c.textContent = clockText(); if (S.left <= 300) c.className = 'dp-clock low'; }
      if (S.left <= 0) { stopClock(); finish(true); }
    }, 1000);
    scrollToExam();
  }

  function clockText() {
    var s = Math.max(0, S.left), m = Math.floor(s / 60), r = s % 60;
    return ar(m) + ':' + ar(r < 10 ? '0' + r : r);
  }

  function answered() { var n = 0; S.paper.forEach(function (q) { if (q.got !== null) n++; }); return n; }

  function renderQ() {
    var q = S.paper[S.i], n = S.paper.length, h = '';
    var secName = q.sec === 'tech' ? 'تقني' : 'إنجليزي';
    h += '<div class="dp-panel"><div class="dp-bar"><div><h2>' + esc(S.p.ar) + '<span class="dp-sub">' + esc(S.t.ar) + ' · نموذج تدريبي</span></h2></div><div class="dp-clock' + (S.left <= 300 ? ' low' : '') + '" id="dpClock" aria-label="الوقت المتبقي">' + clockText() + '</div></div>';
    h += '<div class="dp-prog"><i style="width:' + Math.round(((S.i + 1) / n) * 100) + '%"></i></div>';
    h += '<p class="dp-qn">السؤال ' + ar(S.i + 1) + ' من ' + ar(n) + ' · ' + secName + '</p>';
    h += '<p class="dp-q" dir="ltr">' + esc(q.q) + '</p><div class="dp-opts" role="radiogroup" aria-label="الاختيارات">';
    q.o.forEach(function (o, k) {
      h += '<label class="dp-opt' + (q.got === k ? ' sel' : '') + '"><input type="radio" name="dpOpt" value="' + k + '"' + (q.got === k ? ' checked' : '') + '><span dir="ltr">' + esc(o.text) + '</span></label>';
    });
    h += '</div><div class="dp-nav"><button type="button" class="dp-btn" id="dpPrev"' + (S.i === 0 ? ' disabled' : '') + '>السابق</button>';
    h += '<button type="button" class="dp-btn primary" id="dpNext">' + (S.i === n - 1 ? 'سلّم واعرف درجتك' : 'التالي') + '</button></div>';
    h += '<div class="dp-dots">';
    S.paper.forEach(function (qq, k) {
      h += '<button type="button" class="dp-dot' + (k === S.i ? ' cur' : (qq.got !== null ? ' done' : '')) + '" data-j="' + k + '" aria-label="السؤال ' + ar(k + 1) + '">' + ar(k + 1) + '</button>';
    });
    h += '</div></div>';
    examEl.innerHTML = h;
  }

  function renderResult(auto) {
    var n = S.paper.length, right = 0, tRight = 0, tTot = 0, eRight = 0, eTot = 0;
    S.paper.forEach(function (q) {
      var ok = q.got === q.ans;
      if (ok) right++;
      if (q.sec === 'tech') { tTot++; if (ok) tRight++; } else { eTot++; if (ok) eRight++; }
    });
    var pct = Math.round((right / n) * 100);
    var spent = Math.max(0, MINUTES * 60 - Math.max(0, S.left));
    var sm = Math.floor(spent / 60), ss = spent % 60;
    var spentText = spent < 60 ? 'أقل من دقيقة' : ar(sm) + ':' + ar(ss < 10 ? '0' + ss : ss);
    var h = '<div class="dp-panel"><div class="dp-bar"><div><h2>' + esc(S.p.ar) + '<span class="dp-sub">' + esc(S.t.ar) + ' · نموذج تدريبي</span></h2></div><span class="dp-pill">خلصت في ' + spentText + '</span></div>';
    if (auto) h += '<p class="dp-tnote" style="color:#e05252;font-weight:800">الوقت خلص، واتسلمت الورقة باللي اتجاوب.</p>';
    h += '<div class="dp-score"><b>' + ar(pct) + '٪</b><span>جبت <b>' + ar(right) + '</b> من <b>' + ar(n) + '</b>. تقني: <b>' + ar(tRight) + '</b> من <b>' + ar(tTot) + '</b> · إنجليزي: <b>' + ar(eRight) + '</b> من <b>' + ar(eTot) + '</b>.<br>دي نسبة على الورقة دي، ومش تقييم رسمي. اقرا الشرح تحت كل سؤال، وافتح نموذج جديد لو عايز ورقة تانية.</span></div>';
    try {
      var signed = window.__iuaAccount && window.__iuaAccount.has && window.__iuaAccount.has();
      var later = false;
      try { later = sessionStorage.getItem('dp-signup-later') === '1'; } catch (e) {}
      if (!signed && !later) h += '<div class="dp-signup"><div>🎉 خلصت الامتحان! <b>سجّل اسمك علشان تظهر في لوحة المتصدرين</b>، وتقدمك يتحفظ على حسابك.</div><div class="dp-signup-row"><button type="button" class="dp-btn primary" id="dpSignup">سجّل اسمي</button><button type="button" class="dp-btn" id="dpSignupLater">بعدين</button></div></div>';
    } catch (e) {}
    h += '<div class="dp-review">';
    S.paper.forEach(function (q, k) {
      var ok = q.got === q.ans;
      h += '<div class="dp-rv ' + (ok ? 'ok' : 'no') + '"><h4 dir="ltr" style="text-align:start">' + ar(k + 1) + '. ' + esc(q.q) + '</h4>';
      if (q.got === null) h += '<p class="dp-ans">سبتها فاضية. <b>الإجابة الصح:</b> ' + '<span dir="ltr">' + esc(q.o[q.ans].text) + '</span>' + '</p>';
      else if (ok) h += '<p class="dp-ans">إجابتك صح: <b>' + '<span dir="ltr">' + esc(q.o[q.ans].text) + '</span>' + '</b></p>';
      else h += '<p class="dp-ans">إجابتك: ' + '<span dir="ltr">' + esc(q.o[q.got].text) + '</span>' + ' · <b>الصح:</b> ' + '<span dir="ltr">' + esc(q.o[q.ans].text) + '</span>' + '</p>';
      h += '<p class="dp-why" dir="ltr" style="text-align:start">' + esc(q.w) + '</p><div class="dp-src">من الكتالوج: ' + esc(q.m) + '</div></div>';
    });
    h += '</div><div class="dp-nav"><button type="button" class="dp-btn" id="dpBack">كل النماذج</button><button type="button" class="dp-btn primary" id="dpAgain">نموذج جديد بنفس الوظيفة</button></div></div>';
    examEl.innerHTML = h;
    var sg = examEl.querySelector('#dpSignup'), sl = examEl.querySelector('#dpSignupLater');
    if (sg) sg.onclick = function () { try { window.__iuaAccount.open('up'); } catch (e) {} };
    if (sl) sl.onclick = function () { try { sessionStorage.setItem('dp-signup-later', '1'); } catch (e) {} var bx = sl.closest('.dp-signup'); if (bx) bx.remove(); };
  }

  function finish(auto) {
    if (!S || S.done) return;
    S.done = true;
    stopClock();
    renderResult(auto);
    scrollToExam();
  }

  function toList() {
    stopClock();
    S = null;
    examEl.hidden = true;
    listEl.hidden = false;
    try { history.pushState(null, '', location.pathname + location.search); } catch (err) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  listEl.addEventListener('click', function (ev) {
    var b = ev.target.closest('.dp-card');
    if (b) start(b.getAttribute('data-p'));
  });

  examEl.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t.closest('#dpPrev')) { if (S && S.i > 0) { S.i--; renderQ(); } return; }
    if (t.closest('#dpNext')) {
      if (!S) return;
      if (S.i === S.paper.length - 1) {
        var left = S.paper.length - answered();
        if (left > 0 && !confirm('فاضل ' + ar(left) + ' سؤال من غير إجابة. تسلّم الورقة كده؟')) return;
        finish(false);
      } else { S.i++; renderQ(); }
      return;
    }
    if (t.closest('#dpBack')) { toList(); return; }
    if (t.closest('#dpAgain')) { start(S.id, true); return; }
    var d = t.closest('.dp-dot');
    if (d && S) { S.i = +d.getAttribute('data-j'); renderQ(); }
  });

  examEl.addEventListener('change', function (ev) {
    if (!S || ev.target.name !== 'dpOpt') return;
    S.paper[S.i].got = +ev.target.value;
    renderQ();
  });

  addEventListener('popstate', function () {
    var id = (location.hash || '').replace('#', '');
    if (id && byId[id]) start(id, true); else if (S) toList();
  });

  renderList();
  var first = (location.hash || '').replace('#', '');
  if (first && byId[first]) start(first, true);
})();
