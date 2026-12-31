/**
 * tunn.sat Premium server — Google Apps Script web app bound to a Google Sheet.
 *
 * Sheets (created by menu "tunn.sat Premium → Set up sheets"):
 *   Codes : CODE | PLAN | EXPIRES | ACCOUNT | EMAIL | DEVICES | STATUS | CREATED | ORDER | NOTE | REMOVALS | REBINDS
 *   Orders: ORDER | CREATED | ACCOUNT | EMAIL | PLAN | AMOUNT | CONTENT | STATUS | CODE | PAID_AT | TXN
 *   Log   : TIME | EVENT | DETAIL
 *
 * Script Properties:
 *   PRIVATE_KEY_JWK   site RSA private key (JSON from tools/premium/keygen.mjs). Never commit it.
 *   HOOK_TOKEN        secret in the SePay webhook URL (?hook=...). Created by the menu.
 *   MAX_DEVICES       optional, default 2
 *   PLANS             optional JSON, default {"1m":{"months":1,"price":99000},"3m":{"months":3,"price":279000}}
 *   BANK_ACCOUNT, BANK_NAME   optional; returned to the page for the VietQR code
 *
 * Changing this file in the repo does nothing live: paste it into the Apps Script
 * editor and Deploy → Manage deployments → Edit → New version (same /exec URL).
 *
 * API (POST, body = JSON text): action =
 *   activate {code, account, email, deviceKey}          -> {expires, plan}
 *   check    {code, account, deviceKey}                 -> {expires, plan}
 *   key      {code, account, deviceKey, id, wk}         -> {wrapped: true, key}
 *   order    {plan, account, email, deviceKey}          -> {orderId, amount, content, bank}
 *   orderStatus {orderId, account, deviceKey}           -> {status, code?}   (account is required and must own the order)
 *   devices  {code, account, deviceKey}                 -> {max, devices:[{id,name,seen,current}], removalsLeft}
 *   removeDevice {code, account, deviceKey, remove}     -> same as devices
 * Another device of the same account: the page reads the account's code from the student's own Firestore profile
 * (readable only by that student) and calls `activate` with it. This script needs no extra Google permission.
 *   update   {}                                         -> {version}
 * A code works on at most MAX_DEVICES (default 2) devices, enforced here (never by the page).
 * Errors: {ok:false, error: not_found|revoked|expired|device_limit|device_removed|remove_limit|other_account|sign_in|bad_device|bad_plan|server_key|bad_request|rate_limited}
 * Every action is rate limited (LIMITS). Apps Script never sees the caller's IP and cannot answer HTTP 429, so the
 * counters are per device key / account and the reply is {ok:false, error:'rate_limited'}.
 * A "device" is the physical machine (since 3.1.2): the page also sends deviceFp, a hint of it. While a slot is free a new
 * browser simply takes it. When all slots are taken, a browser on an already registered machine replaces that machine's
 * slot, and a new machine may replace the older of two browsers of ONE machine. Never more slots; at most
 * REBINDS_PER_30_DAYS times (the fingerprint comes from the page, so it can be faked).
 * `key` also registers an unknown device when a slot is free (3.1.1), so a new Premium test opens by itself.
 * SePay webhook: POST /exec?hook=<HOOK_TOKEN> with SePay's JSON payload.
 */

var VERSION = '3.2.1';
var REMOVALS_PER_30_DAYS = 3;     // how often a code may free a device slot itself (more: ask the owner → menu "Reset thiết bị")
var REBINDS_PER_30_DAYS = 5;      // how often a new browser on an already registered machine may take over that machine's slot
var MAX_BODY = 20000;             // characters; a real request is under 3 KB
// [max requests, window in seconds] per device key; order / key / activate are also counted per account.
var LIMITS = {
  activate: [15, 600], check: [60, 600], devices: [40, 600], removeDevice: [15, 600],
  key: [300, 3600], order: [10, 3600], orderStatus: [400, 600]
};
var CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
var ORDER_TTL_MINUTES = 24 * 60; // pending orders expire after a day (a late payment is still accepted by the webhook)

/* ---------------------------------------------------------------- entry points */

function doGet(e) {
  return json({ ok: true, service: 'tunn.sat premium', version: VERSION });
}

function doPost(e) {
  var params = (e && e.parameter) || {};
  var body = {};
  if (e && e.postData && String(e.postData.contents || '').length > MAX_BODY) return json({ ok: false, error: 'bad_request', message: 'Request too large.' });
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}') || {}; } catch (x) { body = {}; }
  if (params.hook != null) return webhook(params.hook, body);
  try {
    var out = route(body);
    out.ok = true;
    return json(out);
  } catch (x) {
    if (x && x.apiError) return json({ ok: false, error: x.apiError, message: x.message });
    log('error', String(x && x.stack || x));
    return json({ ok: false, error: 'server', message: 'Server error. Please try again.' });
  }
}

function route(b) {
  var action = String(b.action || '');
  if (action === 'update') return { version: VERSION };
  if (!LIMITS.hasOwnProperty(action)) fail('bad_request', 'Unknown action.');
  if (!b.deviceKey) fail('bad_device', 'Missing device key.');
  var dev = deviceIdOf(b.deviceKey); // validates the SPKI
  rateLimit(action, 'd', dev);
  if (b.account && (action === 'order' || action === 'key' || action === 'activate')) rateLimit(action, 'a', String(b.account));
  switch (action) {
    case 'activate': return withLock(function () { return activate(b, dev); });
    case 'devices': return listDevices(b, dev);
    case 'removeDevice': return withLock(function () { return removeDevice(b, dev); });
    case 'check': return withLock(function () { return check(b, dev); });
    case 'key': return testKey(b, dev);
    case 'order': return withLock(function () { return createOrder(b); });
    case 'orderStatus': return orderStatus(b);   // locks only when it has to write
  }
  fail('bad_request', 'Unknown action.');
}

/* ---------------------------------------------------------------- rate limit + row cache */

function cache() { return CacheService.getScriptCache(); }
function cacheId(prefix, s) { return prefix + b64url(sha256(strBytes(String(s)))).slice(0, 32); }

/* Fixed-window counter. Runs before any sheet or RSA work, so a flood costs as little as possible. */
function rateLimit(action, kind, who) {
  var lim = LIMITS[action], c = cache();
  var k = 'rl:' + action + ':' + Math.floor(Date.now() / 1000 / lim[1]) + ':' + cacheId(kind, who);
  var n = (+c.get(k) || 0) + 1;
  c.put(k, String(n), lim[1]);
  if (n === lim[0] + 1) log('rate_limited', action + ' ' + who);   // one log line per window, not one per request
  if (n > lim[0]) fail('rate_limited', 'Too many requests. Please wait a few minutes and try again.');
}

/* Find the row whose first column matches. Only the row NUMBER is cached; the row itself is always read fresh and
   checked, so a revoked code, a new expiry or a sorted sheet takes effect at once. Unknown ids are remembered for
   60 s, so guessing does not scan the sheet every time. */
function findRow(name, id, norm) {
  if (!id) return null;
  var sh = sheet(name), width = HEADERS[name].length, last = sh.getLastRow(), c = cache(), k = cacheId('row:' + name + ':', id);
  var hit = c.get(k);
  if (hit === 'none') return null;
  if (hit && +hit >= 2 && +hit <= last) {
    var v = sh.getRange(+hit, 1, 1, width).getValues()[0];
    if (norm(v[0]) === id) return { row: +hit, values: v };
  }
  var ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues() : [];
  for (var i = 0; i < ids.length; i++) {
    if (norm(ids[i][0]) !== id) continue;
    c.put(k, String(i + 2), 21600);
    return { row: i + 2, values: sh.getRange(i + 2, 1, 1, width).getValues()[0] };
  }
  c.put(k, 'none', 60);
  return null;
}
function forgetRow(name, id) { cache().remove(cacheId('row:' + name + ':', id)); }

/* ---------------------------------------------------------------- codes */

function normCode(c) {
  var s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (s.indexOf('TUNN') === 0) s = s.slice(4);
  if (s.length !== 12) return '';
  return 'TUNN-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12);
}

function findCode(code) { return findRow('Codes', code, normCode); }

/* ---- device registry. Cell DEVICES = "id|name|fp|lastSeenMs,…" (3.1.2 cells have no lastSeenMs, older ones hold bare ids; both still parse). */
function cleanName(s) { return String(s || '').replace(/[,|\r\n]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40); }
function cleanFp(s) { s = String(s || '').toLowerCase(); return /^[0-9a-f]{4,32}$/.test(s) ? s : ''; }
function maxDevices() { var n = Math.floor(+prop('MAX_DEVICES')); return n >= 1 ? n : 2; }
/* The older slot of a machine that holds two (two browsers), or -1. */
function duplicateSlot(list) {
  var best = -1;
  for (var i = 0; i < list.length; i++) for (var j = 0; j < list.length; j++) {
    if (i !== j && list[i].fp && list[i].fp === list[j].fp && list[i].name === list[j].name && list[i].seen <= list[j].seen && (best < 0 || list[i].seen < list[best].seen)) best = i;
  }
  return best;
}
/* The slot already held by this physical machine (same fingerprint AND same device name), oldest use first. */
function sameMachine(list, fp, name) {
  var best = -1;
  if (fp && name) for (var i = 0; i < list.length; i++) if (list[i].fp === fp && list[i].name === name && (best < 0 || list[i].seen < list[best].seen)) best = i;
  return best;
}
function parseDevices(cell) {
  return String(cell || '').split(',').map(function (t) { return t.trim(); }).filter(String).map(function (t) {
    var p = t.split('|');
    return { id: p[0].trim(), name: p[1] || '', fp: cleanFp(p[2]), seen: +p[3] || 0 };
  }).filter(function (d) { return !!d.id; });
}
function serializeDevices(list) { return list.map(function (d) { return d.id + '|' + cleanName(d.name) + '|' + (d.fp || '') + '|' + (d.seen || 0); }).join(','); }
function deviceIndex(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return i; return -1; }

/* Validates code + account + device.
   mode 'bind'  : a new device may take a free slot (activate). Never more than MAX_DEVICES.
   mode 'touch' : the device must already be registered (check); refreshes its last-seen time now and then.
   mode 'free'  : like bind, but only into a free slot, never replacing one (key).
   mode 'none'  : the device must already be registered (key, first try). */
function license(b, dev, mode) {
  var code = normCode(b.code);
  if (!code) fail('not_found', 'This code does not exist.');
  if (!b.account) fail('sign_in', 'Sign in first.');
  var rec = findCode(code);
  if (!rec) fail('not_found', 'This code does not exist. Check for typos.');
  var v = rec.values, sh = sheet('Codes');
  var status = String(v[6] || 'active').toLowerCase();
  if (status === 'revoked') fail('revoked', 'This code has been disabled.');
  var expires = v[2] ? new Date(v[2]) : null;
  if (expires && !isNaN(expires) && expires.getTime() < Date.now()) fail('expired', 'This code has expired.');
  var owner = String(v[3] || '');
  if (owner && owner !== String(b.account)) fail('other_account', 'This code belongs to another account.');
  var devices = parseDevices(v[5]);
  var i = deviceIndex(devices, dev), name = cleanName(b.deviceName), fp = cleanFp(b.deviceFp), now = Date.now();
  if (i < 0) {
    if (mode !== 'bind' && mode !== 'free') fail('device_removed', 'This device is no longer registered for your Premium.');
    if (devices.length >= maxDevices()) {
      var same = sameMachine(devices, fp, name), rebinds = recentRemovals(v[11]);
      if (same < 0) same = duplicateSlot(devices);
      if (mode !== 'bind' || same < 0 || devices.length > maxDevices() || rebinds.length >= REBINDS_PER_30_DAYS) fail('device_limit', 'This code is already used on ' + maxDevices() + ' devices.');
      log('rebind', code + ' ' + devices[same].id + ' -> ' + dev + ' ' + name);
      devices.splice(same, 1);
      rebinds.push(now);
      sh.getRange(1, 12).setValue('REBINDS');
      sh.getRange(rec.row, 12).setValue(rebinds.join(','));
    }
    devices.push({ id: dev, name: name, seen: now, fp: fp });
    sh.getRange(rec.row, 6).setValue(serializeDevices(devices));
  } else if (mode === 'bind' || (mode === 'touch' && (now - devices[i].seen > 6 * 3600e3 || (fp && devices[i].fp !== fp)))) {
    if (name) devices[i].name = name;
    if (fp) devices[i].fp = fp;
    devices[i].seen = now;
    sh.getRange(rec.row, 6).setValue(serializeDevices(devices));
  }
  if (!owner) {
    sh.getRange(rec.row, 4).setValue(String(b.account));
    sh.getRange(rec.row, 5).setValue(String(b.email || ''));
  }
  return { code: code, plan: String(v[1] || ''), expires: expires && !isNaN(expires) ? expires.toISOString() : null, row: rec.row };
}

function activate(b, dev) {
  var l = license(b, dev, 'bind');
  log('activate', l.code + ' ' + (b.email || b.account) + ' ' + dev);
  return { expires: l.expires, plan: l.plan };
}

function check(b, dev) {
  var l = license(b, dev, 'touch');
  return { expires: l.expires, plan: l.plan };
}

/* The code a device-list request is about: it must exist, not be revoked, and belong to the asking account
   (the account's code is only ever in that student's own Firestore profile). */
function ownedCode(b) {
  var code = normCode(b.code);
  if (!code) fail('not_found', 'This code does not exist.');
  if (!b.account) fail('sign_in', 'Sign in first.');
  var rec = findCode(code);
  if (!rec) fail('not_found', 'This code does not exist.');
  if (String(rec.values[6] || 'active').toLowerCase() === 'revoked') fail('revoked', 'This code has been disabled.');
  var owner = String(rec.values[3] || '');
  if (!owner || owner !== String(b.account)) fail('other_account', 'This code belongs to another account.');
  var expires = rec.values[2] ? new Date(rec.values[2]) : null;
  if (expires && !isNaN(expires) && expires.getTime() < Date.now()) fail('expired', 'This code has expired.');
  return rec;
}

function recentRemovals(cell) {
  var cut = Date.now() - 30 * 864e5;
  return String(cell || '').split(',').map(function (s) { return +s; }).filter(function (t) { return t > cut; });
}

function devicesReply(rec, dev) {
  var fresh = findCode(normCode(rec.values[0]));
  var list = parseDevices(fresh.values[5]);
  return {
    max: maxDevices(),
    removalsLeft: Math.max(0, REMOVALS_PER_30_DAYS - recentRemovals(fresh.values[10]).length),
    devices: list.map(function (d) { return { id: d.id, name: d.name, seen: d.seen, current: d.id === dev }; })
  };
}

function listDevices(b, dev) {
  return devicesReply(ownedCode(b), dev);
}

/* The account frees a slot itself (e.g. an old phone). Limited, so a code cannot be passed around. */
function removeDevice(b, dev) {
  var rec = ownedCode(b), sh = sheet('Codes');
  var list = parseDevices(rec.values[5]);
  var i = deviceIndex(list, String(b.remove || ''));
  if (i < 0) fail('not_found', 'That device is not registered.');
  var removals = recentRemovals(rec.values[10]);
  if (removals.length >= REMOVALS_PER_30_DAYS) fail('remove_limit', 'You can free up to ' + REMOVALS_PER_30_DAYS + ' devices every 30 days. Contact us to reset the list.');
  var gone = list.splice(i, 1)[0];
  removals.push(Date.now());
  sh.getRange(1, 11).setValue('REMOVALS');
  sh.getRange(rec.row, 6).setValue(serializeDevices(list));
  sh.getRange(rec.row, 11).setValue(removals.join(','));
  log('removeDevice', normCode(rec.values[0]) + ' ' + (b.email || b.account) + ' removed ' + gone.id + ' ' + gone.name);
  return devicesReply(rec, dev);
}

/* Unwrap the file key with the site private key, re-wrap it for this device. */
function testKey(b, dev) {
  try { license(b, dev, 'none'); } catch (x) {
    if (x.apiError !== 'device_removed') throw x;
    withLock(function () { return license(b, dev, 'free'); });
  }
  if (!b.wk) fail('bad_request', 'Missing wrapped key.');
  var jwkText = prop('PRIVATE_KEY_JWK');
  if (!jwkText) fail('server_key', 'The server is missing PRIVATE_KEY_JWK.');
  var priv = rsaPrivateFromJwk(JSON.parse(jwkText));
  var fileKey = oaepDecrypt(priv, b64ToBytes(b.wk));
  if (fileKey.length !== 32) fail('bad_request', 'Bad key length.');
  var pub = rsaPublicFromSpki(b64ToBytes(b.deviceKey));
  return { wrapped: true, key: bytesToB64(oaepEncrypt(pub, fileKey)) };
}

function newCode() {
  var s = randomId(12);
  return 'TUNN-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12);
}

function addMonths(d, m) { var x = new Date(d.getTime()); x.setMonth(x.getMonth() + m); return x; }

/* Create a code (or extend the account's active code) for a paid order. */
function issueCodeForOrder(order) {
  var plans = plansConfig(), p = plans[order.plan] || { months: 1 };
  var sh = sheet('Codes'), data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    if (order.account && String(row[3]) === String(order.account) && String(row[6] || 'active').toLowerCase() !== 'revoked') {
      var cur = row[2] ? new Date(row[2]) : null;
      if (!cur || isNaN(cur)) continue; // lifetime code: nothing to extend
      var base = cur.getTime() > Date.now() ? cur : new Date();
      sh.getRange(i + 1, 3).setValue(addMonths(base, p.months));
      sh.getRange(i + 1, 9).setValue(order.id);
      return normCode(row[0]);
    }
  }
  var code = newCode();
  sh.appendRow([code, order.plan, addMonths(new Date(), p.months), order.account || '', order.email || '', '', 'active', new Date(), order.id, 'auto (payment)']);
  forgetRow('Codes', code);
  return code;
}

/* ---------------------------------------------------------------- orders */

function plansConfig() {
  var t = prop('PLANS');
  if (t) { try { return JSON.parse(t); } catch (x) { /* fall through */ } }
  return { '1m': { months: 1, price: 99000 }, '3m': { months: 3, price: 279000 } };
}

function createOrder(b) {
  if (!b.account) fail('sign_in', 'Sign in first.');
  var p = plansConfig()[b.plan];
  if (!p) fail('bad_plan', 'Unknown plan.');
  var sh = sheet('Orders');
  var id, tries = 0;
  do { id = randomId(8); tries++; } while (findOrder(id) && tries < 5);
  var content = 'TUNN' + id;
  forgetRow('Orders', id);
  sh.appendRow([id, new Date(), String(b.account), String(b.email || ''), b.plan, p.price, content, 'pending', '', '', '']);
  log('order', id + ' ' + b.plan + ' ' + (b.email || b.account));
  var bank = {};
  if (prop('BANK_ACCOUNT')) bank = { bin: prop('BANK_BIN') || 'MB', account: prop('BANK_ACCOUNT'), accountName: prop('BANK_NAME') || '' };
  return { orderId: id, amount: p.price, content: content, bank: bank.account ? bank : null };
}

function normOrder(x) { return String(x || '').toUpperCase(); }
function findOrder(id) { return findRow('Orders', normOrder(id).slice(0, 40), normOrder); }

/* The order, only for the account that created it. An order id alone (a screenshot of the transfer note) shows nothing:
   someone else's order looks exactly like one that does not exist. */
function ownedOrder(b) {
  if (!b.account) fail('sign_in', 'Sign in first.');
  var rec = findOrder(b.orderId);
  if (!rec || !rec.values[2] || String(rec.values[2]) !== String(b.account)) fail('not_found', 'Order not found.');
  return rec;
}
function orderState(v) {
  var status = String(v[7] || 'pending').toLowerCase();
  var created = v[1] ? new Date(v[1]) : new Date();
  if (status === 'pending' && Date.now() - created.getTime() > ORDER_TTL_MINUTES * 60000) return 'expire';
  if (status === 'paid' && !v[8]) return 'issue';   // approved by hand in the sheet: no code yet
  return status;
}

function orderStatus(b) {
  var v = ownedOrder(b).values, st = orderState(v);
  if (st === 'paid') return { status: 'paid', code: String(v[8]) };
  if (st !== 'expire' && st !== 'issue') return { status: st };
  return withLock(function () {        // something to write: look again, now alone
    var rec = ownedOrder(b), v = rec.values, st = orderState(v), sh = sheet('Orders');
    if (st === 'expire') { sh.getRange(rec.row, 8).setValue('expired'); return { status: 'expired' }; }
    if (st === 'issue') {
      var code = issueCodeForOrder({ id: v[0], plan: v[4], account: v[2], email: v[3] });
      sh.getRange(rec.row, 9).setValue(code);
      if (!v[9]) sh.getRange(rec.row, 10).setValue(new Date());
      log('paid (manual)', v[0] + ' -> ' + code);
      return { status: 'paid', code: code };
    }
    return st === 'paid' ? { status: 'paid', code: String(v[8]) } : { status: st };
  });
}

/* SePay → /exec?hook=TOKEN. Matches the transfer note (TUNNxxxxxxxx) + amount. */
function webhook(token, p) {
  var want = prop('HOOK_TOKEN');
  if (!want || String(token) !== String(want)) {
    if (!cache().get('hook:refused')) { cache().put('hook:refused', '1', 600); log('webhook', 'refused (wrong or missing token)'); }   // at most one line per 10 min
    return json({ success: false });
  }
  return withLock(function () {
    var content = String(p.content || p.description || '').toUpperCase().replace(/\s+/g, '');
    var amount = +p.transferAmount || +p.amount || 0;
    if (p.transferType && String(p.transferType).toLowerCase() !== 'in') { log('webhook', 'ignored (outgoing) ' + content); return json({ success: true }); }
    var m = /TUNN([A-Z0-9]{8})/.exec(content);
    if (!m) { log('webhook', 'no order in note: ' + content + ' ' + amount); return json({ success: true }); }
    var rec = findOrder(m[1]);
    if (!rec) { log('webhook', 'unknown order ' + m[1]); return json({ success: true }); }
    var v = rec.values, sh = sheet('Orders');
    if (String(v[7]).toLowerCase() === 'paid') { log('webhook', 'already paid ' + m[1]); return json({ success: true }); }
    if (amount < +v[5]) { log('webhook', 'amount too low for ' + m[1] + ': ' + amount + ' < ' + v[5]); sh.getRange(rec.row, 8).setValue('underpaid'); return json({ success: true }); }
    var code = issueCodeForOrder({ id: v[0], plan: v[4], account: v[2], email: v[3] });
    sh.getRange(rec.row, 8, 1, 4).setValues([['paid', code, new Date(), String(p.id || p.referenceCode || '')]]);
    log('webhook', 'paid ' + m[1] + ' ' + amount + ' -> ' + code);
    return json({ success: true });
  });
}

/* ---------------------------------------------------------------- sheet menu */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('tunn.sat Premium')
    .addItem('Tạo code mới…', 'menuCreateCode')
    .addItem('Thu hồi code…', 'menuRevokeCode')
    .addItem('Reset thiết bị của code…', 'menuResetDevices')
    .addSeparator()
    .addItem('Cài đặt thanh toán (webhook)…', 'menuWebhook')
    .addItem('Đặt private key…', 'menuPrivateKey')
    .addItem('Set up sheets', 'setupSheets')
    .addToUi();
}


function setupSheets() {
  sheet('Codes'); sheet('Orders'); sheet('Log');
  try { SpreadsheetApp.getUi().alert('Sheets Codes, Orders and Log are ready.'); } catch (x) { /* not in UI */ }
}

function menuCreateCode() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Tạo code', 'Số tháng (để trống = không hết hạn):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var months = parseInt(r.getResponseText(), 10);
  var code = newCode();
  sheet('Codes').appendRow([code, months ? months + 'm' : 'manual', months ? addMonths(new Date(), months) : '', '', '', '', 'active', new Date(), '', 'manual']);
  ui.alert('Code mới:\n\n' + code);
}

function menuRevokeCode() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Thu hồi code', 'Nhập code:', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var rec = findCode(normCode(r.getResponseText()));
  if (!rec) return ui.alert('Không tìm thấy code.');
  sheet('Codes').getRange(rec.row, 7).setValue('revoked');
  ui.alert('Đã thu hồi.');
}

function menuResetDevices() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Reset thiết bị', 'Nhập code:', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var rec = findCode(normCode(r.getResponseText()));
  if (!rec) return ui.alert('Không tìm thấy code.');
  sheet('Codes').getRange(rec.row, 6).setValue('');
  ui.alert('Đã xoá danh sách thiết bị. Học sinh kích hoạt lại là dùng được.');
}

function menuWebhook() {
  var t = prop('HOOK_TOKEN');
  if (!t) { t = randomId(24); PropertiesService.getScriptProperties().setProperty('HOOK_TOKEN', t); }
  var html = HtmlService.createHtmlOutput(
    '<p style="font-family:sans-serif">Dán đoạn này ngay sau <b>/exec</b> trong link web app, rồi dùng link đó làm URL webhook trên SePay:</p>' +
    '<input style="width:100%;font-size:14px;padding:6px" readonly onclick="this.select()" value="?hook=' + t + '">'
  ).setWidth(460).setHeight(150);
  SpreadsheetApp.getUi().showModalDialog(html, 'Cài đặt thanh toán (webhook)');
}

function menuPrivateKey() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Private key', 'Dán nội dung file premium-private-key.json (JSON):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var txt = r.getResponseText().trim();
  try { var j = JSON.parse(txt); if (!j.d || !j.n) throw new Error('not a private key'); } catch (x) { return ui.alert('JSON không hợp lệ: ' + x.message); }
  PropertiesService.getScriptProperties().setProperty('PRIVATE_KEY_JWK', txt);
  ui.alert('Đã lưu private key vào Script Properties.');
}

/* ---------------------------------------------------------------- helpers */

var HEADERS = {
  Codes: ['CODE', 'PLAN', 'EXPIRES', 'ACCOUNT', 'EMAIL', 'DEVICES', 'STATUS', 'CREATED', 'ORDER', 'NOTE', 'REMOVALS', 'REBINDS'],
  Orders: ['ORDER', 'CREATED', 'ACCOUNT', 'EMAIL', 'PLAN', 'AMOUNT', 'CONTENT', 'STATUS', 'CODE', 'PAID_AT', 'TXN'],
  Log: ['TIME', 'EVENT', 'DETAIL']
};

function sheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(HEADERS[name]); sh.setFrozenRows(1); }
  return sh;
}
function log(event, detail) { try { sheet('Log').appendRow([new Date(), event, String(detail || '').slice(0, 500)]); } catch (x) { /* ignore */ } }
function prop(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function fail(code, message) { var e = new Error(message); e.apiError = code; throw e; }
function withLock(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { try { SpreadsheetApp.flush(); } catch (x) { /* keep the result */ } lock.releaseLock(); }
}
/* Rejection sampling: 256 is not a multiple of 31, so bytes 248-255 are thrown away to keep every letter equally likely. */
function randomId(n) {
  var len = CODE_ALPHABET.length, max = 256 - (256 % len), s = '';
  while (s.length < n) {
    var r = randomBytes(n);
    for (var i = 0; i < r.length && s.length < n; i++) if (r[i] < max) s += CODE_ALPHABET.charAt(r[i] % len);
  }
  return s;
}
function randomBytes(n) {
  var out = [];
  while (out.length < n) {
    var d = sha256(strBytes(Utilities.getUuid() + ':' + Utilities.getUuid() + ':' + new Date().getTime() + ':' + Math.random()));
    for (var i = 0; i < d.length && out.length < n; i++) out.push(d[i]);
  }
  return out;
}

/* ---------------------------------------------------------------- bytes */

function u8(signed) { var o = []; for (var i = 0; i < signed.length; i++) o.push(signed[i] & 255); return o; }
function b64ToBytes(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return u8(Utilities.base64Decode(s)); }
function bytesToB64(b) { return Utilities.base64Encode(b.map(function (x) { return x > 127 ? x - 256 : x; })); }
function b64url(b) { return bytesToB64(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function strBytes(s) { return u8(Utilities.newBlob(s).getBytes()); }
function sha256(bytes) { return u8(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes.map(function (x) { return x > 127 ? x - 256 : x; }))); }

function bytesToBig(b) { var h = '0x'; for (var i = 0; i < b.length; i++) h += (b[i] < 16 ? '0' : '') + b[i].toString(16); return b.length ? BigInt(h) : BigInt(0); }
function bigToBytes(x, len) {
  var h = x.toString(16); if (h.length % 2) h = '0' + h;
  var out = []; for (var i = 0; i < h.length; i += 2) out.push(parseInt(h.substr(i, 2), 16));
  while (out.length < len) out.unshift(0);
  return out;
}
function modPow(base, exp, mod) {
  var r = BigInt(1), b = base % mod, e = exp, zero = BigInt(0), one = BigInt(1), two = BigInt(2);
  while (e > zero) {
    if (e % two === one) r = (r * b) % mod;
    e = e / two; b = (b * b) % mod;
  }
  return r;
}

/* ---------------------------------------------------------------- RSA-OAEP (SHA-256) */

function rsaPrivateFromJwk(j) {
  var k = { n: bytesToBig(b64ToBytes(j.n)), e: bytesToBig(b64ToBytes(j.e)), d: bytesToBig(b64ToBytes(j.d)) };
  if (j.p) { k.p = bytesToBig(b64ToBytes(j.p)); k.q = bytesToBig(b64ToBytes(j.q)); k.dp = bytesToBig(b64ToBytes(j.dp)); k.dq = bytesToBig(b64ToBytes(j.dq)); k.qi = bytesToBig(b64ToBytes(j.qi)); }
  k.len = b64ToBytes(j.n).filter(function (x, i) { return i > 0 || x !== 0; }).length;
  return k;
}

function derRead(b, pos) {
  var tag = b[pos], len = b[pos + 1], off = pos + 2;
  if (len & 0x80) { var nb = len & 0x7f; len = 0; for (var i = 0; i < nb; i++) len = len * 256 + b[off + i]; off += nb; }
  return { tag: tag, start: off, len: len, end: off + len };
}

/* SubjectPublicKeyInfo → {n, e, len} */
function rsaPublicFromSpki(b) {
  try {
    var seq = derRead(b, 0);
    var alg = derRead(b, seq.start);
    var bit = derRead(b, alg.end);
    if (bit.tag !== 0x03) throw 0;
    var inner = derRead(b, bit.start + 1);
    var nI = derRead(b, inner.start);
    var eI = derRead(b, nI.end);
    var nB = b.slice(nI.start, nI.end); while (nB[0] === 0) nB = nB.slice(1);
    var eB = b.slice(eI.start, eI.end);
    if (nB.length < 256) throw 0; // 2048-bit minimum
    return { n: bytesToBig(nB), e: bytesToBig(eB), len: nB.length };
  } catch (x) {
    fail('bad_device', 'Invalid device key.');
  }
}

function deviceIdOf(spkiB64) {
  var b = b64ToBytes(spkiB64);
  rsaPublicFromSpki(b);
  return 'k_' + b64url(sha256(b)).slice(0, 32);
}

function mgf1(seed, len) {
  var out = [], c = 0;
  while (out.length < len) {
    var h = sha256(seed.concat([(c >>> 24) & 255, (c >>> 16) & 255, (c >>> 8) & 255, c & 255]));
    out = out.concat(h); c++;
  }
  return out.slice(0, len);
}
function xor(a, b) { var o = []; for (var i = 0; i < a.length; i++) o.push(a[i] ^ b[i]); return o; }
var LHASH = null;
function lHash() { if (!LHASH) LHASH = sha256([]); return LHASH; }

function oaepEncrypt(pub, msg) {
  var k = pub.len, hLen = 32;
  if (msg.length > k - 2 * hLen - 2) fail('bad_request', 'Message too long.');
  var ps = []; for (var i = 0; i < k - msg.length - 2 * hLen - 2; i++) ps.push(0);
  var db = lHash().concat(ps, [1], msg);
  var seed = randomBytes(hLen);
  var maskedDb = xor(db, mgf1(seed, k - hLen - 1));
  var maskedSeed = xor(seed, mgf1(maskedDb, hLen));
  var em = [0].concat(maskedSeed, maskedDb);
  return bigToBytes(modPow(bytesToBig(em), pub.e, pub.n), k);
}

function oaepDecrypt(priv, c) {
  var k = priv.len, hLen = 32;
  var C = bytesToBig(c), m;
  if (priv.p) {
    var m1 = modPow(C % priv.p, priv.dp, priv.p);
    var m2 = modPow(C % priv.q, priv.dq, priv.q);
    var h = (priv.qi * ((m1 - m2 + priv.p) % priv.p)) % priv.p;
    m = m2 + h * priv.q;
  } else m = modPow(C, priv.d, priv.n);
  var em = bigToBytes(m, k);
  var maskedSeed = em.slice(1, 1 + hLen), maskedDb = em.slice(1 + hLen);
  var seed = xor(maskedSeed, mgf1(maskedDb, hLen));
  var db = xor(maskedDb, mgf1(seed, k - hLen - 1));
  var lh = lHash();
  for (var i = 0; i < hLen; i++) if (db[i] !== lh[i]) fail('bad_request', 'Decryption failed.');
  var j = hLen;
  while (j < db.length && db[j] === 0) j++;
  if (em[0] !== 0 || db[j] !== 1) fail('bad_request', 'Decryption failed.');
  return db.slice(j + 1);
}
