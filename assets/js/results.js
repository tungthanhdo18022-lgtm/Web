/* Results: history list, detail, review, Redo Mistakes. Globals: Views.results, Views.result */
(function (global) {
  'use strict';
  var U = global.U, V = global.V, L = global.SATLibrary, S = global.Store, Rich = global.Rich, P = global.Parser, G = global.Grading;
  var Views = global.Views = global.Views || {};

  function kindLabel(k) { return { test: 'Test', full: 'Full Test', drill: 'Drill', redo: 'Redo' }[k] || 'Test'; }

  Views.results = function (root) {
    var rs = S.results();
    root.innerHTML = '<div class="page-head"><div class="eyebrow">My Results</div><h1>Your history</h1><p>Every test you have finished, saved to your account.</p></div>' +
      (rs.length ? '<div class="rtable-wrap"><table class="rtable"><thead><tr><th>Test</th><th>Date</th><th>Mode</th><th>Score</th><th>Est. SAT</th><th>Time</th><th></th></tr></thead><tbody>' +
        rs.map(function (r) {
          return '<tr><td class="t"><b>' + U.esc(V.resultDisplayTitle(r)) + '</b><span class="pill">' + kindLabel(r.kind) + '</span></td><td class="num">' + U.fmtDate(r.finishedAt) + '</td>' +
            '<td>' + (r.timed ? 'Timed' : 'Untimed') + '</td><td>' + V.scorePill(r.correct, r.total) + '</td><td class="num"><b>' + V.estText(r) + '</b></td>' +
            '<td class="num">' + U.fmtDuration(r.seconds) + '</td><td><a class="btn btn-sm btn-ghost" href="#/results/' + r.id + '">Details</a></td></tr>';
        }).join('') + '</tbody></table></div><p class="note-line">Saved to your account and shared across your devices. Deleting or updating a test on the site never deletes these results.</p>'
        : '<div class="empty">' + U.icon('chart') + '<p>No results yet. Finish a test to see it here.</p><a class="btn btn-primary" href="#/">Browse tests</a></div>');
  };

  function bar(label, c, t) {
    var p = t ? Math.round(c / t * 100) : 0;
    return '<div class="dbar ' + (p >= 80 ? '' : p >= 50 ? 'is-mid' : 'is-bad') + '"><span>' + U.esc(label) + '</span><span class="meter"><i style="width:' + p + '%"></i></span><b>' + c + '/' + t + '</b></div>';
  }

  function reviewItem(it, idx, r) {
    var res = it.ref ? V.resolveRef(it.ref) : null;
    if (res && r.backfill && it.ref && r.backfill[it.ref.key]) res = { entry: res.entry, test: res.test, q: V.applyBackfill(res.q, r.backfill[it.ref.key]) };
    var status = !it.answered ? '<span class="pill">Omitted</span>' : it.ok ? '<span class="pill is-good">Correct</span>' : '<span class="pill is-bad">Incorrect</span>';
    var head = '<div class="rev-head"><b>Question ' + (idx + 1) + '</b>' + status;
    if (!res) {
      var ent = it.ref && global.SATLibrary.get(it.ref.t);
      return '<article class="rev-item" id="rv-' + idx + '">' + head + '</div><p class="muted">' + (ent && ent.locked ? U.icon('lock') + ' This Premium question is locked on this device.' : 'This question is no longer available.') + '</p></article>';
    }
    var q = res.q;
    head += (q.domain ? '<span class="pill is-mint">' + U.esc(q.domain) + '</span>' : '') + (q.skill ? '<span class="pill">' + U.esc(q.skill) + '</span>' : '') + (q.difficulty ? '<span class="pill">' + q.difficulty + '</span>' : '') + '</div>';
    var body;
    if (q.subject === 'rw') {
      var parts = P.splitStem(q.prompt);
      body = '<div class="rv-rw">' + Rich.htmlFiguresFirst(parts.passage) + (parts.stem ? '<div class="q-stem" style="margin-top:10px">' + Rich.html(parts.stem) + '</div>' : '') + '</div>';
    } else body = Rich.htmlPrompt(q.prompt, res.test);
    var ans;
    if (q.type === 'mcq') {
      ans = '<ul class="rev-choices">' + q.choices.map(function (c) {
        var cls = (c.letter === q.answer ? ' is-correct' : '') + (c.letter === it.resp ? ' is-picked' : '');
        var tag = c.letter === q.answer ? ' <span class="pill is-good">Correct answer</span>' : c.letter === it.resp ? ' <span class="pill is-bad">Your answer</span>' : '';
        return '<li class="' + cls + '"><span class="L">' + c.letter + ')</span><span>' + Rich.inlineHtml(c.text) + tag + '</span></li>';
      }).join('') + '</ul>';
    } else {
      var shownAnswers = it.sprAnswers || q.answer;
      ans = '<div class="rev-spr"><span>Your answer: <b>' + (it.resp != null && it.resp !== '' ? U.esc(String(it.resp)) : '—') + '</b></span><span>Correct answer' + (shownAnswers.length > 1 ? 's' : '') + ': <b>' + shownAnswers.map(U.esc).join(', ') + '</b></span></div>';
    }
    return '<article class="rev-item" id="rv-' + idx + '" data-state="' + (!it.answered ? 'skip' : it.ok ? 'ok' : 'bad') + '">' + head +
      '<div class="rev-body wm">' + body + '</div>' + ans +
      (q.explanation ? '<div class="rev-expl"><h5>Explanation</h5>' + Rich.html(q.explanation) + '</div>' : '') +
      (res.entry && res.entry.premium && global.Premium ? global.Premium.watermarkHtml() : '') + '</article>';
  }

  Views.result = function (root, params) {
    var r = S.result(params.id);
    if (!r) { root.innerHTML = '<div class="empty">' + U.icon('help') + '<p>Result not found on this account yet. If you just finished it on another device, give it a few seconds and reload.</p><a class="btn btn-ghost" href="#/results">My Results</a></div>'; return; }
    /* Lazy loading: review resolves every item ref, so ensure its files
       (plus backfill sources) before the first render. Same once-per-result
       gate pattern as Views.exam. */
    if (root._resultEnsured !== r.id) {
      root._resultEnsured = r.id;
      var ids = {};
      (r.items || []).forEach(function (it) { if (it.ref) ids[it.ref.t] = 1; });
      var bf = r.backfill || {};
      Object.keys(bf).forEach(function (k) {
        if (bf[k].f) ids[bf[k].f.t] = 1;
        if (bf[k].e) ids[bf[k].e.t] = 1;
      });
      root.innerHTML = '<div class="page"><div class="empty"><p>Loading questions…</p></div></div>';
      var holder = { refresh: function () {} };
      L.ensure(Object.keys(ids)).then(function () {
        if (location.hash !== '#/results/' + r.id) return;
        var inner = Views.result(root, params);
        if (inner && inner.refresh) holder.refresh = inner.refresh;
      });
      return holder;
    }
    var filter = 'all';
    function render() {
      var secs = r.sections || {}, keys = Object.keys(secs);
      var both = secs.rw && secs.math;
      var est = both ? secs.rw.est.score + secs.math.est.score : (keys.length ? secs[keys[0]].est.score : null);
      var range = both ? (secs.rw.est.low + secs.math.est.low) + '–' + (secs.rw.est.high + secs.math.est.high) : keys.length ? secs[keys[0]].est.low + '–' + secs[keys[0]].est.high : '';
      var wrong = r.items.filter(function (it) { return !it.ok; });
      var streak = global.Streak.info();
      var mods = Object.keys(r.modules || {}).sort(function (x, y) { return r.modules[x].order - r.modules[y].order; });
      var doms = Object.keys(r.domains || {});
      var domOrder = global.Taxonomy.rwDomainOrder.concat(global.Taxonomy.mathDomainOrder);
      doms.sort(function (x, y) { var a = domOrder.indexOf(x), b = domOrder.indexOf(y); return (a < 0 ? 99 : a) - (b < 0 ? 99 : b); });
      var byModule = {};
      r.items.forEach(function (it, i) { (byModule[it.module] = byModule[it.module] || []).push({ it: it, i: i }); });

      root.innerHTML = '<div class="res"><section class="res-hero"><div><div class="eyebrow">' + kindLabel(r.kind) + ' result · ' + U.fmtDate(r.finishedAt, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + '</div>' +
        '<h1>' + U.esc(V.resultDisplayTitle(r)) + '</h1><p>' + r.correct + ' of ' + r.total + ' correct (' + r.percent + '%) · ' + (r.timed ? 'Timed' : 'Untimed') + ' · ' + U.fmtDuration(r.seconds) + '</p>' +
        (both ? '<div class="res-secs"><div><b>' + secs.rw.est.score + '</b><span>Reading and Writing</span></div><div><b>' + secs.math.est.score + '</b><span>Math</span></div></div>' : '') + '</div>' +
        '<div class="res-score"><span>Estimated ' + (both ? 'total (400–1600)' : 'SAT score') + '</span><b>' + (est != null ? est : '—') + '</b><span>Likely range ' + range + '</span></div></section>' +
        '<p class="note-line">' + U.esc(G.disclaimer(r.method)) + '</p>' +
        (streak.hasHistory ? '<p class="note-line">' + (streak.days ? U.icon('flame') + ' ' + streak.days + '-day streak. ' : '') + (streak.doneToday ? 'Today\'s 30 minutes are done.' : streak.minutesLeft + ' more minutes today keeps your streak going.') + '</p>' : '') +
        '<div class="res-actions">' + (wrong.length && r.kind !== 'redo' ? '<button type="button" class="btn btn-primary" data-redo>' + U.icon('redo') + 'Redo Mistakes (' + wrong.length + ')</button>' : '') +
        (r.kind === 'test' && r.testId ? '<a class="btn btn-ghost" href="#/test/' + encodeURIComponent(r.testId) + '">Retake test</a>' : '') +
        '<a class="btn btn-ghost" href="#/results">All results</a></div>' +
        '<div class="res-grid">' +
        (mods.length > 1 ? '<div class="res-box"><h3>By module</h3>' + mods.map(function (m) { return bar(m, r.modules[m].c, r.modules[m].t); }).join('') + '</div>' : '') +
        '<div class="res-box"><h3>By domain</h3>' + doms.map(function (d) { return bar(d, r.domains[d].c, r.domains[d].t); }).join('') + '</div>' +
        '<div class="res-box"><h3>By question type</h3>' + (r.types.mcq.t ? bar('Multiple choice', r.types.mcq.c, r.types.mcq.t) : '') + (r.types.spr.t ? bar('Student-produced response', r.types.spr.c, r.types.spr.t) : '') + '</div>' +
        '</div>' +
        '<div class="section-head"><div><h2>Review</h2><p>Every question with the correct answer, your answer and an explanation.</p></div>' +
        '<div class="seg" role="group"><button type="button" data-f="all" class="' + (filter === 'all' ? 'is-active' : '') + '">All</button><button type="button" data-f="bad" class="' + (filter === 'bad' ? 'is-active' : '') + '">Incorrect</button><button type="button" data-f="ok" class="' + (filter === 'ok' ? 'is-active' : '') + '">Correct</button><button type="button" data-f="skip" class="' + (filter === 'skip' ? 'is-active' : '') + '">Omitted</button></div></div>' +
        Object.keys(byModule).map(function (m) {
          var label = mods.filter(function (k) { return r.modules[k].order === +m; })[0] || ('Module ' + (+m + 1));
          return '<div class="res-box" style="margin-bottom:12px"><h3>' + U.esc(label) + '</h3><div class="qgrid">' + byModule[m].map(function (x, k) {
            return '<button type="button" class="qdot ' + (!x.it.answered ? 'is-skip' : x.it.ok ? 'is-ok' : 'is-bad') + '" data-jump="' + x.i + '">' + (k + 1) + '</button>';
          }).join('') + '</div></div>';
        }).join('') +
        '<div data-review>' + r.items.map(function (it, i) {
          var st = !it.answered ? 'skip' : it.ok ? 'ok' : 'bad';
          if (filter !== 'all' && filter !== st) return '';
          var mi = byModule[it.module].map(function (x) { return x.i; }).indexOf(i);
          return reviewItem(it, mi, r);
        }).join('') + '</div></div>';
    }
    render();
    root.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-f]'))) { filter = b.getAttribute('data-f'); render(); var rv = root.querySelector('[data-review]'); if (rv) rv.scrollIntoView(); return; }
      if ((b = e.target.closest('[data-jump]'))) {
        if (filter !== 'all') { filter = 'all'; render(); }
        var items = root.querySelectorAll('.rev-item');
        var el = items[+b.getAttribute('data-jump')];
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (e.target.closest('[data-redo]')) {
        var refs = r.items.filter(function (it) { return !it.ok && it.ref && V.resolveRef(it.ref); }).map(function (it) { return it.ref; });
        if (!refs.length) return U.toast('These questions are not available on this device.', 'warn');
        V.startCustom('redo', V.resultDisplayTitle(r) + ' · Redo Mistakes', refs, false, r.id, r.backfill || null);
      }
    };
    return { refresh: render };
  };
})(window);
