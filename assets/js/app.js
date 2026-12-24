/* App shell + hash router. Global: App */
(function (global) {
  'use strict';
  var U = global.U, Views = global.Views;

  var ROUTES = [
    { re: /^\/?$/, view: 'home', nav: 'practice' },
    { re: /^\/practice\/?$/, view: 'home', nav: 'practice', params: function () { return { scroll: 'practice' }; } },
    { re: /^\/topic\/?$/, view: 'topic', nav: 'topic' },
    { re: /^\/topic\/chapter\/([^/]+)$/, view: 'topic', nav: 'topic', params: m => ({chapter: decodeURIComponent(m[1])}) },
    { re: /^\/drill\/?$/, redirect: '#/topic' },
    { re: /^\/real\/?$/, view: 'real', nav: 'real' },
    { re: /^\/challenge\/?$/, redirect: '#/real' },
    { re: /^\/elite\/?$/, redirect: '#/real' },
    { re: /^\/advanced\/?$/, view: 'advanced', nav: 'advanced' },
    { re: /^\/prediction\/?$/, view: 'prediction', nav: 'prediction' },
    { re: /^\/test\/([^/]+)$/, view: 'intro', nav: '', params: function (m) { return { id: decodeURIComponent(m[1]) }; } },
    { re: /^\/full\/([^/]+)$/, view: 'full', nav: 'practice', params: function (m) { return { key: decodeURIComponent(m[1]) }; } },
    { re: /^\/exam\/([^/]+)$/, view: 'exam', nav: '', params: function (m) { return { id: m[1] }; } },
    { re: /^\/results\/?$/, view: 'results', nav: 'results' },
    { re: /^\/results\/([^/]+)$/, view: 'result', nav: 'results', params: function (m) { return { id: m[1] }; } },
    { re: /^\/help\/?$/, view: 'help', nav: 'help' },
    { re: /^\/guide\/?$/, redirect: '#/help' },
    { re: /^\/admin\/?$/, view: 'admin', nav: 'admin', params: function () { return {}; } },
    { re: /^\/admin\/builder\/?$/, view: 'admin', nav: 'admin', params: function () { return { builder: true }; } },
    { re: /^\/admin\/builder\/([^/]+)$/, view: 'admin', nav: 'admin', params: function (m) { return { builder: true, id: decodeURIComponent(m[1]) }; } },
    { re: /^\/builder(\/.*)?$/, redirect: function (m) { return '#/admin/builder' + (m[1] || ''); } }
  ];

  /* Question Bank (drill builder) sits below Prediction Tests in the sidebar,
     with a green star (user 2026-11-07: renamed from "Topic Tests"; position
     moved twice — first to the top, then below Prediction Tests). */
  var NAV = [
    { id: 'practice', href: '#/', icon: 'book', label: 'Practice Tests' },
    { id: 'real', href: '#/real', icon: 'trophy', label: 'Real Tests' },
    { id: 'advanced', href: '#/advanced', icon: 'layers', label: 'Advanced Tests' },
    { id: 'prediction', href: '#/prediction', icon: 'sparkles', label: 'Prediction Tests' },
    { id: 'topic', href: '#/topic', icon: 'bank', label: 'Question Bank' },
    { id: 'results', href: '#/results', icon: 'chart', label: 'My Results' },
    { id: 'help', href: '#/help', icon: 'help', label: 'Help' }
  ];

  var current = null, currentRoute = null, ready = false;

  function logo() {
    return '<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#1F8A66"/>' +
      '<path d="M12 11v13.5c0 2.6 1.6 4 4 4M8.6 16.6h8.2M21 16.6v7.6c0 2.8 1.7 4.3 4 4.3s4-1.5 4-4.3v-7.6" fill="none" stroke="#FAF6EF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M12 41v-7.6c0-2.6 1.8-4.3 4-4.3s4 1.7 4 4.3V41M26 41v-7.6c0-2.6 1.8-4.3 4-4.3s4 1.7 4 4.3V41" fill="none" stroke="#7FD8B4" stroke-width="3" stroke-linecap="round"/></svg>';
  }

  /* Compare Free vs Premium banner, restyled 2026-10-29 to match the
     Premium pay modal exactly (green left panel + cream right panel,
     rounded 20px modal, white check circles). Opens from the sidebar
     Premium item (star + Premium) and from the PREMIUM eyebrow on the
     home premium card only — the "Compare Free vs Premium" line under
     that card was removed 2026-10-29 at the user's request. It is
     display-only: Upgrade still goes through the existing Premium pay
     flow (data-premium-pay, owned by premium.js). Prices come from
     CFG.plans, never hardcoded, so the banner can never disagree
     with the pay flow. */
  var compareOpen = null;
  function compareRows() {
    var check = U.icon('check'), lock = U.icon('lock');
    var rows = [
      ['2025 Practice Tests', true, true, ''],
      ['Curated Question Bank', true, true, ''],
      ['Real Tests (2023–Now)', true, true, ''],
      ['Real Question Bank', false, true, '<span class="cmp-tag">7,000+ QUESTIONS</span>'],
      ['Advanced Tests', false, true, ''],
      ['2026 Practice Tests', false, true, ''],
      ['Monthly Prediction Tests', false, true, ''],
      ['Fastest test updates', false, true, '<span class="cmp-tag is-new">NEW</span><small>Added as soon as each exam ends</small>']
    ];
    return rows.map(function (r) {
      return '<div class="cmp-row"><span class="cmp-what">' + r[0] + ' ' + r[3] + '</span>' +
        '<span class="cmp-cell">' + (r[1] ? check : lock) + '</span>' +
        '<span class="cmp-cell is-prem">' + (r[2] ? check : lock) + '</span></div>';
    }).join('');
  }
  function openCompare() {
    if (compareOpen) return;
    var plans = ((global.APP_CONFIG || {}).premium || {}).plans || [];
    var p1 = plans[0], p3 = plans[1];
    var priceHtml = p1
      ? '<b>' + U.money(p1.price) + '</b><span>/month</span>' + (p3 ? '<small>Or ' + U.money(p3.price) + ' for ' + (p3.months || 3) + ' months</small>' : '')
      : '<b>See plans</b>';
    var on = global.Premium && global.Premium.active && global.Premium.active();
    var wrap = document.createElement('div');
    wrap.className = 'cmp-wrap';
    wrap.innerHTML = '<div class="cmp-backdrop" data-compare-close></div><div class="cmp" role="dialog" aria-modal="true" aria-label="Free vs Premium">' +
      '<button type="button" class="cmp-close" data-compare-close aria-label="Close">' + U.icon('x') + '</button>' +
      '<div class="cmp-left"><div class="cmp-logo"><img class="studio-wordmark" src="assets/img/studio/wordmark.png" alt="tunn.sat"></div>' +
      '<span class="cmp-pill">PREMIUM</span>' +
      '<h2>Everything,<br>unlocked.</h2>' +
      '<ul class="cmp-checks">' +
      '<li><span class="cmp-check">' + U.icon('check') + '</span><span>Real Question Bank<small>7,000+ questions</small></span></li>' +
      '<li><span class="cmp-check">' + U.icon('check') + '</span><span>Advanced Tests</span></li>' +
      '<li><span class="cmp-check">' + U.icon('check') + '</span><span>2026 Practice Tests</span></li>' +
      '<li><span class="cmp-check">' + U.icon('check') + '</span><span>Monthly Prediction Tests</span></li>' +
      '<li><span class="cmp-check">' + U.icon('check') + '</span><span>Fastest test updates<small>Added as soon as each exam ends</small></span></li>' +
      '</ul></div>' +
      '<div class="cmp-right"><div class="cmp-eyebrow">FREE VS PREMIUM</div>' +
      '<h3>Practice like it&rsquo;s test day.</h3>' +
      '<p class="cmp-sub">Real questions, harder tests and monthly predictions, all in one upgrade.</p>' +
      '<div class="cmp-table"><div class="cmp-head"><span>WHAT YOU GET</span>' +
      '<span class="cmp-col">FREE<br><b>0₫</b><small>Included with every account</small></span>' +
      '<span class="cmp-col is-prem">PREMIUM <span class="cmp-tag is-light">FULL ACCESS</span><br>' + priceHtml + '</span></div>' +
      compareRows() + '</div>' +
      '<div class="cmp-foot">' + (on ? '' : '<span class="cmp-plan">' + U.icon('check') + 'Your current plan: Free</span>') +
      '<span class="cmp-foot-prem">' + (on ? '<span class="cmp-plan">' + U.icon('check') + 'Your current plan</span> ' : '') +
      '<button type="button" class="btn btn-primary cmp-upgrade" data-premium-pay>Upgrade to Premium ' + U.icon('right') + '</button></span></div></div></div>';
    document.body.appendChild(wrap);
    compareOpen = wrap;
    function onKey(e) { if (e.key === 'Escape') closeCompare(); }
    wrap._cmpKey = onKey;
    document.addEventListener('keydown', onKey);
  }
  function closeCompare() {
    if (!compareOpen) return;
    document.removeEventListener('keydown', compareOpen._cmpKey);
    compareOpen.remove();
    compareOpen = null;
  }
  global.AppCompare = { open: openCompare, close: closeCompare };

  /* Sidebar collapse (desktop only; mobile keeps the drawer). The state is
     remembered per device, and the collapsed rail keeps the icons, the
     flame and the avatar, so navigation never disappears. */
  var SIDE_COLLAPSED_KEY = 'tunn.side.collapsed';
  function sideCollapsed() { return U.lsGet(SIDE_COLLAPSED_KEY, '0') === '1'; }
  function applySideCollapsed() { document.body.classList.toggle('side-collapsed', sideCollapsed()); }
  function toggleSide() {
    U.lsSet(SIDE_COLLAPSED_KEY, sideCollapsed() ? '0' : '1');
    applySideCollapsed();
    renderSide();
  }

  function sideHtml(nav) {
    var u = global.Auth.user(), info = global.Streak.info();
    var collapsed = sideCollapsed();
    var links = NAV.map(function (n) {
      var a = '<a class="side-link' + (n.id === nav ? ' is-active' : '') + '" href="' + n.href + '" title="' + U.esc(n.label) + '"' + (n.id === nav ? ' aria-current="page"' : '') + '>' + U.icon(n.icon) + '<span class="side-label">' + U.esc(n.label) + '</span>' + (n.badge === 'star' ? '<span class="side-star" aria-hidden="true">\u2605</span>' : '') + '</a>';
      // Sidebar Premium (star + Premium, mockup order: after My Results, before Help).
      if (n.id === 'results') a += '<button type="button" class="side-link is-premium" data-compare-premium title="Premium">' + U.icon('star') + '<span class="side-label">Premium</span></button>';
      return a;
    }).join('');
    var admin = global.Auth.isAdmin() ? '<div class="side-sep"></div><a class="side-link is-ghost' + (nav === 'admin' ? ' is-active' : '') + '" href="#/admin" title="Admin">' + U.icon('shield') + '<span class="side-label">Admin</span></a>' : '';
    var user = u
      ? '<div class="side-user"><span class="avatar">' + (u.photo ? '<img src="' + U.esc(u.photo) + '" alt="" referrerpolicy="no-referrer">' : U.esc((u.name || '?').charAt(0).toUpperCase())) + '</span><span class="who"><b>' + U.esc(u.name) + '</b><span>' + U.esc(u.email) + '</span></span>' +
        '<button type="button" class="icon-btn" data-signout title="Sign out" aria-label="Sign out">' + U.icon('logout') + '</button></div>'
      : '<button type="button" class="btn btn-primary btn-signin" data-signin' + (global.Auth.configured() ? '' : ' disabled title="Sign-in is not set up yet"') + '>' + U.icon('user') + 'Sign in</button>';
    // "Keep it going" is wrong with no streak yet: there is nothing to keep.
    var streakSub = info.doneToday ? 'Today is done. See you tomorrow!'
      : info.days ? info.minutesLeft + ' min left today to add another day.'
      : info.minutesLeft >= 30 ? 'Practice 30 min today to start your streak.'
      : info.minutesLeft + ' min left today to start your streak.';
    var toggleLabel = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    return '<div class="side-top"><a class="brand" href="#/">' + '<img class="studio-wordmark" src="assets/img/studio/wordmark.png" alt="tunn.sat"></a>' +
      '<button type="button" class="icon-btn side-toggle" data-side-toggle aria-expanded="' + (!collapsed) + '" aria-label="' + toggleLabel + '" title="' + toggleLabel + '">' + U.icon('left') + '</button></div>' +
      '<nav class="side-nav" aria-label="Main">' + links + admin + '</nav><div class="side-spacer"></div>' +
      '<div class="side-streak' + (info.days ? ' is-on' : '') + '"><span class="side-streak-icon">' + U.icon('flame') + '</span><div><b>' + info.days + ' day' + (info.days === 1 ? '' : 's') + '</b><span>practice streak</span></div>' +
      '<p>' + streakSub + '</p></div>' + user;
  }

  function shell() {
    var app = document.getElementById('app');
    app.innerHTML = '<div class="shell"><aside class="side" id="side"></aside><div class="nav-scrim" data-nav-close></div>' +
      '<div class="main-col"><header class="topbar"><button type="button" class="icon-btn" data-nav-open aria-label="Open menu">' + U.icon('menu') + '</button><a class="brand" href="#/">' + '<img class="studio-wordmark" src="assets/img/studio/wordmark.png" alt="tunn.sat"></a></header>' +
      '<main class="page" id="page" tabindex="-1">' + global.V.loading() + '</main>' + global.V.footer() + '</div></div>';
  }

  function renderSide() { var s = document.getElementById('side'); if (s) s.innerHTML = sideHtml(currentRoute ? currentRoute.nav : ''); }

  function match(hash) {
    var path = (hash || '').replace(/^#/, '') || '/';
    for (var i = 0; i < ROUTES.length; i++) {
      var m = ROUTES[i].re.exec(path);
      if (m) return { r: ROUTES[i], m: m };
    }
    return null;
  }

  function route() {
    if (!ready) return;
    var found = match(location.hash);
    if (found && found.r.redirect) {
      location.replace(typeof found.r.redirect === 'function' ? found.r.redirect(found.m) : found.r.redirect);
      return;
    }
    if (current && current.destroy) { try { current.destroy(); } catch (e) { console.error(e); } }
    document.body.classList.remove('is-exam', 'nav-open');
    var page = document.getElementById('page');
    page.onclick = null; page.onchange = null;
    if (!found) { currentRoute = { nav: '' }; renderSide(); page.innerHTML = '<div class="empty"><p>Page not found.</p><a class="btn btn-ghost" href="#/">Home</a></div>'; current = null; return; }
    currentRoute = found.r;
    renderSide();
    var params = found.r.params ? found.r.params(found.m) : {};
    try { current = Views[found.r.view](page, params) || null; }
    catch (e) { console.error(e); page.innerHTML = '<div class="empty"><p>Something went wrong on this page.</p><p class="small muted">' + U.esc(e.message) + '</p></div>'; current = null; }
    if (!(current && current.exam) && !params.scroll) { global.scrollTo(0, 0); }
    document.title = titleFor(found.r.view);
  }

  function titleFor(view) {
    var map = { home: 'Practice Tests', topic: 'Question Bank', real: 'Real Tests', advanced: 'Advanced Tests', results: 'My Results', result: 'Result', help: 'Help', admin: 'Admin', intro: 'Test', exam: 'Testing', full: 'Full Test' };
    return (map[view] ? map[view] + ' · ' : '') + 'tunn.sat — Bluebook-style Digital SAT practice';
  }

  function refresh() {
    renderSide();
    if (current && current.exam) return; // never re-render a running exam
    if (current && current.onUnlock) { route(); return; }
    if (current && current.refresh) current.refresh(); else route();
  }

  /* Slow-load fix (2026-11-08): exam.css + KaTeX no longer block the initial
     load (removed from index.html). Warm them in the background as soon as
     the shell exists, so they are cached long before anyone opens a test.
     Fire-and-forget: failures are harmless — exam.js awaits both (with
     fallbacks) before the first question renders. */
  function warmExamAssets() {
    try {
      var doc = document, links = doc.getElementsByTagName('link'), found = false;
      for (var i = 0; i < links.length; i++) {
        if ((links[i].getAttribute('href') || '').indexOf('assets/css/exam.css') === 0) { found = true; break; }
      }
      if (!found) {
        var l = doc.createElement('link');
        l.rel = 'stylesheet'; l.href = 'assets/css/exam.css?v=3.2.0-ui';
        doc.head.appendChild(l);
      }
      if (global.Latex && global.Latex.ensure) global.Latex.ensure().catch(function () {});
    } catch (e) { /* background warm-up must never break boot */ }
  }

  /* Auto-update (2026-11-18): tunn.sat is a long-lived single-page app —
     a tab left open keeps the JS/CSS and question data loaded at boot, so
     a deploy (a code fix or a question-bank fix) stays invisible until
     the user reloads by hand. AutoUpdate polls two beacons that change
     on every deploy and reloads the page itself when a newer deploy
     appears, so the user never has to reload.
     Beacons: (1) index.html — its ?v= asset versions change on every
     code/CSS deploy; (2) tests/manifest.js — its per-file v changes on
     every question-data deploy. Both are fetched with cache:'no-store'
     plus a cache-busting query, so no browser or CDN cache can hide a
     new deploy. The baselines come from the RUNNING page (the ?v= values
     of the scripts/styles index.html loaded, captured before any asset
     is added dynamically, and the loaded question index), never from a
     fresh fetch — so a deploy landing between page load and the first
     poll cannot be mistaken for "already current".
     Behaviour: outside an exam the page toasts and reloads. Inside an
     exam the update is remembered, toasted once, and applied as soon as
     the user leaves the exam (the hash leaves #/exam/), so an exam is
     never interrupted. A failed poll (offline and the like) is skipped
     silently and retried on the next tick; the poller can never break
     boot or an exam. */
  var AutoUpdate = (function () {
    var POLL_MS = 5 * 60 * 1000;
    var FIRST_CHECK_MS = 60 * 1000;
    var FOCUS_MIN_MS = 60 * 1000;
    var RELOAD_DELAY_MS = 1500;
    var codeBaseline = null;
    var dataBaseline = null;
    var pending = false;
    var reloading = false;
    var lastFocusCheck = 0;
    var timer = null;

    function hash(s) {
      var h = 5381, i;
      for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
      return String(h);
    }

    function isInExam() {
      if (document.body.classList.contains('is-exam')) return true;
      return (location.hash || '').indexOf('#/exam/') === 0;
    }

    function codeFingerprintOfHtml(html) {
      var out = [], re = /assets\/(?:js|css)\/[^?]+\?v=([^&"'\s]+)/g, m;
      while ((m = re.exec(html))) out.push(m[1]);
      out.sort();
      return out.join(',');
    }

    function codeFingerprintOfDom() {
      var out = [], els = document.querySelectorAll('script[src*="assets/js/"], link[href*="assets/css/"]'), i, u, m;
      for (i = 0; i < els.length; i++) {
        u = els[i].getAttribute('src') || els[i].getAttribute('href') || '';
        if (u.indexOf('exam.css') >= 0) continue; // added dynamically by warmExamAssets(), not in index.html
        m = /assets\/(?:js|css)\/[^?]+\?v=([^&"'\s]+)/.exec(u);
        if (m) out.push(m[1]);
      }
      out.sort();
      return out.join(',');
    }

    function dataFingerprintFromIndex() {
      try {
        if (!global.SATLibrary || !global.SATLibrary.hasIndex || !global.SATLibrary.hasIndex()) return null;
        var d = global.SATLibrary.indexData ? global.SATLibrary.indexData() : null;
        var files = d && d.files;
        if (!files || !files.length) return null;
        var parts = files.map(function (f) { return (f.f || f.file || '') + '=' + (f.v || '1'); });
        parts.sort();
        return hash(parts.join(','));
      } catch (e) { return null; }
    }

    /* tests/manifest.js is a JS literal ({ file: 'x.js', v: '3' }), not
       JSON — accept unquoted keys and either quote style. An unreadable
       manifest yields null (never an "empty" fingerprint), so a parse
       miss can never look like a new deploy. */
    function dataFingerprintOfManifest(text) {
      var out = [], re = /\bfile["']?\s*:\s*["']([^"']+)["']\s*,\s*["']?v["']?\s*:\s*["']([^"']+)["']/g, m;
      while ((m = re.exec(text))) out.push(m[1] + '=' + m[2]);
      if (!out.length) return null;
      out.sort();
      return hash(out.join(','));
    }

    function fetchText(url) {
      var sep = url.indexOf('?') >= 0 ? '&' : '?';
      return fetch(url + sep + '_au=' + Date.now(), { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      });
    }

    function snapshot() {
      return Promise.all([fetchText('index.html'), fetchText('tests/manifest.js')]).then(function (parts) {
        return { code: codeFingerprintOfHtml(parts[0]), data: dataFingerprintOfManifest(parts[1]) };
      });
    }

    function changed(fresh) {
      if (!fresh) return false;
      if (codeBaseline && fresh.code && codeBaseline !== fresh.code) return true;
      if (dataBaseline && fresh.data && dataBaseline !== fresh.data) return true;
      return false;
    }

    function reloadSoon() {
      if (reloading) return;
      reloading = true;
      setTimeout(function () {
        /* The user may have entered an exam during the toast window —
           never cut into an exam; defer until they leave it. */
        if (isInExam()) { reloading = false; pending = true; return; }
        /* Loop guard: never auto-reload more than once per 10 minutes in
           this tab, whatever the beacons say. */
        try {
          var last = +sessionStorage.getItem('au_reload_at') || 0;
          if (Date.now() - last < 10 * 60 * 1000) { reloading = false; return; }
          sessionStorage.setItem('au_reload_at', String(Date.now()));
        } catch (e) { /* storage blocked: reload anyway */ }
        location.reload();
      }, RELOAD_DELAY_MS);
    }

    function onUpdate() {
      if (isInExam()) {
        if (!pending) {
          pending = true;
          U.toast('Đã có bản cập nhật mới — sẽ tự cập nhật khi bạn nộp bài.', 'warn');
        }
        return;
      }
      U.toast('Đã có bản mới — đang cập nhật…');
      reloadSoon();
    }

    function check() {
      if (reloading) return Promise.resolve(false);
      return snapshot().then(function (fresh) {
        if (changed(fresh)) { onUpdate(); return true; }
        return false;
      }).catch(function () { return false; });
    }

    function throttledCheck() {
      var now = Date.now();
      if (now - lastFocusCheck < FOCUS_MIN_MS) return;
      lastFocusCheck = now;
      check();
    }

    function maybeReloadAfterExam() {
      if (pending && !isInExam()) {
        pending = false;
        U.toast('Đã có bản mới — đang cập nhật…');
        reloadSoon();
      }
    }

    return {
      /* Capture the code baseline BEFORE warmExamAssets() adds exam.css
         (or anything else) to the page, so the baseline holds exactly
         the assets index.html loaded. Called first thing in boot(). */
      captureCodeBaseline: function () {
        if (codeBaseline === null) codeBaseline = codeFingerprintOfDom();
      },
      start: function () {
        if (timer || typeof fetch !== 'function') return;
        if (codeBaseline === null) codeBaseline = codeFingerprintOfDom();
        function begin(data) {
          dataBaseline = data;
          timer = setInterval(check, POLL_MS);
          setTimeout(check, FIRST_CHECK_MS);
          document.addEventListener('visibilitychange', function () { if (!document.hidden) throttledCheck(); });
          global.addEventListener('focus', throttledCheck);
          global.addEventListener('hashchange', maybeReloadAfterExam);
        }
        var d = dataFingerprintFromIndex();
        if (d) { begin(d); return; }
        fetchText('tests/manifest.js').then(function (t) { begin(dataFingerprintOfManifest(t)); }).catch(function () { begin(''); });
      }
    };
  })();

  function boot() {
    AutoUpdate.captureCodeBaseline();
    applySideCollapsed();
    shell();
    warmExamAssets();
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-compare-close]')) { closeCompare(); return; }
      if (e.target.closest('[data-compare-premium]')) { e.preventDefault(); document.body.classList.remove('nav-open'); openCompare(); return; }
      if (e.target.closest('[data-premium-pay]')) { closeCompare(); }
      if (e.target.closest('[data-signin]')) { global.Auth.openDialog('login'); return; }
      if (e.target.closest('[data-signout]')) { global.Auth.signOut().then(function () { U.toast('Signed out.'); }); return; }
      if (e.target.closest('[data-side-toggle]')) { toggleSide(); return; }
      if (e.target.closest('[data-nav-open]')) { document.body.classList.add('nav-open'); return; }
      if (e.target.closest('[data-nav-close]') || (document.body.classList.contains('nav-open') && e.target.closest('.side-link'))) document.body.classList.remove('nav-open');
    });
    global.Premium.bindClicks(document.body);
    /* Step 2 prefetch: hovering or focusing a test card starts its file
       load, so opening the test (and then Start) rarely waits. ensure()
       dedupes and skips locked/loaded entries, so sweeping the mouse over
       many cards costs at most one load per card. Full-test links prefetch
       both sections. */
    (function () {
      function prefetch(ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var a = t.closest('a[href^="#/test/"], a[href^="#/full/"]');
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (href.indexOf('#/test/') === 0) {
          global.SATLibrary.ensure([decodeURIComponent(href.slice('#/test/'.length))]);
        } else {
          var g = global.V.monthGroups().filter(function (x) { return x.key === href.slice('#/full/'.length); })[0];
          if (g) global.SATLibrary.ensure(g.rw.concat(g.math).map(function (e) { return e.id; }));
        }
      }
      document.body.addEventListener('mouseover', prefetch);
      document.body.addEventListener('focusin', prefetch);
    })();
    /* Leaving the page closes the Free vs Premium sheet too. */
    global.addEventListener('hashchange', function () { closeCompare(); route(); });
    Promise.all([global.Auth.init(), global.SATLibrary.load()]).then(function () {
      global.Sync.init();                 // progress follows the account across devices (sync.js)
      return global.Premium.init();
    }).catch(function (e) { console.error(e); }).then(function () {
      ready = true;
      route();
      AutoUpdate.start();
      global.Auth.onChange(refresh);
      global.Premium.onChange(refresh);
      global.Sync.onChange(refresh);      // results / tests in progress arrived from another device
    });
  }

  global.App = { route: route, refresh: refresh };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
