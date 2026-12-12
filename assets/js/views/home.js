/* Home: Practice Tests dashboard. Global: Views.home */
(function (global) {
  'use strict';
  var U = global.U, V = global.V, S = global.Store, L = global.SATLibrary;
  var Views = global.Views = global.Views || {};
  var YEAR_KEY = 'tunn.practice.year';

  function greeting() {
    var h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  }

  /* Dashboard stats, recovered verbatim from the pre-removal home.js
     (live/home.js): count = distinct tests completed, best/avgEst from
     single-section scored results, weak = domains with >= 8 questions
     below 75%. qDone is new: total questions across completed tests. */
  function stats() {
    var done = S.completed();
    var uniq = {};
    done.forEach(function (r) { (uniq[r.testId] = uniq[r.testId] || []).push(r); });
    var singles = done.filter(function (r) { return r.estimated != null && !(r.sections && r.sections.rw && r.sections.math); });
    var best = null;
    singles.forEach(function (r) { if (!best || r.estimated > best.estimated) best = r; });
    var avgEst = singles.length ? Math.round(singles.reduce(function (s, r) { return s + r.estimated; }, 0) / singles.length / 10) * 10 : null;
    var avgPct = done.length ? Math.round(done.reduce(function (s, r) { return s + r.percent; }, 0) / done.length) : null;
    var dom = {};
    done.forEach(function (r) {
      Object.keys(r.domains || {}).forEach(function (d) {
        if (d === 'Other') return;
        var x = dom[d] = dom[d] || { c: 0, t: 0 };
        x.c += r.domains[d].c; x.t += r.domains[d].t;
      });
    });
    var weak = Object.keys(dom).filter(function (d) { return dom[d].t >= 8 && dom[d].c / dom[d].t < 0.75; })
      .map(function (d) { return { d: d, p: Math.round(dom[d].c / dom[d].t * 100), t: dom[d].t }; })
      .sort(function (a, b) { return a.p - b.p; }).slice(0, 3);
    var qDone = done.reduce(function (s, r) { return s + (r.total || 0); }, 0);
    return { count: Object.keys(uniq).length, best: best, avgEst: avgEst, avgPct: avgPct, weak: weak, qDone: qDone };
  }

  /* v9 light hero: first active + touched attempt, or the old empty state.
     Title = shared display label (V.attemptDisplayTitle, champagne
     name-consistency fix) + current module title, matching the preview. */
  function heroHtml() {
    var a = S.attempts().filter(function (x) { return x.status === 'active' && x.touched; })[0];
    if (!a) return '<section class="dash-hero"><div class="dash-hero-main"><div class="dash-hero-eyebrow">Continue where you left off</div><h2>No test in progress yet</h2>' +
      '<p class="dash-hero-meta">Pick a test from Real Tests, Advanced Tests or Prediction Tests to start.</p></div>' +
      '<a class="dash-hero-resume" href="#/real">Browse Real Tests</a></section>';
    var tot = 0, ans = 0;
    a.modules.forEach(function (m) { m.qrefs.forEach(function (r) { tot++; if (a.answers[r.key] != null && a.answers[r.key] !== '') ans++; }); });
    var pct = Math.round(ans / Math.max(1, tot) * 100);
    var mod = a.modules[a.moduleIndex] || a.modules[0] || {};
    var baseTitle = (V.attemptDisplayTitle ? V.attemptDisplayTitle(a) : a.title) || a.title || '';
    /* Module titles in stored attempts are bare ("Module 2"), so qualify
       with the section name — "June 2026 · INT D — Reading and Writing,
       Module 2", as in the approved preview. Skip the prefix when the
       module title already names the section. */
    var secName = mod.subject === 'rw' ? 'Reading and Writing' : mod.subject === 'math' ? 'Math' : '';
    var modLabel = mod.title || '';
    if (secName && modLabel && modLabel.toLowerCase().indexOf(secName.split(' ')[0].toLowerCase()) === -1) modLabel = secName + ', ' + modLabel;
    else if (secName && !modLabel) modLabel = secName;
    var title = modLabel ? baseTitle + ' — ' + modLabel : baseTitle;
    var mins = Math.max(0, Math.round((Date.now() - (a.createdAt || Date.now())) / 60000));
    var started = mins < 60 ? 'Started ' + Math.max(1, mins) + ' min ago' : 'Started ' + Math.floor(mins / 60) + ' hour' + (Math.floor(mins / 60) === 1 ? '' : 's') + ' ago';
    var chip = (a.timed && mod.remaining != null) ? '◷ ' + Math.round(mod.remaining / 60) + ' min left' : 'Untimed';
    var off = (226.2 * (1 - pct / 100)).toFixed(1);
    return '<section class="dash-hero"><div class="dash-hero-main">' +
      '<div class="dash-hero-eyebrow">↩ CONTINUE — IN PROGRESS</div>' +
      '<h2>' + U.esc(title) + '</h2>' +
      '<p class="dash-hero-meta">' + U.esc(started) + '</p>' +
      '<span class="dash-hero-chip">' + U.esc(chip) + '</span>' +
      '<div class="dash-hero-acts"><a class="dash-hero-resume" href="#/exam/' + encodeURIComponent(a.id) + '">Resume →</a>' +
      '<button type="button" class="dash-hero-ghost" data-dash-restart="' + encodeURIComponent(a.id) + '">Start over</button></div></div>' +
      '<div class="dash-hero-ring"><svg width="88" height="88" viewBox="0 0 88 88" role="img" aria-label="' + pct + '% answered">' +
      '<defs><linearGradient id="dashRingGold" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#dec28a"/><stop offset=".53" stop-color="#faecd1"/><stop offset="1" stop-color="#ddbf86"/>' +
      '</linearGradient></defs>' +
      '<circle cx="44" cy="44" r="36" fill="none" stroke="#e6d7bd" stroke-width="7"/>' +
      '<circle cx="44" cy="44" r="36" fill="none" stroke="url(#dashRingGold)" stroke-width="7" stroke-linecap="round" stroke-dasharray="226.2" stroke-dashoffset="' + off + '" transform="rotate(-90 44 44)"/>' +
      '</svg><div class="dash-hero-ring-c"><b>' + pct + '%</b><span>' + ans + ' of ' + tot + '</span></div></div></section>';
  }

  /* 4 tiles, NO streak tile (streak lives in the sidebar only).
     Subs reuse the old copy where it fits; no invented weekly deltas. */
  function tilesHtml(st) {
    function tile(label, value, sub) {
      return '<div class="dash-tile"><div class="dash-tile-l">' + label + '</div><b>' + value + '</b><p>' + sub + '</p></div>';
    }
    /* Scores are comma-formatted ("1,320") to match the approved preview;
       the old code printed them raw ("1320"). */
    function fmtScore(n) { return n == null ? '—' : Number(n).toLocaleString('en-US'); }
    var avgVal = st.avgEst != null ? fmtScore(st.avgEst) : (st.avgPct != null ? st.avgPct + '%' : '—');
    var avgSub = st.avgPct != null ? st.avgPct + '% correct' : 'Unlocks after your first test';
    var bestTitle = st.best ? (V.resultDisplayTitle ? V.resultDisplayTitle(st.best) : st.best.title) : '';
    return '<div class="dash-tiles">' +
      tile('Tests completed', String(st.count), st.count ? 'Every question answered' : 'Finish a test to count it') +
      tile('Average score', avgVal, avgSub) +
      tile('Best score', fmtScore(st.best ? st.best.estimated : null), st.best ? U.esc(bestTitle) : 'Finish a test to see it') +
      tile('Questions done', String(st.qDone), st.qDone ? 'Total across completed tests' : 'Finish a test to count it') +
      '</div>';
  }

  function weakHtml(st) {
    if (!st.weak.length) return '<section class="dash-weak"><h3>Weakest domains</h3><p class="dash-muted">No domain below 75% yet — keep going.</p></section>';
    return '<section class="dash-weak"><h3>Weakest domains</h3><ul>' +
      st.weak.map(function (w) {
        return '<li><div class="dash-weak-row"><span>' + U.esc(w.d) + '</span><b>' + w.p + '%</b></div>' +
          '<div class="dash-weak-track"><div class="dash-weak-fill" style="width:' + w.p + '%"></div></div></li>';
      }).join('') + '</ul></section>';
  }

  function recentListHtml() {
    var rs = S.results().slice(0, 4);
    if (!rs.length) return '';
    return '<section class="dash-recent"><h3>Recent Results</h3><ul>' +
      rs.map(function (r) {
        var t = (V.resultDisplayTitle ? V.resultDisplayTitle(r) : r.title) || r.title || '';
        return '<li><b>' + U.esc(V.estText(r)) + '</b><span>' + U.esc(t) + '</span><span class="dash-muted">' +
          U.esc(U.fmtDate(r.finishedAt, { month: 'short', day: 'numeric' })) + '</span></li>';
      }).join('') + '</ul><a class="dash-viewall" href="#/results">View all →</a></section>';
  }

  function nextSat() {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var list = ((global.APP_CONFIG || {}).satTestDates || []).map(function (x) { return typeof x === 'string' ? { date: x } : x; })
      .filter(function (x) { var d = U.parseDay(x.date); return d && d >= today; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return list[0] || null;
  }

  function countdownHtml() {
    var n = nextSat();
    if (!n) return '';
    var d = U.parseDay(n.date), today = new Date(); today.setHours(0, 0, 0, 0);
    var days = Math.round((d - today) / 864e5);
    var reg = n.reg ? U.parseDay(n.reg) : null;
    var regText = reg ? (reg >= today ? 'Registration deadline: ' + U.fmtLongDay(reg) : 'Regular registration closed') : '';
    return '<section class="aside-card count-down"><div class="aside-eyebrow">' + U.icon('clock') + 'NEXT SAT</div>' +
      '<div class="big">' + (days === 0 ? 'Today' : days + '<small>day' + (days === 1 ? '' : 's') + '</small>') + '</div>' +
      '<p><b>' + U.fmtLongDay(d) + '</b>' + (regText ? '<br>' + regText : '') + '</p></section>';
  }

  Views.home = function (root, params) {
    let year = String(U.lsGet(YEAR_KEY, '')), month = '';
    let dashOpen = true; /* dashboard collapse state, kept across render() calls */
    function section(entry) {
      const rw = entry.card.subject === 'rw';
      const status = V.status(entry);
      const resume = !entry.locked && status.state === 'progress';
      const href = resume ? '#/exam/' + encodeURIComponent(status.attempt.id) : '#/test/' + encodeURIComponent(entry.id);
      /* .resume class = resume state only, so studio.css can foil the
         Resume button without also foiling "Open section" (v5: white). */
      return '<article class="studio-subject ' + (rw ? 'reading' : 'math') + (resume ? ' resume' : '') + '"><div class="studio-subject-body"><h3>' +
        (rw ? 'Reading &amp; Writing' : 'Math') + '</h3><p>' + entry.card.count + ' questions</p>' +
        (resume ? '<progress value="' + status.answered + '" max="' + Math.max(1,status.total) + '"></progress><small>' + status.answered + ' of ' + status.total + ' answered</small>' : '') +
        '<a class="studio-action" href="' + href + '">' + (entry.locked ? 'View access' : resume ? 'Resume' : 'Open section') + ' →</a></div></article>';
    }
    function dashboardHtml(st) {
      var recent = recentListHtml();
      return '<section class="dash' + (dashOpen ? '' : ' collapsed') + '"><div class="dash-head"><h2>My dashboard</h2>' +
        '<button type="button" class="dash-toggle" data-dash-toggle aria-expanded="' + dashOpen + '">' + (dashOpen ? 'Hide' : 'Show') + ' <span class="chev">▾</span></button></div>' +
        (dashOpen ? '<p class="dash-sub">Your progress — updated after each completed test.</p><div class="dash-body">' + tilesHtml(st) +
          '<div class="dash-cols">' + weakHtml(st) + recent + '</div></div>' : '') +
        '</section>';
    }
    function render() {
      const groups = V.monthGroups();
      if (!groups.length) {
        root.innerHTML = '<h1>Practice Tests</h1><p>' + U.esc(L.loadError || 'No practice tests available.') + '</p>';
        return;
      }
      const years = [...new Set(groups.map(g => String(g.year)))];
      if (!years.includes(year)) year = years[0];
      const shown = groups.filter(g => String(g.year) === year);
      const selected = shown.find(g => g.key === month) || shown[0];
      month = selected.key;
      const full = selected.rw.length && selected.math.length;
      /* Round 2 (2026-11-23): no streak card in the main area (streak lives
         in the sidebar only) and no "My dashboard" section at all — the
         page ends after the month's subject cards. Top bars: NEXT SAT +
         Premium as slim horizontal bars, then the month strip.
         Round 2b (2026-11-23, user): the year pills (2026/2025) sit on the
         SAME row as the month pills, first, instead of up in the header.
         Round 3 (2026-11-23, user correction): years go to the FAR RIGHT
         of that row, well separated from the months (margin-left: auto).
         Dashboard return v9 (2026-12-03, user-approved): light hero with
         a gold progress ring directly under the top bars, then the month
         strip as before; "My dashboard" (4 tiles, weakest domains,
         recent results, collapsible, default open) below the subject
         cards. No streak, heatmap or Daily Tip in the main area. */
      root.innerHTML = '<section class="studio" id="practice"><header><h1>Practice Tests</h1></header>' +
        '<div class="studio-top-cards">' + countdownHtml() + global.Premium.cardHtml() + '</div>' +
        heroHtml() +
        '<div class="studio-months" role="group" aria-label="Month and year">' + shown.map(g => '<button type="button" data-month="' + U.esc(g.key) + '" aria-pressed="' + (month === g.key) + '">' +
        U.esc(V.MONTHS[g.month-1] || g.label) + '</button>').join('') +
        '<div class="studio-year-pills" role="group" aria-label="Year">' +
        years.map(y => '<button type="button" data-year="' + y + '" aria-pressed="' + (year === y) + '">' + (+y || 'Other') + '</button>').join('') +
        '</div></div><header><h2>' + U.esc(selected.label) + '</h2>' +
        (full ? '<a class="studio-primary" href="#/full/' + encodeURIComponent(month) + '">Start both sections →</a>' : '') +
        '</header><div class="studio-subjects">' + selected.rw.concat(selected.math).map(section).join('') + '</div></section>' +
        dashboardHtml(stats());
      const premiumHeading = root.querySelector('.pr-card .aside-eyebrow');
      if (premiumHeading) {
        premiumHeading.setAttribute('data-compare-premium', '');
        premiumHeading.classList.add('pr-eyebrow-click');
      }
    }
    root.onclick = function(e) {
      /* "Start over" in the hero: same confirm-then-delete flow as the
         exam entry screen (intro.js [data-restart]) — discards the
         in-progress attempt, then re-renders to the empty hero. */
      const rb = e.target.closest('[data-dash-restart]');
      if (rb) {
        var aid = decodeURIComponent(rb.getAttribute('data-dash-restart') || '');
        U.confirm('Start over?', 'Your current answers for this test will be discarded.', 'Start over').then(function (ok) {
          if (!ok) return;
          if (aid) S.deleteAttempt(aid);
          render();
        });
        return;
      }
      const tb = e.target.closest('[data-dash-toggle]');
      if (tb) { dashOpen = !dashOpen; render(); return; }
      const yb = e.target.closest('[data-year]');
      if (yb) { year = yb.dataset.year; U.lsSet(YEAR_KEY, year); render(); return; }
      const b = e.target.closest('[data-month]'); if (b) { month = b.dataset.month; render(); }
    };
    render();
    return { refresh: render };
  };
})(window);
