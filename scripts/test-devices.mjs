#!/usr/bin/env node
// Premium on several devices: the REAL assets/js/premium.js (client) talking to the REAL backend/code.gs
// (simulator) and a fake Firestore profile per student. Checks Premium on a second device, the 2-device
// limit (also at server level) and freeing a slot.
//   node scripts/test-devices.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { webcrypto } from 'node:crypto';
import { ROOT } from '../tools/premium/lib.mjs';
import { createSim } from '../tools/premium/sim.mjs';

let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.error('  ✗ ' + m); } }
const settle = async () => { for (let i = 0; i < 40; i++) await new Promise((r) => setTimeout(r, 25)); };   // the simulator does real RSA in BigInt: give it time

const kp = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, publicExponent: 65537 });
const sim = createSim({ privateJwk: kp.privateKey.export({ format: 'jwk' }) });
const profiles = new Map();      // 'u1' -> users/u1 document (fake Firestore, shared by all devices)
const fakeDb = {
  collection: () => ({ doc: (uid) => ({
    get: async () => ({ exists: profiles.has(uid), data: () => profiles.get(uid) }),
    set: async (data, opts) => { profiles.set(uid, opts && opts.merge ? { ...(profiles.get(uid) || {}), ...data } : data); }
  }) })
};

function makeDevice(name, uaString) {
  const store = new Map(), idb = new Map(), toasts = [], modals = [];
  const win = {
    console: { log() {}, warn() {}, error: console.error },
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), key: (i) => [...store.keys()][i] || null, get length() { return store.size; } },
    document: { visibilityState: 'visible', addEventListener() {}, body: { contains: () => true } },
    navigator: { userAgent: uaString },
    crypto: webcrypto, TextEncoder, TextDecoder, Uint8Array, Promise, JSON, Date, Math, Object, Array, String, Number, Error,
    setTimeout, clearTimeout, setInterval, clearInterval, atob: (s) => Buffer.from(s, 'base64').toString('binary'), btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    addEventListener() {}, location: { hostname: 'node', hash: '' }
  };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/config.js'), 'utf8'), ctx);
  win.APP_CONFIG.premium.api = 'http://sim/exec';
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/util.js'), 'utf8'), ctx);
  win.U.idbGet = async (k) => idb.get(k);
  win.U.idbSet = async (k, v) => { idb.set(k, v); };
  win.U.toast = (m, kind) => toasts.push([m, kind]);
  win.U.modal = (o) => { modals.push(o); return Promise.resolve(null); };
  win.fetch = async (url, init) => { const out = sim.post(JSON.parse(init.body)); return { text: async () => JSON.stringify(out) }; };
  let user = null; const authL = [];
  win.Auth = { user: () => user, signedIn: () => !!user, onChange: (f) => authL.push(f), db: () => (user ? fakeDb : null), openDialog: () => Promise.resolve(false) };
  win.SATLibrary = { all: () => [], relock() {}, unlock() {}, loadFile: async () => {} };
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/premium.js'), 'utf8'), ctx);
  const P = win.Premium;
  return {
    name, P, store, toasts, modals, U: win.U,
    async signIn(uid) { user = { uid, email: uid + '@x.com' }; authL.forEach((f) => f(user)); await settle(); },
    async signOut() { user = null; authL.forEach((f) => f(null)); await settle(); },
    async boot() { await P.init(); await settle(); },
    lic: () => win.U.lsGet('tunn.license', null),
    async dk() { return (await P.device()).spki; }
  };
}

const UA_WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const UA_IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const UA_MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';

console.log('Premium: second device unlocks by itself');
const A = makeDevice('A', UA_WIN), B = makeDevice('B', UA_IPHONE), C = makeDevice('C', UA_MAC);
const codeA = sim.createCode(1);                      // a code the owner gave to / sold to u1
await A.boot(); await B.boot(); await C.boot();
await A.signIn('u1');
ok(!A.P.active() && !profiles.get('u1'), 'nothing yet: u1 has not used a code');
await A.P.activate(codeA);                           // the student types the code (or pays) ONCE
ok(A.P.active() && A.lic().code === codeA, 'device A: code activated');
await settle();
ok(profiles.get('u1') && profiles.get('u1').premium.code === codeA, 'the code is saved in u1\'s own profile');
await B.signIn('u1');
ok(B.P.active() && B.lic().code === codeA, 'device B signs in with the same account: Premium is on, no code typed');
ok(B.toasts.some((t) => /active on this device/i.test(t[0])), 'and is told');
await C.signIn('u1');
ok(!C.P.active(), 'a third device does NOT get Premium');
ok(C.modals.length === 1 && /2 devices/.test(C.modals[0].title), 'it is shown the "Premium is on 2 devices" window');
const row = sim.sheets.Codes.find((r) => r[0] === codeA);
ok(row[5].split(',').length === 2 && /Windows PC/.test(row[5]) && /iPhone/.test(row[5]), 'the sheet lists exactly 2 devices with readable names: ' + row[5]);
ok((await C.P.restore({ manual: true })).reason === 'device_limit' && !C.P.active(), 'asking again changes nothing');
const act = await C.P.api('activate', { code: codeA, account: 'u1', email: 'u1@x.com', deviceKey: await C.dk() }).catch((e) => e);
ok(act.code === 'device_limit', 'typing the code on a third device is refused by the server too');

console.log('Premium: licenses activated before this feature');
const L1 = makeDevice('L1', UA_WIN); await L1.boot();
const codeOld = sim.createCode(1);
await L1.signIn('u9');
await L1.P.activate(codeOld); profiles.delete('u9');          // as if the code had been activated by the old version
await L1.P.init(); await settle();
ok(profiles.get('u9') && profiles.get('u9').premium.code === codeOld, 'the next time the site opens, the existing license is saved to the profile');

console.log('Premium: another account cannot take the code');
const D = makeDevice('D', UA_WIN); await D.boot(); await D.signIn('u2');
ok(!D.P.active() && D.modals.length === 0, 'another account gets nothing (and no device window)');
profiles.set('u2', { premium: { code: codeA } });              // even a copied code is bound to u1 in the sheet
const rd = await D.P.restore({ manual: true });
ok(!D.P.active() && rd.reason === 'other_account', 'a code bound to u1 is refused for u2');

console.log('Premium: freeing a slot');
const dkC = await C.dk();
const devs = await C.P.api('devices', { deviceKey: dkC, code: codeA, account: 'u1' });
ok(devs.devices.length === 2 && devs.max === 2, 'C can list the 2 devices');
ok((await C.P.api('devices', { deviceKey: dkC, code: codeA, account: 'u2' }).catch((e) => e)).code === 'other_account', 'another account cannot list them');
ok((await C.P.api('devices', { deviceKey: dkC, code: 'TUNN-AAAA-BBBB-CCCC', account: 'u1' }).catch((e) => e)).code === 'not_found', 'a made-up code lists nothing');
const iphone = devs.devices.find((d) => /iPhone/.test(d.name));
const rm = await C.P.api('removeDevice', { deviceKey: dkC, code: codeA, account: 'u1', remove: iphone.id });
ok(rm.devices.length === 1, 'iPhone removed');
ok((await C.P.restore({ manual: true })).restored && C.P.active(), 'C now takes the free slot');
ok(sim.sheets.Codes.find((r) => r[0] === codeA)[5].split(',').length === 2, 'still 2 devices');
B.U.lsSet('tunn.license', { ...B.lic(), checkedAt: 0 });
await B.P.init(); await settle();
ok(!B.P.active() && B.P.removedHere(), 'the removed device (B) is locked again at its next check and remembers it');
ok((await B.P.restore()).reason === 'removed', 'B does not re-join on its own');
const aDev = (await A.P.api('devices', { deviceKey: await A.dk(), code: codeA, account: 'u1' })).devices.find((d) => d.current);
await C.P.api('removeDevice', { deviceKey: dkC, code: codeA, account: 'u1', remove: aDev.id });
const rb = await B.P.restore(); ok(rb.reason === 'removed' && !B.P.active(), 'even with a free slot, B waits until the user asks');
ok((await B.P.restore({ manual: true })).restored && B.P.active(), 'B comes back when the user taps "Use Premium on this device"');
ok(sim.sheets.Codes.find((r) => r[0] === codeA)[5].split(',').length === 2, 'never above 2 devices');
await B.signOut(); ok(!B.P.removedHere(), 'signing out clears the "removed" mark');
// removal limit: 3 per 30 days
const dkB = await B.dk();
for (let i = 0; i < 6; i++) {
  const list = (await C.P.api('devices', { deviceKey: dkC, code: codeA, account: 'u1' }));
  const other = list.devices.find((d) => !d.current);
  if (!other) break;
  const r = await C.P.api('removeDevice', { deviceKey: dkC, code: codeA, account: 'u1', remove: other.id }).catch((e) => e);
  if (r.code === 'remove_limit') { ok(true, ''); break; }
  await B.P.api('activate', { code: codeA, account: 'u1', email: 'u1@x.com', deviceKey: dkB }).catch(() => {});
  if (i === 5) ok(false, 'removal limit never reached');
}
const lastTry = await C.P.api('removeDevice', { deviceKey: dkC, code: codeA, account: 'u1', remove: 'k_nope' }).catch((e) => e);
ok(lastTry.code === 'remove_limit' || lastTry.code === 'not_found', 'removals are limited (3 per 30 days)');

console.log('Premium server: legacy cells, unregistered devices, revoked codes');
{
  const dk = await A.dk();
  const c2 = sim.createCode(1); const r2 = sim.sheets.Codes.find((r) => r[0] === c2); r2[3] = 'u3'; r2[5] = 'k_old1,k_old2';
  ok((await A.P.api('activate', { code: c2, account: 'u3', email: 'u3@x.com', deviceKey: dk }).catch((e) => e)).code === 'device_limit', 'an old-format device list (bare ids) still counts as 2 devices');
  const c3 = sim.createCode(1); const r3 = sim.sheets.Codes.find((r) => r[0] === c3); r3[3] = 'u4'; r3[6] = 'revoked';
  ok((await A.P.api('devices', { deviceKey: dk, code: c3, account: 'u4' }).catch((e) => e)).code === 'revoked', 'a revoked code lists nothing');
  ok((await A.P.api('check', { code: codeA, account: 'u1', deviceKey: await (async () => { const x = makeDevice('X', UA_WIN); return x.dk(); })() }).catch((e) => e)).code === 'device_removed', 'check from an unregistered device is refused');
}

console.log('Premium: paid on one device, used on another');
const E = makeDevice('E', UA_WIN), F = makeDevice('F', UA_IPHONE); await E.boot(); await F.boot();
await F.signIn('u5'); await E.signIn('u5');
ok(!F.P.active(), 'F (free so far) is signed in');
const o = sim.post({ action: 'order', plan: '1m', account: 'u5', email: 'u5@x.com', deviceKey: await E.dk() });
sim.pay(o.orderId);
const st = sim.post({ action: 'orderStatus', orderId: o.orderId, account: 'u5', deviceKey: await E.dk() });
ok(st.status === 'paid', 'payment arrives');
await E.P.activate(st.code);                         // what the pay window does after "Payment successful"
await settle();
ok((await F.P.restore({ manual: true })).restored && F.P.active(), 'F unlocks Premium without a code as soon as it looks (focus / sign-in)');

console.log('Premium server: payments are not affected');
{
  const dk = await E.dk();
  const o2 = sim.post({ action: 'order', plan: '1m', account: 'u8', email: 'u8@x.com', deviceKey: dk });
  ok(o2.ok && o2.orderId, 'creating an order works');
  sim.pay(o2.orderId);
  const s2 = sim.post({ action: 'orderStatus', orderId: o2.orderId, account: 'u8', deviceKey: dk });
  ok(s2.status === 'paid' && /^TUNN-/.test(s2.code), 'the SePay payment is matched and the code is returned');
  ok(sim.post({ action: 'activate', code: s2.code, account: 'u8', email: 'u8@x.com', deviceKey: dk }).ok, 'activating with the paid code works');
  ok(sim.post({ action: 'check', code: s2.code, account: 'u8', deviceKey: dk }).ok, 'periodic check works');
  ok(sim.post({ id: 1, transferType: 'in', transferAmount: 159000, content: 'TUNNZZZZZZZZ' }, { hook: 'simtoken' }).success === true, 'webhook still answers');
  // a renewal extends the same code and keeps its devices
  const before = sim.sheets.Codes.find((r) => r[0] === s2.code)[5];
  const o3 = sim.post({ action: 'order', plan: '1m', account: 'u8', email: 'u8@x.com', deviceKey: dk }); sim.pay(o3.orderId);
  const s3 = sim.post({ action: 'orderStatus', orderId: o3.orderId, account: 'u8', deviceKey: dk });
  ok(s3.code === s2.code && sim.sheets.Codes.find((r) => r[0] === s2.code)[5] === before, 'a renewal extends the same code and keeps its device list');
}

console.log('Premium server 3.2: order ownership, rate limits, slot takeover, fresh reads');
{
  const post = (b) => sim.post(b), dk1 = await A.dk(), dk2 = await B.dk(), dk3 = await C.dk();
  sim.clearCache();
  // --- an order id alone gives nothing
  const od = post({ action: 'order', plan: '1m', account: 'v1', email: 'v1@x.com', deviceKey: dk1 }); sim.pay(od.orderId);
  const noAcc = post({ action: 'orderStatus', orderId: od.orderId, deviceKey: dk2 });
  ok(!noAcc.ok && noAcc.error === 'sign_in' && !noAcc.code, 'orderStatus without an account is refused');
  const wrong = post({ action: 'orderStatus', orderId: od.orderId, account: 'thief', deviceKey: dk2 });
  ok(!wrong.ok && wrong.error === 'not_found' && !wrong.code, 'another account sees "not found", never the code');
  const mine = post({ action: 'orderStatus', orderId: od.orderId, account: 'v1', deviceKey: dk1 });
  ok(mine.status === 'paid' && /^TUNN-/.test(mine.code), 'the owner still gets the code');
  // --- approved by hand, and expiry
  const o4 = post({ action: 'order', plan: '3m', account: 'v2', deviceKey: dk1 }); const r4 = sim.sheets.Orders.find((r) => r[0] === o4.orderId);
  ok(post({ action: 'orderStatus', orderId: o4.orderId, account: 'v2', deviceKey: dk1 }).status === 'pending', 'a new order is pending');
  r4[7] = 'paid';
  const h1 = post({ action: 'orderStatus', orderId: o4.orderId, account: 'v2', deviceKey: dk1 }), h2 = post({ action: 'orderStatus', orderId: o4.orderId, account: 'v2', deviceKey: dk1 });
  ok(h1.code && h1.code === h2.code && sim.sheets.Codes.filter((r) => r[8] === o4.orderId).length === 1, 'an order approved by hand issues exactly one code');
  const o5 = post({ action: 'order', plan: '1m', account: 'v2', deviceKey: dk1 }); sim.sheets.Orders.find((r) => r[0] === o5.orderId)[1] = new Date(Date.now() - 2 * 864e5).toISOString();
  ok(post({ action: 'orderStatus', orderId: o5.orderId, account: 'v2', deviceKey: dk1 }).status === 'expired', 'an old unpaid order expires');
  // --- cached row numbers never serve stale data
  ok(post({ action: 'activate', code: mine.code, account: 'v1', deviceKey: dk1 }).ok, 'v1 activates');
  const rows = sim.sheets.Codes; rows.splice(1, 0, rows.pop());   // the owner sorts the sheet
  ok(post({ action: 'check', code: mine.code, account: 'v1', deviceKey: dk1 }).ok, 'still found after the sheet is re-ordered');
  const mr = rows.find((r) => r[0] === mine.code); mr[6] = 'revoked';
  ok(post({ action: 'check', code: mine.code, account: 'v1', deviceKey: dk1 }).error === 'revoked', 'a revoke takes effect at once');
  mr[6] = 'active';
  // --- same machine, new browser
  const dev = (dk, name, fp) => post({ action: 'activate', code: mine.code, account: 'v1', deviceKey: dk, deviceName: name, deviceFp: fp });
  mr[5] = ''; ok(dev(dk1, 'MacBook', 'aaaa1111').ok && dev(dk2, 'iPhone', 'bbbb2222').ok, 'two machines registered');
  ok(dev(dk3, 'Windows PC', 'cccc3333').error === 'device_limit', 'a third machine is refused');
  ok(dev(dk3, 'MacBook', 'aaaa1111').ok, 'a new browser on the MacBook takes over the MacBook slot');
  ok(mr[5].split(',').length === 2, 'and there are still 2 slots');
  ok(post({ action: 'check', code: mine.code, account: 'v1', deviceKey: dk1 }).error === 'device_removed', 'the old key is cut off');
  for (const k of [dk1, dk3, dk1, dk3]) ok(dev(k, 'MacBook', 'aaaa1111').ok, 'takeovers 2 to 5');
  ok(dev(dk1, 'MacBook', 'aaaa1111').error === 'device_limit', 'a 6th takeover within 30 days is refused, so it cannot be used to share');
  ok(dev(dk1, 'MacBook', '|,evil').error === 'device_limit', 'a malformed fingerprint matches nothing');
  // --- rows written by the live 3.1.2 server
  sim.clearCache(); mr[11] = '';
  const idOf = (k) => sim.ctx.deviceIdOf(k);
  mr[5] = idOf(dk1) + '|MacBook|oldfp,' + idOf(dk2) + '|iPhone|bbbb2222'; mr.length = 10;
  ok(post({ action: 'check', code: mine.code, account: 'v1', deviceKey: dk1, deviceName: 'MacBook', deviceFp: 'aaaa1111' }).ok, 'a 3.1.2 device keeps working');
  ok(/^k_[^|]+\|MacBook\|aaaa1111\|\d+,k_[^|]+\|iPhone\|bbbb2222\|0$/.test(mr[5]), 'and its row is upgraded with the new fingerprint: ' + mr[5]);
  ok(post({ action: 'devices', code: mine.code, account: 'v1', deviceKey: dk1 }).devices.map((d) => d.name).join() === 'MacBook,iPhone', 'device names are read from 3.1.2 rows');
  // two browsers of one Mac fill both slots; the phone may still join
  mr[5] = ''; mr[11] = '';
  ok(dev(dk1, 'MacBook', 'aaaa1111').ok && dev(dk2, 'MacBook', 'aaaa1111').ok, 'Chrome and Safari on one Mac both work while a slot is free');
  mr[5] = mr[5].replace(/\|\d+,/, '|1,');
  ok(dev(dk3, 'iPhone', 'bbbb2222').ok && mr[5].split(',').length === 2 && mr[5].indexOf(idOf(dk1)) < 0, 'then the iPhone replaces the older Mac browser');
  // key registers into a free slot only
  const wk = crypto.publicEncrypt({ key: kp.publicKey, oaepHash: 'sha256' }, crypto.randomBytes(32)).toString('base64');
  const key = (k) => post({ action: 'key', code: mine.code, account: 'v1', deviceKey: k, id: 't', wk, deviceName: 'MacBook', deviceFp: 'aaaa1111' });
  ok(key(dk1).error === 'device_limit', 'key never replaces a slot');
  mr[5] = mr[5].split(',')[0]; ok(key(dk1).wrapped && mr[5].split(',').length === 2, 'key registers the device when a slot is free (3.1.1)');
  sim.props.MAX_DEVICES = '3'; ok(dev(await F.dk(), 'Windows PC', 'dddd4444').ok, 'the MAX_DEVICES property still works'); delete sim.props.MAX_DEVICES;
  const ex = mr[2]; mr[2] = new Date(Date.now() - 1000).toISOString(); ok(post({ action: 'devices', code: mine.code, account: 'v1', deviceKey: dk1 }).error === 'expired', 'an expired code lists nothing'); mr[2] = ex;
  // --- rate limits
  sim.clearCache();
  let lim = null, n = 0; for (; n < 40 && lim !== 'rate_limited'; n++) lim = post({ action: 'activate', code: 'TUNN-AAAA-BBBB-CC' + (10 + n), account: 'g1', deviceKey: dk2 }).error;
  ok(n === 16, 'guessing codes stops after 15 tries (' + n + ')');
  ok(sim.sheets.Log.filter((r) => r[1] === 'rate_limited' && /^activate/.test(r[2])).length <= 2, 'a flood writes one log line, not one per request');
  sim.clearCache();
  let bad = 0; for (let i = 0; i < 300; i++) if (post({ action: 'orderStatus', orderId: od.orderId, account: 'v1', deviceKey: dk1 }).status !== 'paid') bad++;
  ok(bad === 0, '10 minutes of polling every 2 s (old cached pages) is still allowed');
  const logs = sim.sheets.Log.length; for (let i = 0; i < 20; i++) sim.post({ content: 'x' }, { hook: 'wrong' });
  ok(sim.sheets.Log.length - logs === 1, 'wrong webhook tokens cannot fill the Log sheet');
  ok(post({ action: 'nope', deviceKey: dk1 }).error === 'bad_request' && post({ action: 'order', junk: 'x'.repeat(30000) }).error === 'bad_request', 'unknown actions and oversized bodies are refused');
  // --- unbiased ids
  const cnt = {}; const N = 62000; for (const ch of sim.ctx.randomId(N)) cnt[ch] = (cnt[ch] || 0) + 1;
  const chi = Object.values(cnt).reduce((s, x) => s + (x - N / 31) ** 2 / (N / 31), 0);
  ok(Object.keys(cnt).length === 31 && chi < 70, 'letters are evenly distributed (chi2 ' + chi.toFixed(1) + ', 30 df)');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
