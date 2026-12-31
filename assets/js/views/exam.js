/*
 * Exam room (Bluebook-style). Global: Views.exam
 * Tools: timer (hide/show, 5-minute warning), Desmos (graphing + scientific,
 * draggable/resizable), reference sheet, directions, Mark for Review, answer
 * eliminator, highlighter (RW), question navigator, Check Your Work, text size.
 * Everything autosaves to localStorage; a stale tab can never overwrite a
 * submitted result.
 */
(function (global) {
  'use strict';
  var U = global.U, V = global.V, L = global.SATLibrary, S = global.Store, Rich = global.Rich, P = global.Parser, G = global.Grading;
  var Views = global.Views = global.Views || {};
  var SPLIT_KEY = 'tunn.exam.split', FS_KEY = 'tunn.exam.fs';

  /* Slow-load fix (2026-11-08): KaTeX + exam.css load in the background
     from boot instead of blocking the initial page load. ensureMath() /
     ensureExamCss() resolve immediately when already warm; otherwise they
     wait (with a 3s cap) so the first question renders styled math. Neither
     can reject — a failure just falls back to raw-TeX / unstyled rendering. */
  function ensureMath() {
    try {
      if (global.Latex && global.Latex.ensure) return global.Latex.ensure().catch(function () {});
    } catch (e) { /* fall through: render without KaTeX */ }
    return Promise.resolve();
  }
  function ensureExamCss() {
    var doc = global.document;
    if (!doc) return Promise.resolve();
    var links = doc.getElementsByTagName('link');
    for (var i = 0; i < links.length; i++) {
      if ((links[i].getAttribute('href') || '').indexOf('assets/css/exam.css') === 0) return Promise.resolve();
    }
    return new Promise(function (resolve) {
      var done = false, timer = null;
      function fin() { if (!done) { done = true; if (timer) clearTimeout(timer); resolve(); } }
      var l = doc.createElement('link');
      l.rel = 'stylesheet'; l.href = 'assets/css/exam.css?v=3.2.2';
      l.onload = fin; l.onerror = fin;
      timer = setTimeout(fin, 3000);
      doc.head.appendChild(l);
    });
  }
  var FS = { small: 0.9, medium: 1, large: 1.15 };
  var CFG = global.APP_CONFIG || {};

  /* ---------------------------------------------------------------- structure */
  function syncStructure(a) {
    var changed = false, lockedIds = [];
    if (a.kind === 'test' || a.kind === 'full') {
      a.modules.forEach(function (m) {
        var e = L.get(m.testId);
        if (!e) { m._gone = true; changed = true; return; }
        if (e.locked) { lockedIds.push(e.id); return; }
        var tm = e.test.modules[m.mIndex];
        if (!tm) { m._gone = true; changed = true; return; }
        var fps = tm.questions.map(function (q) { return q.fp; }).join(',');
        if (fps !== m.qrefs.map(function (r) { return r.fp; }).join(',')) {
          m.qrefs = tm.questions.map(function (q) { return { t: e.id, m: m.mIndex, q: q.q, fp: q.fp, key: e.id + '|' + q.fp }; });
          m.title = tm.title; changed = true;
        }
      });
    } else {
      a.modules.forEach(function (m) {
        var keep = m.qrefs.filter(function (r) {
          var e = L.get(r.t);
          if (e && e.locked) { if (lockedIds.indexOf(e.id) < 0) lockedIds.push(e.id); return true; }
          return !!V.resolveRef(r);
        });
        if (keep.length !== m.qrefs.length) { m.qrefs = keep; changed = true; }
      });
    }
    if (lockedIds.length) return { locked: lockedIds };
    var before = a.modules.length;
    a.modules = a.modules.filter(function (m) { return !m._gone && m.qrefs.length; });
    if (a.modules.length !== before) changed = true;
    if (a.moduleIndex >= a.modules.length) a.moduleIndex = Math.max(0, a.modules.length - 1);
    var mod = a.modules[a.moduleIndex];
    if (mod && a.qIndex >= mod.qrefs.length) a.qIndex = Math.max(0, mod.qrefs.length - 1);
    return { changed: changed };
  }

  /* ---------------------------------------------------------------- highlights */
  function allText(container) {
    var w = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null), out = [], n;
    while ((n = w.nextNode())) out.push(n);
    return out;
  }
  function offsetOf(container, node, off) {
    var r = document.createRange();
    r.setStart(container, 0);
    r.setEnd(node, off);
    return r.toString().length;
  }
  /* Pale Bluebook-style highlight colours. The toolbar dots (HL_DOTS) are
     stronger so they stay visible; the marks themselves stay pale, as
     requested. Stored ranges are [start, end, colourIndex]; old
     [start, end] entries (yellow-only) read back as colour 0. */
  var HL_DOTS = ['#F2C94C', '#7ED491', '#6FA8DC', '#E67AA8'];
  function hlNorm(rg) { return [rg[0], rg[1], rg[2] == null ? 0 : rg[2]]; }
  function applyHighlights(container, ranges) {
    if (!ranges || !ranges.length) return;
    // one range at a time; marks never change textContent, so offsets stay valid
    ranges.forEach(function (rg0, idx) {
      var rg = hlNorm(rg0);
      var pos = 0, targets = [];
      allText(container).forEach(function (n) {
        var s = pos, e = pos + n.nodeValue.length;
        pos = e;
        if (e <= rg[0] || s >= rg[1]) return;
        if (n.parentNode && n.parentNode.closest && n.parentNode.closest('.katex')) return;
        targets.push({ n: n, a: Math.max(rg[0], s) - s, b: Math.min(rg[1], e) - s });
      });
      targets.forEach(function (t) {
        if (t.b <= t.a || !t.n.parentNode) return;
        var mid = t.n.splitText(t.a);
        mid.splitText(t.b - t.a);
        var mark = document.createElement('mark');
        mark.className = 'hl'; mark.setAttribute('data-hl', idx); mark.setAttribute('data-c', rg[2]);
        mid.parentNode.insertBefore(mark, mid);
        mark.appendChild(mid);
      });
    });
  }
  /* Add a highlight, dropping any stored highlight it overlaps (so two
     colours never stack on the same text), then keep the list sorted. */
  function addHighlight(list, s, e, c) {
    var out = (list || []).filter(function (r) { return r[1] <= s || r[0] >= e; });
    out.push([s, e, c]);
    out.sort(function (x, y) { return x[0] - y[0]; });
    return out;
  }

  /* ---------------------------------------------------------------- floating panels */
  function makePanel(id, title, opts) {
    var p = document.getElementById(id);
    if (p) { p.hidden = !p.hidden; return { el: p, existed: true }; }
    p = document.createElement('div');
    p.className = 'fpanel'; p.id = id;
    var w = Math.min(opts.w || 480, global.innerWidth - 20), h = Math.min(opts.h || 420, global.innerHeight - 140);
    var saved = U.lsGet('tunn.panel.' + id, null);
    p.style.width = (saved ? saved.w : w) + 'px';
    p.style.height = (saved ? saved.h : h) + 'px';
    p.style.left = Math.max(4, Math.min(global.innerWidth - 120, saved ? saved.x : (opts.x != null ? opts.x : 20))) + 'px';
    p.style.top = Math.max(4, Math.min(global.innerHeight - 80, saved ? saved.y : 70)) + 'px';
    p.innerHTML = '<div class="fpanel-head"><b>' + U.esc(title) + '</b>' + (opts.headExtra || '') + '<button type="button" class="icon-btn" data-panel-close aria-label="Close">' + U.icon('x') + '</button></div>' +
      '<div class="fpanel-body"></div><div class="fpanel-grip" aria-hidden="true"></div>';
    document.body.appendChild(p);
    function persist() { U.lsSet('tunn.panel.' + id, { x: p.offsetLeft, y: p.offsetTop, w: p.offsetWidth, h: p.offsetHeight }); if (opts.onResize) opts.onResize(); }
    drag(p.querySelector('.fpanel-head'), function (dx, dy, st) {
      p.style.left = Math.max(-p.offsetWidth + 80, Math.min(global.innerWidth - 80, st.x + dx)) + 'px';
      p.style.top = Math.max(0, Math.min(global.innerHeight - 40, st.y + dy)) + 'px';
    }, function () { return { x: p.offsetLeft, y: p.offsetTop }; }, persist);
    drag(p.querySelector('.fpanel-grip'), function (dx, dy, st) {
      p.style.width = Math.max(280, st.w + dx) + 'px';
      p.style.height = Math.max(220, st.h + dy) + 'px';
      if (opts.onResize) opts.onResize();
    }, function () { return { w: p.offsetWidth, h: p.offsetHeight }; }, persist);
    p.addEventListener('click', function (e) { if (e.target.closest('[data-panel-close]')) p.hidden = true; });
    return { el: p, body: p.querySelector('.fpanel-body'), existed: false };
  }
  function drag(handle, move, startState, end) {
    handle.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, select, input')) return;
      e.preventDefault();
      var sx = e.clientX, sy = e.clientY, st = startState();
      handle.setPointerCapture(e.pointerId);
      function mv(ev) { move(ev.clientX - sx, ev.clientY - sy, st); }
      function up() { handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); if (end) end(); }
      handle.addEventListener('pointermove', mv);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  }

  var desmosP = null;
  function loadDesmos() {
    if (global.Desmos) return Promise.resolve(global.Desmos);
    if (desmosP) return desmosP;
    var key = CFG.desmosApiKey || 'dcb31709b452b1cf9dc26972add0fda6'; // Desmos public demo key (replace in config)
    desmosP = L.loadScript('https://www.desmos.com/api/v1.11/calculator.js?apiKey=' + encodeURIComponent(key)).then(function () { return global.Desmos; });
    desmosP.catch(function () { desmosP = null; });
    return desmosP;
  }

  function openCalculator() {
    var mode = U.lsGet('tunn.calc.mode', 'graphing');
    var calcs = {};
    var made = makePanel('panel-calc', 'Calculator', {
      w: 520, h: 480, x: 20,
      headExtra: '<div class="seg" role="group"><button type="button" data-calc="graphing">Graphing</button><button type="button" data-calc="scientific">Scientific</button></div>',
      onResize: function () { Object.keys(calcs).forEach(function (k) { if (calcs[k] && calcs[k].resize) calcs[k].resize(); }); }
    });
    if (made.existed) return;
    var body = made.body;
    body.innerHTML = '<div class="calc" data-c="graphing"></div><div class="calc" data-c="scientific" hidden></div>';
    function show(m) {
      mode = m; U.lsSet('tunn.calc.mode', m);
      U.$$('[data-calc]', made.el).forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-calc') === m); });
      U.$$('.calc', body).forEach(function (c) { c.hidden = c.getAttribute('data-c') !== m; });
      loadDesmos().then(function (D) {
        if (!calcs[m]) {
          var el = body.querySelector('[data-c=' + m + ']');
          calcs[m] = m === 'graphing' ? D.GraphingCalculator(el, { keypad: true, expressions: true, settingsMenu: true, zoomButtons: true, expressionsTopbar: true, border: false })
            : D.ScientificCalculator(el, { border: false });
        }
        if (calcs[m].resize) calcs[m].resize();
      }).catch(function () {
        body.innerHTML = '<p class="calc-off">The Desmos calculator needs an internet connection. Check your connection and open the calculator again.</p>';
      });
    }
    made.el.addEventListener('click', function (e) { var b = e.target.closest('[data-calc]'); if (b) show(b.getAttribute('data-calc')); });
    show(mode);
  }

  function shape(svg, label) { return '<div class="ref-item"><svg viewBox="0 0 120 84" fill="none" stroke="#1E1A17" stroke-width="1.6">' + svg + '</svg><p>' + label + '</p></div>'; }
  function T(x, y, t) { return '<text x="' + x + '" y="' + y + '" font-size="11" font-family="Georgia,serif" font-style="italic" fill="#1E1A17" stroke="none">' + t + '</text>'; }
  function openReference() {
    var made = makePanel('panel-ref', 'Reference', { w: 560, h: 520, x: Math.max(20, global.innerWidth - 600) });
    if (made.existed) return;
    var M = global.Latex.render;
    made.body.innerHTML = '<div class="ref"><div class="ref-grid">' +
      shape('<circle cx="60" cy="40" r="28"/><line x1="60" y1="40" x2="88" y2="40"/><circle cx="60" cy="40" r="1.6" fill="#1E1A17"/>' + T(70, 36, 'r'), M('A=\\pi r^2') + '<br>' + M('C=2\\pi r')) +
      shape('<rect x="22" y="18" width="76" height="46"/>' + T(56, 76, 'ℓ') + T(102, 44, 'w'), M('A=\\ell w')) +
      shape('<polygon points="16,66 104,66 70,14"/><line x1="70" y1="14" x2="70" y2="66" stroke-dasharray="3 3"/>' + T(56, 79, 'b') + T(74, 44, 'h'), M('A=\\tfrac{1}{2}bh')) +
      shape('<polygon points="20,68 100,68 20,16"/><rect x="20" y="60" width="8" height="8"/>' + T(56, 80, 'a') + T(8, 46, 'b') + T(64, 38, 'c'), M('c^2=a^2+b^2')) +
      shape('<polygon points="20,68 100,68 20,22"/>' + T(4, 48, 'x') + T(52, 80, 'x√3') + T(64, 40, '2x') + T(84, 64, '30°') + T(24, 36, '60°'), 'Special right triangle') +
      shape('<polygon points="24,68 96,68 24,18"/>' + T(54, 80, 's') + T(10, 46, 's') + T(64, 40, 's√2') + T(78, 64, '45°') + T(28, 34, '45°'), 'Special right triangle') +
      shape('<polygon points="20,34 76,34 96,18 40,18"/><polygon points="20,34 76,34 76,70 20,70"/><polygon points="76,34 96,18 96,54 76,70"/>' + T(44, 80, 'ℓ') + T(88, 66, 'w') + T(100, 38, 'h'), M('V=\\ell wh')) +
      shape('<ellipse cx="60" cy="20" rx="26" ry="8"/><line x1="34" y1="20" x2="34" y2="66"/><line x1="86" y1="20" x2="86" y2="66"/><path d="M34 66a26 8 0 0 0 52 0"/>' + T(92, 46, 'h') + T(64, 18, 'r'), M('V=\\pi r^2 h')) +
      shape('<circle cx="60" cy="42" r="28"/><ellipse cx="60" cy="42" rx="28" ry="8" stroke-dasharray="3 3"/>' + T(66, 38, 'r'), M('V=\\tfrac{4}{3}\\pi r^3')) +
      shape('<ellipse cx="60" cy="64" rx="26" ry="8"/><line x1="34" y1="64" x2="60" y2="12"/><line x1="86" y1="64" x2="60" y2="12"/><line x1="60" y1="12" x2="60" y2="64" stroke-dasharray="3 3"/>' + T(64, 44, 'h') + T(70, 62, 'r'), M('V=\\tfrac{1}{3}\\pi r^2 h')) +
      shape('<polygon points="22,64 78,64 98,50 42,50"/><line x1="22" y1="64" x2="62" y2="12"/><line x1="78" y1="64" x2="62" y2="12"/><line x1="98" y1="50" x2="62" y2="12"/>' + T(46, 78, 'ℓ') + T(90, 64, 'w') + T(66, 40, 'h'), M('V=\\tfrac{1}{3}\\ell wh')) +
      '</div><div class="ref-facts"><p>The number of degrees of arc in a circle is 360.</p><p>The number of radians of arc in a circle is ' + M('2\\pi') + '.</p><p>The sum of the measures in degrees of the angles of a triangle is 180.</p></div></div>';
  }

  var DIRECTIONS = {
    rw: '<p>The questions in this section test important reading and writing skills. Each question has one or more passages, which may include a table or graph. Read each passage and question carefully, then choose the best answer based on the passage(s).</p><p>All questions in this section are multiple-choice with four answer choices. Each question has a single best answer.</p>',
    math: '<p>The questions in this section address a number of important math skills.</p><p>Use of a calculator is permitted for all questions. A reference sheet, calculator, and these directions can be accessed throughout the test.</p>' +
      '<p><b>Unless otherwise indicated:</b></p><ul><li>All variables and expressions represent real numbers.</li><li>Figures provided are drawn to scale.</li><li>All figures lie in a plane.</li>' +
      '<li>The domain of a given function <i>f</i> is the set of all real numbers <i>x</i> for which <i>f</i>(<i>x</i>) is a real number.</li></ul>' +
      '<p>For <b>multiple-choice questions</b>, solve each problem and choose the correct answer from the choices provided. Each multiple-choice question has a single correct answer.</p>' +
      '<p>For <b>student-produced response questions</b>, solve each problem and enter your answer as described below.</p>' + sprRules()
  };
  function sprRules() {
    return '<ul><li>If you find <b>more than one correct answer</b>, enter only one answer.</li><li>You can enter up to 5 characters for a <b>positive</b> answer and up to 6 characters (including the negative sign) for a <b>negative</b> answer.</li>' +
      '<li>If your answer is a <b>fraction</b> that doesn\'t fit in the provided space, enter the decimal equivalent.</li><li>If your answer is a <b>decimal</b> that doesn\'t fit in the provided space, enter it by truncating or rounding at the fourth digit.</li>' +
      '<li>If your answer is a <b>mixed number</b> (such as 3½), enter it as an improper fraction (7/2) or its decimal equivalent (3.5).</li><li>Don\'t enter <b>symbols</b> such as a percent sign, comma, or dollar sign.</li></ul>' +
      '<table><thead><tr><th>Answer</th><th>Acceptable ways to enter</th><th>Unacceptable</th></tr></thead><tbody>' +
      '<tr><td>3.5</td><td>3.5, 3.50, 7/2</td><td>31/2, 3 1/2</td></tr><tr><td>2/3</td><td>2/3, .6666, .6667, 0.666, 0.667</td><td>0.66, .66, 0.67, .67</td></tr><tr><td>−1/3</td><td>-1/3, -.3333, -0.333</td><td>-.33, -0.33</td></tr></tbody></table>';
  }

  /* ---------------------------------------------------------------- view */
  Views.exam = function (root, params) {
    var a = S.attempt(params.id);
    if (!a) {
      var done = S.result(params.id);
      if (done) { location.replace('#/results/' + done.id); return; }
      root.innerHTML = '<div class="page"><div class="empty">' + U.icon('help') + '<p>This attempt no longer exists.</p><a class="btn btn-ghost" href="#/">Back to tests</a></div></div>';
      return;
    }
    if (a.status === 'submitted') { location.replace('#/results/' + a.id); return; }
    /* Lazy loading: make sure every file this attempt needs is parsed before
       syncStructure runs (it drops unresolvable drill questions). The gate
       runs once per attempt; the second pass (after ensure) runs the body. */
    if (root._examEnsured !== a.id) {
      root._examEnsured = a.id;
      var ids = {};
      a.modules.forEach(function (m) {
        if (m.testId) ids[m.testId] = 1;
        (m.qrefs || []).forEach(function (r) { ids[r.t] = 1; });
        var bf = m.backfill || {};
        Object.keys(bf).forEach(function (k) {
          if (bf[k].f) ids[bf[k].f.t] = 1;
          if (bf[k].e) ids[bf[k].e.t] = 1;
        });
      });
      root.innerHTML = '<div class="page"><div class="empty"><p>Loading questions…</p></div></div>';
      var holder = { exam: true, destroy: function () {} };
      /* Slow-load fix (2026-11-08): KaTeX + exam.css are no longer
         parser-blocking in index.html — they load in the background from
         boot. Await them here (no-ops when already warm) so the first
         question never renders math before KaTeX is ready or unstyled
         before exam.css arrives. A KaTeX/CSS failure never blocks the exam:
         both promises always resolve (Latex.render falls back to raw TeX). */
      Promise.all([L.ensure(Object.keys(ids)), ensureMath(), ensureExamCss()]).then(function () {
        if (location.hash !== '#/exam/' + a.id) return;
        var inner = Views.exam(root, params);
        if (inner) {
          if (inner.destroy) holder.destroy = inner.destroy;
          if (inner.onUnlock) holder.onUnlock = true;
        }
      });
      return holder;
    }
    var sync = syncStructure(a);
    if (sync.locked) {
      root.innerHTML = '<div class="page"><div class="empty">' + U.icon('lock') + '<p>This attempt uses Premium questions that are locked on this device.<br>Sign in with the account that has Premium, or unlock it.</p>' +
        '<button type="button" class="btn btn-primary" data-premium-code>Unlock with a code</button> <a class="btn btn-ghost" href="#/">Back</a></div></div>';
      return { onUnlock: true };
    }
    if (!a.modules.length) {
      root.innerHTML = '<div class="page"><div class="empty"><p>This test no longer has any questions.</p><a class="btn btn-ghost" href="#/">Back</a></div></div>';
      return;
    }
    if (sync.changed) S.saveAttempt(a);

    document.body.classList.add('is-exam');
    var ui = { view: a.onBreak ? 'break' : (a.onReview ? 'review' : 'q'), nav: false, menu: false, elim: false, hl: true, blocked: false, breakLeft: 600 };
    var timer = null, last = Date.now(), sinceSave = 0, split = U.lsGet(SPLIT_KEY, 50), fsName = U.lsGet(FS_KEY, 'medium');
    if (!FS[fsName]) fsName = 'medium';

    function mod() { return a.modules[a.moduleIndex]; }
    function ref() { return mod().qrefs[a.qIndex]; }
    function isLastModule() { return a.moduleIndex >= a.modules.length - 1; }
    function answered(r) { var v = a.answers[r.key]; return v != null && v !== ''; }

    function save() {
      if (ui.blocked) return false;
      var ok = S.saveAttempt(a);
      if (!ok) block();
      sinceSave = 0;
      return ok;
    }
    function touch() { a.touched = true; }

    /* why: undefined = another tab of this browser; 'active' / 'result' / 'deleted' = another DEVICE (sync.js) */
    function block(why) {
      if (ui.blocked) return;
      ui.blocked = true; stopTimer();
      var res = S.result(a.id);
      var div = document.createElement('div');
      div.className = 'ex-block';
      var title = 'This test was finished in another tab', text = 'To keep your saved result safe, this tab stopped.';
      if (why === 'active') { title = 'This test was continued on another device'; text = 'Your progress is saved to your account. Open the test again from the home page to carry on from the latest answers. This tab stopped so nothing gets overwritten.'; }
      else if (why === 'result') { title = 'This test was finished on another device'; text = 'Your result is saved to your account.'; }
      else if (why === 'deleted') { title = 'This attempt was removed on another device'; text = 'This tab stopped.'; }
      div.innerHTML = '<div><h3>' + title + '</h3><p>' + text + '</p>' +
        (res || why === 'result' ? '<a class="btn btn-primary" href="#/results/' + a.id + '">See your result</a>' : '<a class="btn btn-primary" href="#/">Back to tests</a>') + '</div>';
      document.body.appendChild(div);
      div.addEventListener('click', function (e) { if (e.target.closest('a')) div.remove(); });
    }

    /* -------- timer -------- */
    function startTimer() {
      stopTimer();
      last = Date.now();
      timer = setInterval(tick, 250);
    }
    function stopTimer() { if (timer) clearInterval(timer); timer = null; }
    function tick() {
      var now = Date.now(), dt = (now - last) / 1000;
      last = now;
      if (dt <= 0 || dt > 30) return; // sleeping laptop: do not count
      if (ui.view === 'break') {
        ui.breakLeft -= dt;
        var bc = root.querySelector('[data-break-clock]');
        if (bc) bc.textContent = U.fmtClock(ui.breakLeft);
        if (ui.breakLeft <= 0) endBreak();
        return;
      }
      var m = mod();
      a.seconds += dt;
      var dk = U.dayKey(now);
      a.spent[dk] = (a.spent[dk] || 0) + dt;
      if (a.timed) {
        m.remaining = Math.max(0, m.remaining - dt);
        /* Warn only when the module is longer than 5 minutes and 5 minutes
           are actually left (a 5-minute set must not start with a warning). */
        if (m.remaining <= 300 && warnable(m) && !(a.warned || {})[a.moduleIndex]) {
          a.warned = a.warned || {}; a.warned[a.moduleIndex] = true; a.timerHidden = false;
          renderTop();
          showBanner('5 minutes remaining in this module.');
        }
      }
      updateClock();
      sinceSave += dt;
      if (sinceSave >= 5) save();
      if (a.timed && m.remaining <= 0) timeUp();
    }
    function warnable(m) { return !(m.minutes && m.minutes * 60 <= 300); }
    function updateClock() {
      var el = root.querySelector('[data-clock]');
      if (!el) return;
      var m = mod();
      el.textContent = a.timerHidden ? '' : (a.timed ? U.fmtClock(m.remaining) : U.fmtClock(a.seconds));
      el.classList.toggle('is-warn', a.timed && m.remaining <= 300 && warnable(m));
    }
    function showBanner(text) {
      var b = root.querySelector('[data-banner]');
      if (!b) return;
      b.textContent = text; b.hidden = false;
      setTimeout(function () { b.hidden = true; }, 8000);
    }
    function timeUp() {
      if (isLastModule()) { U.toast('Time is up. Your test was submitted.'); submit(); }
      else { U.toast('Time is up for this module.'); nextModule(); }
    }

    /* -------- rendering -------- */
    function subject() { var m = mod(); return m.subject === 'rw' ? 'rw' : 'math'; }
    function sectionLabel() { return subject() === 'rw' ? 'Reading and Writing' : 'Math'; }
    function headerTitle() {
      var m = mod();
      if (a.kind === 'full') {
        var sec = subject() === 'rw' ? 1 : 2;
        return 'Section ' + sec + ', ' + m.title + ': ' + sectionLabel();
      }
      var t = V.attemptDisplayTitle(a), mt = m.title;
      if (a.modules.length === 1 && /^module 1$/i.test(mt)) return t;
      return t.toLowerCase().indexOf(mt.toLowerCase()) > -1 ? t : t + ' · ' + mt;
    }

    function renderAll() {
      root.innerHTML = '<div class="ex" style="--fs:' + FS[fsName] + '" data-subject="' + subject() + '">' +
        '<header class="ex-top" data-top></header><div class="ex-banner" data-banner hidden></div>' +
        '<main class="ex-main" data-main></main><footer class="ex-bot" data-bot></footer></div>';
      renderTop(); renderMain(); renderBottom();
    }

    function renderTop() {
      var top = root.querySelector('[data-top]');
      if (!top) return;
      var isMath = subject() === 'math', onBreak = ui.view === 'break';
      top.innerHTML = '<div class="ex-title"><b>' + U.esc(onBreak ? 'Break' : headerTitle()) + '</b>' +
        (onBreak ? '' : '<button type="button" class="ex-dir-btn" data-directions>Directions ' + U.icon('down') + '</button>') + '</div>' +
        '<div class="ex-timer">' + (onBreak ? '' : '<span class="ex-clock" data-clock></span><button type="button" class="ex-hide" data-timer-toggle>' + (a.timerHidden ? 'Show' : 'Hide') + '</button>') + '</div>' +
        '<div class="ex-tools">' + (onBreak ? '' :
          (isMath ? '<button type="button" class="ex-tool" data-calc-open>' + U.icon('calc') + 'Calculator</button><button type="button" class="ex-tool" data-ref-open>' + U.icon('formula') + 'Reference</button>'
            : '<button type="button" class="ex-tool' + (ui.hl ? ' is-on' : '') + '" data-hl-toggle aria-pressed="' + ui.hl + '">' + U.icon('highlight') + 'Highlight</button>') +
          '<div class="ex-more"><button type="button" class="ex-tool" data-more aria-haspopup="true" aria-expanded="' + ui.menu + '">' + U.icon('more') + 'More</button>' +
          (ui.menu ? '<div class="ex-menu"><h6>Text size</h6><div class="seg">' + Object.keys(FS).map(function (k) { return '<button type="button" data-fs="' + k + '" class="' + (k === fsName ? 'is-active' : '') + '">' + k.charAt(0).toUpperCase() + k.slice(1) + '</button>'; }).join('') + '</div>' +
            '<button type="button" data-directions>' + U.icon('help') + 'Directions</button><button type="button" data-exit>' + U.icon('logout') + 'Save and Exit</button></div>' : '') + '</div>') + '</div>';
      updateClock();
    }

    function choiceHtml(q, key) {
      var sel = a.answers[key], el = a.elim[key] || [];
      return '<div class="choices' + (ui.elim ? ' elim-on' : '') + '" role="radiogroup" aria-label="Answer choices">' + q.choices.map(function (c) {
        var on = sel === c.letter, x = el.indexOf(c.letter) > -1;
        return '<div class="ch' + (on ? ' is-sel' : '') + (x ? ' is-elim' : '') + '" data-letter="' + c.letter + '">' +
          '<button type="button" class="ch-btn" role="radio" aria-checked="' + on + '" data-pick="' + c.letter + '"><span class="ch-L">' + c.letter + ')</span><span class="ch-t">' + Rich.inlineHtml(c.text) + '</span></button>' +
          '<button type="button" class="ch-x" data-elim="' + c.letter + '" aria-label="' + (x ? 'Undo eliminate ' : 'Eliminate ') + c.letter + '">' + (x ? 'Undo' : c.letter) + '</button></div>';
      }).join('') + '</div>';
    }

    function sprHtml(key) {
      var v = a.answers[key] == null ? '' : String(a.answers[key]);
      return '<div class="spr-box"><label class="small" for="spr-in">Your answer</label>' +
        '<input id="spr-in" class="spr-input" data-spr value="' + U.esc(v) + '" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-describedby="spr-prev spr-err">' +
        '<div class="spr-err" id="spr-err" role="status" data-spr-err>' + sprMessage(v) + '</div><div class="spr-preview" id="spr-prev" data-spr-prev>' + previewHtml(v) + '</div></div>';
    }
    function previewHtml(v) {
      if (G.validateSPR(v) !== 'valid') return 'Answer Preview:';
      var m = /^(-?)(\d*\.?\d*)\/(\d*\.?\d*)$/.exec(v);
      var tex = m ? (m[1] ? '-' : '') + '\\frac{' + (m[2] || '\\,') + '}{' + (m[3] || '\\,') + '}' : v.replace(/-/g, '-');
      return 'Answer Preview: <b>' + global.Latex.render(tex, false) + '</b>';
    }

    function qheadHtml(r, n) {
      var mk = !!a.marks[r.key];
      return '<div class="qhead"><span class="qnum">' + n + '</span><button type="button" class="qmark' + (mk ? ' is-on' : '') + '" data-mark aria-pressed="' + mk + '">' + U.icon('bookmark') + 'Mark for Review</button><span class="spacer"></span>' +
        '<button type="button" class="qelim' + (ui.elim ? ' is-on' : '') + '" data-elim-toggle aria-pressed="' + ui.elim + '" title="Answer eliminator">ABC</button></div>';
    }

    function renderMain() {
      var main = root.querySelector('[data-main]');
      if (!main) return;
      if (ui.view === 'review') return renderReview(main);
      if (ui.view === 'break') return renderBreak(main);
      var r = ref(), res = V.resolveRef(r);
      var n = a.qIndex + 1;
      if (!res) { main.innerHTML = '<div class="ex-single"><div class="ex-col"><p>This question is no longer available.</p></div></div>'; return; }
      var bf = mod().backfill && mod().backfill[r.key];
      if (bf) res = { entry: res.entry, test: res.test, q: V.applyBackfill(res.q, bf) };
      var q = res.q;
      var keepLeft = (main.querySelector('.ex-left') || {}).scrollTop || 0;
      if (q.subject === 'rw') {
        var parts = P.splitStem(q.prompt);
        var left = Rich.htmlFiguresFirst(parts.passage);
        var right = qheadHtml(r, n) + (parts.stem ? '<div class="q-stem">' + Rich.html(parts.stem) + '</div>' : '') + choiceHtml(q, r.key);
        main.innerHTML = '<div class="ex-split" style="--split:' + split + '%"><section class="ex-pane ex-left' + (ui.hl ? '' : ' hl-off') + '" data-passage aria-label="Passage"><div data-hl-root>' + left + '</div></section>' +
          '<div class="ex-divider" role="separator" aria-orientation="vertical" aria-label="Resize panes" aria-valuemin="22" aria-valuemax="78" aria-valuenow="' + Math.round(split) + '" tabindex="0" data-divider><span></span></div>' +
          '<section class="ex-pane ex-right" aria-label="Question">' + right + '</section></div>';
        var hr = main.querySelector('[data-hl-root]');
        applyHighlights(hr, a.hl[r.key]);
        main.querySelector('.ex-left').scrollTop = keepLeft;
      } else if (q.type === 'spr') {
        main.innerHTML = '<div class="ex-split" style="--split:' + split + '%"><section class="ex-pane ex-left spr-dir" aria-label="Directions"><h3>Student-produced response directions</h3>' + sprRules() + '</section>' +
          '<div class="ex-divider" role="separator" aria-orientation="vertical" aria-label="Resize panes" aria-valuemin="22" aria-valuemax="78" aria-valuenow="' + Math.round(split) + '" tabindex="0" data-divider><span></span></div>' +
          '<section class="ex-pane ex-right" aria-label="Question">' + qheadHtml(r, n).replace(/<button type="button" class="qelim[\s\S]*?<\/button>/, '') + '<div class="q-body">' + Rich.htmlPrompt(q.prompt, res.test) + '</div>' + sprHtml(r.key) + '</section></div>';
      } else {
        main.innerHTML = '<div class="ex-single"><div class="ex-col">' + qheadHtml(r, n) + '<div class="q-body">' + Rich.htmlPrompt(q.prompt, res.test) + '</div>' + choiceHtml(q, r.key) + '</div></div>';
      }
      var sc = main.querySelector('.ex-right, .ex-single');
      if (sc) sc.scrollTop = 0;
      if (res.entry && res.entry.premium && global.Premium) main.insertAdjacentHTML('beforeend', global.Premium.watermarkHtml());
    }

    /* ---- question navigator: paged grid + in-place updates (perf fix
       2026-11-08). Before: navGridHtml built ALL N buttons at once and
       renderBottom() rebuilt the whole footer + grid (innerHTML) on every
       answer / mark / navigation while the popup was open — with 1,213
       questions that is ~1,213 nodes created, parsed and laid out per
       click, and the popup lost its scroll position. Now: at most NAV_PAGE
       (100) buttons exist at once, the popup node survives renderBottom(),
       and answering / marking only retouches the classes of the buttons on
       the visible page. Modules with <=100 questions render exactly as
       before (no pager is shown). */
    var NAV_PAGE = 100;
    var navPage = 0;   /* popup grid page (0-based) */
    var revPage = 0;   /* Check-Your-Work grid page (0-based) */
    function navPageCount(n) { return Math.max(1, Math.ceil(n / NAV_PAGE)); }
    function navPageOf(i) { return Math.max(0, Math.floor(i / NAV_PAGE)); }
    function navBtnClass(r, i, withCur) {
      return 'nq' + (answered(r) ? ' is-ans' : '') + (a.marks[r.key] ? ' is-mark' : '') + (withCur && i === a.qIndex && ui.view === 'q' ? ' is-cur' : '');
    }
    function navBtnLabel(r, i) {
      return 'Question ' + (i + 1) + (answered(r) ? ', answered' : ', unanswered') + (a.marks[r.key] ? ', marked for review' : '');
    }
    function navBtnHtml(r, i, withCur) {
      return '<button type="button" class="' + navBtnClass(r, i, withCur) + '" data-go="' + i + '" aria-label="' + navBtnLabel(r, i) + '">' + (i + 1) + '</button>';
    }
    function navGridHtml(withCur, page) {
      var m = mod(), n = m.qrefs.length, p = page == null ? navPage : page;
      p = Math.max(0, Math.min(navPageCount(n) - 1, p));
      var start = p * NAV_PAGE, end = Math.min(n, start + NAV_PAGE), h = '<div class="ngrid">';
      for (var i = start; i < end; i++) h += navBtnHtml(m.qrefs[i], i, withCur);
      return h + '</div>';
    }
    function navPagerHtml(total, page) {
      var pages = navPageCount(total);
      if (pages <= 1) return '';
      return '<div class="nav-pager"><button type="button" class="nav-pg" data-nav-prev' + (page <= 0 ? ' disabled' : '') + ' aria-label="Previous page">\u2039</button>' +
        '<span class="nav-pg-info">Page ' + (page + 1) + ' of ' + pages + '</span>' +
        '<button type="button" class="nav-pg" data-nav-next' + (page >= pages - 1 ? ' disabled' : '') + ' aria-label="Next page">\u203a</button>' +
        '<label class="nav-jump">Go to <input type="text" inputmode="numeric" data-nav-jump placeholder="#" aria-label="Go to question number"></label></div>';
    }
    /* Retouch the classes of the buttons on the visible page in place —
       no node is created or destroyed. Called after answering / marking /
       SPR input while a grid is visible. */
    function syncNavBtns(pop) {
      if (!pop) return;
      var btns = pop.querySelectorAll('.nq'), m = mod();
      for (var k = 0; k < btns.length; k++) {
        var i = +btns[k].getAttribute('data-go'), r = m.qrefs[i];
        if (!r) continue;
        btns[k].className = navBtnClass(r, i, true);
        btns[k].setAttribute('aria-label', navBtnLabel(r, i));
      }
    }
    /* Rebuild only the grid + pager inside the popup (page change). The
       title, legend and footer are untouched, and the popup keeps its
       scroll position. The NEW grid always starts scrolled to the top,
       so the first rows of the page are visible without scrolling. */
    function rebuildNavGrid() {
      var pop = root.querySelector('.ex-nav-pop');
      if (!pop) return;
      var tmp = document.createElement('div');
      tmp.innerHTML = navGridHtml(true, navPage) + navPagerHtml(mod().qrefs.length, navPage);
      var grid = pop.querySelector('.ngrid'), pager = pop.querySelector('.nav-pager');
      var newGrid = tmp.querySelector('.ngrid'), newPager = tmp.querySelector('.nav-pager');
      if (grid && newGrid) { grid.replaceWith(newGrid); newGrid.scrollTop = 0; /* fresh grid always starts at the top (rows 1-20 visible) */ }
      if (pager) { if (newPager) pager.replaceWith(newPager); else pager.remove(); }
      else if (newPager) { var foot = pop.querySelector('.foot-btn'); if (foot) pop.insertBefore(newPager, foot); else pop.appendChild(newPager); }
    }
    function rebuildReviewGrid() {
      var box = root.querySelector('.ex-review .card-box');
      if (!box) return;
      var tmp = document.createElement('div');
      tmp.innerHTML = navGridHtml(false, revPage) + navPagerHtml(mod().qrefs.length, revPage);
      var grid = box.querySelector('.ngrid'), pager = box.querySelector('.nav-pager');
      var newGrid = tmp.querySelector('.ngrid'), newPager = tmp.querySelector('.nav-pager');
      if (grid && newGrid) { grid.replaceWith(newGrid); newGrid.scrollTop = 0; /* fresh grid always starts at the top */ }
      if (pager) { if (newPager) pager.replaceWith(newPager); else pager.remove(); }
      else if (newPager) { var lists = box.querySelector('.cw-lists'); if (lists) box.insertBefore(newPager, lists); else box.appendChild(newPager); }
    }
    function legendHtml() {
      return '<div class="legend"><span><i class="lg-cur"></i>Current</span><span><i class="lg-un"></i>Unanswered</span><span><i class="lg-mk"></i>For Review</span></div>';
    }

    function renderReview(main) {
      var m = mod();
      var un = [], mk = [];
      m.qrefs.forEach(function (r, i) { if (!answered(r)) un.push(i + 1); if (a.marks[r.key]) mk.push(i + 1); });
      main.innerHTML = '<div class="ex-review"><h2>Check Your Work</h2><p>On test day, you won\'t be able to move on to the next module until time expires. For these practice questions, you can click <b>' + (isLastModule() ? 'Submit' : 'Next') + '</b> when you\'re ready to move on.</p>' +
        '<div class="card-box"><h4><span>' + U.esc(headerTitle()) + '</span></h4>' + legendHtml() + navGridHtml(false, revPage) + navPagerHtml(m.qrefs.length, revPage) +
        '<div class="cw-lists">' + (un.length ? '<p><b>Unanswered:</b> ' + un.join(', ') + '</p>' : '<p>Every question is answered.</p>') + (mk.length ? '<p><b>Marked for review:</b> ' + mk.join(', ') + '</p>' : '') + '</div></div></div>';
    }

    function renderBreak(main) {
      main.innerHTML = '<div class="ex-break"><div><h2>Practice Test Break</h2><div class="big" data-break-clock>' + U.fmtClock(ui.breakLeft) + '</div>' +
        '<p>You can take a 10-minute break before the Math section. Stand up, stretch, drink some water. The test resumes when the break ends or when you click below.</p>' +
        '<button type="button" class="ex-btn" data-break-end>Resume Testing</button></div></div>';
    }

    function renderBottom() {
      var bot = root.querySelector('[data-bot]');
      if (!bot) return;
      var u = global.Auth.user();
      if (ui.view === 'break') { bot.innerHTML = '<div class="ex-user">' + U.esc(u ? u.name : '') + '</div><div></div><div></div>'; return; }
      var m = mod();
      var center = ui.view === 'q' ? '<button type="button" class="ex-navbtn" data-nav-toggle aria-expanded="' + ui.nav + '">Question ' + (a.qIndex + 1) + ' of ' + m.qrefs.length + ' ' + U.icon(ui.nav ? 'down' : 'up') + '</button>' : '';
      var nextLabel = ui.view === 'review' ? (isLastModule() ? 'Submit' : 'Next') : 'Next';
      /* The navigator popup survives footer rebuilds: hold a reference to
         it before replacing the footer HTML, then hand it to syncNavPop,
         which re-attaches the SAME node (scroll position and focus
         survive) and only retouches button classes. A fresh grid is built
         only when the popup opens, the module changes, or the question
         count changes. */
      var pop = bot.querySelector('.ex-nav-pop');
      bot.innerHTML = '<div class="ex-user">' + U.esc(u ? u.name : '') + '</div><div>' + center + '</div>' +
        '<div class="ex-bnav"><button type="button" class="ex-btn is-ghost" data-back' + (ui.view === 'q' && a.qIndex === 0 ? ' disabled' : '') + '>Back</button><button type="button" class="ex-btn" data-next>' + nextLabel + '</button></div>';
      syncNavPop(bot, pop);
    }
    function syncNavPop(bot, pop) {
      if (!ui.nav || ui.view !== 'q') return; /* closed: the old node is dropped with the footer */
      var m = mod(), n = m.qrefs.length;
      if (!pop || pop._navTotal !== n || pop._navModule !== a.moduleIndex) {
        navPage = navPageOf(a.qIndex);
        var div = document.createElement('div');
        div.className = 'ex-nav-pop'; div.setAttribute('role', 'dialog'); div.setAttribute('aria-label', 'Question navigator');
        div._navTotal = n; div._navModule = a.moduleIndex;
        div.innerHTML = '<h4>' + U.esc(headerTitle()) + '</h4>' + legendHtml() + navGridHtml(true, navPage) + navPagerHtml(n, navPage) +
          '<div class="foot-btn"><button type="button" class="ex-btn is-ghost" data-go-review>Go to Review Page</button></div>';
        bot.appendChild(div);
        return;
      }
      bot.appendChild(pop);
      var h4 = pop.querySelector('h4'); if (h4) h4.textContent = headerTitle();
      syncNavBtns(pop);
    }

    /* -------- highlight toolbar (Bluecorn-style persistent panel) -------- */
    /* Pending selection offsets, or the stored index being recoloured, plus
       the active colour (ringed dot). The bar STAYS OPEN after a colour is
       applied, so the next selection can be highlighted at once — DONE (or
       an empty click in the passage) closes it. The bar lives in
       document.body (not in root) so renderMain() rebuilding the passage
       never destroys it, and root clicks never swallow it. */
    var hlSel = null, hlEdit = -1, hlColor = 0;
    function hlBar() {
      var bar = document.getElementById('hl-bar');
      if (bar) return bar;
      bar = document.createElement('div');
      bar.id = 'hl-bar'; bar.className = 'hl-bar'; bar.hidden = true;
      bar.innerHTML = HL_DOTS.map(function (d, i) {
        return '<button type="button" class="hl-dot" data-hl-color="' + i + '" style="background:' + d + '" aria-label="Highlight colour ' + (i + 1) + '"></button>';
      }).join('') +
        '<span class="hl-sep"></span><button type="button" class="hl-act" data-hl-undo aria-label="Undo last highlight">↩</button>' +
        '<button type="button" class="hl-act" data-hl-trash aria-label="Delete highlight">' + U.icon('trash') + '</button>' +
        '<span class="hl-sep"></span><button type="button" class="hl-done" data-hl-done>DONE</button>';
      document.body.appendChild(bar);
      bar.addEventListener('click', function (e) {
        var cb, r, list;
        if ((cb = e.target.closest('[data-hl-color]'))) {
          var c = +cb.getAttribute('data-hl-color');
          r = ref();
          if (hlEdit >= 0) {
            list = a.hl[r.key] || [];
            if (list[hlEdit]) list[hlEdit] = [list[hlEdit][0], list[hlEdit][1], c];
          } else if (hlSel) {
            a.hl[r.key] = addHighlight(a.hl[r.key], hlSel[0], hlSel[1], c);
          }
          /* Persistent panel: a colour click never closes the bar. It
             rings the new active colour; with a pending selection it
             applies (consuming it), in edit mode it recolours the same
             mark again on the next dot click, and with neither it only
             switches the active colour. */
          hlColor = c; syncHlDots();
          if (hlEdit >= 0 || hlSel) { hlSel = null; touch(); save(); renderMain(); clearSel(); }
          return;
        }
        if (e.target.closest('[data-hl-undo]')) {
          r = ref(); list = a.hl[r.key] || [];
          if (list.length) { list.pop(); touch(); save(); renderMain(); clearSel(); }
          return;
        }
        if (e.target.closest('[data-hl-trash]')) {
          r = ref();
          if (hlEdit >= 0) (a.hl[r.key] || []).splice(hlEdit, 1);
          else if (hlSel) a.hl[r.key] = (a.hl[r.key] || []).filter(function (x) { return x[1] <= hlSel[0] || x[0] >= hlSel[1]; });
          hideHlBar(); touch(); save(); renderMain(); clearSel(); return;
        }
        if (e.target.closest('[data-hl-done]')) { hideHlBar(); return; }
      });
      return bar;
    }
    function syncHlDots() {
      var bar = document.getElementById('hl-bar'); if (!bar) return;
      bar.querySelectorAll('[data-hl-color]').forEach(function (d) {
        d.classList.toggle('is-on', +d.getAttribute('data-hl-color') === hlColor);
      });
    }
    function showHlBar() { hlBar().hidden = false; syncHlDots(); }
    function hideHlBar() { var b = document.getElementById('hl-bar'); if (b) b.hidden = true; hlSel = null; hlEdit = -1; }
    function clearSel() { var s = window.getSelection(); if (s) s.removeAllRanges(); }

    /* -------- actions -------- */
    function go(i) {
      hideHlBar();
      ui.view = 'q'; ui.nav = false; a.onReview = false;
      a.qIndex = Math.max(0, Math.min(mod().qrefs.length - 1, i));
      save(); renderMain(); renderBottom();
    }
    function toReview() { hideHlBar(); ui.view = 'review'; ui.nav = false; a.onReview = true; revPage = 0; save(); renderMain(); renderBottom(); }

    function nextModule() {
      hideHlBar();
      mod().done = true;
      a.moduleIndex++; a.qIndex = 0; a.onReview = false;
      if ((a.breaks || []).indexOf(a.moduleIndex) > -1 && !(a.breakDone || {})[a.moduleIndex]) {
        a.onBreak = true; ui.view = 'break'; ui.breakLeft = 600;
      } else ui.view = 'q';
      save(); renderAll();
    }
    function endBreak() {
      a.breakDone = a.breakDone || {}; a.breakDone[a.moduleIndex] = true; a.onBreak = false;
      ui.view = 'q'; save(); renderAll();
    }

    function onNext() {
      if (ui.view === 'q') {
        if (a.qIndex < mod().qrefs.length - 1) go(a.qIndex + 1); else toReview();
        return;
      }
      if (ui.view === 'review') {
        if (isLastModule()) {
          var un = 0, total = 0;
          a.modules.forEach(function (m) { m.qrefs.forEach(function (r) { total++; if (!answered(r)) un++; }); });
          U.modal({
            title: 'Submit your test?',
            html: '<p>' + (un ? 'You have <b>' + un + ' unanswered question' + (un === 1 ? '' : 's') + '</b>. Unanswered questions count as incorrect.' : 'Every question is answered.') + '</p><p>After you submit, you can\'t change your answers.</p>',
            actions: [{ label: 'Keep Working', value: false }, { label: 'Submit', kind: 'btn-primary', value: true }]
          }).then(function (ok) { if (ok) submit(); });
        } else {
          U.confirm('Move to the next module?', 'You won\'t be able to come back to this module.', 'Next Module', 'Keep Working').then(function (ok) { if (ok) nextModule(); });
        }
      }
    }
    function onBack() {
      if (ui.view === 'review') { go(mod().qrefs.length - 1); return; }
      if (a.qIndex > 0) go(a.qIndex - 1);
    }

    function setAnswer(v) {
      var r = ref();
      if (v === '' || v == null) delete a.answers[r.key]; else a.answers[r.key] = v;
      touch(); save();
    }

    /* -------- submit -------- */
    function submit() {
      var cur = S.attempt(a.id);
      if (!cur || cur.status === 'submitted') { block(); return; }
      stopTimer();
      var entries = [];
      a.modules.forEach(function (m, mi) {
        m.qrefs.forEach(function (r) {
          var res = V.resolveRef(r);
          if (!res) return;
          entries.push({ q: res.q, resp: a.answers[r.key], module: mi, moduleTitle: (a.kind === 'full' ? (m.subject === 'rw' ? 'RW ' : 'Math ') : '') + m.title, key: r.key, ref: r });
        });
      });
      var g = G.grade(entries);
      var result = {
        id: a.id, testId: a.testId, testIds: a.testIds, title: V.attemptDisplayTitle(a), kind: a.kind, parentId: a.parentId, timed: a.timed,
        createdAt: a.createdAt, finishedAt: Date.now(), seconds: a.seconds, spent: a.spent,
        correct: g.correct, total: g.total, answered: g.answered, percent: g.percent, estimated: g.estimated, method: g.method,
        sections: g.sections, modules: g.modules, domains: g.domains, skills: g.skills, types: g.types,
        items: g.items.map(function (it, i) { var q = entries[i].q;
          var snapshot = q.type === 'spr' ? { sprAnswers: q.answer.slice() } : {};
          return Object.assign(snapshot, { key: it.key, ref: entries[i].ref, ok: it.ok, resp: it.resp, answered: it.answered, module: it.module }); })
      };
      result.sectionsBrief = Object.keys(g.sections).reduce(function (o, k) { o[k] = { c: g.sections[k].correct, t: g.sections[k].total, est: g.sections[k].est && g.sections[k].est.score }; return o; }, {});
      var bfAll = {};
      a.modules.forEach(function (m) {
        var bf = m.backfill || {};
        Object.keys(bf).forEach(function (k) { bfAll[k] = bf[k]; });
      });
      result.backfill = Object.keys(bfAll).length ? bfAll : null;
      if (!S.saveResult(result)) {
        ui.view = 'review';
        a.onReview = true;
        save();
        renderAll();
        showBanner('Your result could not be saved. Keep this page open and submit again.');
        return;
      }
      S.deleteAttempt(a.id);
      ui.blocked = true; // nothing more to save from this tab
      global.Auth.trackAttempt(result);
      cleanup();
      location.hash = '#/results/' + a.id;
    }

    /* -------- events -------- */
    function onClick(e) {
      var t = e.target;
      if (ui.blocked) return;
      if (t.closest('[data-more]')) { ui.menu = !ui.menu; renderTop(); return; }
      if (ui.menu && !t.closest('.ex-menu')) { ui.menu = false; renderTop(); }
      var b;
      if ((b = t.closest('[data-fs]'))) { fsName = b.getAttribute('data-fs'); U.lsSet(FS_KEY, fsName); root.querySelector('.ex').style.setProperty('--fs', FS[fsName]); ui.menu = false; renderTop(); return; }
      if (t.closest('[data-directions]')) { ui.menu = false; renderTop(); U.modal({ title: 'Directions — ' + sectionLabel(), html: DIRECTIONS[subject()], wide: true, actions: [{ label: 'Close', kind: 'btn-primary' }] }); return; }
      if (t.closest('[data-exit]')) { save(); cleanup(); location.hash = '#/'; return; }
      if (t.closest('[data-timer-toggle]')) { a.timerHidden = !a.timerHidden; save(); renderTop(); return; }
      if (t.closest('[data-calc-open]')) { openCalculator(); return; }
      if (t.closest('[data-ref-open]')) { openReference(); return; }
      if (t.closest('[data-hl-toggle]')) { ui.hl = !ui.hl; hideHlBar(); renderTop(); var pz = root.querySelector('[data-passage]'); if (pz) pz.classList.toggle('hl-off', !ui.hl); return; }
      if (t.closest('[data-nav-toggle]')) { ui.nav = !ui.nav; renderBottom(); return; }
      if (ui.nav && !t.closest('.ex-nav-pop') && !t.closest('[data-nav-toggle]')) { ui.nav = false; renderBottom(); }
      if ((b = t.closest('[data-nav-prev],[data-nav-next]'))) {
        var dir = b.getAttribute('data-nav-prev') != null ? -1 : 1, total = mod().qrefs.length;
        if (ui.view === 'review') { revPage = Math.max(0, Math.min(navPageCount(total) - 1, revPage + dir)); rebuildReviewGrid(); }
        else { navPage = Math.max(0, Math.min(navPageCount(total) - 1, navPage + dir)); rebuildNavGrid(); }
        return;
      }
      if ((b = t.closest('[data-go]'))) { go(+b.getAttribute('data-go')); return; }
      if (t.closest('[data-go-review]')) { toReview(); return; }
      if (t.closest('[data-next]')) { onNext(); return; }
      if (t.closest('[data-back]')) { onBack(); return; }
      if (t.closest('[data-break-end]')) { endBreak(); return; }
      if (t.closest('[data-mark]')) {
        var r = ref();
        if (a.marks[r.key]) delete a.marks[r.key]; else a.marks[r.key] = true;
        touch(); save();
        var mb = root.querySelector('[data-mark]'); mb.classList.toggle('is-on', !!a.marks[r.key]); mb.setAttribute('aria-pressed', String(!!a.marks[r.key]));
        renderBottom(); return;
      }
      if (t.closest('[data-elim-toggle]')) {
        ui.elim = !ui.elim;
        var eb = root.querySelector('[data-elim-toggle]'); eb.classList.toggle('is-on', ui.elim); eb.setAttribute('aria-pressed', String(ui.elim));
        var chs = root.querySelector('.choices'); if (chs) chs.classList.toggle('elim-on', ui.elim);
        return;
      }
      if ((b = t.closest('[data-elim]'))) {
        var key = ref().key, L2 = b.getAttribute('data-elim'), list = a.elim[key] = a.elim[key] || [];
        var i = list.indexOf(L2);
        if (i > -1) list.splice(i, 1); else { list.push(L2); if (a.answers[key] === L2) delete a.answers[key]; }
        touch(); save(); refreshChoices(); return;
      }
      if ((b = t.closest('[data-pick]'))) {
        var k2 = ref().key, L3 = b.getAttribute('data-pick');
        var el = a.elim[k2] || [], j = el.indexOf(L3);
        if (j > -1) el.splice(j, 1);
        setAnswer(L3); refreshChoices(); renderBottom(); return;
      }
      if ((b = t.closest('[data-key]'))) {
        var inp = root.querySelector('[data-spr]'); if (!inp) return;
        var k = b.getAttribute('data-key'), v = inp.value;
        v = k === '⌫' ? v.slice(0, -1) : v + k;
        if (!G.sprTypable(v)) { sprError('That character can\'t go there.'); return; }
        inp.value = v; sprChanged(inp); return;
      }
      var mark = t.closest('mark.hl');
      if (mark && ui.hl && !window.getSelection().toString()) {
        /* Clicking a highlight no longer deletes it at once: it opens the
           toolbar, where a colour recolours it and trash deletes it. */
        hlSel = null; hlEdit = +mark.getAttribute('data-hl');
        hlColor = +(mark.getAttribute('data-c') || 0);
        showHlBar();
      }
    }
    function refreshChoices() {
      var r = ref(), res = V.resolveRef(r);
      var box = root.querySelector('.choices');
      if (!box || !res) return;
      var tmp = document.createElement('div');
      tmp.innerHTML = choiceHtml(res.q, r.key);
      box.replaceWith(tmp.firstChild);
    }
    function sprError(msg) { var e = root.querySelector('[data-spr-err]'); if (e) e.textContent = msg; }
    function sprMessage(v) {
      if (G.validateSPR(v) !== 'invalid_format') return '';
      if (v.length > (v.startsWith('-') ? 6 : 5)) return 'Use up to 5 characters, or 6 including a minus sign.';
      if (/\/0+$/.test(v)) return 'The denominator must be greater than zero.';
      return 'Enter one number using digits, a decimal point or a fraction bar, and an optional leading minus sign.';
    }
    function sprChanged(inp) {
      var v = inp.value;
      // Save exactly what was entered. An invalid paste must never become a different answer.
      sprError(G.sprTypable(v) && /^(?:-|[-]?\.|-?\d+\/)$/.test(v) ? '' : sprMessage(v));
      root.querySelector('[data-spr-prev]').innerHTML = previewHtml(v);
      setAnswer(v); renderBottom();
    }
    function onInput(e) {
      var inp = e.target.closest('[data-spr]');
      if (!inp) return;
      // Bound draft storage even when a very large document is pasted.
      if (inp.value.length > 160) {
        var prior = a.answers[ref().key];
        inp.value = prior == null ? '' : String(prior);
        sprError('Entry too long. Please enter the number again.');
        return;
      }
      sprChanged(inp);
    }
    function onSprBlur(e) {
      if (e.target.matches('[data-spr]')) sprError(sprMessage(e.target.value));
    }

    function onMouseUp(e) {
      if (!ui.hl || ui.view !== 'q') return;
      var root2 = root.querySelector('[data-hl-root]');
      if (!root2 || !root2.contains(e.target)) return;
      setTimeout(function () {
        var sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        /* Empty click inside the passage dismisses an open toolbar (a
           click on an existing highlight is handled by the click handler,
           which re-opens it in edit mode). */
        if (sel.isCollapsed) {
          if (!e.target.closest('mark.hl')) hideHlBar();
          return;
        }
        var rg = sel.getRangeAt(0);
        if (!root2.contains(rg.startContainer) || !root2.contains(rg.endContainer)) return;
        var s = offsetOf(root2, rg.startContainer, rg.startOffset), en = offsetOf(root2, rg.endContainer, rg.endOffset);
        if (en - s < 1) return;
        /* Do not apply at once: capture the range and show the colour
           toolbar. The native selection stays visible while picking a
           colour (Bluecorn-style); it is cleared only once a colour is
           applied, because renderMain rebuilds the passage and detaches
           it. */
        hlSel = [s, en]; hlEdit = -1;
        showHlBar();
      }, 0);
    }

    /* Divider: pointer capture, keyboard, touch; remembered. */
    function onPointerDown(e) {
      var d = e.target.closest('[data-divider]');
      if (!d) return;
      e.preventDefault();
      var box = d.parentNode, rect = box.getBoundingClientRect();
      d.setPointerCapture(e.pointerId);
      d.classList.add('is-drag'); document.body.classList.add('is-dragging');
      function mv(ev) {
        split = Math.max(22, Math.min(78, (ev.clientX - rect.left) / rect.width * 100));
        box.style.setProperty('--split', split + '%');
        d.setAttribute('aria-valuenow', Math.round(split));
      }
      function up() {
        d.classList.remove('is-drag'); document.body.classList.remove('is-dragging');
        d.removeEventListener('pointermove', mv); d.removeEventListener('pointerup', up); d.removeEventListener('pointercancel', up);
        U.lsSet(SPLIT_KEY, Math.round(split * 10) / 10);
      }
      d.addEventListener('pointermove', mv); d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up);
    }
    function onKeyDown(e) {
      var d = e.target.closest && e.target.closest('[data-divider]');
      if (d) {
        var step = { ArrowLeft: -2, ArrowRight: 2, Home: -100, End: 100 }[e.key];
        if (step == null) return;
        e.preventDefault();
        split = Math.max(22, Math.min(78, split + step));
        d.parentNode.style.setProperty('--split', split + '%'); d.setAttribute('aria-valuenow', Math.round(split));
        U.lsSet(SPLIT_KEY, split);
        return;
      }
      var jump = e.target.closest && e.target.closest('[data-nav-jump]');
      if (jump && e.key === 'Enter') {
        e.preventDefault();
        var n = parseInt(jump.value, 10), total = mod().qrefs.length;
        if (!isNaN(n) && n >= 1 && n <= total) {
          if (ui.view === 'review') { revPage = navPageOf(n - 1); rebuildReviewGrid(); }
          else { navPage = navPageOf(n - 1); rebuildNavGrid(); }
          var btn = root.querySelector('[data-go="' + (n - 1) + '"]');
          if (btn) { btn.focus(); if (btn.scrollIntoView) btn.scrollIntoView({ block: 'nearest' }); }
        }
        jump.value = '';
        return;
      }
      if (e.key === 'Escape') { if (ui.nav) { ui.nav = false; renderBottom(); } if (ui.menu) { ui.menu = false; renderTop(); } }
    }

    function onStorage(e) {
      if (!e.key || e.key === 'tunn.att.' + a.id) {
        var cur = S.attempt(a.id);
        if (!cur || cur.status === 'submitted') block();
      }
    }
    function onVis() {
      if (document.visibilityState === 'hidden') { save(); if (global.Sync) global.Sync.flush(3000); }   // also send it to the account (other devices)
      else last = Date.now();
    }

    function cleanup() {
      stopTimer();
      document.body.classList.remove('is-exam', 'is-dragging');
      ['panel-calc', 'panel-ref', 'hl-bar'].forEach(function (id) { var p = document.getElementById(id); if (p) p.remove(); });
      root.removeEventListener('click', onClick);
      root.removeEventListener('input', onInput);
      root.removeEventListener('focusout', onSprBlur);
      root.removeEventListener('mouseup', onMouseUp);
      root.removeEventListener('touchend', onMouseUp);
      root.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      global.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVis);
      global.removeEventListener('beforeunload', onUnload);
      if (unwatch) { unwatch(); unwatch = null; }
    }
    function onUnload() { save(); }

    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('focusout', onSprBlur);
    root.addEventListener('mouseup', onMouseUp);
    root.addEventListener('touchend', onMouseUp);
    root.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    global.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVis);
    global.addEventListener('beforeunload', onUnload);
    /* Another device took this attempt over (sync.js): stop this tab so it can never overwrite the newer copy. */
    var unwatch = global.Sync ? global.Sync.watch(a.id, function (why) { block(why); }) : null;

    renderAll();
    startTimer();
    return { destroy: function () { if (!ui.blocked) save(); cleanup(); if (global.Sync) global.Sync.flush(3000); }, exam: true };
  };
})(window);
