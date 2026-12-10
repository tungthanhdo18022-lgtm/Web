/*
 * topicmap.js v3.0.7 — v3.0.6 + (a) free exemption for the 103 staged Curated banks (user 2026-11-08),
 * (b) slow-load fix: groups loaded on demand (2026-11-08), (c) rename to Question Bank (user 2026-11-07).
 * Question Bank (renamed from "Topic Tests", user 2026-11-07): "Build your own set" — a question-bank drill builder.
 * Layout follows the user's "Build your own set" mockup (5 steps + YOUR DRILL
 * panel + QUICK PRESETS). The old "Topic sets" list is removed entirely.
 * Every number on this page is computed from the loaded tests (nothing
 * hard-coded): source totals, skill counts, difficulty counts and the
 * matching count all come from the pool below, so they grow automatically
 * when more tests are added to the library.
 * Question source: Real Tests or Curated Collections (CURATED_IDS / `source: curated`).
 * Difficulty: only questions that carry a `Difficulty:` line are rated;
 * unrated questions are always included, whatever difficulty is picked.
 * Premium (user 2026-11-07, tightened 2026-11-07): only 1,000 Easy questions
 * are free (RW 500 + Math 500, user-chosen split). Everything else — all
 * Medium/Hard and the remaining Easy — is Premium-only. Free users see them counted as locked ("N more
 * with Premium") and cannot drill them; Premium users (Premium.active())
 * get everything in the pool like any other question. The free 1,000 are
 * picked deterministically, spread across skills (round-robin by skill,
 * stable ref order), so the same questions are always free.
 * v3.0.7 exemption (user 2026-11-08): the 103 staged Curated Collections
 * banks (STAGED_FREE_IDS, from staged-v13/tests/manifest.js) are free for
 * everyone at every level and bypass the FREE_CAP pickFree selection
 * entirely. The FREE_CAP selection for all other banks is unchanged.
 * Dedupe (bank-wins rule, user 2026-10-30): two copies of the same task
 * collapse to one drill item even when their figure path or math formatting
 * differs (e.g. the Labrador question in bank-math-scatterplots and
 * september-2025): the dedupe key is the prompt with figure lines stripped
 * and math formatting normalised, plus the choices, plus the answer. The
 * winner is the bank copy (file bank-*) when one exists, else the copy with
 * the smallest stable ID (testId, module, question index) — never manifest
 * or load order. Skill/difficulty inheritance follows the winner-first
 * order below. A winner that lacks a figure or a real explanation backfills
 * that field from another copy (bank "Answer key only..." counts as missing).
 * "Skip questions I have answered" excludes questions answered in any
 * finished result saved in this browser (Store.results()).
 */
(function (global) {
  'use strict';
  var U = global.U, V = global.V, L = global.SATLibrary, Tax = global.Taxonomy, S = global.Store;
  var Views = global.Views = global.Views || {};
  var KEY = 'tunn.topic.state.v3';
  var CFG = (global.APP_CONFIG || {}).topic || {};
  var CURATED_IDS = CFG.curatedIds || [];
/* Free exemption (user 2026-11-08, v3.0.7): the 103 staged Curated
   Collections banks (staged-v13) are free for everyone — every level,
   bypassing the FREE_CAP pickFree selection entirely. Scope is exactly
   these bank ids (NOT `source: curated`, so existing live curated banks
   keep their lock/cap). Ids from staged-v13/tests/manifest.js (the 103
   `added: '2026-11-07'` bank entries); per-file E/M/H verified against
   the staged-v13 bank files: E 4,263 / M 4,434 / H 1,681 = 10,378Q. */
var STAGED_FREE_IDS = {
    'bank-american-study-areas-volumes': 1,
    'bank-american-study-boundaries': 1,
    'bank-american-study-central-ideas-and-details': 1,
    'bank-american-study-circles': 1,
    'bank-american-study-command-of-evidence': 1,
    'bank-american-study-cross-text-connections': 1,
    'bank-american-study-exponential-functions': 1,
    'bank-american-study-exponents-radicals': 1,
    'bank-american-study-expressions': 1,
    'bank-american-study-form-structure-and-sense': 1,
    'bank-american-study-functions-function-notation': 1,
    'bank-american-study-inferences': 1,
    'bank-american-study-linear-equations': 1,
    'bank-american-study-linear-functions': 1,
    'bank-american-study-linear-inequalities': 1,
    'bank-american-study-linear-system-of-equations': 1,
    'bank-american-study-lines-angles': 1,
    'bank-american-study-mean-median-mode-range': 1,
    'bank-american-study-percent-ratio-proportion': 1,
    'bank-american-study-polynomials': 1,
    'bank-american-study-probability': 1,
    'bank-american-study-quadratics': 1,
    'bank-american-study-research-organizing': 1,
    'bank-american-study-rhetorical-synthesis': 1,
    'bank-american-study-scatterplots': 1,
    'bank-american-study-text-structure-and-purpose': 1,
    'bank-american-study-transitions': 1,
    'bank-american-study-triangles': 1,
    'bank-american-study-trigonometry': 1,
    'bank-american-study-unit-conversion': 1,
    'bank-american-study-words-in-context': 1,
    'bank-math-curated-areas-volumes': 1,
    'bank-math-curated-circles': 1,
    'bank-math-curated-exponential-functions': 1,
    'bank-math-curated-exponents-radicals': 1,
    'bank-math-curated-expressions': 1,
    'bank-math-curated-functions-function-notation': 1,
    'bank-math-curated-linear-equations': 1,
    'bank-math-curated-linear-functions': 1,
    'bank-math-curated-linear-inequalities': 1,
    'bank-math-curated-linear-system-of-equations': 1,
    'bank-math-curated-lines-angles': 1,
    'bank-math-curated-mean-median-mode-range': 1,
    'bank-math-curated-percent-ratio-proportion': 1,
    'bank-math-curated-polynomials': 1,
    'bank-math-curated-probability': 1,
    'bank-math-curated-quadratics': 1,
    'bank-math-curated-research-organizing': 1,
    'bank-math-curated-scatterplots': 1,
    'bank-math-curated-triangles': 1,
    'bank-math-curated-trigonometry': 1,
    'bank-math-curated-unit-conversion': 1,
    'bank-math-mads-areas-volumes': 1,
    'bank-math-mads-circles': 1,
    'bank-math-mads-exponential-functions': 1,
    'bank-math-mads-exponents-radicals': 1,
    'bank-math-mads-expressions': 1,
    'bank-math-mads-functions-function-notation': 1,
    'bank-math-mads-linear-equations': 1,
    'bank-math-mads-linear-functions': 1,
    'bank-math-mads-linear-inequalities': 1,
    'bank-math-mads-linear-system-of-equations': 1,
    'bank-math-mads-lines-angles': 1,
    'bank-math-mads-mean-median-mode-range': 1,
    'bank-math-mads-percent-ratio-proportion': 1,
    'bank-math-mads-polynomials': 1,
    'bank-math-mads-probability': 1,
    'bank-math-mads-quadratics': 1,
    'bank-math-mads-research-organizing': 1,
    'bank-math-mads-scatterplots': 1,
    'bank-math-mads-triangles': 1,
    'bank-math-mads-trigonometry': 1,
    'bank-math-mads-unit-conversion': 1,
    'bank-rw-curated-boundaries': 1,
    'bank-rw-curated-central-ideas-and-details': 1,
    'bank-rw-curated-command-of-evidence': 1,
    'bank-rw-curated-cross-text-connections': 1,
    'bank-rw-curated-form-structure-and-sense': 1,
    'bank-rw-curated-inferences': 1,
    'bank-rw-curated-rhetorical-synthesis': 1,
    'bank-rw-curated-text-structure-and-purpose': 1,
    'bank-rw-curated-transitions': 1,
    'bank-rw-curated-words-in-context': 1,
    'bank-rw-mads-boundaries': 1,
    'bank-rw-mads-central-ideas-and-details': 1,
    'bank-rw-mads-command-of-evidence': 1,
    'bank-rw-mads-cross-text-connections': 1,
    'bank-rw-mads-form-structure-and-sense': 1,
    'bank-rw-mads-inferences': 1,
    'bank-rw-mads-rhetorical-synthesis': 1,
    'bank-rw-mads-text-structure-and-purpose': 1,
    'bank-rw-mads-transitions': 1,
    'bank-rw-mads-words-in-context': 1,
    'bank-rw-vachuyende-boundaries': 1,
    'bank-rw-vachuyende-central-ideas-and-details': 1,
    'bank-rw-vachuyende-command-of-evidence': 1,
    'bank-rw-vachuyende-cross-text-connections': 1,
    'bank-rw-vachuyende-form-structure-and-sense': 1,
    'bank-rw-vachuyende-inferences': 1,
    'bank-rw-vachuyende-rhetorical-synthesis': 1,
    'bank-rw-vachuyende-text-structure-and-purpose': 1,
    'bank-rw-vachuyende-transitions': 1,
    'bank-rw-vachuyende-words-in-context': 1,
  };
function isStagedFree(id) { return !!STAGED_FREE_IDS[id]; }
  /* Free tier (user 2026-11-07): only FREE_CAP Easy questions per subject are
     free (RW 500 + Math 500 = 1,000 total, user-chosen split).
     Everything else is Premium-only. */
  var FREE_CAP = { rw: 500, math: 500 };
  function hasPremium() { return !!(global.Premium && global.Premium.active && global.Premium.active()); }
  /* Pick `cap` items, spread across skills (round-robin, deterministic by
     stable ref order). items: [{skill, key}]. Returns a Set-like object of keys. */
  function pickFree(items, cap) {
    var by = {};
    items.forEach(function (x) { var k = x.skill || ''; (by[k] = by[k] || []).push(x); });
    Object.keys(by).forEach(function (k) { by[k].sort(function (a, b) { return a.key < b.key ? -1 : a.key > b.key ? 1 : 0; }); });
    var keys = Object.keys(by).sort();
    var picked = {}, n = 0;
    while (n < cap) {
      var progressed = false;
      keys.forEach(function (k) { if (n < cap && by[k].length) { picked[by[k].shift().key] = 1; n++; progressed = true; } });
      if (!progressed) break;
    }
    return picked;
  }
  function stableKey(t, m, q) { return t + '|' + m + '|' + q; }
  var LEVELS = ['Easy', 'Medium', 'Hard'];
  var LENGTHS = ['10', '25', '50', 'all'];
  var PER_Q = { rw: 32 / 27, math: 35 / 22 }; // minutes per question: ~71s RW, ~95s Math

  function isCurated(e) { return CURATED_IDS.indexOf(e.id) > -1 || e.card.source === 'curated'; }

  /* Normalised dedupe key: prompt without figure lines, with math
     formatting normalised ($ signs, U+2212 minus, whitespace), plus the
     choices in order, plus the answer. Numbers, words and punctuation
     are kept, so two questions that differ only by punctuation-sensitive
     content (RW Boundaries) or by different numbers never collapse,
     while the same task printed with a different figure file or $
     wrapping does. The answer is part of the key on purpose: two
     questions with an identical generic stem ("What is the value of
     f(0)?") but different graphs and different answers must NOT
     collapse, while the Labrador pair (same stem, same choices, same
     answer, only the plotted points differ slightly) does. */
  function dedupeKey(q) {
    var prompt = String(q.prompt || '').split('\n').filter(function (l) { return l.charAt(0) !== '!'; }).join('\n');
    prompt = prompt.replace(/\$/g, '').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
    var choices = (q.choices || []).map(function (c) { return String(c.text || '').replace(/\$/g, '').replace(/−/g, '-').replace(/\s+/g, ' ').trim(); }).join('|');
    var ans = Array.isArray(q.answer) ? q.answer.join(',') : (q.answer || '');
    return prompt + '||' + choices + '||' + ans;
  }

  /* All unlocked questions for a subject, de-duplicated by the
   * normalised key above (not the raw fingerprint, which includes the
   * figure path). Explicit Skill lines win over the structural
   * classifier, and a Difficulty carried by a later copy (e.g. a
   * question-bank file) is inherited by the item: when a duplicate
   * appears later with an explicit skill or a rating, its skill and
   * level replace the first copy's, while the first copy's reference
   * (and its figure and explanation) is kept. This is why a question
   * that also exists in a monthly test is drilled under its bank skill
   * and bank difficulty, not under whatever the classifier guessed
   * first or an empty rating. */
  function hasFig(prompt) { return String(prompt || '').split('\n').some(function (l) { return /^!\[.*\]\(.*\)/.test(l.trim()); }); }
  function explMiss(q) { return V.isPlaceholderExpl(q.explanation); }
  function refOfCopy(c) { return { t: c.t, m: c.mi, q: c.q, fp: c.fp, key: c.t + '|' + c.fp }; }
  function cmpStable(a, b) {
    if (a.t !== b.t) return a.t < b.t ? -1 : 1;
    if (a.mi !== b.mi) return a.mi - b.mi;
    return a.q - b.q;
  }
  function isBankFile(file) { return !!file && file.split('/').pop().indexOf('bank-') === 0; }
  /* Resolve one duplicate set to its drill item (bank-wins rule, user
     2026-10-30; mirrors tools/build-index.mjs). copies:
     [{t, mi, q, fp, skill, skillRaw, level, fig, explMiss, bank}]. */
  function resolveGroup(copies) {
    var bank = copies.filter(function (c) { return c.bank; });
    var pool = (bank.length ? bank : copies).slice().sort(cmpStable);
    var winner = pool[0];
    var rest = copies.filter(function (c) { return c !== winner; }).sort(cmpStable);
    var ordered = [winner].concat(rest);
    var skill = winner.skill, level = winner.level;
    for (var i = 1; i < ordered.length; i++) {
      var c = ordered[i];
      if (c.skillRaw && !winner.skillRaw) skill = c.skill;
      if (c.level && !level) level = c.level;
    }
    var figFrom = !winner.fig ? (rest.filter(function (c) { return c.fig; })[0] || null) : null;
    var explFrom = winner.explMiss ? (rest.filter(function (c) { return !c.explMiss; })[0] || null) : null;
    return { ref: refOfCopy(winner), skill: skill, level: level,
      backfill: (figFrom || explFrom) ? { f: figFrom ? refOfCopy(figFrom) : null, e: explFrom ? refOfCopy(explFrom) : null } : null };
  }

  /* Pool from the built index (groups already deduped at build time),
     plus unlocked Premium questions merged in with the same rule. */
  function poolFromIndex(subject, sources) {
    var idx = L.indexData();
    var merges = {}, locked = { real: 0, curated: 0 };
    /* Free Easy set: pick FREE_CAP[subject] Easy questions, spread across
       skills, from the whole subject pool (source-independent, so the same
       questions are always free). Only used when the user lacks Premium. */
    var freeSet = null;
    if (!hasPremium()) {
      var easyList = [];
      idx.groups.forEach(function (g) {
        var f = idx.files[g[0]];
        if (!f) return;
        if ((g[4] ? 'math' : 'rw') !== subject) return;
        if (subject === 'math' && CFG.mathPoolIds && CFG.mathPoolIds.indexOf(f.id) === -1) return;
        /* Staged-free banks are free outside the cap — keep them out of the
           pickFree candidate list, or they would crowd out the 500
           non-staged Easy questions that are free on live today (measured
           2026-11-08 on the rebuilt index: RW 500->47, Math 500->60
           without this guard). The cap then applies to non-staged
           questions exactly as before. */
        if (isStagedFree(f.id)) return;
        if ((idx.levels[g[6]] || '') === 'Easy') easyList.push({ skill: idx.skills[g[5]] || '', key: stableKey(f.id, g[1], g[2]) });
      });
      freeSet = pickFree(easyList, FREE_CAP[subject] || 0);
    }
    idx.groups.forEach(function (g) {
      var f = idx.files[g[0]];
      if (!f) return;
      if ((g[4] ? 'math' : 'rw') !== subject) return;
      var src = g[8] ? 'curated' : 'real';
      if (sources.indexOf(src) < 0) return;
      if (subject === 'math' && CFG.mathPoolIds && CFG.mathPoolIds.indexOf(f.id) === -1) return;
      var refStr = f.id + '|' + g[1] + '|' + g[2];
      var item = { ref: { t: f.id, m: g[1], q: g[2], fp: g[3], key: f.id + '|' + g[3] }, skill: idx.skills[g[5]] || '', level: idx.levels[g[6]] || '', backfill: idx.backfill[refStr] || null };
      /* Free tier: only Easy questions in the free set are free. Everything
         else (all Medium/Hard, unrated, excess Easy) is Premium-locked. */
      if (freeSet && !isStagedFree(f.id) && (item.level !== 'Easy' || !freeSet[stableKey(f.id, g[1], g[2])])) { locked[src] += 1; return; }
      merges[g[9]] = { item: item, copies: [{ t: f.id, mi: g[1], q: g[2], fp: g[3], skill: item.skill, skillRaw: !!g[7], level: item.level, fig: g[10], explMiss: !!g[11], bank: isBankFile(f.f) }] };
    });
    L.all().forEach(function (e) {
      var src = isCurated(e) ? 'curated' : 'real';
      if (e.locked) { if (e.card.subject === subject) locked[src] += e.card.count || 0; return; }
      if (!e.premium || !e.test) return; // free questions already in groups
      if (sources.indexOf(src) < 0) return;
      if (subject === 'math' && CFG.mathPoolIds && CFG.mathPoolIds.indexOf(e.id) === -1) return;
      e.test.modules.forEach(function (m, mi) {
        m.questions.forEach(function (q) {
          if (q.subject !== subject) return;
          var h = U.sha256hex(dedupeKey(q)).slice(0, 12);
          var copy = { t: e.id, mi: mi, q: q.q, fp: q.fp, skill: q.skill || Tax.skillOf(q, subject) || '', skillRaw: !!q.skillRaw, level: q.difficulty || '', fig: hasFig(q.prompt) ? 1 : 0, explMiss: explMiss(q) ? 1 : 0, bank: false };
          if (!merges[h]) merges[h] = { item: null, copies: [] };
          merges[h].copies.push(copy);
        });
      });
    });
    var out = Object.keys(merges).map(function (h) {
      var mg = merges[h];
      if (mg.copies.length === 1 && mg.item) return mg.item;
      var resolved = resolveGroup(mg.copies);
      if (mg.item) { mg.item.ref = resolved.ref; mg.item.skill = resolved.skill; mg.item.level = resolved.level; mg.item.backfill = resolved.backfill; return mg.item; }
      return resolved;
    });
    return { items: out, locked: locked };
  }

  /* Fallback pool from live questions (no index): same rule, grouped by
     full dedupeKey. Used only when the index is missing or stale. */
  function poolLive(subject, sources) {
    var byKey = {}, order = [], locked = { real: 0, curated: 0 }, entryById = {};
    L.all().forEach(function (e) { entryById[e.id] = e; });
    L.all().forEach(function (e) {
      var src = isCurated(e) ? 'curated' : 'real';
      if (e.locked) { if (e.card.subject === subject) locked[src] += e.card.count || 0; return; }
      if (!e.test) return;
      if (sources.indexOf(src) < 0) return;
      if (subject === 'math' && CFG.mathPoolIds && CFG.mathPoolIds.indexOf(e.id) === -1) return;
      e.test.modules.forEach(function (m, mi) {
        m.questions.forEach(function (q) {
          if (q.subject !== subject) return;
          var key = dedupeKey(q);
          if (!byKey[key]) { byKey[key] = []; order.push(key); }
          byKey[key].push({ t: e.id, mi: mi, q: q.q, fp: q.fp, skill: q.skill || Tax.skillOf(q, subject) || '', skillRaw: !!q.skillRaw, level: q.difficulty || '', fig: hasFig(q.prompt) ? 1 : 0, explMiss: explMiss(q) ? 1 : 0, bank: isBankFile(e.file) });
        });
      });
    });
    var items = [], easyCands = [];
    order.forEach(function (k) {
      var it = resolveGroup(byKey[k]);
      var w = entryById[it.ref.t];
      var srcW = w ? (isCurated(w) ? 'curated' : 'real') : 'real';
      if (hasPremium()) { items.push(it); return; }
      /* Staged-free Easy items are free outside the cap — send them straight
         to items instead of the pickFree candidate list (same crowding-out
         guard as poolFromIndex above). */
      if ((it.level || '') === 'Easy' && !isStagedFree(it.ref.t)) easyCands.push({ item: it, src: srcW, skill: it.skill || '', key: stableKey(it.ref.t, it.ref.m, it.ref.q) });
      else if (isStagedFree(it.ref.t)) items.push(it);
      else locked[srcW] += 1;
    });
    if (!hasPremium()) {
      var freeLive = pickFree(easyCands, FREE_CAP[subject] || 0);
      easyCands.forEach(function (c) {
        if (freeLive[c.key] || isStagedFree(c.item.ref.t)) items.push(c.item);
        else locked[c.src] += 1;
      });
    }
    return { items: items, locked: locked };
  }

  function pool(subject, sources) {
    return L.hasIndex() ? poolFromIndex(subject, sources) : poolLive(subject, sources);
  }

  /* Questions from one source only (for the source cards). */
  function poolOne(subject, src) { return pool(subject, [src]); }

  function seenKeys() {
    var seen = {};
    try {
      S.results().forEach(function (r) {
        (r.items || []).forEach(function (it) {
          if (it.answered && it.ref && it.ref.key) seen[it.ref.key] = 1;
        });
      });
    } catch (e) { /* results unavailable: skip filter is a no-op */ }
    return seen;
  }

  function load() {
    var s = U.lsGet(KEY, null) || {};
    var sources = Array.isArray(s.sources) && s.sources.length ? s.sources : (s.source === 'curated' ? ['curated'] : ['real']);
    return {
      subject: s.subject === 'math' ? 'math' : 'rw',
      sources: sources,
      skills: s.skills || {},
      levels: Array.isArray(s.levels) && s.levels.length ? s.levels : LEVELS.slice(),
      length: LENGTHS.indexOf(s.length) > -1 ? s.length : '25',
      timed: s.timed !== false,
      skip: !!s.skip
    };
  }

  Views.topic = function (root, params) {
    var st = load();
    if (params && params.chapter) {
      const domain = Tax.RW.find(d => d.domain === params.chapter);
      if (domain) { st.subject='rw'; st.skills.rw=Object.fromEntries(domain.skills.map(k=>[k,''])); }
    }
    const openDomains = new Set();
    function save() { U.lsSet(KEY, st); }

    function baseItems() {
      var p = pool(st.subject, st.sources);
      var items = p.items;
      if (st.skip) {
        var seen = seenKeys();
        items = items.filter(function (x) { return !seen[x.ref.key]; });
      }
      return { items: items, locked: p.locked };
    }

    function render() {
      var base = baseItems();
      var items = base.items;
      var tax = st.subject === 'rw' ? Tax.RW : Tax.MATH;
      var sel = st.skills[st.subject] = st.skills[st.subject] || {};

      /* Skill counts: source + subject (+ skip filter), before skill/difficulty. */
      var skillCounts = {};
      items.forEach(function (x) { if (x.skill) skillCounts[x.skill] = (skillCounts[x.skill] || 0) + 1; });
      var unclassified = items.filter(function (x) { return !x.skill; }).length;

      /* After skill selection, before difficulty: difficulty counts. */
      var skillPicked = Object.keys(sel).length > 0;
      var afterSkill = skillPicked ? items.filter(function (x) { return x.skill in sel; }) : items;
      var diffCounts = { Easy: 0, Medium: 0, Hard: 0, unrated: 0 };
      afterSkill.forEach(function (x) {
        if (x.level && diffCounts.hasOwnProperty(x.level)) diffCounts[x.level] += 1; else diffCounts.unrated += 1;
      });

      /* Matching: skill + difficulty (unrated always included). */
      var matching = afterSkill.filter(function (x) { return !x.level || st.levels.indexOf(x.level) > -1; });
      var totalPool = items.length;
      var n = st.length === 'all' ? matching.length : Math.min(parseInt(st.length, 10), matching.length);
      var perQ = PER_Q[st.subject];
      var minutes = Math.round(n * perQ);
      var subjLabel = st.subject === 'rw' ? 'Reading & Writing' : 'Math';
      var skillsLabel;
      if (!skillPicked) skillsLabel = 'All skills in ' + subjLabel;
      else if (Object.keys(sel).length === 1) skillsLabel = Object.keys(sel)[0];
      else skillsLabel = Object.keys(sel).length + ' skills in ' + subjLabel;
      var sourceLabel = st.sources.length === 2 ? 'Real Tests + Curated Collections' : (st.sources[0] === 'curated' ? 'Curated Collections' : 'Real Tests');
      var diffLabel = st.levels.length === 3 ? 'Mixed' : st.levels.join(' + ');
      var barPct = totalPool ? Math.round(matching.length / totalPool * 100) : 0;
      var lockedTotal = (base.locked.real || 0) + (base.locked.curated || 0);

      /* Source card totals (unlocked only, per source). */
      var realTotal = poolOne(st.subject, 'real').items.length;
      var curatedTotal = poolOne(st.subject, 'curated').items.length;

      function sourceCard(src, icon, title, badge, desc) {
        var on = st.sources.indexOf(src) > -1;
        var total = src === 'real' ? realTotal : curatedTotal;
        var locked = base.locked[src] || 0;
        return '<button type="button" class="qb-source' + (on ? ' is-on' : '') + '" data-source="' + src + '" aria-pressed="' + on + '">' +
          '<span class="qb-source-top"><span class="qb-source-icon' + (src === 'real' ? ' is-real' : '') + '">' + icon + '</span>' +
          '<span class="qb-check' + (on ? ' is-on' : '') + '">' + (on ? '✓' : '') + '</span></span>' +
          '<b>' + title + (badge ? ' <span class="qb-official">' + badge + '</span>' : '') + '</b>' +
          '<span class="qb-source-desc">' + desc + '</span>' +
          '<span class="qb-source-count">' + total + ' questions' + (locked ? ' · ' + locked + ' more with Premium' : '') + '</span></button>';
      }

      var domains = tax.map(function (d, index) {
        var skills = d.skills.map(function (k) {
          var c = skillCounts[k] || 0, on = k in sel;
          return '<button type="button" class="qb-skill' + (on ? ' is-on' : '') + '" data-skill="' + U.esc(k) + '"' + (c ? '' : ' disabled') + ' aria-pressed="' + on + '">' +
            '<span class="qb-box' + (on ? ' is-on' : '') + '">' + (on ? '✓' : '') + '</span>' + U.esc(k) + ' <span class="qb-skill-count">' + c + '</span></button>';
        }).join('');
        var groupOn = d.skills.every(function (k) { return (k in sel) || !skillCounts[k]; }) && d.skills.some(function (k) { return k in sel; });
        const key=st.subject+'|'+d.domain;
        if (!openDomains.has(st.subject)) { openDomains.add(st.subject); openDomains.add(key); }
        return '<details class="qb-domain" data-domain-key="' + U.esc(key) + '"' + (openDomains.has(key) ? ' open' : '') + '><summary>' + U.esc(d.domain) + '</summary><div class="qb-domain-head">' +
          '<button type="button" class="link-btn" data-all-domain="' + U.esc(d.domain) + '">' + (groupOn ? 'Clear group' : 'Select group') + '</button></div>' +
          '<div class="qb-skills">' + skills + '</div></details>';
      }).join('');

      var diffCards = LEVELS.map(function (lv) {
        var on = st.levels.indexOf(lv) > -1;
        var bars = lv === 'Easy' ? [1, 0, 0] : lv === 'Medium' ? [1, 1, 0] : [1, 1, 1];
        var sub = lv === 'Easy' ? 'Warm-up and basics' : lv === 'Medium' ? 'Test-day level' : 'Top-score challenge';
        return '<button type="button" class="qb-diff' + (on ? ' is-on' : '') + '" data-level="' + lv + '" aria-pressed="' + on + '">' +
          '<span class="qb-diff-top"><span class="qb-bars">' + bars.map(function (b) { return '<i class="' + (b ? 'is-on' : '') + '"></i>'; }).join('') + '</span>' +
          '<span class="qb-check' + (on ? ' is-on' : '') + '">' + (on ? '✓' : '') + '</span></span>' +
          '<b>' + lv + '</b><span class="qb-source-desc">' + sub + '</span>' +
          '<span class="qb-source-count">' + diffCounts[lv] + ' questions</span></button>';
      }).join('');

      var lengthPills = LENGTHS.map(function (ln) {
        return '<button type="button" class="qb-length' + (st.length === ln ? ' is-on' : '') + '" data-length="' + ln + '">' + (ln === 'all' ? 'All matching' : ln) + '</button>';
      }).join('');

      root.innerHTML = '<div class="studio"><h1>Question Bank</h1></div><div class="qb studio-bank"><div class="qb-main">' +
        '<section class="qb-card"><div class="qb-step"><span class="qb-step-num">1</span><h2>Question source <span class="qb-step-sub">· pick one or more</span></h2></div>' +
        '<div class="qb-source-grid">' +
        sourceCard('real', '◈', 'Real Tests', 'OFFICIAL', 'Questions from released, past SAT administrations.') +
        sourceCard('curated', '▤', 'Curated Collections', '', 'Questions from trusted outside sources.') +
        '</div></section>' +

        '<section class="qb-card"><div class="qb-step"><span class="qb-step-num">2</span><h2>Section</h2></div>' +
        '<div class="seg qb-seg" role="group"><button type="button" data-subject="rw" class="' + (st.subject === 'rw' ? 'is-active' : '') + '">Reading &amp; Writing</button><button type="button" data-subject="math" class="' + (st.subject === 'math' ? 'is-active' : '') + '">Math</button></div></section>' +

        '<section class="qb-card"><div class="qb-step"><span class="qb-step-num">3</span><h2>Skills <span class="qb-step-sub">· none picked means all</span></h2>' +
        (skillPicked ? '<button type="button" class="link-btn" data-clear-skills>Clear all</button>' : '') + '</div>' +
        domains +
        (unclassified ? '<p class="small muted" style="margin:8px 0 0">' + unclassified + ' question' + (unclassified === 1 ? ' has' : 's have') + ' no skill label yet and are left out.</p>' : '') + '</section>' +

        '</div>' +

        '<aside class="qb-side">' +
        '<section class="qb-drill"><div class="qb-drill-eyebrow">✦ Your drill</div>' +
        '<div class="qb-drill-num">' + n + ' <span>questions</span></div>' +
        '<p class="qb-drill-meta">' + U.esc(skillsLabel) + '<br>From ' + U.esc(sourceLabel) + '</p>' +
        '<section class="qb-card"><div class="qb-step"><span class="qb-step-num">4</span><h2>Difficulty <span class="qb-step-sub">· pick one or more</span></h2></div>' +
        '<div class="qb-diff-grid">' + diffCards + '</div>' +
        (diffCounts.unrated ? '<p class="small muted" style="margin:10px 0 0">' + diffCounts.unrated + ' matching question' + (diffCounts.unrated === 1 ? ' has' : 's have') + ' no difficulty rating yet and are always included.</p>' : '') + '</section>' +

        '<section class="qb-card"><div class="qb-step"><span class="qb-step-num">5</span><h2>Length and rules</h2></div>' +
        '<div class="qb-length-label">Number of questions</div><div class="qb-lengths">' + lengthPills + '</div>' +
        '<div class="qb-rules">' +
        '<label class="qb-rule"><span><b>Countdown timer</b><span class="qb-rule-desc">About ' + Math.round(perQ * 60) + ' seconds per question, the real SAT pace</span></span><span class="switch"><input type="checkbox" data-timed' + (st.timed ? ' checked' : '') + '></span></label>' +
        '<label class="qb-rule"><span><b>Skip questions I have answered</b><span class="qb-rule-desc">Only questions you have not seen yet</span></span><span class="switch"><input type="checkbox" data-skip' + (st.skip ? ' checked' : '') + '></span></label>' +
        '</div></section>' +
        '<div class="qb-drill-stats"><div><span>Time</span><b>' + minutes + ' min</b></div><div><span>Difficulty</span><b>' + U.esc(diffLabel) + '</b></div></div>' +
        '<div class="qb-match"><span>Matching questions</span><b>' + matching.length + '</b></div>' +
        '<div class="qb-bar"><i style="width:' + barPct + '%"></i></div>' +
        '<p class="qb-match-note">' + (matching.length >= n && n > 0 ? 'Plenty of questions to draw from.' : (matching.length ? 'Only ' + matching.length + ' matching question' + (matching.length === 1 ? '' : 's') + ' — the drill will use all of them.' : 'No questions match these choices yet.')) + '</p>' +
        (lockedTotal ? '<p class="qb-match-note">' + lockedTotal + ' more questions are locked with Premium.</p>' : '') +
        '<button type="button" class="qb-start" data-start' + (n ? '' : ' disabled') + '>Start drill · ' + n + ' questions →</button>' +
        '<button type="button" class="qb-reset" data-reset>Reset everything</button></section>' +
        '</aside></div>';
      root.querySelectorAll('[data-domain-key]').forEach(el => {
        el.ontoggle = () => { if(el.open) openDomains.add(el.dataset.domainKey); else openDomains.delete(el.dataset.domainKey); };
      });
    }

    function start() {
      var base = baseItems();
      var sel = st.skills[st.subject] || {};
      var afterSkill = Object.keys(sel).length ? base.items.filter(function (x) { return x.skill in sel; }) : base.items;
      var items = afterSkill.filter(function (x) { return !x.level || st.levels.indexOf(x.level) > -1; });
      if (!items.length) return;
      var n = st.length === 'all' ? items.length : Math.min(parseInt(st.length, 10), items.length);
      var by = {};
      U.shuffle(items).forEach(function (x) { var k = x.skill; (by[k] = by[k] || []).push(x); });
      var keys = Object.keys(by), pick = [];
      while (pick.length < n) {
        var progressed = false;
        keys.forEach(function (k) { if (pick.length < n && by[k].length) { pick.push(by[k].shift()); progressed = true; } });
        if (!progressed) break;
      }
      var skills = Object.keys(sel);
      var title = (skills.length === 1 ? skills[0] : (st.subject === 'rw' ? 'Reading and Writing' : 'Math')) + ' drill · ' + n + ' Q';
      var refs = pick.map(function (x) { return x.ref; });
      var bf = {};
      pick.forEach(function (x) { if (x.backfill) bf[x.ref.key] = x.backfill; });
      var ids = {};
      refs.forEach(function (r) { ids[r.t] = 1; });
      Object.keys(bf).forEach(function (k) {
        if (bf[k].f) ids[bf[k].f.t] = 1;
        if (bf[k].e) ids[bf[k].e.t] = 1;
      });
      var btn = root.querySelector('[data-start]');
      if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
      L.ensure(Object.keys(ids)).then(function () {
        V.startCustom('drill', title, refs, st.timed, null, Object.keys(bf).length ? bf : null).then(function (started) {
          /* The drill never started (save failed, or sign-in cancelled):
             give the button back instead of leaving it stuck on
             "Loading…". On success the page navigates away. */
          if (!started && btn) { btn.disabled = false; btn.textContent = 'Start drill · ' + n + ' questions →'; }
        });
      });
    }

    function applyPreset(id) {
      if (id === 'warmup') { st.skills[st.subject] = {}; st.length = '10'; st.levels = LEVELS.slice(); }
      else if (id === 'weakspot') { st.skills[st.subject] = {}; st.length = '25'; st.levels = ['Medium', 'Hard']; }
      else if (id === 'punct') { st.subject = 'rw'; st.skills.rw = { Boundaries: '' }; st.length = '50'; st.levels = LEVELS.slice(); }
      save(); render();
    }

    /* Slow-load fix (2026-11-08, staged): the drill `groups` payload lives in
       tests/groups.js and is NOT in the boot index any more. This view is its
       only reader, so the first mount loads groups on demand; later renders
       (refresh) find them already present. When there is no index at all,
       poolLive() is used instead and needs no groups. If groups.js fails,
       show an error instead of the old "Something went wrong" crash
       (poolFromIndex would throw on undefined groups). */
    if (L.hasIndex() && !(L.indexData() && L.indexData().groups) && typeof L.loadGroups === 'function') {
      root.innerHTML = '<div class="page"><div class="empty"><p>Loading question bank…</p></div></div>';
      L.loadGroups().then(function () { render(); }, function () {
        root.innerHTML = '<div class="page"><div class="empty"><p>The question bank could not be loaded. Please check your connection and try again.</p><a class="btn btn-ghost" href="#/">Back to tests</a></div></div>';
      });
    } else render();
    root.onclick = function (e) {
      var t;
      if ((t = e.target.closest('[data-subject]'))) { st.subject = t.getAttribute('data-subject'); save(); render(); return; }
      if ((t = e.target.closest('[data-source]'))) {
        var src = t.getAttribute('data-source'), i = st.sources.indexOf(src);
        if (i > -1) { if (st.sources.length > 1) st.sources.splice(i, 1); } else st.sources.push(src);
        save(); render(); return;
      }
      if ((t = e.target.closest('[data-level]'))) {
        var lv = t.getAttribute('data-level'), j = st.levels.indexOf(lv);
        if (j > -1) { if (st.levels.length > 1) st.levels.splice(j, 1); } else st.levels.push(lv);
        save(); render(); return;
      }
      if ((t = e.target.closest('[data-skill]'))) {
        var sel = st.skills[st.subject] = st.skills[st.subject] || {}, k = t.getAttribute('data-skill');
        if (k in sel) delete sel[k]; else sel[k] = '';
        save(); render(); return;
      }
      if ((t = e.target.closest('[data-all-domain]'))) {
        var d = t.getAttribute('data-all-domain');
        var tax = (st.subject === 'rw' ? Tax.RW : Tax.MATH).filter(function (x) { return x.domain === d; })[0];
        var s2 = st.skills[st.subject] = st.skills[st.subject] || {};
        var allOn = tax.skills.some(function (k2) { return k2 in s2; });
        tax.skills.forEach(function (k2) { if (allOn) delete s2[k2]; else if (!(k2 in s2)) s2[k2] = ''; });
        save(); render(); return;
      }
      if ((t = e.target.closest('[data-length]'))) { st.length = t.getAttribute('data-length'); save(); render(); return; }
      if ((t = e.target.closest('[data-preset]'))) { applyPreset(t.getAttribute('data-preset')); return; }
      if ((t = e.target.closest('[data-clear-skills]'))) { st.skills[st.subject] = {}; save(); render(); return; }
      if (e.target.closest('[data-reset]')) {
        st.subject = 'rw'; st.sources = ['real']; st.skills = {}; st.levels = LEVELS.slice(); st.length = '25'; st.timed = true; st.skip = false;
        save(); render(); return;
      }
      if (e.target.closest('[data-start]')) start();
    };
    root.onchange = function (e) {
      var t = e.target;
      if (t.matches('[data-timed]')) { st.timed = t.checked; save(); render(); return; }
      if (t.matches('[data-skip]')) { st.skip = t.checked; save(); render(); }
    };
    return { refresh: render };
  };
})(window);
