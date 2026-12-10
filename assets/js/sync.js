/*
 * Cross-device sync of practice progress. Global: Sync
 *
 * What is synced (everything Store keeps in localStorage):
 *   - tests in progress  (tunn.att.<id>)  -> pick up on another device exactly where you stopped
 *   - finished results   (tunn.res.<id>)  -> My Results, review, streak, weak areas on every device
 *
 * How (Firebase Firestore, no extra setup: the existing rules already allow
 * users/{uid}/attempts/{docId} for the signed-in owner):
 *   users/{uid}/attempts/s_<id> = { state: 'active'|'result'|'deleted', rev, dev, upd, ts, json }
 *   - ONE document per attempt id: finishing a test turns the 'active' document into a 'result'
 *     one, so a finished test can never come back as "in progress" on another device.
 *   - `json` is a string (Firestore forbids nested arrays, which highlight ranges use).
 *   - `rev` is bumped inside a transaction. A device whose copy is older than the cloud one
 *     never overwrites it: it adopts the cloud copy instead (and a running exam tab stops with
 *     a clear message), so two devices can never silently clobber each other.
 *   - `ts` is a SERVER timestamp: the "what changed since I last looked" cursor therefore
 *     does not depend on any device clock. Documents written by Auth.trackAttempt have no
 *     `ts`/`upd`, so the admin dashboard and this sync never see each other's documents.
 * Writes are debounced (an in-progress attempt is written at most every PUSH_DELAY ms);
 * a finished test, a deletion, going to the background and signing out flush right away.
 *
 * Accounts on one browser: local data belongs to ONE account (tunn.sync.owner). Signing out
 * flushes first; if everything is safely in the cloud the local copy is removed (shared
 * computers keep no history), otherwise it is parked and restored when that account returns.
 * The local test account (dev) never syncs.
 */
(function (global) {
  'use strict';
  var U = global.U;
  var A = 'tunn.att.', R = 'tunn.res.';
  var OWNER = 'tunn.sync.owner', DEVID = 'tunn.sync.dev', META = 'tunn.sync.meta.', STASH = 'tunn.sync.stash.';
  var PUSH_DELAY = 20000;   // a test in progress is written at most every 20 s (Firestore free tier: 20k writes/day); finishing, pausing and signing out flush at once
  var DOC = 's_';
  var SUMMARY_EVERY = 300000;   // the admin overview (users/{uid} fields) is refreshed at most every 5 min while a test is in progress, at once when a test is finished

  var listeners = [], watchers = {};
  var st = { uid: null, unsub: null, pending: {}, timer: null, due: 0, busy: false, fails: 0, status: 'off', error: '', sumDirty: false, sumNow: false, sumAt: 0 };

  /* ---------------------------------------------------------------- helpers */
  function db() { return global.Auth && global.Auth.db ? global.Auth.db() : null; }
  function fb() { return global.firebase && global.firebase.firestore ? global.firebase : null; }
  function enabled() { return !!(st.uid && db() && fb()); }
  function col() { return db().collection('users').doc(st.uid).collection('attempts'); }
  function parse(s) { try { return JSON.parse(s); } catch (e) { return null; } }
  function emit() { listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }

  function devId() {
    var d = U.lsGet(DEVID, null);
    if (!d) { d = 'd_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); U.lsSet(DEVID, d); }
    return d;
  }

  /* per-account bookkeeping: what revision of each id this browser has seen, plus the cursor */
  function meta(uid) { return U.lsGet(META + (uid || st.uid), null) || { items: {}, cursor: null }; }
  function saveMeta(m, uid) { U.lsSet(META + (uid || st.uid), m); }
  function setItem(id, v) { var m = meta(); m.items[id] = v; saveMeta(m); }
  function item(id) { return meta().items[id] || null; }

  /* what this browser currently says about an id (read at flush time, never from a stale snapshot) */
  function desired(id) {
    var res = U.lsGet(R + id, null);
    if (res) return { state: 'result', upd: res.finishedAt || 0, json: JSON.stringify(res), title: res.title || '' };
    var att = U.lsGet(A + id, null);
    if (att && att.status === 'active' && att.touched) return { state: 'active', upd: att.updatedAt || 0, json: JSON.stringify(att), title: att.title || '' };
    if (!att) { var m = item(id); if (m && m.state !== 'deleted') return { state: 'deleted', upd: Date.now(), json: '', title: '' }; }
    return null;
  }

  /* ---------------------------------------------------------------- push */
  function schedule(ms) {
    var due = Date.now() + ms;
    if (st.timer && st.due <= due) return;
    if (st.timer) clearTimeout(st.timer);
    st.due = due; st.timer = setTimeout(run, ms);
  }
  function queue(id, now) {
    if (!enabled()) return;
    st.pending[id] = true;
    schedule(now ? 300 : PUSH_DELAY);
  }

  function pushOne(id) {
    var s = desired(id);
    if (!s) return Promise.resolve();
    var m = item(id);
    if (m && m.state === s.state && m.upd === s.upd && !m.stale) return Promise.resolve();
    if (s.json.length > 900000) { console.warn('[tunn.sat] attempt too large to sync: ' + id); return Promise.resolve(); }
    var ref = col().doc(DOC + id), F = fb().firestore, mine = devId();
    var known = m ? m.rev || 0 : 0;
    return db().runTransaction(function (tx) {
      return tx.get(ref).then(function (snap) {
        var remote = snap.exists ? snap.data() : null;
        if (remote) {
          var finishWins = s.state === 'result' && remote.state !== 'result';
          if (!finishWins && remote.dev !== mine && (remote.rev || 0) > known) return { conflict: remote };
          if (remote.state === 'result' && s.state !== 'result') return { conflict: remote };
        }
        var rev = (remote ? remote.rev || 0 : 0) + 1;
        tx.set(ref, { v: 1, state: s.state, rev: rev, dev: mine, upd: s.upd, ts: F.FieldValue.serverTimestamp(), title: s.title, json: s.json });
        return { rev: rev };
      });
    }).then(function (out) {
      if (out.conflict) { applyRemote(id, out.conflict, true); return; }
      setItem(id, { rev: out.rev, state: s.state, upd: s.upd });
      st.sumDirty = true;
      if (s.state !== 'active') st.sumNow = true;
    });
  }

  /* Progress overview for the admin page (Students tab): one small write to users/{uid}. */
  function resultEst(r) {
    if (r.sections && r.sections.rw && r.sections.rw.est && r.sections.math && r.sections.math.est) return r.sections.rw.est.score + r.sections.math.est.score;
    return r.estimated != null ? r.estimated : null;
  }
  function summaryDoc() {
    var S = global.Store;
    if (!S) return null;
    var rs = S.results(), done = S.completed();
    var act = S.attempts().filter(function (a) { return a.status === 'active' && a.touched; });
    var secs = 0, pct = [];
    rs.forEach(function (r) { secs += r.seconds || 0; });
    act.forEach(function (a) { secs += a.seconds || 0; });
    done.forEach(function (r) { if (isFinite(r.percent)) pct.push(r.percent); });
    var o = {
      finished: rs.length, done: done.length, active: act.length, seconds: Math.round(secs),
      avgPct: pct.length ? Math.round(pct.reduce(function (x, y) { return x + y; }, 0) / pct.length) : null,
      bestPct: pct.length ? Math.max.apply(null, pct) : null,
      lastActive: Date.now()
    };
    if (rs[0]) { o.lastTest = rs[0].title || ''; o.lastScore = resultEst(rs[0]); o.lastFinished = rs[0].finishedAt || null; }
    if (global.Streak) { try { var si = global.Streak.info(); o.streak = si.days; o.streakBest = si.best; } catch (e) { /* ignore */ } }
    return o;
  }
  function maybeSummary() {
    if (!st.sumDirty || !enabled()) return;
    if (!st.sumNow && Date.now() - st.sumAt < SUMMARY_EVERY) { schedule(SUMMARY_EVERY - (Date.now() - st.sumAt) + 500); return; }
    var o = summaryDoc();
    st.sumDirty = false; st.sumNow = false; st.sumAt = Date.now();
    if (!o) return;
    var uid = st.uid;
    db().collection('users').doc(uid).set(o, { merge: true }).catch(function (e) { st.sumDirty = true; console.warn('[tunn.sat] progress summary not saved', e); });
  }

  function run() {
    st.timer = null;
    if (!enabled()) return;
    if (st.busy) { schedule(1000); return; }
    var ids = Object.keys(st.pending);
    if (!ids.length) { maybeSummary(); return; }
    st.pending = {}; st.busy = true; st.status = 'syncing';
    var failed = [];
    ids.reduce(function (p, id) {
      return p.then(function () { return pushOne(id); }).catch(function (e) { failed.push(id); st.error = (e && e.message) || String(e); console.warn('[tunn.sat] sync push failed', e); });
    }, Promise.resolve()).then(function () {
      st.busy = false;
      if (failed.length) {
        failed.forEach(function (id) { st.pending[id] = true; });
        st.fails++; st.status = 'error';
        schedule(Math.min(300000, 15000 * Math.pow(2, Math.min(st.fails, 5))));
        if (/permission-denied/.test(st.error) && global.Auth && global.Auth.isAdmin && global.Auth.isAdmin()) U.toast('Sync: Firestore refused the write. Check the rules (users/{uid}/attempts).', 'warn');
      } else { st.fails = 0; st.status = st.unsub ? 'live' : 'idle'; st.error = ''; }
      if (Object.keys(st.pending).length && !failed.length) schedule(300);
      else if (!failed.length) maybeSummary();
      waitIdle();
    });
  }

  var idleWaiters = [];
  function waitIdle() {
    if (st.busy || st.timer && Object.keys(st.pending).length) return;
    var ws = idleWaiters; idleWaiters = [];
    ws.forEach(function (fn) { fn(); });
  }

  /* Push everything now. Resolves true when nothing is left unsent (false on timeout/error). */
  function flushNow(timeoutMs) {
    if (!enabled()) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var done = false;
      function finish() { if (done) return; done = true; resolve(!Object.keys(st.pending).length && !st.busy); }
      var t = setTimeout(finish, timeoutMs || 6000);
      function check() {
        if (!Object.keys(st.pending).length && !st.busy) { clearTimeout(t); finish(); return; }
        if (!st.busy) { if (st.timer) { clearTimeout(st.timer); st.timer = null; } run(); }
        idleWaiters.push(check);
      }
      check();
    });
  }

  /* ---------------------------------------------------------------- pull */
  function notify(id, why) {
    (watchers[id] || []).slice().forEach(function (fn) { try { fn(why); } catch (e) { console.error(e); } });
  }

  /* Apply one cloud document to this browser. Returns true when local data changed.
     Rules: the cloud copy with the higher revision wins (a device never overwrites a newer copy);
     a finished test always beats "in progress"; documents this very browser wrote are only
     applied when the local copy is missing (data restored after sign-out) and nothing newer is queued. */
  function applyRemote(id, d, fromPush) {
    var m = item(id);
    if (m && (d.rev || 0) <= (m.rev || 0) && !fromPush) return false;
    var mine = d.dev === devId();
    if (mine && st.pending[id] && !fromPush) return false;          // echo of an older write while a newer change is queued
    var changed = false;
    if (d.state === 'result') {
      var res = parse(d.json);
      if (!res) return false;
      var had = U.lsGet(R + id, null);
      if (!had || (!mine && (had.finishedAt !== res.finishedAt || fromPush))) {
        if (!mine) notify(id, 'result');
        U.lsSet(R + id, res); changed = true;
      }
      if (U.lsGet(A + id, null)) { if (!mine) notify(id, 'result'); U.lsDel(A + id); changed = true; }
    } else if (d.state === 'active') {
      if (U.lsGet(R + id, null)) {            // finished here already: finishing wins, make sure the cloud learns it
        setItem(id, { rev: d.rev, state: 'active', upd: d.upd, stale: true });
        queue(id, true);
        return false;
      }
      var att = parse(d.json);
      if (!att) return false;
      var cur = U.lsGet(A + id, null);
      if (!(mine && cur)) {
        if (cur && !mine) notify(id, 'active');   // stops a running exam BEFORE its copy is replaced
        U.lsSet(A + id, att); changed = true;
      }
    } else if (d.state === 'deleted') {
      if (U.lsGet(R + id, null) && st.pending[id]) { setItem(id, { rev: d.rev, state: 'result', upd: 0, stale: true }); queue(id, true); return false; }
      if (!mine && (U.lsGet(A + id, null) || U.lsGet(R + id, null))) {
        notify(id, 'deleted');
        U.lsDel(A + id); U.lsDel(R + id); changed = true;
      }
    }
    delete st.pending[id];
    setItem(id, { rev: d.rev || 0, state: d.state, upd: d.upd || 0 });
    if (changed) emit();
    return changed;
  }

  function cursorTs() {
    var c = meta().cursor, F = fb().firestore;
    return new F.Timestamp(c ? c.s : 0, c ? c.n : 0);
  }

  function listen() {
    var uid = st.uid;
    var q = col().where('ts', '>', cursorTs()).orderBy('ts');
    st.status = 'syncing';
    st.unsub = q.onSnapshot(function (snap) {
      if (uid !== st.uid) return;
      var latest = null, any = false;
      snap.docChanges().forEach(function (ch) {
        if (ch.type === 'removed') return;
        var doc = ch.doc;
        if (doc.metadata && doc.metadata.hasPendingWrites) return;
        var d = doc.data();
        if (!d || !d.ts || doc.id.indexOf(DOC) !== 0) return;
        if (!latest || d.ts.seconds > latest.s || (d.ts.seconds === latest.s && d.ts.nanoseconds > latest.n)) latest = { s: d.ts.seconds, n: d.ts.nanoseconds };
        if (applyRemote(doc.id.slice(DOC.length), d)) any = true;
      });
      if (latest) {
        var m = meta(); // step back a second: a replay is harmless (deduplicated by rev), a gap would not be
        m.cursor = { s: Math.max(0, latest.s - 1), n: latest.n };
        saveMeta(m);
      }
      st.status = Object.keys(st.pending).length ? 'syncing' : 'live'; st.error = '';
      if (any) emit();
    }, function (e) {
      st.status = 'error'; st.error = (e && e.message) || String(e); st.unsub = null;
      console.warn('[tunn.sat] sync listener stopped', e);
    });
  }

  /* ---------------------------------------------------------------- account switching */
  function localKeys() { return U.lsKeys(A).concat(U.lsKeys(R)); }

  /* Is everything this browser holds for the account already in the cloud? */
  function allSynced(uid) {
    var m = meta(uid);
    return localKeys().every(function (k) {
      var isRes = k.indexOf(R) === 0, id = k.slice(isRes ? R.length : A.length), v = U.lsGet(k, null), it = m.items[id];
      if (!v) return true;
      if (!isRes && !(v.status === 'active' && v.touched)) return true;
      return !!(it && it.rev && !it.stale && it.state === (isRes ? 'result' : 'active') && it.upd === (isRes ? v.finishedAt || 0 : v.updatedAt || 0));
    });
  }

  function removeLocal(uid) {
    localKeys().forEach(function (k) { U.lsDel(k); });
    U.lsDel(META + uid);     // forget what we had seen: a later sign-in pulls everything again
  }

  function stashOut(uid) {
    if (!localKeys().length) return;
    if (allSynced(uid)) { removeLocal(uid); return; }
    var box = {};
    localKeys().forEach(function (k) { box[k] = U.lsGet(k, null); });
    U.lsSet(STASH + uid, box);
    localKeys().forEach(function (k) { U.lsDel(k); });
  }

  function restoreStash(uid) {
    var box = U.lsGet(STASH + uid, null);
    if (!box) return;
    Object.keys(box).forEach(function (k) { if (U.lsGet(k, null) == null) U.lsSet(k, box[k]); });
    U.lsDel(STASH + uid);
  }

  function adopt(uid) {
    var owner = U.lsGet(OWNER, null);
    if (owner && owner !== uid) stashOut(owner);     // the previous account's data leaves this browser's live view
    if (owner !== uid) restoreStash(uid);            // ...and this account's parked data (if any) comes back
    U.lsSet(OWNER, uid);
  }

  /* Anything local that the cloud has not seen yet (first sign-in, work done offline, app closed early). */
  function queueLocal() {
    var m = meta();
    U.lsKeys(R).forEach(function (k) {
      var id = k.slice(R.length), v = U.lsGet(k, null), it = m.items[id];
      if (v && (!it || it.state !== 'result' || it.upd !== (v.finishedAt || 0) || it.stale)) st.pending[id] = true;
    });
    U.lsKeys(A).forEach(function (k) {
      var id = k.slice(A.length), v = U.lsGet(k, null), it = m.items[id];
      if (v && v.status === 'active' && v.touched && (!it || it.state !== 'active' || it.upd !== (v.updatedAt || 0) || it.stale)) st.pending[id] = true;
    });
    Object.keys(m.items).forEach(function (id) {   // deleted while we were away
      var it = m.items[id];
      if (it.state !== 'deleted' && !U.lsGet(A + id, null) && !U.lsGet(R + id, null)) st.pending[id] = true;
    });
    if (Object.keys(st.pending).length) schedule(500);
  }

  function stop() {
    if (st.unsub) { try { st.unsub(); } catch (e) { /* ignore */ } st.unsub = null; }
    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
    st.pending = {}; st.busy = false; st.status = 'off';
  }

  function onAuth(u) {
    var uid = u && !u.dev && u.uid ? u.uid : null;
    if (uid === st.uid) return;
    stop();
    st.uid = uid;
    if (!uid) { return; }
    adopt(uid);
    if (!enabled()) { st.status = 'off'; return; }
    emit();            // the account's own (possibly stashed) data is back: refresh the page
    st.sumDirty = true; st.sumNow = true; schedule(4000);   // tell the admin overview this student is here
    queueLocal();
    listen();
  }

  /* ---------------------------------------------------------------- public API */
  var Sync = {
    init: function () {
      if (Sync._inited) return;
      Sync._inited = true;
      if (global.Auth) {
        global.Auth.onChange(onAuth);
        onAuth(global.Auth.user());
      }
      global.addEventListener('online', function () { if (enabled() && Object.keys(st.pending).length) schedule(500); });
      global.addEventListener('pagehide', function () { if (enabled() && Object.keys(st.pending).length) flushNow(2000); });
      if (global.document) global.document.addEventListener('visibilitychange', function () {
        if (global.document.visibilityState === 'hidden') { if (enabled() && Object.keys(st.pending).length) flushNow(3000); }
        else if (enabled() && !st.unsub) { onAuthRestart(); }
      });
    },
    /* Store hooks */
    attemptSaved: function (att) { if (att && att.status === 'active' && att.touched) queue(att.id, false); },
    resultSaved: function (res) { if (res) queue(res.id, true); },
    attemptDeleted: function (id) { if (item(id) || st.pending[id]) queue(id, true); },
    resultDeleted: function (id) { if (item(id)) queue(id, true); },
    /* A running exam asks to be told when another device takes over its attempt. fn(why: 'active'|'result'|'deleted') */
    watch: function (id, fn) {
      (watchers[id] = watchers[id] || []).push(fn);
      return function () { watchers[id] = (watchers[id] || []).filter(function (f) { return f !== fn; }); };
    },
    flush: flushNow,
    /* Called before signing out: send everything, then drop the local copy if it is all safely in the cloud. */
    beforeSignOut: function () {
      if (!enabled()) return Promise.resolve();
      var uid = st.uid;
      return flushNow(6000).then(function () {
        if (st.uid !== uid) return;
        var clean = allSynced(uid);
        stashOut(uid);          // all in the cloud: removed; otherwise parked until this account signs in again
        U.lsDel(OWNER);
        if (!clean) U.toast('Some progress could not be uploaded yet. It is kept on this device and sent when you sign in again.', 'warn');
      });
    },
    onChange: function (fn) { listeners.push(fn); },
    status: function () { return { state: st.status, pending: Object.keys(st.pending).length, error: st.error, signedIn: !!st.uid }; },
    enabled: enabled,
    deviceId: devId,
    /* test hooks */
    _applyRemote: applyRemote, _desired: desired, _queueLocal: queueLocal
  };

  function onAuthRestart() { stop(); st.uid = null; onAuth(global.Auth.user()); }

  global.Sync = Sync;
})(window);
