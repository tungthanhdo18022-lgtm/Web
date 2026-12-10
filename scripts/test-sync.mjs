#!/usr/bin/env node
// Cross-device sync tests. Runs the REAL assets/js/{util,store,sync}.js in Node, one sandbox per
// "device" (own localStorage), against a fake Firestore shared by all of them.
//   node scripts/test-sync.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../tools/premium/lib.mjs';

let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.error('  ✗ ' + m); } }
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
async function settle() { for (let i = 0; i < 6; i++) await tick(5); }

/* ---------------------------------------------------------------- fake Firestore (just what sync.js uses) */
class Timestamp { constructor(s, n) { this.seconds = s; this.nanoseconds = n; } }
const SERVER_TS = { __serverTimestamp: true };
function makeCloud() {
  const docs = new Map();          // 'users/u1/attempts/s_a1' -> data
  const listeners = new Set();
  let clock = 1000, failWrites = false;
  const muted = new Set(), fires = new Map();   // device name -> snapshot listeners
  const cloud = {
    docs, setFail(v) { failWrites = v; },
    mute(name) { muted.add(name); },
    unmute(name) { muted.delete(name); (fires.get(name) || []).forEach((f) => f()); },
    writes: 0,
    all(uid) { return [...docs.entries()].filter(([k]) => k.startsWith('users/' + uid + '/attempts/')).map(([k, v]) => [k.split('/').pop(), v]); }
  };
  function commit(p, data) {
    const d = { ...data };
    for (const k of Object.keys(d)) if (d[k] === SERVER_TS) d[k] = new Timestamp(clock++, 0);
    docs.set(p, d); cloud.writes++;
    listeners.forEach((l) => l(p));
  }
  function colRef(basePath, dev) {
    const q = (flt) => ({
      where(field, op, val) { return q({ field, op, val }); },
      orderBy() { return q(flt); },
      onSnapshot(cb, errCb) {
        const l = { base: basePath, flt, cb, seen: new Map() };
        const emitChanges = () => {
          if (muted.has(dev)) return;
          const changes = [];
          for (const [p, v] of docs) {
            if (!p.startsWith(basePath + '/')) continue;
            if (flt) { const x = v[flt.field]; if (!x || !(x.seconds > flt.val.seconds || (x.seconds === flt.val.seconds && x.nanoseconds > flt.val.nanoseconds))) continue; }
            if (l.seen.get(p) === v) continue;
            l.seen.set(p, v);
            changes.push({ type: 'added', doc: { id: p.split('/').pop(), data: () => v, metadata: { hasPendingWrites: false } } });
          }
          if (changes.length) Promise.resolve().then(() => { if (!l.dead) cb({ docChanges: () => changes }); });
        };
        l.fire = emitChanges; l.path = '*';
        const fire = () => emitChanges();
        listeners.add(fire);
        if (!fires.has(dev)) fires.set(dev, new Set());
        fires.get(dev).add(fire);
        Promise.resolve().then(emitChanges);
        return () => { l.dead = true; listeners.delete(fire); };
      }
    });
    return Object.assign(q(null), { doc: (id) => ({ path: basePath + '/' + id, id }) });
  }
  cloud.dbFor = (dev) => ({
    collection: (c) => ({ doc: (uid) => ({
      collection: (c2) => colRef(c + '/' + uid + '/' + c2, dev),
      set: async (data, opts) => { const p = c + '/' + uid; docs.set(p, opts && opts.merge ? { ...(docs.get(p) || {}), ...data } : data); }
    }) }),
    runTransaction: async (fn) => {
      if (failWrites) throw Object.assign(new Error('offline'), { code: 'unavailable' });
      const writes = [];
      const tx = {
        get: async (ref) => ({ exists: docs.has(ref.path), data: () => docs.get(ref.path) }),
        set: (ref, data) => { writes.push([ref.path, data]); }
      };
      const out = await fn(tx);
      writes.forEach(([p, d]) => commit(p, d));
      return out;
    }
  });
  cloud.db = cloud.dbFor('?');
  return cloud;
}

/* ---------------------------------------------------------------- one device */
function makeDevice(cloud, name) {
  const store = new Map();
  const listeners = {};
  const win = {
    console: { log() {}, warn() {}, error: console.error },
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), key: (i) => [...store.keys()][i] || null, get length() { return store.size; } },
    document: { visibilityState: 'visible', addEventListener() {}, createElement() { return {}; } },
    addEventListener() {}, location: { hostname: 'node' },
    firebase: { firestore: { Timestamp, FieldValue: { serverTimestamp: () => SERVER_TS } } },
    setTimeout, clearTimeout, Date, JSON, Math
  };
  win.window = win;
  const ctx = vm.createContext(win);
  for (const f of ['config.js', 'util.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js', f), 'utf8'), ctx, { filename: f });
  win.U.toast = () => {};
  let user = null; const authL = [];
  const mydb = cloud.dbFor(name);
  win.Auth = { user: () => user, onChange: (fn) => authL.push(fn), db: () => (user && !user.dev ? mydb : null), isAdmin: () => false };
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/store.js'), 'utf8'), ctx, { filename: 'store.js' });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/sync.js'), 'utf8'), ctx, { filename: 'sync.js' });
  win.Sync.init();
  const dev = {
    name, win, ls: store, S: win.Store, Sync: win.Sync, U: win.U,
    async signIn(uid, extra) { user = { uid, email: uid + '@x.com', ...(extra || {}) }; authL.forEach((f) => f(user)); await settle(); },
    async signOut() { await win.Sync.beforeSignOut(); user = null; authL.forEach((f) => f(null)); await settle(); },
    changes: 0
  };
  win.Sync.onChange(() => { dev.changes++; });
  return dev;
}

function attempt(id, extra) {
  return { id, kind: 'test', testId: 't1', title: 'Test 1', status: 'active', touched: true, createdAt: 1, updatedAt: 1, moduleIndex: 0, qIndex: 0, modules: [{ qrefs: [{ key: 'k1' }] }], answers: {}, marks: {}, hl: { k1: [[1, 5, 0]] }, spent: {}, seconds: 0, ...(extra || {}) };
}
const result = (id, extra) => ({ id, testId: 't1', title: 'Test 1', kind: 'test', correct: 3, total: 4, answered: 4, finishedAt: 5000, spent: { '2026-11-03': 600 }, items: [], ...(extra || {}) });

/* ---------------------------------------------------------------- scenarios */
console.log('Sync: start on one device, continue on another');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A'), B = makeDevice(cloud, 'B');
  await A.signIn('u1'); await B.signIn('u1');
  const a = attempt('a_1', { answers: { k1: 'B' } });
  A.S.saveAttempt(a, { create: true });
  ok(cloud.all('u1').length === 0, 'an in-progress attempt is debounced, not written on every keystroke');
  ok(await A.Sync.flush(), 'flush completes');
  const docs = cloud.all('u1');
  ok(docs.length === 1 && docs[0][0] === 's_a_1' && docs[0][1].state === 'active' && docs[0][1].rev === 1, 'attempt reaches the cloud (rev 1)');
  ok(typeof docs[0][1].json === 'string' && JSON.parse(docs[0][1].json).hl.k1[0][1] === 5, 'stored as a JSON string (nested arrays survive)');
  await settle();
  const onB = B.S.attempt('a_1');
  ok(onB && onB.answers.k1 === 'B', 'device B receives the attempt without doing anything');
  ok(B.S.activeFor('t1') && B.changes > 0, 'B shows it as "continue" and was told to refresh');

  // B carries on
  onB.answers.k1 = 'C'; onB.qIndex = 3; onB.updatedAt = 2;
  B.S.saveAttempt(onB);
  await B.Sync.flush(); await settle();
  ok(cloud.all('u1')[0][1].rev === 2 && cloud.all('u1')[0][1].dev === B.Sync.deviceId(), 'B writes rev 2');
  ok(A.S.attempt('a_1').answers.k1 === 'C' && A.S.attempt('a_1').qIndex === 3, 'A sees B\'s newer answers');

  // an exam tab on A is told when B takes over
  let told = null; A.Sync.watch('a_1', (why) => { told = why; });
  const nb = B.S.attempt('a_1'); nb.answers.k1 = 'D'; B.S.saveAttempt(nb);
  await B.Sync.flush(); await settle();
  ok(told === 'active', 'a running exam on A is stopped before its copy is replaced');
  ok(A.S.attempt('a_1').answers.k1 === 'D', '...and A now holds the newer copy');
}

console.log('Sync: stale device never overwrites a newer copy');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A'), B = makeDevice(cloud, 'B');
  await A.signIn('u1');
  A.S.saveAttempt(attempt('a_2', { answers: { k1: 'A' } }), { create: true });
  await A.Sync.flush();
  await B.signIn('u1'); await settle();
  // B moves on; A (tab left open, timer still saving) has not heard about it yet
  cloud.mute('A');
  const nb = B.S.attempt('a_2'); nb.answers.k1 = 'B-newer'; B.S.saveAttempt(nb);
  await B.Sync.flush();
  const na = A.S.attempt('a_2'); na.answers.k1 = 'A-stale'; na.seconds = 999; A.S.saveAttempt(na);
  let told = null; A.Sync.watch('a_2', (w) => { told = w; });
  await A.Sync.flush(); await settle();            // A pushes with known rev 1 -> conflict -> adopts the cloud copy
  const doc = cloud.all('u1')[0][1];
  ok(JSON.parse(doc.json).answers.k1 === 'B-newer' && doc.dev === B.Sync.deviceId() && doc.rev === 2, 'cloud keeps the newer copy from B (rev 2)');
  ok(A.S.attempt('a_2').answers.k1 === 'B-newer', 'A adopts it instead of overwriting');
  ok(told === 'active', 'and A\'s exam tab is stopped');
  cloud.unmute('A'); await settle();
  ok(cloud.all('u1')[0][1].rev === 2, 'late snapshot changes nothing');
}

console.log('Sync: finishing a test');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A'), B = makeDevice(cloud, 'B');
  await A.signIn('u1'); await B.signIn('u1');
  A.S.saveAttempt(attempt('a_3'), { create: true }); await A.Sync.flush(); await settle();
  let told = null; B.Sync.watch('a_3', (w) => { told = w; });
  // A finishes: result saved, attempt deleted (exactly what exam.js submit() does)
  A.S.saveResult(result('a_3')); A.S.deleteAttempt('a_3');
  await A.Sync.flush(); await settle();
  const d = cloud.all('u1');
  ok(d.length === 1 && d[0][1].state === 'result', 'the same document turns into a result (no ghost "in progress")');
  ok(B.S.result('a_3') && B.S.result('a_3').correct === 3, 'B has the result');
  ok(!B.S.attempt('a_3') && !B.S.activeFor('t1'), 'B no longer offers to continue it');
  ok(told === 'result', 'B\'s open exam tab was told it was finished elsewhere');
  ok(B.S.results().length === 1 && B.S.completed().length === 1, 'streak/results lists on B include it');
  // a stale device that still has the attempt open cannot bring it back
  const C = makeDevice(cloud, 'C'); await C.signIn('u1'); await settle();
  ok(C.S.results().length === 1 && !C.S.attempt('a_3'), 'a brand-new device gets history, not the finished attempt');
}

console.log('Sync: work done before the feature / offline');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A');
  // legacy local data, nobody signed in yet
  A.U.lsSet('tunn.res.old1', result('old1', { finishedAt: 111 })); A.U.lsSet('tunn.att.old2', attempt('old2'));
  await A.signIn('u7');
  await A.Sync.flush();
  ok(cloud.all('u7').length === 2, 'existing local results and tests in progress are uploaded on first sign-in');
  const B = makeDevice(cloud, 'B'); await B.signIn('u7'); await settle();
  ok(B.S.result('old1') && B.S.attempt('old2'), 'and appear on a second device');

  // offline: writes fail, nothing is lost, retried later
  cloud.setFail(true);
  A.S.saveResult(result('off1', { finishedAt: 222 }));
  const ok1 = await A.Sync.flush(500);
  ok(ok1 === false && A.Sync.status().pending === 1, 'offline: stays pending');
  cloud.setFail(false);
  ok(await A.Sync.flush(), 'back online: flushed');
  await settle();
  ok(B.S.result('off1'), 'B gets the result that was finished offline');
}

console.log('Sync: accounts on the same browser');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A');
  await A.signIn('u1');
  A.S.saveResult(result('r1')); await A.Sync.flush();
  ok(A.S.results().length === 1, 'u1 has a result');
  await A.signOut();
  ok(A.S.results().length === 0, 'after sign-out nothing of u1 stays on the browser (everything was in the cloud)');
  await A.signIn('u2');
  ok(A.S.results().length === 0, 'u2 sees none of u1\'s data');
  A.S.saveResult(result('r2', { finishedAt: 9 })); await A.Sync.flush();
  await A.signOut();
  await A.signIn('u1'); await settle();
  ok(A.S.results().length === 1 && A.S.result('r1') && !A.S.result('r2'), 'u1 signs back in: full history pulled again, none of u2\'s');
  ok(cloud.all('u2').length === 1 && cloud.all('u1').length === 1, 'clouds stay separate');

  // sign out while offline: unsent work is parked, not lost, and restored for that account only
  const B = makeDevice(cloud, 'B'); await B.signIn('u1'); await settle();
  cloud.setFail(true);
  B.S.saveResult(result('r3', { finishedAt: 33 }));
  await B.signOut();
  ok(B.S.results().length === 0, 'unsynced data is parked at sign-out, so the next person on this computer does not see it');
  await B.signIn('u2'); ok(!B.S.result('r3'), 'u2 does not see it');
  await B.signOut();
  cloud.setFail(false);
  await B.signIn('u1'); await B.Sync.flush(); await settle();
  ok(B.S.result('r3'), 'u1 signs back in: the parked result is back...');
  ok(cloud.all('u1').some(([id]) => id === 's_r3'), '...and uploaded');
}

console.log('Sync: local test account and deletions');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A');
  await A.signIn('dev-local', { dev: true });
  A.S.saveAttempt(attempt('dv1'), { create: true }); await A.Sync.flush();
  ok(cloud.docs.size === 0, 'the localhost test account never writes to the cloud');
  const B = makeDevice(cloud, 'B'), C = makeDevice(cloud, 'C');
  await B.signIn('u9'); await C.signIn('u9');
  B.S.saveAttempt(attempt('x1'), { create: true }); await B.Sync.flush(); await settle();
  ok(C.S.attempt('x1'), 'C has the attempt');
  B.S.deleteAttempt('x1'); await B.Sync.flush(); await settle();
  ok(!C.S.attempt('x1') && cloud.all('u9')[0][1].state === 'deleted', 'abandoning an attempt on B removes it on C');
  // untouched attempts are never uploaded
  B.S.saveAttempt(attempt('x2', { touched: false }), { create: true }); await B.Sync.flush();
  ok(cloud.all('u9').length === 1, 'an attempt nobody touched stays local');
}

console.log('Sync: admin summaries are not disturbed');
{
  const cloud = makeCloud();
  // a document written the old way (Auth.trackAttempt): no ts/upd, other id
  cloud.docs.set('users/u1/attempts/a_old', { testId: 't', percent: 50, finishedAt: 5 });
  const A = makeDevice(cloud, 'A'); await A.signIn('u1'); await settle();
  ok(A.S.results().length === 0 && A.S.attempts().length === 0, 'sync ignores documents it did not write');
  A.S.saveResult(result('rr')); await A.Sync.flush();
  const old = cloud.docs.get('users/u1/attempts/a_old');
  ok(old.percent === 50 && !('json' in old), 'and does not touch them');
  ok(!('finishedAt' in cloud.docs.get('users/u1/attempts/s_rr')), 'synced documents carry no finishedAt, so the admin list (ordered by finishedAt) skips them');
}

console.log('Sync: progress overview for the admin page');
{
  const cloud = makeCloud();
  const A = makeDevice(cloud, 'A');
  await A.signIn('u1');
  await A.Sync.flush(); await new Promise((r) => setTimeout(r, 4600));       // sign-in tells the admin overview this student exists
  ok(cloud.docs.get('users/u1') && cloud.docs.get('users/u1').done === 0, 'a student who just signed in appears in the admin overview');
  A.S.saveAttempt(attempt('p1', { seconds: 120 }), { create: true });
  A.S.saveResult(result('p2', { finishedAt: 7000, seconds: 600, percent: 75, title: 'Math Test' }));
  await A.Sync.flush(); await settle();
  const u = cloud.docs.get('users/u1');
  ok(u.done === 1 && u.finished === 1 && u.active === 1 && u.lastTest === 'Math Test' && u.avgPct === 75 && u.seconds === 720 && u.lastActive > 0, 'finishing a test updates the overview at once (finished, in progress, avg %, practice time)');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
