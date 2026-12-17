/* Test intro + login wall. Global: Views.intro, Views.full */
(function (global) {
  'use strict';
  var U = global.U, V = global.V, L = global.SATLibrary, S = global.Store;
  var Views = global.Views = global.Views || {};

  var FEATURES = [
    ['calc', 'Desmos calculator (graphing + scientific)'],
    ['formula', 'Reference sheet with the SAT Math formulas'],
    ['bookmark', 'Mark for Review'],
    ['x', 'Answer eliminator'],
    ['grid', 'Question navigator'],
    ['clock', 'Countdown timer you can hide or show at any time'],
    ['check', 'Instant explanations, detailed review & Redo Mistakes']
  ];

  /* Calculator and formula sheet are Math-only tools: a Reading & Writing
     test does not list them. */
  function featuresHtml(subject) {
    var list = subject === 'rw' ? FEATURES.filter(function (f) { return f[0] !== 'calc' && f[0] !== 'formula'; }) : FEATURES;
    return '<ul class="feature-list">' + list.map(function (f) { return '<li>' + U.icon(f[0]) + '<span>' + f[1] + '</span></li>'; }).join('') + '</ul>' +
      '<p class="small muted" style="margin:12px 0 0">Your answers are saved automatically to your account. You can leave and resume later, on any device.</p>';
  }

  function signInWall() {
    var can = global.Auth.configured();
    return '<div class="lock-wall">' + U.icon('user') + '<p><b>Sign in to start this test.</b><br><span class="small muted">Your scores and progress stay with your account.</span></p>' +
      '<button type="button" class="btn btn-primary btn-block" data-signin' + (can ? '' : ' disabled title="Sign-in is not set up yet"') + '>Sign in</button></div>';
  }

  function lockedWall() {
    var hasLic = !!(global.Premium && global.Premium.active && global.Premium.active());
    return '<div class="lock-wall">' + U.icon('lock') + '<p><b>This is a Premium test.</b></p>' +
      (V.premiumConfigured() ? '<button type="button" class="btn btn-primary btn-block" data-premium-pay>Pay now</button><button type="button" class="link-btn" style="margin-top:10px" data-premium-code>Unlock with a code</button>' + (hasLic ? '<button type="button" class="btn btn-ghost btn-block" data-retry-unlock style="margin-top:10px">Try unlocking again</button>' : '') : '<span class="pill">Coming soon</span>') + '</div>';
  }

  Views.intro = function (root, params) {
    var selSection = 'full';
    function render() {
      var e = L.get(params.id);
      if (!e) { root.innerHTML = '<div class="empty">' + U.icon('help') + '<p>Test not found.</p><a class="btn btn-ghost" href="#/">Back to tests</a></div>'; return; }
      var c = e.card, st = e.locked ? { state: 'locked' } : V.status(e);
      var secLabel = { practice: 'Practice Test', real: 'Real Test', topic: 'Question Bank', advanced: 'Advanced Test', challenge: 'Advanced Test', prediction: 'Prediction Test' }[c.section] || 'Test';
      /* Section picker (Real / Prediction only): Full, RW-only or Math-only.
         The module list below follows the pick. */
      var isSectioned = (c.section === 'real' || c.section === 'prediction');
      var shownMods = (c.modules || []).filter(function (m) {
        if (!isSectioned || selSection === 'full') return true;
        return selSection === 'rw' ? /^\s*(rw|reading)/i.test(m.title) : /^\s*math/i.test(m.title);
      });
      var mods = shownMods.map(function (m, i, arr) {
        var brk = i > 0 && /^\s*(rw|reading)/i.test(arr[i - 1].title) && /^\s*math/i.test(m.title) ? '<li><span>Break</span><span class="muted">10 min (optional)</span></li>' : '';
        return brk + '<li><span>' + U.esc(m.title) + '</span><span class="muted">' + m.count + ' questions · ' + Math.round(m.minutes) + ' min</span></li>';
      }).join('');
      var action;
      if (e.locked) action = lockedWall();
      else if (!global.Auth.signedIn()) action = signInWall();
      else if (st.state === 'progress') {
        action = '<a class="btn btn-primary btn-block" href="#/exam/' + st.attempt.id + '">Resume Exam</a><p class="small muted" style="text-align:center;margin:0">' + st.answered + ' of ' + st.total + ' answered</p>' +
          '<button type="button" class="btn btn-ghost btn-block" data-restart>Start over</button>';
      } else {
        var meta = V.sectionMeta(c);
        var picker = isSectioned ? '<div class="rt-sections" style="margin-bottom:12px">' +
          V.sectionOptHtml('full', 'Full test', meta.full, selSection) +
          V.sectionOptHtml('rw', 'Reading &amp; Writing only', meta.rw, selSection) +
          V.sectionOptHtml('math', 'Math only', meta.math, selSection) + '</div>' : '';
        action = picker + '<label class="switch"><input type="checkbox" data-timed checked>Timed (like the real test)</label>' +
          '<button type="button" class="btn btn-primary btn-block" data-start>Start Exam</button>' +
          (st.state === 'done' ? '<a class="link-btn" style="text-align:center" href="#/results/' + st.best.id + '">Best score: ' + st.best.correct + '/' + st.best.total + ' · est. ' + V.estText(st.best) + '</a>' : '');
      }
      root.innerHTML = '<div class="intro"><section class="intro-hero"><div class="eyebrow">' + secLabel + (c.category ? ' · ' + U.esc(c.category) : '') + '</div>' +
        '<h1>' + U.esc(V.testDisplayTitle(e)) + '</h1>' + (c.description ? '<p>' + U.esc(c.description) + '</p>' : '') +
        '<div class="intro-meta"><span class="pill">' + c.count + ' total</span>' + (c.mcq ? '<span class="pill">' + c.mcq + ' MCQ</span>' : '') + (c.spr ? '<span class="pill">' + c.spr + ' SPR</span>' : '') +
        '<span class="pill">' + Math.round(c.minutes) + ' min</span>' + (c.difficulty ? '<span class="pill">' + c.difficulty + '</span>' : '') + (c.premium ? '<span class="pill is-premium">' + U.icon(e.locked ? 'lock' : 'star') + 'Premium</span>' : '') + '</div>' +
        (mods ? '<ul class="mod-list">' + mods + '</ul>' : '') + '<h3 style="font-size:15px">In the testing room</h3>' + featuresHtml(isSectioned && selSection === 'full' ? '' : (isSectioned ? selSection : c.subject)) + '</section>' +
        '<aside class="card intro-start">' + action + '</aside></div>';
    }
    render();
    /* Prefetch: opening an intro usually means starting the test, so load
       its file in the background now (no-op if already loaded or locked). */
    (function () { var pe = L.get(params.id); if (pe && !pe.locked) L.ensure([params.id]); })();
    root.onclick = function (ev) {
      var e = L.get(params.id);
      if (ev.target.closest('[data-retry-unlock]')) {
        var rb = ev.target.closest('[data-retry-unlock]');
        rb.disabled = true; rb.textContent = 'Unlocking…';
        var P = global.Premium;
        if (P && P.unlockAll) P.unlockAll().then(function () { render(); });
        else render();
        return;
      }
      if (ev.target.closest('[data-start]')) {
        var timed = root.querySelector('[data-timed]');
        var wantTimed = timed ? timed.checked : true;
        var btn = ev.target.closest('[data-start]');
        if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
        /* startTest needs entry.test — wait for this file first (usually
           already prefetched). Restore the button if no navigation happens
           (e.g. sign-in cancelled); on navigation the restore is invisible. */
        L.ensure([params.id]).then(function () {
          var entry = L.get(params.id);
          if (selSection === 'rw') return V.startSection(entry, 'rw', wantTimed);
          if (selSection === 'math') return V.startSection(entry, 'math', wantTimed);
          return V.startTest(entry, wantTimed);
        }).then(function () {
          if (btn) { btn.disabled = false; btn.textContent = 'Start Exam'; }
        });
        return;
      }
      if (ev.target.closest('[data-s]')) {
        selSection = ev.target.closest('[data-s]').getAttribute('data-s');
        render();
        return;
      }
      if (ev.target.closest('[data-restart]')) {
        U.confirm('Start over?', 'Your current answers for this test will be discarded.', 'Start over').then(function (ok) {
          if (!ok) return;
          var a = S.activeFor(e.id); if (a) S.deleteAttempt(a.id);
          render();
        });
      }
    };
    return { refresh: render };
  };

  Views.full = function (root, params) {
    function render() {
      var g = V.monthGroups().filter(function (x) { return x.key === params.key; })[0];
      if (!g || !g.rw.length || !g.math.length) { root.innerHTML = '<div class="empty"><p>This month does not have both sections.</p><a class="btn btn-ghost" href="#/">Back</a></div>'; return; }
      var rw = g.rw[0], math = g.math[0];
      var locked = rw.locked || math.locked;
      var mods = (rw.card.modules || []).concat([{ title: 'Break', count: 0, minutes: 10, isBreak: true }]).concat(math.card.modules || []);
      root.innerHTML = '<div class="intro"><section class="intro-hero"><div class="eyebrow">Full Test</div><h1>' + U.esc(g.label) + ' Full Test</h1>' +
        '<p>Reading and Writing, a 10-minute break, then Math — scored on the 400–1600 scale.</p>' +
        '<ul class="mod-list">' + mods.map(function (m) { return '<li><span>' + U.esc(m.isBreak ? 'Break' : m.title) + '</span><span class="muted">' + (m.isBreak ? '10 min (optional)' : m.count + ' questions · ' + Math.round(m.minutes) + ' min') + '</span></li>'; }).join('') + '</ul>' +
        featuresHtml() + '</section><aside class="card intro-start">' +
        (locked ? lockedWall() : !global.Auth.signedIn() ? signInWall() : '<label class="switch"><input type="checkbox" data-timed checked>Timed</label><button type="button" class="btn btn-primary btn-block" data-start>Start Full Test</button>') +
        '</aside></div>';
      root.onclick = function (ev) {
          if (ev.target.closest('[data-retry-unlock]')) {
            var rb2 = ev.target.closest('[data-retry-unlock]');
            rb2.disabled = true; rb2.textContent = 'Unlocking…';
            var P2 = global.Premium;
            if (P2 && P2.unlockAll) P2.unlockAll().then(function () { render(); });
            else render();
            return;
          }
          if (ev.target.closest('[data-start]')) {
            var t = root.querySelector('[data-timed]');
            var btn = ev.target.closest('[data-start]');
            if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
            V.startFull(g, t ? t.checked : true).then(function () {
              if (btn) { btn.disabled = false; btn.textContent = 'Start Full Test'; }
            });
          }
      };
    }
    render();
    return { refresh: render };
  };
})(window);
