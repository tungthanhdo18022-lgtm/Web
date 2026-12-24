/* Shared view helpers + attempt creation. Global: V */
(function (global) {
  'use strict';
  var U = global.U, L = global.SATLibrary, S = global.Store;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  var V = {};
  V.MONTHS = MONTHS; V.MONTHS_LONG = MONTHS_LONG;

  /* Shared green geometric banner (line-art triangles) for the new
     Real / Advanced / Prediction cards. */
  V.BANNER_SVG = '<svg viewBox="0 0 300 132" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.4"><path d="M-10 132 L70 52 L150 132"/><path d="M60 10 L190 132"/><path d="M140 -10 L260 100"/><path d="M210 20 L300 90"/><path d="M230 -10 L300 60"/></g><g fill="rgba(255,255,255,.10)"><path d="M150 132 L260 30 L300 80 L300 132 Z"/></g></svg>';

  /* One section-choice row (radio style) for the Real / Prediction picker. */
  V.sectionOptHtml = function (key, title, meta, selected) {
    return '<button type="button" class="rt-opt' + (selected === key ? ' is-selected' : '') + '" data-s="' + key + '">' +
      '<span class="rt-radio"></span><span><span class="rt-opt-t">' + title + '</span><span class="rt-opt-m">' + meta + '</span></span></button>';
  };

  /* "Full / RW only / Math only" meta lines for a test card (computed from
     its modules when present, otherwise the standard 98-question split). */
  V.sectionMeta = function (c) {
    var mods = c.modules || [];
    function sum(pred) {
      var ms = mods.filter(pred);
      return { n: ms.reduce(function (a, m) { return a + (m.count || 0); }, 0), min: ms.reduce(function (a, m) { return a + Math.round(m.minutes || 0); }, 0), mods: ms.length };
    }
    var rw = sum(function (m) { return /^\s*(rw|reading)/i.test(m.title); });
    var math = sum(function (m) { return /^\s*math/i.test(m.title); });
    if (!mods.length) { rw = { n: 54, min: 64, mods: 2 }; math = { n: 44, min: 70, mods: 2 }; }
    return {
      full: c.minutes + ' min · ' + c.count + ' questions · ' + (mods.length || 4) + ' modules',
      rw: rw.min + ' min · ' + rw.n + ' questions · ' + rw.mods + ' modules',
      math: math.min + ' min · ' + math.n + ' questions · ' + math.mods + ' modules',
      both: rw.n > 0 && math.n > 0,
      only: math.n > 0 ? 'Math test' : 'Reading &amp; Writing test'
    };
  };

  /* The section picker. A test with only one section (for example a
     Reading and Writing-only release) gets a single option. */
  V.sectionOptsHtml = function (meta, selected) {
    if (!meta.both) return V.sectionOptHtml('full', meta.only, meta.full, selected);
    return V.sectionOptHtml('full', 'Full test', meta.full, selected) +
      V.sectionOptHtml('rw', 'Reading &amp; Writing only', meta.rw, selected) +
      V.sectionOptHtml('math', 'Math only', meta.math, selected);
  };

  V.section = function (sec) { return L.all().filter(function (e) { return e.card.section === sec; }); };

  /* Real Tests display label — ONE source of truth for the name shown
     on the entry screen, in the exam header, on results and on the
     intro ("June 2026 · INT A"). The test file's front-matter title
     ("June 2026 Asia-v4") is an internal slug and must never be shown:
     the exam header used to print it because attempts carry
     entry.test.title. The label is derived from the card, exactly as
     the Real Tests entry screen always did (sections.js): month from
     card.date, region from card.title (a whole-word US -> US, else
     INT), letter = position within the (month, region) group sorted
     by card.title — consecutive by position, NOT the slug's version
     number (e.g. a month holding only asia-v1 + asia-v3 shows B for
     v3). Non-real tests fall back to the card/test title unchanged. */
  V.realRegion = function (e) { return /\bUS\b/.test(((e && e.card) || {}).title || '') ? 'US' : 'INT'; };
  V.realLetter = function (e) {
    if (!e || !e.card) return '';
    var key = /^\d{4}-\d{2}/.test(e.card.date || '') ? e.card.date.slice(0, 7) : 'other';
    var region = V.realRegion(e);
    var group = V.section('real').filter(function (x) {
      var k = /^\d{4}-\d{2}/.test(x.card.date || '') ? x.card.date.slice(0, 7) : 'other';
      return k === key && V.realRegion(x) === region;
    }).sort(function (a, b) { return a.card.title < b.card.title ? -1 : 1; });
    for (var i = 0; i < group.length; i++) if (group[i].id === e.id) return String.fromCharCode(65 + i);
    return '';
  };
  V.realDisplayLabel = function (e) {
    if (!e || !e.card || e.card.section !== 'real') return null;
    var m = /^(\d{4})-(\d{2})/.exec(e.card.date || '');
    if (!m) return null;
    var letter = V.realLetter(e);
    if (!letter) return null;
    return MONTHS_LONG[+m[2] - 1] + ' ' + m[1] + ' · ' + V.realRegion(e) + ' ' + letter;
  };
  /* Display title for a library entry: Real Tests get the shared label,
     everything else keeps its card title. */
  V.testDisplayTitle = function (e) {
    if (!e) return '';
    var label = V.realDisplayLabel(e);
    if (label) return label;
    return (e.card && e.card.title) || (e.test && e.test.title) || '';
  };
  /* Display title for a stored attempt: a real-test attempt shows the
     shared label (looked up by testId, so attempts saved before this
     fix — still carrying the raw slug title — display correctly too).
     Full tests, drills and redos keep their stored title. */
  V.attemptDisplayTitle = function (a) {
    if (!a) return '';
    if (a.kind === 'test' && a.testId) {
      var e = L.get(a.testId);
      if (e) return V.testDisplayTitle(e);
    }
    return a.title || '';
  };
  /* Display title for a stored result: same rule as attempts, so
     results saved before this fix also show the shared label. */
  V.resultDisplayTitle = function (r) {
    if (!r) return '';
    if (r.kind === 'test' && r.testId) {
      var e = L.get(r.testId);
      if (e) return V.testDisplayTitle(e);
    }
    return r.title || '';
  };

  /* Status of a test for the current browser. */
  V.status = function (e) {
    var att = S.activeFor(e.id);
    if (att) {
      var tot = 0, ans = 0;
      att.modules.forEach(function (m) { m.qrefs.forEach(function (r) { tot++; if (att.answers[r.key] != null && att.answers[r.key] !== '') ans++; }); });
      return { state: 'progress', attempt: att, answered: ans, total: tot };
    }
    var best = S.bestFor(e.id);
    if (best) return { state: 'done', best: best };
    return { state: 'new' };
  };

  V.scorePill = function (c, t) {
    var pct = t ? Math.round(c / t * 100) : 0;
    var cls = pct >= 80 ? 'is-good' : pct >= 50 ? 'is-mid' : 'is-bad';
    return '<span class="pill ' + cls + '">' + c + '/' + t + ' (' + pct + '%)</span>';
  };
  V.estText = function (r) {
    if (!r) return '—';
    if (r.sections && r.sections.rw && r.sections.math) return String(r.sections.rw.est.score + r.sections.math.est.score);
    return r.estimated != null ? String(r.estimated) : '—';
  };

  V.premiumConfigured = function () { return global.Premium && global.Premium.configured(); };

  /* Exam card used by Topic / Challenge / Advanced lists. */
  V.cardHtml = function (e, opts) {
    var c = e.card, st = V.status(e), locked = e.locked;
    var pills = (opts && opts.minutes && c.minutes ? '<span class="pill">' + c.minutes + ' min</span>' : '') + '<span class="pill">' + c.count + ' total</span>' + (c.mcq ? '<span class="pill">' + c.mcq + ' MCQ</span>' : '') + (c.spr ? '<span class="pill">' + c.spr + ' SPR</span>' : '') +
      (c.difficulty ? '<span class="pill ' + (c.difficulty === 'Hard' ? 'is-bad' : c.difficulty === 'Medium' ? 'is-mid' : 'is-good') + '">' + c.difficulty + '</span>' : '') +
      (c.premium ? '<span class="pill is-premium">' + U.icon(locked ? 'lock' : 'star') + 'Premium</span>' : '') +
      (V.isNew(e) && !(opts && opts.noNew) ? '<span class="pill is-new">NEW</span>' : '');
    var state = '', foot = '';
    if (locked) {
      state = '<div class="ecard-state">' + U.icon('lock') + ' Premium</div>';
      foot = V.premiumConfigured() ? '<button type="button" class="btn btn-sm btn-primary" data-premium-code>Unlock with a code</button><button type="button" class="link-btn" data-premium-pay>Pay now</button>' : '<span class="pill">Coming soon</span>';
    } else if (st.state === 'progress') {
      state = '<div class="ecard-state">In progress · ' + st.answered + ' of ' + st.total + ' answered</div><div class="bar"><i style="width:' + Math.round(st.answered / Math.max(1, st.total) * 100) + '%"></i></div>';
      foot = '<a class="btn btn-sm btn-primary" href="#/exam/' + st.attempt.id + '">Resume Exam</a>';
    } else if (st.state === 'done') {
      state = '<div class="ecard-state">Best score: ' + st.best.correct + '/' + st.best.total + ' · est. ' + V.estText(st.best) + '</div>';
      foot = '<a class="btn btn-sm btn-ghost" href="#/test/' + encodeURIComponent(e.id) + '">Start again</a><a class="link-btn" href="#/results/' + st.best.id + '">View results</a>';
    } else {
      foot = '<a class="btn btn-sm btn-primary" href="#/test/' + encodeURIComponent(e.id) + '">Start Exam</a>';
    }
    return '<article class="ecard' + (locked ? ' is-locked' : '') + '"><h4><a href="#/test/' + encodeURIComponent(e.id) + '">' + U.esc(c.title) + '</a></h4>' +
      '<div class="ecard-pills">' + pills + '</div>' + (c.description && !(opts && opts.noDesc) ? '<p class="small muted" style="margin:0">' + U.esc(c.description) + '</p>' : '') +
      state + '<div class="ecard-foot">' + foot + '</div></article>';
  };

  /* "NEW" = the most recently added test(s) (manifest `added`) within 14 days. */
  V.isNew = function (e) {
    if (!e.added) return false;
    var d = U.parseDay(e.added);
    return d && (Date.now() - d.getTime()) < 14 * 864e5;
  };

  V.whatsNew = function (n) {
    return L.all().filter(function (e) { return e.added; }).sort(function (a, b) { return a.added < b.added ? 1 : a.added > b.added ? -1 : 0; }).slice(0, n || 4);
  };

  /* Practice tests grouped by month: "May 2026" (Math) + "May 2026 Verbal" (RW) = one card. */
  V.monthGroups = function () {
    var groups = {};
    V.section('practice').forEach(function (e) {
      var c = e.card, key = /^\d{4}-\d{2}/.test(c.date || '') ? c.date.slice(0, 7) : (c.date || 'other');
      var g = groups[key] = groups[key] || { key: key, items: [], rw: [], math: [] };
      g.items.push(e);
      (c.subject === 'rw' ? g.rw : g.math).push(e);
    });
    var list = Object.keys(groups).map(function (k) {
      var g = groups[k], m = /^(\d{4})-(\d{2})$/.exec(k);
      g.year = m ? +m[1] : (/^\d{4}$/.test(k) ? +k : 0);
      g.month = m ? +m[2] : 0;
      g.label = m ? MONTHS_LONG[g.month - 1] + ' ' + g.year : (g.items[0].card.title);
      g.locked = g.items.every(function (e) { return e.locked; });
      g.premium = g.items.some(function (e) { return e.premium; });
      g.newest = false;
      return g;
    }).sort(function (a, b) { return a.key < b.key ? 1 : a.key > b.key ? -1 : 0; });
    /* Practice Tests NEW: only the newest month group (currently October 2026)
       shows NEW, and only while one of its tests is within the 14-day window.
       Older months never show NEW, even if their files were added recently. */
    if (list.length && list[0].items.some(V.isNew)) list[0].newest = true;
    return list;
  };

  /* Advanced ordering: domain order, then "Algebra A, B" < "A1, B1" < "A2, B2". */
  V.sortAdvanced = function (list) {
    function key(e) {
      var t = e.card.title, m = /\b([A-Z])(\d*)\s*$/.exec(t);
      return { n: m ? (m[2] ? +m[2] : 0) : 0, l: m ? m[1] : t };
    }
    return list.slice().sort(function (a, b) {
      var ka = key(a), kb = key(b);
      if (ka.n !== kb.n) return ka.n - kb.n;
      if (ka.l !== kb.l) return ka.l < kb.l ? -1 : 1;
      return a.card.title < b.card.title ? -1 : 1;
    });
  };
  V.advancedDomain = function (e) {
    var order = global.Taxonomy.mathDomainOrder;
    var c = e.card.category;
    if (c) { var r = global.Taxonomy.resolve(c, ''); if (order.indexOf(r.domain) > -1) return r.domain; }
    return order.indexOf(e.card.mainDomain) > -1 ? e.card.mainDomain : 'Other';
  };

  /* ---- attempts -------------------------------------------------------------------- */
  var PER_Q = { rw: 32 / 27, math: 35 / 22 };

  V.modulesFor = function (entry) {
    var t = entry.test;
    return t.modules.map(function (m, mi) {
      return {
        testId: t.id, mIndex: mi, title: m.title, minutes: m.minutes, remaining: Math.round(m.minutes * 60), done: false,
        subject: m.questions[0] ? m.questions[0].subject : t.subject, testTitle: t.title,
        qrefs: m.questions.map(function (q) { return { t: t.id, m: mi, q: q.q, fp: q.fp, key: t.id + '|' + q.fp }; })
      };
    });
  };

  /* Shown when a test/drill cannot start because its attempt could not
   * be saved (browser storage full or unavailable). Shorter drills need
   * less room, which is why they still work when a big one does not. */
  function saveFailedToast() {
    U.toast('Couldn\'t save this test — your browser storage is full or unavailable. Try a shorter drill, or finish an old test and try again.', 'warn');
  }

  /* Returns null when the attempt could not be saved (quota / blocked
   * storage — S.saveAttempt already freed what it safely could). Callers
   * must check and stay put instead of navigating to an exam that does
   * not exist: that was the "This attempt no longer exists" bug
   * (2026-11-10), when newAttempt ignored the save result. */
  V.newAttempt = function (o) {
    var a = {
      id: U.uid('a'), kind: o.kind || 'test', testId: o.testId || null, testIds: o.testIds || (o.testId ? [o.testId] : []),
      title: o.title, parentId: o.parentId || null, timed: o.timed !== false, status: 'active',
      createdAt: Date.now(), updatedAt: Date.now(), moduleIndex: 0, qIndex: 0, onReview: false,
      modules: o.modules, answers: {}, marks: {}, elim: {}, hl: {}, spent: {}, seconds: 0, touched: false,
      sig: o.sig || '', breaks: o.breaks || []
    };
    if (!S.saveAttempt(a, { create: true })) return null;
    return a;
  };

  /* Requires sign-in. Untouched active attempts for the same test are removed first. */
  V.requireSignIn = function () {
    if (global.Auth.signedIn()) return Promise.resolve(true);
    return global.Auth.openDialog('login').then(function () { return global.Auth.signedIn(); });
  };

  V.startTest = function (entry, timed) {
    return V.requireSignIn().then(function (ok) {
      if (!ok || !entry || entry.locked) return;
      S.attempts().forEach(function (a) { if (a.status === 'active' && a.testId === entry.id && !a.touched) S.deleteAttempt(a.id); });
      var mods = V.modulesFor(entry);
      /* A test that holds both sections (Prediction Tests): 10-minute break before the first Math module. */
      var breaks = [];
      for (var bi = 1; bi < mods.length; bi++) if (mods[bi - 1].subject === 'rw' && mods[bi].subject === 'math') breaks.push(bi);
      var a = V.newAttempt({ kind: 'test', testId: entry.id, title: entry.test.title, timed: timed, modules: mods, sig: entry.test.sig, breaks: breaks });
      if (!a) return saveFailedToast();
      location.hash = '#/exam/' + a.id;
    });
  };

  /* One section of a test (Reading & Writing or Math only): the attempt
     holds only that section's modules, no break. Used by the Real /
     Prediction section picker and the test intro. */
  V.startSection = function (entry, subject, timed) {
    return V.requireSignIn().then(function (ok) {
      if (!ok || !entry || entry.locked) return;
      S.attempts().forEach(function (a) { if (a.status === 'active' && a.testId === entry.id && !a.touched) S.deleteAttempt(a.id); });
      var mods = V.modulesFor(entry).filter(function (m) { return m.subject === subject; });
      if (!mods.length) return;
      var a = V.newAttempt({ kind: 'test', testId: entry.id, title: entry.test.title, timed: timed, modules: mods, sig: entry.test.sig, breaks: [] });
      if (!a) return saveFailedToast();
      location.hash = '#/exam/' + a.id;
    });
  };

  /* Full Test: Reading and Writing, 10-minute break, then Math. */
  V.startFull = function (group, timed) {
    return V.requireSignIn().then(function (ok) {
      if (!ok) return;
      var rw = group.rw.filter(function (e) { return !e.locked; })[0], math = group.math.filter(function (e) { return !e.locked; })[0];
      if (!rw || !math) return U.toast('Both sections must be available to start a full test.', 'warn');
      return L.ensure([rw.id, math.id]).then(function () {
        var rw2 = L.get(rw.id), math2 = L.get(math.id);
        var mods = V.modulesFor(rw2).concat(V.modulesFor(math2));
        var a = V.newAttempt({ kind: 'full', testId: 'full:' + group.key, testIds: [rw.id, math.id], title: group.label + ' Full Test', timed: timed, modules: mods, breaks: [V.modulesFor(rw2).length] });
        if (!a) return saveFailedToast();
        location.hash = '#/exam/' + a.id;
      });
    });
  };

  /* Drill / redo: questions picked from any tests. refs = [{t, m, q, fp, key}] */
  V.startCustom = function (kind, title, refs, timed, parentId, backfill) {
    return V.requireSignIn().then(function (ok) {
      if (!ok || !refs.length) return;
      var subj = 'math';
      var first = V.resolveRef(refs[0]);
      if (first && first.q.subject === 'rw') subj = 'rw';
      var minutes = Math.round(refs.length * PER_Q[subj] * 10) / 10;
      var mods = [{ testId: null, mIndex: 0, title: kind === 'redo' ? 'Redo Mistakes' : 'Drill', minutes: minutes, remaining: Math.round(minutes * 60), done: false, subject: subj, qrefs: refs, backfill: backfill || null }];
      var a = V.newAttempt({ kind: kind, title: title, timed: timed, modules: mods, parentId: parentId, testIds: refs.map(function (r) { return r.t; }).filter(function (x, i, arr) { return arr.indexOf(x) === i; }) });
      if (!a) { saveFailedToast(); return false; }
      location.hash = '#/exam/' + a.id;
      return true;
    });
  };

  /* Bank files mark "no explanation" with this placeholder; for backfill it
     counts as missing, not as a real explanation. */
  V.isPlaceholderExpl = function (expl) {
    var e = String(expl || '').trim();
    return !e || e.indexOf('Answer key only') === 0;
  };

  /* Merge backfill fields into a render copy of a question (never mutates
     the stored question). bf: {f: figRef, e: explRef} from the drill
     attempt's backfill map; both refs were ensured at drill start. Figure
     lines from the fig source are prepended to the prompt (the renderer
     hoists figures above the passage); the expl source's explanation
     replaces a missing or placeholder explanation. */
  V.applyBackfill = function (q, bf) {
    if (!bf || !q) return q;
    var out = null;
    function copy() {
      if (out) return out;
      out = {};
      for (var k in q) out[k] = q[k];
      return out;
    }
    function figLines(prompt) {
      return String(prompt || '').split('\n').filter(function (l) { return /^!\[.*\]\(.*\)/.test(l.trim()); });
    }
    if (bf.f) {
      var fr = V.resolveRef(bf.f);
      if (fr && fr.q) {
        var figs = figLines(fr.q.prompt);
        if (figs.length && !figLines(q.prompt).length) {
          copy().prompt = figs.join('\n') + '\n' + (q.prompt || '');
        }
      }
    }
    if (bf.e && V.isPlaceholderExpl(q.explanation)) {
      var er = V.resolveRef(bf.e);
      if (er && er.q && er.q.explanation && !V.isPlaceholderExpl(er.q.explanation)) {
        copy().explanation = er.q.explanation;
      }
    }
    return out || q;
  };

  /* ref -> {entry, test, module, q} (matches by fingerprint first, then position). */
  V.resolveRef = function (r) {
    var e = L.get(r.t);
    if (!e || !e.test) return null;
    var t = e.test;
    var m = t.modules[r.m];
    var q = null;
    if (m) q = m.questions.filter(function (x) { return x.fp === r.fp; })[0];
    if (!q) t.modules.some(function (mm) { q = mm.questions.filter(function (x) { return x.fp === r.fp; })[0]; return !!q; });
    /* Position is only a fallback for refs saved without a fingerprint. A ref
       whose fingerprint matches nothing is stale: showing whatever now sits
       at that position put questions of another skill into drills. */
    if (!q && m && !r.fp) q = m.questions[r.q] || null;
    return q ? { entry: e, test: t, q: q } : null;
  };

  /* Practice heatmap (Monday-first columns).
   * ONE streak rule everywhere (see Streak.info): a day only counts once it
   * reaches the 30-minute goal, and the streak is the TOTAL of such days
   * (user decision 2026-11-09: each 30+ minute day counts as 1 streak day).
   * So "active days" here counts full squares only - light squares are
   * shorter practice days and do not count - which is why this number and
   * the flame streak can never drift apart again.
   * The grid also starts at the beginning of the user's history: the first
   * column is the Monday of the week they first practised (capped at 12
   * columns ending with the current week), instead of empty columns
   * before their first day. */
  V.heatmapHtml = function () {
    var per = global.Streak.secondsByDay(), goal = global.Streak.STREAK_DAY_SECONDS;
    var info = global.Streak.info();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var dow = (today.getDay() + 6) % 7;
    var thisMonday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dow);
    var first = null;
    Object.keys(per).forEach(function (k) { if (per[k] > 0 && (!first || k < first)) first = k; });
    var start;
    if (first) {
      var fd = U.parseDay(first);
      var fdow = (fd.getDay() + 6) % 7;
      var firstMonday = new Date(fd.getFullYear(), fd.getMonth(), fd.getDate() - fdow);
      var weeks = Math.round((thisMonday - firstMonday) / (7 * 864e5)) + 1;
      start = weeks > 12
        ? new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - 11 * 7)
        : firstMonday;
    } else {
      start = new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - 11 * 7);
    }
    var nCols = Math.round((thisMonday - start) / (7 * 864e5)) + 1;
    var cols = '', active = 0, minutes = 0;
    for (var w = 0; w < nCols; w++) {
      var cells = '';
      for (var d = 0; d < 7; d++) {
        var day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
        var sec = per[U.dayKey(day.getTime())] || 0;
        var future = day > today;
        var lvl = future ? -1 : sec <= 0 ? 0 : sec < goal ? 1 : sec < goal * 2 ? 2 : 3;
        if (sec > 0 && !future) minutes += sec / 60;
        if (sec >= goal && !future) active++;
        var label = day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + (future ? '' : ': ' + Math.round(sec / 60) + ' min');
        cells += '<span class="heat-cell lvl' + lvl + (day.getTime() === today.getTime() ? ' is-today' : '') + '" title="' + label + '"></span>';
      }
      cols += '<span class="heat-col">' + cells + '</span>';
    }
    var hrs = minutes >= 60 ? (Math.round(minutes / 6) / 10) + ' h' : Math.round(minutes) + ' min';
    var eyebrow = nCols >= 12 ? 'Last 12 weeks' : 'Since ' + U.parseDay(first).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return '<section class="heat" aria-label="Practice in the last ' + nCols + ' weeks"><div class="heat-grid" aria-hidden="true"><span class="heat-days"><span>M</span><span></span><span>W</span><span></span><span>F</span><span></span><span>S</span></span>' + cols + '</div>' +
      '<div class="heat-info"><div class="eyebrow">' + eyebrow + '</div><b>' + info.days + '-day streak &middot; ' + active + ' active day' + (active === 1 ? '' : 's') + (active ? ' &middot; ' + hrs : '') + '</b>' +
      '<p>A full square is a day you practised ' + Math.round(goal / 60) + '+ minutes. Light squares are shorter days.</p></div></section>';
  };

  V.footer = function () {
    return '<footer class="foot"><p><b>tunn.sat</b> · Bluebook-style Digital SAT practice.</p><p>Not affiliated with College Board. SAT® is a registered trademark of College Board. Scores on this site are estimates, not official scores.</p></footer>';
  };

  V.loading = function () { return '<div class="loading"><div class="spinner"></div>Loading tests…</div>'; };

  global.V = V;
})(window);
