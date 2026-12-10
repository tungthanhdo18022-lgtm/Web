/*
 * Test library + browser storage. Globals: SATLibrary, Store
 *
 * tests/manifest.js calls SATLibrary.manifest([{file, v, added}]).
 * Each free test file calls SATLibrary.register({id, source: String.raw`...`})
 * (or register({id, ...jsonObject})). Each Premium file calls
 * SATLibrary.registerEncrypted({...}) with public card data + ciphertext.
 *
 * Lazy loading (Step 2): boot loads only the manifest + tests/index.js
 * (built by tools/build-index.mjs). If the index's file list matches the
 * manifest exactly (same files, same v), entries are created from index
 * cards immediately and load() resolves — the page renders from cards.
 * Test files load ONLY on demand via SATLibrary.ensure(ids) (exam open,
 * drill start, results review, intro Start, Full test, Premium unlock),
 * plus prefetch (intro render, card hover/focus). No background loading:
 * a visit that never opens a test downloads nothing but the index. If the
 * index is missing or stale, load() falls back to the old behaviour
 * (parallel load of every manifest file).
 *
 * Slow-load fix (2026-11-08, staged): the drill `groups` payload (10,552
 * compact question refs, ~538KB — 89% of index.js) lives in tests/groups.js
 * and is NOT part of the boot index any more. Only the Topic Tests view
 * (topicmap.js) reads groups, so it loads them on demand via
 * SATLibrary.loadGroups(). Boot index is ~65KB instead of ~603KB.
 * Backwards compatible: if a deployed index.js still carries `groups`
 * inline (old build), loadGroups() resolves immediately from it and never
 * fetches groups.js.
 */
(function (global) {
  'use strict';
  var U = global.U;

  var manifestList = null;
  var entries = {};      // id -> entry
  var order = [];
  var loading = null;
  var currentFile = null;
  var indexData = null;  // data from tests/index.js, or null
  var groupsLoading = null; // in-flight tests/groups.js load (dedupe)
  var filePromises = {}; // file -> in-flight load promise (dedupe)

  function fileOfScript() {
    var s = document.currentScript;
    if (!s) return currentFile;
    var src = s.getAttribute('src') || '';
    return src.replace(/^.*?tests\//, '').replace(/\?.*$/, '');
  }

  function manifestEntry(file) {
    return (manifestList || []).filter(function (m) { return m.file === file; })[0] || {};
  }

  function addEntry(e) {
    if (!entries[e.id]) order.push(e.id);
    entries[e.id] = e;
  }

  var SATLibrary = {
    manifest: function (list) { manifestList = (list || []).filter(function (x) { return x && x.file; }); },

    register: function (def) {
      if (!def) return;
      var file = fileOfScript();
      var m = manifestEntry(file);
      var id = def.id || String(file || '').replace(/^premium\//, '').replace(/\.js$/, '');
      var test;
      try {
        test = typeof def.source === 'string' ? global.Parser.parseText(def.source, { id: id }) : global.Parser.normalizeObject(def, { id: id });
      } catch (err) {
        console.error('[tunn.sat] could not parse ' + id, err);
        return;
      }
      test.id = id;
      addEntry({ id: id, file: file, v: m.v || '1', added: m.added || def.added || '', locked: false, premium: test.premium, test: test, card: cardOf(test), source: def.source || null });
    },

    registerEncrypted: function (def) {
      if (!def || !def.id) return;
      var file = fileOfScript();
      var m = manifestEntry(file);
      var meta = def.meta || {};
      var card = {
        id: def.id, title: meta.title || def.id, section: meta.section || 'practice', subject: meta.subject || 'math',
        category: meta.category || '', description: meta.description || '', date: meta.date || '',
        count: meta.count || 0, mcq: meta.mcq || 0, spr: meta.spr || 0, minutes: meta.minutes || 0,
        modules: meta.modules || [], mainDomain: meta.mainDomain || '', difficulty: meta.difficulty || '', source: meta.source || 'real', premium: true
      };
      addEntry({ id: def.id, file: file, v: m.v || '1', added: m.added || '', locked: true, premium: true, test: null, card: card, enc: def });
    },

    /* Older production format: SATLibrary.registerPremium({v, id, title, category,
       section, date, questionCount, mcqCount, sprCount, totalTime, moduleCount,
       kid, key, iv, data}). Shown as a locked Premium card (Advanced Tests when
       section is "advanced", Practice Tests otherwise). The stub is kept verbatim
       in `stub` for the real Premium unlock flow; it is NOT passed to premium.js
       as a registerEncrypted def, because its AES payload is JSON (no AAD) and
       old-format decryption would fail. */
    registerPremium: function (stub) {
      if (!stub || !stub.id || !stub.key || !stub.iv || !stub.data) return;
      var file = fileOfScript();
      var m = manifestEntry(file);
      var section = stub.section === 'advanced' ? 'advanced' : 'practice';
      var card = {
        id: stub.id, title: stub.title || stub.id, section: section, subject: 'math',
        category: stub.category || '', description: stub.description || '', date: stub.date || '',
        count: stub.questionCount || 0, mcq: stub.mcqCount || 0, spr: stub.sprCount || 0, minutes: stub.totalTime || 0,
        modules: [], mainDomain: '', difficulty: '', source: 'real', premium: true
      };
      addEntry({ id: stub.id, file: file, v: m.v || '1', added: m.added || '', locked: true, premium: true, test: null, card: card, stub: stub });
    },

    /* Index payload (tests/index.js calls this). Entries are created from
       it by load() only after the manifest is known and the file list
       matches; a stale index is ignored and load() falls back. */
    index: function (data) { indexData = data || null; },
    indexData: function () { return indexData; },
    hasIndex: function () { return !!indexData && indexMatchesManifest(); },

    /* Drill groups payload (tests/groups.js calls this). Split out of the
       boot index 2026-11-08: only the Topic Tests view reads groups, so
       they load on demand via loadGroups() below instead of on every boot. */
    groups: function (g) { if (indexData) indexData.groups = g || null; },
    groupsReady: function () { return !!(indexData && Array.isArray(indexData.groups)); },
    /* Load tests/groups.js (same ?v= fingerprint as index.js, so it can
       never go stale relative to the manifest). Resolves to the groups
       array. No-op when groups are already present (old fat index.js).
       Rejects when the manifest is not loaded yet or groups.js fails. */
    loadGroups: function () {
      if (indexData && Array.isArray(indexData.groups)) return Promise.resolve(indexData.groups);
      if (groupsLoading) return groupsLoading;
      if (!manifestList) return Promise.reject(new Error('manifest not loaded yet'));
      var fp = (manifestList || []).map(function (m) { return m.file + '=' + (m.v || '1'); }).join(',');
      groupsLoading = loadScript('tests/groups.js?v=' + U.hash(fp)).then(function () {
        if (indexData && Array.isArray(indexData.groups)) return indexData.groups;
        groupsLoading = null;
        throw new Error('tests/groups.js did not deliver groups');
      }).catch(function (e) { groupsLoading = null; throw e; });
      return groupsLoading;
    },

    /* Load one test file (deduped with in-flight loads, incl. background). */
    loadFile: loadFile,

    /* Load the given test ids' files on demand. Locked Premium entries are
       skipped: their card suffices for lock walls, and unlock loads them. */
    ensure: function (ids) {
      var todo = [];
      (ids || []).forEach(function (id) {
        var e = entries[id];
        if (!e || e.test || e.locked || !e.file) return;
        todo.push(loadFile(e.file));
      });
      return Promise.all(todo);
    },
    /* Load manifest + index; render from cards. Test files load on demand
       via ensure() (and prefetch). Falls back to the old parallel full
       load when the index is missing or stale. */
    load: function () {
      if (loading) return loading;
      var ver = (global.APP_CONFIG || {}).version || '0';
      /* NOTE (2026-11-08): the &t= minute cache-buster below is kept
         deliberately. An hourly buster would save one round trip per visit,
         but a manifest cached from before a deploy would then mismatch the
         fresh index.js and trigger fallbackLoad() (parallel load of every
         manifest file, ~13s) for unlucky visitors — the exact symptom being
         fixed. One small uncached fetch is cheaper than that risk. */
      loading = loadScript('tests/manifest.js?v=' + ver + '&t=' + Math.floor(Date.now() / 60000)).then(function () {
        var fp = (manifestList || []).map(function (m) { return m.file + '=' + (m.v || '1'); }).join(',');
        return loadScript('tests/index.js?v=' + U.hash(fp)).then(function () {
          if (indexMatchesManifest()) {
            entriesFromIndex();
            return SATLibrary.all();
          }
          console.warn('[tunn.sat] index stale or mismatched, falling back to full load');
          return fallbackLoad();
        }).catch(function () { return fallbackLoad(); });
      }).catch(function (e) {
        console.error('[tunn.sat] manifest failed to load', e);
        SATLibrary.loadError = 'The test list could not be loaded. Check tests/manifest.js.';
      }).then(function () { return SATLibrary.all(); });
      return loading;
    },

    all: function () { return order.map(function (id) { return entries[id]; }).filter(Boolean); },
    get: function (id) { return entries[id] || null; },
    /* Called by premium.js after decrypting a locked test. */
    unlock: function (id, source) {
      var e = entries[id];
      if (!e) return null;
      var test = global.Parser.parseText(source, { id: id });
      test.id = id; test.premium = true;
      e.test = test; e.locked = false; e.card = cardOf(test); e.card.premium = true;
      /* Display title/category come from the index card, not the decrypted
         file's front-matter: the front-matter can carry an outdated title
         (e.g. "Data Analysis A/B", renamed "Problem Solving A/B" in the
         index). NOTE: by the time unlock() runs, registerEncrypted() has
         already replaced e.card with the file's meta card, so the index
         card must be read from the index payload itself, not from e.card.
         Without an index (fallback load) the test's own title stands. */
      var indexCard = indexData && indexData.cards ? indexData.cards[id] : null;
      if (indexCard) {
        if (indexCard.title) e.card.title = indexCard.title;
        if (indexCard.category) e.card.category = indexCard.category;
      }
      return e;
    },
    /* Called on sign-out / license loss: hide decrypted Premium content again. */
    relock: function () {
      order.forEach(function (id) {
        var e = entries[id];
        if (e && e.enc && !e.locked) { e.locked = true; e.test = null; }
      });
    },
    /* For the admin builder preview / tests. */
    _reset: function () { manifestList = null; entries = {}; order = []; loading = null; indexData = null; filePromises = {}; },
    _setFile: function (f) { currentFile = f; }
  };

  /* ---- Lazy loading helpers ------------------------------------------------- */

  function indexMatchesManifest() {
    if (!indexData || !Array.isArray(indexData.files)) return false;
    var list = manifestList || [];
    if (indexData.files.length !== list.length) return false;
    for (var i = 0; i < list.length; i++) {
      var a = indexData.files[i], b = list[i];
      if (!a || a.f !== b.file || String(a.v) !== String(b.v || '1')) return false;
    }
    return true;
  }

  /* Entries from index cards, in manifest order. Premium entries start
     locked with no enc (their file loads on unlock); free entries start
     with test=null until the background loader or ensure() loads them. */
  function entriesFromIndex() {
    (manifestList || []).forEach(function (m, i) {
      var f = indexData.files[i];
      var c = indexData.cards[f.id];
      if (!c) return;
      addEntry({ id: f.id, file: m.file, v: m.v || '1', added: m.added || '', locked: !!c.premium, premium: !!c.premium, test: null, card: c, source: null });
    });
  }

  function loadFile(file) {
    if (filePromises[file]) return filePromises[file];
    var m = manifestEntry(file);
    var p = loadScript('tests/' + file + '?v=' + encodeURIComponent(m.v || '1')).catch(function (e) {
      console.warn('[tunn.sat] failed to load tests/' + file, e);
    });
    filePromises[file] = p;
    return p;
  }

  /* Old behaviour: parallel load of every manifest file (incl. Premium). */
  function fallbackLoad() {
    var list = manifestList || [];
    return Promise.all(list.map(function (m) { return loadFile(m.file); }));
  }

  function cardOf(test) {
    return {
      id: test.id, title: test.title, section: test.section, subject: test.subject, category: test.category,
      description: test.description, date: test.date, count: test.count, mcq: test.mcq, spr: test.spr,
      minutes: test.minutes, modules: test.modules.map(function (m) { return { title: m.title, minutes: m.minutes, count: m.questions.length }; }),
      mainDomain: test.mainDomain, difficulty: test.difficulty, source: test.source, premium: test.premium
    };
  }
  SATLibrary.cardOf = cardOf;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }
  SATLibrary.loadScript = loadScript;

  /* ---- Attempts & results (this browser; sync.js mirrors them to the signed-in account) ---- */
  var A = 'tunn.att.', R = 'tunn.res.';
  /*
   * Write with one quota-recovery pass (attempt-save fix, 2026-11-10).
   * localStorage keeps every attempt + result forever, so a big drill can be
   * the first write that no longer fits — and U.lsSet only returns false.
   * When the write fails, drop only data that costs the user nothing:
   * submitted attempts (their result already lives in tunn.res.*) and
   * untouched attempts (zero answers), oldest first, retrying after each
   * delete so only as much as needed is freed. Touched attempts (work in
   * progress) and results (finished history, possibly unsynced) are never
   * evicted here: losing them to save a new attempt would be worse than
   * a clear error. When storage is blocked entirely the deletes are
   * no-ops and the write still fails, so the caller can say so honestly.
   */
  function putWithRecovery(key, value, exceptId) {
    if (U.lsSet(key, value)) return true;
    var stale = Store.attempts().filter(function (a) {
      return a.id !== exceptId && (a.status === 'submitted' || !a.touched);
    }).sort(function (a, b) { return (a.updatedAt || 0) - (b.updatedAt || 0); });
    for (var i = 0; i < stale.length; i++) {
      Store.deleteAttempt(stale[i].id);
      if (U.lsSet(key, value)) return true;
    }
    return false;
  }
  var Store = {
    attempt: function (id) { return U.lsGet(A + id, null); },
    attempts: function () {
      return U.lsKeys(A).map(function (k) { return U.lsGet(k, null); }).filter(Boolean)
        .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
    },
    activeFor: function (testId) {
      return Store.attempts().filter(function (a) { return a.status === 'active' && a.testId === testId && a.kind === 'test'; })[0] || null;
    },
    /*
     * Save an attempt. Refuses (returns false) when another tab already
     * submitted or deleted it, so a stale tab can never overwrite a result.
     * A failed write (quota / blocked storage) first frees space from
     * worthless attempts and retries (see putWithRecovery); a failure
     * returned here means the attempt really is not saved, and callers
     * must not navigate to it.
     */
    saveAttempt: function (att, opts) {
      var cur = U.lsGet(A + att.id, null);
      if (!(opts && opts.create)) {
        if (!cur) return false;
        if (cur.status === 'submitted') return false;
      }
      att.updatedAt = Date.now();
      var saved = putWithRecovery(A + att.id, att, att.id);
      if (saved && global.Sync) global.Sync.attemptSaved(att);   // cross-device sync (sync.js)
      return saved;
    },
    deleteAttempt: function (id) { U.lsDel(A + id); if (global.Sync) global.Sync.attemptDeleted(id); },
    result: function (id) { return U.lsGet(R + id, null); },
    results: function () {
      return U.lsKeys(R).map(function (k) { return U.lsGet(k, null); }).filter(Boolean)
        .sort(function (a, b) { return (b.finishedAt || 0) - (a.finishedAt || 0); });
    },
    saveResult: function (res) {
      var saved = putWithRecovery(R + res.id, res, res.id);
      if (saved && global.Sync) global.Sync.resultSaved(res);
      return saved;
    },
    deleteResult: function (id) { U.lsDel(R + id); if (global.Sync) global.Sync.resultDeleted(id); },
    bestFor: function (testId) {
      var best = null;
      Store.results().forEach(function (r) {
        if (r.testId !== testId || r.kind !== 'test') return;
        if (!best || r.correct > best.correct) best = r;
      });
      return best;
    },
    /* Completed = every question answered. Source for Tests done / average / best / weak areas. */
    completed: function () {
      return Store.results().filter(function (r) { return r.kind === 'test' && r.answered === r.total && r.total > 0; });
    }
  };

  global.SATLibrary = SATLibrary;
  global.Store = Store;
})(window);
