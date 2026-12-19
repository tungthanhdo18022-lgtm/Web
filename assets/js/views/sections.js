/* Real Tests, Advanced and Prediction pages (new banner UI).
   Real: month cards with the green geometric banner; clicking a month
   opens a popover under the card (INT / US groups, one letter chip per
   test, then Full / RW-only / Math-only picker + Start).
   Advanced / Prediction: banner cards, test name only.
   Globals: Views.real, Views.advanced, Views.prediction */
(function (global) {
  'use strict';
  var U = global.U, V = global.V, L = global.SATLibrary, S = global.Store;
  var Views = global.Views = global.Views || {};

  function monthLabel(key) {
    var m = /^(\d{4})-(\d{2})/.exec(key || '');
    return m ? V.MONTHS_LONG[+m[2] - 1] + ' ' + m[1] : 'Other';
  }
  function regionOf(e) { return /\bUS\b/.test(e.card.title) ? 'US' : 'INT'; }

  function buildScrollbar(host, items, onPick) {
    var row = document.createElement('div');
    row.className = 'scroll-row';
    var prev = document.createElement('button');
    prev.className = 'scroll-arrow prev'; prev.type = 'button'; prev.textContent = '‹'; prev.setAttribute('aria-label', 'Scroll left'); prev.hidden = true;
    var next = document.createElement('button');
    next.className = 'scroll-arrow next'; next.type = 'button'; next.textContent = '›'; next.setAttribute('aria-label', 'Scroll right'); next.hidden = true;
    function scrollToLeft(left) {
      try { row.scrollTo({ left: left, behavior: 'smooth' }); }
      catch (e) { row.scrollLeft = left; }
    }
    function scrollByLeft(delta) {
      try { row.scrollBy({ left: delta, behavior: 'smooth' }); }
      catch (e) { row.scrollLeft += delta; }
    }
    function mark(key) {
      row.querySelectorAll('.scroll-chip').forEach(function (x) { x.classList.toggle('active', x.dataset.key === key); });
      if (row.scrollWidth <= row.clientWidth + 2) return;
      var chip = row.querySelector('[data-key="' + key + '"]');
      if (!chip) return;
      var target = chip.offsetLeft - 16;
      if (target < row.scrollLeft || target + chip.offsetWidth > row.scrollLeft + row.clientWidth) {
        scrollToLeft(Math.max(0, target));
      }
    }
    items.forEach(function (it) {
      var c = document.createElement('button');
      c.className = 'scroll-chip' + (it.zero ? ' zero' : '');
      c.type = 'button'; c.dataset.key = it.key;
      c.innerHTML = it.label + (it.count != null ? '<span class="n">' + it.count + '</span>' : '');
      c.addEventListener('click', function () { mark(it.key); onPick(it.key); });
      row.appendChild(c);
    });
    function updateArrows() {
      var max = row.scrollWidth - row.clientWidth;
      prev.hidden = row.scrollLeft <= 2;
      next.hidden = row.scrollLeft >= max - 2;
    }
    prev.addEventListener('click', function () { scrollByLeft(-Math.round(row.clientWidth * 0.7)); });
    next.addEventListener('click', function () { scrollByLeft(Math.round(row.clientWidth * 0.7)); });
    row.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    host.appendChild(prev); host.appendChild(row); host.appendChild(next);
    if (items.length) mark(items[0].key);
    setTimeout(updateArrows, 0);
    return { setActive: mark, refresh: updateArrows };
  }

  /* Advanced topic groups, matched on card title prefixes. */
  var ADV_GROUPS = [
    { key: 'all', label: 'All', test: function (t) { return true; } },
    { key: 'algebra', label: 'Algebra', test: function (t) { return /^Algebra/.test(t); } },
    { key: 'advmath', label: 'Advanced Math', test: function (t) { return /^Advanced Math/.test(t); } },
    { key: 'geometry', label: 'Geometry & Trig', test: function (t) { return /^Geometry/.test(t); } },
    { key: 'ps', label: 'Problem Solving', test: function (t) { return /^Problem Solving/.test(t); } }
  ];

  /* Real Tests: full-length official-format tests (RW + Math, four modules).
     Grouped by exam month (front-matter date), newest month first.
     Letters are consecutive by position within each (month, region) group. */
  Views.real = function (root) {
    var selMonth = null, selTest = null, selSection = null, popEl = null, wrapEl = null, selYear = null;
    function render() {
      var list = V.section('real');
      var by = {};
      list.forEach(function (e) { var k = /^\d{4}-\d{2}/.test(e.card.date || '') ? e.card.date.slice(0, 7) : 'other'; (by[k] = by[k] || []).push(e); });
      var keys = Object.keys(by).sort().reverse();
      /* Letters come from the shared helper (common.js) so the entry
         screen and the exam header can never disagree. */
      list.forEach(function (e) { e._letter = V.realLetter(e); });
      /* Year list from live cards, newest first; append the previous year
         as a zero chip when it has no tests. */
      var yearsSet = {};
      list.forEach(function (e) { var m = /^(\d{4})-/.exec(e.card.date || ''); if (m) yearsSet[m[1]] = true; });
      var years = Object.keys(yearsSet).sort().reverse();
      if (years.length) {
        var prevYear = String(+years[0] - 1);
        if (!yearsSet[prevYear]) { years.push(prevYear); years.sort().reverse(); }
        if (!selYear || years.indexOf(selYear) === -1) selYear = years[0];
      }
      /* NEW is decided from the UNFILTERED month list, so filtering by
         year never changes which card carries the badge. */
      var newestKey = keys.length ? keys[0] : null;
      var visibleKeys = selYear ? keys.filter(function (k) { return k === 'other' || k.indexOf(selYear) === 0; }) : keys;
      selMonth = null; selTest = null; selSection = null;
      var gridHtml;
      if (!keys.length) {
        gridHtml = '<div class="empty">' + U.icon('trophy') + '<p>No Real tests yet.</p></div>';
      } else if (!visibleKeys.length) {
        gridHtml = '<div class="empty-state"><b>No Real Tests from ' + U.esc(selYear) + ' yet.</b><br>Tests from earlier years will appear here once published.</div>';
      } else {
        gridHtml = visibleKeys.map(function (k) {
          var newest = k === newestKey && by[k].some(V.isNew);
          return '<button type="button" class="rt-card" data-month="' + k + '">' +
            '<span class="rt-banner">' + V.BANNER_SVG + (newest ? '<span class="rt-new">NEW</span>' : '') + '</span>' +
            '<span class="rt-name">' + U.esc(monthLabel(k)) + '</span>' +
            '<span class="rt-meta">' + by[k].length + (by[k].length === 1 ? ' test' : ' tests') + ' · Full-length</span></button>';
        }).join('');
      }
      root.innerHTML = '<div class="studio studio-real"><h1>Real Tests</h1><div class="scrollbar" id="rtYearBar"></div><div class="rt-grid" id="rtMonths">' +
        gridHtml + '</div><div class="rt-pop is-hidden" id="rtPop"></div></div>';
      /* wrapEl is the grid: the popover (grid-column 1/-1) is inserted
         after the clicked card inside it. */
      wrapEl = root.querySelector('.rt-grid');
      popEl = root.querySelector('#rtPop');
      wirePop();
      if (years.length) {
        var bar = buildScrollbar(root.querySelector('#rtYearBar'), years.map(function (y) {
          return { key: y, label: y, zero: !yearsSet[y] };
        }), function (key) { selYear = key; render(); });
        bar.setActive(selYear);
        const first=wrapEl.querySelector('[data-month]'); if(first)openMonth(first.dataset.month,first);
      }
    }
    function closePop() {
      if (!popEl) return;
      popEl.classList.add('is-hidden');
      selMonth = null; selTest = null; selSection = null;
      wrapEl.querySelectorAll('.rt-card.is-selected').forEach(function (c) { c.classList.remove('is-selected'); });
    }
    function openMonth(key, card) {
      var list = V.section('real');
      selMonth = { key: key, tests: list.filter(function (e) { var k = /^\d{4}-\d{2}/.test(e.card.date || '') ? e.card.date.slice(0, 7) : 'other'; return k === key; }) };
      selTest = null; selSection = null;
      wrapEl.querySelectorAll('.rt-card.is-selected').forEach(function (c) { c.classList.remove('is-selected'); });
      card.classList.add('is-selected');

      renderPop();
      popEl.classList.remove('is-hidden');
    }
    function renderPop() {
      var h = '<h2>' + U.esc(monthLabel(selMonth.key)) + '</h2>';
      ['INT', 'US'].forEach(function (region) {
        var ts = selMonth.tests.filter(function (t) { return regionOf(t) === region; });
        if (!ts.length) return;
        h += '<div class="rt-pop-group">' + (region === 'INT' ? 'International' : 'US') + '</div><div class="rt-chips">';
        ts.forEach(function (t) {
          h += '<button type="button" class="rt-chip' + (selTest === t ? ' is-selected' : '') + '" aria-pressed="' + (selTest === t) + '" data-id="' + U.esc(t.id) + '">' + 'Version ' + (t._letter || '?') + '</button>';
        });
        h += '</div>';
      });
      if (selTest) h += testDetail(selTest);
      popEl.innerHTML = h;
    }
    /* One delegated handler on the popover itself (it survives innerHTML
       re-renders). It stops propagation: without this, a click that
       re-renders the popover detaches its own target, and the root click
       handler below would read a detached target and close the popover. */
    function wirePop() {
      popEl.onclick = function (ev) {
        ev.stopPropagation();
        var chip = ev.target.closest('.rt-chip');
        if (chip) {
          selMonth.tests.forEach(function (t) { if (t.id === chip.getAttribute('data-id')) selTest = t; });
          /* Full test is preselected so Start is ready at once; then bring
             the options and Start button into view. */
          selSection = 'full'; renderPop();
          var det = popEl.querySelector('.rt-test');
          if (det) { try { det.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e2) { det.scrollIntoView(false); } }
          return;
        }
        var opt = ev.target.closest('.rt-opt');
        if (opt) { selSection = opt.getAttribute('data-s'); renderPop(); return; }
        if (ev.target.closest('[data-start]')) { startChosen(); return; }
        var so = ev.target.closest('[data-startover]');
        if (so) {
          U.confirm('Start over?', 'Your current answers for this test will be discarded.', 'Start over').then(function (ok) {
            if (!ok) return;
            var a = S.activeFor(selTest.id); if (a) S.deleteAttempt(a.id);
            renderPop();
          });
        }
      };
    }
    function testDetail(e) {
      var c = e.card, st = e.locked ? { state: 'locked' } : V.status(e);
      var meta = V.sectionMeta(c);
      var h = '<div class="rt-test"><h3>' + U.esc(V.testDisplayTitle(e)) + '</h3>' +
        '<div class="rt-pills"><span class="pill">' + c.minutes + ' min</span><span class="pill">' + c.count + ' total</span>' +
        (c.mcq ? '<span class="pill">' + c.mcq + ' MCQ</span>' : '') + (c.spr ? '<span class="pill">' + c.spr + ' SPR</span>' : '') + '</div>';
      if (st.state === 'locked') {
        h += '<p class="small muted" style="margin:12px 0 0">This is a Premium test.</p>' +
          (V.premiumConfigured() ? '<div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="btn btn-sm btn-primary" data-premium-code>Unlock with a code</button><button type="button" class="link-btn" data-premium-pay>Pay now</button></div>' : '<span class="pill">Coming soon</span>');
      } else if (st.state === 'progress') {
        h += '<div class="rt-state">In progress · ' + st.answered + ' of ' + st.total + ' answered</div><div class="bar"><i style="width:' + Math.round(st.answered / Math.max(1, st.total) * 100) + '%"></i></div>' +
          '<a class="rt-start" data-resume href="#/exam/' + st.attempt.id + '">Resume Exam</a>' +
          '<button type="button" class="link-btn" data-startover style="margin-top:10px">Start over</button>';
      } else {
        if (st.state === 'done') h += '<div class="rt-state">Best score: ' + st.best.correct + '/' + st.best.total + ' · est. ' + V.estText(st.best) + ' · <a class="link-btn" href="#/results/' + st.best.id + '">View results</a></div>';
        h += '<div class="rt-sections">' +
          V.sectionOptHtml('full', 'Full test', meta.full, selSection) +
          V.sectionOptHtml('rw', 'Reading &amp; Writing only', meta.rw, selSection) +
          V.sectionOptHtml('math', 'Math only', meta.math, selSection) + '</div>' +
          '<button type="button" class="rt-start" data-start ' + (selSection ? '' : 'disabled') + '>Start</button>';
      }
      return h + '</div>';
    }
    function startChosen() {
      if (!selTest || !selSection) return;
      var btn = popEl.querySelector('[data-start]');
      if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
      /* startTest / startSection need entry.test — wait for this file first. */
      L.ensure([selTest.id]).then(function () {
        var entry = L.get(selTest.id);
        if (!entry) return;
        if (selSection === 'rw') return V.startSection(entry, 'rw', true);
        if (selSection === 'math') return V.startSection(entry, 'math', true);
        return V.startTest(entry, true);
      }).then(function () {
        /* Still here (e.g. sign-in cancelled): restore the button. */
        if (btn && popEl.contains(btn)) { btn.disabled = false; btn.textContent = 'Start'; }
      });
    }
    render();
    root.onclick = function (ev) {
      var card = ev.target.closest('.rt-card[data-month]');
      if (card) {
        openMonth(card.getAttribute('data-month'), card);
        /* On narrow screens the version list sits below all month cards:
           scroll to it so the tap visibly does something. */
        if (global.matchMedia && global.matchMedia('(max-width: 960px)').matches) {
          try { popEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e3) { popEl.scrollIntoView(); }
        }
        return;
      }
      if (popEl && !popEl.classList.contains('is-hidden') && !ev.target.closest('#rtPop')) closePop();
    };
    return { refresh: render };
  };

  Views.advanced = function (root) {
    const titles = {
      math: ['Algebra', 'Advanced Math', 'Geometry and Trigonometry', 'Problem-Solving and Data Analysis'],
      rw: ['Information and Ideas', 'Craft and Structure', 'Expression of Ideas', 'Standard English Conventions']
    };
    let subject = 'math';
    let chapter = null;
    let skill = null;      // question-type tab inside a chapter (null = All)
    let opened = null;     // groups expanded on the All tab
    const SKILL_ORDER = ['Central Ideas and Details', 'Command of Evidence', 'Inferences',
      'Words in Context', 'Text Structure and Purpose', 'Cross-Text Connections',
      'Rhetorical Synthesis', 'Transitions', 'Boundaries', 'Form, Structure, and Sense'];
    const normalize = value => String(value || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
    function matches(entry, index) {
      if (subject === 'math') {
        /* Category / main domain first: titles such as "Data Analysis A"
           do not start with their chapter name. */
        return entry.card.subject !== 'rw' &&
          (ADV_GROUPS[index + 1].test(entry.card.title) ||
           [entry.card.title, entry.card.category, entry.card.mainDomain].some(value =>
             normalize(value).startsWith(normalize(titles.math[index]))));
      }
      return [entry.card.title, entry.card.mainDomain, entry.card.category].some(value =>
        normalize(value).startsWith(normalize(titles.rw[index]))
      );
    }
    function render() {
      const names = titles[subject];
      const subjectName = subject === 'math' ? 'Math' : 'Reading &amp; Writing';
      if (chapter === null) {
        const tabs = ['math', 'rw'].map(key =>
          '<button type="button" data-subject="' + key + '" aria-pressed="' + (key === subject) + '">' +
          (key === 'math' ? 'Math' : 'Reading &amp; Writing') + '</button>'
        ).join('');
        const covers = names.map((name, index) =>
          '<button type="button" class="studio-book studio-cover" data-chapter="' + index + '">' +
          '<strong>' + U.esc(name) + '</strong>' +
          '<img src="assets/img/studio/' + subject + '-' + index + '.webp" alt=""></button>'
        ).join('');
        root.innerHTML = '<section class="studio"><h1>Advanced Tests</h1><div class="studio-tabs">' + tabs +
          '</div><h2>Chapters</h2><div class="studio-books">' + covers + '</div></section>';
        return;
      }
      const chapterArt = chapter + (subject === 'math' ? 0 : 4);
      const items = V.sortAdvanced(V.section('advanced')).filter(entry => matches(entry, chapter));
      const groups = groupSets(items);
      if (skill && !groups.some(g => g.name === skill)) skill = null;
      const shown = skill ? groups.filter(g => g.name === skill) : groups;
      /* All tab: open the group with a test in progress, else the first one. */
      if (!opened) {
        const busy = groups.filter(g => g.sets.some(s => s.st === 'progress'))[0];
        opened = new Set(groups.length ? [(busy || groups[0]).name] : []);
      }
      const tabsHtml = groups.length > 1
        ? '<nav class="adv-tabs" aria-label="Question types">' + [{ name: null, label: 'All' }].concat(groups.map(g => ({ name: g.name, label: g.name, n: g.sets.length }))).map(t =>
            '<button type="button" class="adv-tab" data-skill="' + U.esc(t.name || '') + '" aria-pressed="' + (t.name === skill) + '">' +
            U.esc(t.label) + (t.n ? '<em>' + t.n + '</em>' : '') + '</button>').join('') + '</nav>'
        : '';
      const anyLocked = items.some(e => e.locked);
      const legend = groups.length ? '<div class="adv-legend"><span><i class="is-done"></i>Done</span><span><i class="is-progress"></i>In progress</span><span><i></i>Not started</span>' +
        (anyLocked ? '<span>' + U.icon('lock') + 'Premium</span>' : '') + '</div>' : '';
      const body = shown.map(g => {
        const done = g.sets.filter(s => s.st === 'done').length;
        const avg = Math.round(g.sets.reduce((n, s) => n + s.entry.card.count, 0) / g.sets.length);
        const head = '<span class="adv-g-t">' + (groups.length > 1 ? '<b>' + U.esc(g.name) + '</b>' : '') + '<small>' + g.sets.length + ' set' + (g.sets.length === 1 ? '' : 's') + ' · ~' + avg + ' questions each</small></span>' +
          '<span class="adv-g-bar" aria-hidden="true"><span style="width:' + Math.round(done / g.sets.length * 100) + '%"></span></span>' +
          '<span class="adv-g-n">' + done + '/' + g.sets.length + '</span>';
        const tiles = '<div class="adv-tiles">' + g.sets.map(tile).join('') + '</div>';
        if (skill || groups.length === 1) return '<section class="adv-g is-solo"><div class="adv-g-head">' + head + '</div>' + tiles + '</section>';
        return '<details class="adv-g" data-group="' + U.esc(g.name) + '"' + (opened.has(g.name) ? ' open' : '') + '><summary class="adv-g-head"><span class="adv-g-caret" aria-hidden="true">›</span>' + head + '</summary>' + tiles + '</details>';
      }).join('');
      const empty = '<p>No chapter tests have been added yet.</p>' +
        (subject === 'rw' ? '<a class="studio-action" href="#/topic/chapter/' +
        encodeURIComponent(names[chapter]) + '">Practice this chapter in Question Bank →</a>' : '');
      root.innerHTML = '<section class="studio studio-chapter"><div class="studio-crumb">' +
        '<button type="button" data-chapters-back>Advanced Tests</button> / ' + subjectName +
        '</div><h1 tabindex="-1">' + U.esc(names[chapter]) + '</h1>' +
        '<img class="studio-chapter-art" src="assets/img/studio/chapter-' + chapterArt + '.webp" alt="">' +
        (groups.length ? tabsHtml + legend + '<div class="adv-groups">' + body + '</div>' : empty) + '</section>';
      root.querySelectorAll('details.adv-g').forEach(d => d.addEventListener('toggle', () => {
        if (d.open) opened.add(d.dataset.group); else opened.delete(d.dataset.group);
      }));
    }
    /* Sets are grouped by title without the trailing set letter:
       "Inferences C" -> "Inferences", "Algebra A1" -> "Algebra". */
    function groupSets(items) {
      const map = new Map();
      items.forEach(entry => {
        const m = /^(.*?)\s+([A-Z]\d*)$/.exec(entry.card.title);
        const name = m ? m[1] : entry.card.title;
        const st = entry.locked ? 'locked' : V.status(entry).state;
        if (!map.has(name)) map.set(name, { name: name, sets: [] });
        map.get(name).sets.push({ entry: entry, letter: m ? m[2] : '', st: st });
      });
      const list = Array.from(map.values());
      list.sort((a, b) => rank(a.name) - rank(b.name));
      return list;
    }
    function rank(name) {
      const i = SKILL_ORDER.indexOf(name);
      return i < 0 ? 99 : i;
    }
    function tile(s) {
      const c = s.entry.card;
      const mark = s.st === 'done' ? '<i class="adv-t-mark">' + U.icon('check') + '</i>' :
        s.st === 'locked' ? '<i class="adv-t-mark is-lock">' + U.icon('lock') + '</i>' :
        s.st === 'progress' ? '<i class="adv-t-mark is-progress"></i>' : '';
      return '<a class="adv-t is-' + s.st + '" href="#/test/' + encodeURIComponent(s.entry.id) + '" title="' + U.esc(c.title) + '" aria-label="' + U.esc(c.title + ', ' + c.count + ' questions' + (s.st === 'done' ? ', done' : s.st === 'progress' ? ', in progress' : s.st === 'locked' ? ', Premium' : '')) + '">' +
        '<b>' + U.esc(s.letter || c.title) + '</b><small>' + c.count + ' Qs · ' + Math.round(c.minutes) + 'm</small>' + mark + '</a>';
    }
    root.onclick = function (event) {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.subject) {
        subject = button.dataset.subject;
        render();
        root.querySelector('[aria-pressed="true"]').focus();
      } else if (button.hasAttribute('data-skill')) {
        skill = button.dataset.skill || null;
        render();
        const pressed = root.querySelector('.adv-tab[aria-pressed="true"]');
        if (pressed) pressed.focus();
      } else if (button.hasAttribute('data-chapter')) {
        chapter = Number(button.dataset.chapter);
        skill = null;
        opened = null;
        render();
        root.querySelector('h1').focus();
      } else if (button.hasAttribute('data-chapters-back')) {
        const previous = chapter;
        chapter = null;
        render();
        root.querySelector('[data-chapter="' + previous + '"]').focus();
      }
    };
    render();
    return { refresh: render };
  };

  /* Prediction Tests: banner cards, test name only. Clicking a card opens
     a chooser with the Full / RW-only / Math-only picker. */
  Views.prediction = function (root) {
    var chTest = null, chSection = null, chooserEl = null;
    function num(e) { var m = /(\d+)\s*$/.exec(e.card.title); return m ? +m[1] : 0; }
    function render() {
      var list = V.section('prediction').slice().sort(function (a, b) { return num(a) - num(b) || (a.card.title < b.card.title ? -1 : 1); });
      root.innerHTML = '<div class="studio studio-prediction"><h1>Prediction Tests</h1><div class="rt-grid">' + (list.length ? list.map(function (e) {
        const n=num(e);
        const illustrated = n >= 1 && n <= 10;
        /* Status line under the number: exam month, then Premium lock or
           the student's progress, so cards are told apart at a glance. */
        const st = e.locked ? null : V.status(e);
        const when = /^\d{4}-\d{2}/.test(e.card.date || '') ? 'For ' + monthLabel(e.card.date) : '';
        const state = e.locked ? U.icon('lock') + 'Premium' :
          st.state === 'done' ? U.icon('check') + 'Done · ' + U.esc(V.estText(st.best)) :
          st.state === 'progress' ? 'In progress · ' + st.answered + '/' + st.total : 'Not started';
        const meta = '<em class="pred-meta">' + (when ? '<span>' + U.esc(when) + '</span>' : '') +
          '<span class="pred-state' + (e.locked ? ' is-locked' : '') + '">' + state + '</span></em>';
        const cover = illustrated ?
          '<strong>Prediction Test</strong><b>' + String(n).padStart(2, '0') + '</b>' + meta +
          '<img src="assets/img/studio/prediction-' + n + '.webp" alt=""><span aria-hidden="true">→</span>' :
          '<strong>' + U.esc(e.card.title) + '</strong>' + meta;
        return '<button type="button" class="rt-card studio-cover" aria-label="' + U.esc(e.card.title) +
          '" data-id="' + U.esc(e.id) + '">' + cover + '</button>';
      }).join('') : '<div class="empty">' + U.icon('sparkles') + '<p>No Prediction tests yet.</p></div>') + '</div>' +
      '<div class="rt-chooser is-hidden" id="rtChooser"><div class="rt-chooser-backdrop" data-close></div>' +
      '<div class="rt-chooser-box" role="dialog" aria-label="Choose section"><button type="button" class="rt-chooser-x" data-close aria-label="Close">✕</button><div id="rtChooserBody"></div></div></div></div>';
      chooserEl = root.querySelector('#rtChooser');
    }
    function openChooser(id) {
      var e = L.get(id);
      if (!e) return;
      chTest = e; chSection = null;
      renderChooser();
      chooserEl.classList.remove('is-hidden');
    }
    function closeChooser() {
      if (!chooserEl) return;
      chooserEl.classList.add('is-hidden');
      chTest = null; chSection = null;
    }
    function renderChooser() {
      var c = chTest.card, meta = V.sectionMeta(c);
      /* Same name as on the card ("Prediction Test 01", not "... 1"). */
      var cn = num(chTest), title = cn ? 'Prediction Test ' + String(cn).padStart(2, '0') : c.title;
      var h = '<h3>' + U.esc(title) + '</h3>' +
        '<div class="rt-pills" style="margin-top:10px"><span class="pill">' + c.minutes + ' min</span><span class="pill">' + c.count + ' total</span>' +
        (c.mcq ? '<span class="pill">' + c.mcq + ' MCQ</span>' : '') + (c.spr ? '<span class="pill">' + c.spr + ' SPR</span>' : '') + '</div>';
      if (chTest.locked) {
        var hasLic = !!(global.Premium && global.Premium.active && global.Premium.active());
        h += '<p class="small muted" style="margin:14px 0 0">This is a Premium test.</p>' +
          (V.premiumConfigured() ? '<div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="btn btn-sm btn-primary" data-premium-code>Unlock with a code</button><button type="button" class="link-btn" data-premium-pay>Pay now</button></div>' : '<span class="pill">Coming soon</span>') +
          (hasLic ? '<button type="button" class="btn btn-sm btn-ghost" data-retry-unlock style="margin-top:10px">Try unlocking again</button>' : '') +
          (chTest._retryFailed ? '<p class="small muted" style="margin:10px 0 0">Still locked — check your connection and try again, or sign out and back in.</p>' : '');
      } else {
        h += '<div class="rt-sections">' +
          V.sectionOptHtml('full', 'Full test', meta.full, chSection) +
          V.sectionOptHtml('rw', 'Reading &amp; Writing only', meta.rw, chSection) +
          V.sectionOptHtml('math', 'Math only', meta.math, chSection) + '</div>' +
          '<button type="button" class="rt-start" data-start ' + (chSection ? '' : 'disabled') + '>Start</button>';
      }
      root.querySelector('#rtChooserBody').innerHTML = h;
      root.querySelectorAll('#rtChooserBody .rt-opt').forEach(function (o) {
        o.addEventListener('click', function () { chSection = o.getAttribute('data-s'); renderChooser(); });
      });
      var sb = root.querySelector('#rtChooserBody [data-start]');
      if (sb) sb.addEventListener('click', startChosen);
      var rb = root.querySelector('#rtChooserBody [data-retry-unlock]');
      if (rb) rb.addEventListener('click', function () {
        rb.disabled = true; rb.textContent = 'Unlocking…';
        var P = global.Premium;
        if (!P || !P.unlockAll) { renderChooser(); return; }
        P.unlockAll().then(function (n) {
          chTest._retryFailed = !n && chTest.locked;
          renderChooser();
        });
      });
    }
    function startChosen() {
      if (!chTest || !chSection) return;
      var btn = root.querySelector('#rtChooserBody [data-start]');
      if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
      L.ensure([chTest.id]).then(function () {
        var entry = L.get(chTest.id);
        if (!entry) return;
        if (chSection === 'rw') return V.startSection(entry, 'rw', true);
        if (chSection === 'math') return V.startSection(entry, 'math', true);
        return V.startTest(entry, true);
      }).then(function () {
        if (btn && chooserEl.contains(btn)) { btn.disabled = false; btn.textContent = 'Start'; }
      });
    }
    render();
    root.onclick = function (ev) {
      var card = ev.target.closest('.rt-card[data-id]');
      if (card) { openChooser(card.getAttribute('data-id')); return; }
      if (ev.target.closest('[data-close]')) { closeChooser(); return; }
    };
    return { refresh: render };
  };
})(window);
