/*
 * Premium: unlock codes, device keys, decryption, bank-transfer payment.
 * Global: Premium
 *
 * Security model (do not weaken):
 * - Each Premium test file is AES-256-GCM encrypted with its own random key; that
 *   key is wrapped with the site RSA public key (assets/premium-key.json).
 * - This browser owns a non-extractable RSA-OAEP key pair in IndexedDB. Every
 *   request sends the public key (SPKI). The server checks the code + account,
 *   unwraps the file key with the private key it alone holds, and re-wraps it
 *   for THIS device's public key. The page unwraps it straight into a
 *   non-extractable AES key. Copying browser data to another browser is useless.
 * - A license belongs to the signed-in account. Signing out or switching
 *   accounts locks Premium again; signing back in with the same account restores it.
 * - Same account on another device: whenever a device holds a license it also saves the code in
 *   the student's own Firestore profile (users/{uid}.premium, readable only by that student). After
 *   sign-in on a new device the page reads it from there and activates it for THIS device. A code
 *   works on at most 2 devices — enforced by the server; a third device is told so and can free a
 *   slot ("Your devices"). No extra Google permission is needed on the Apps Script side.
 * - A "device" is the PHYSICAL device, not the browser: the page sends a friendly device name
 *   (MacBook / iPhone / Android …) and a hardware fingerprint (OS + screen size + touch). When both
 *   slots are taken, the server (3.2.0+) recognises the same machine behind a new browser/profile
 *   (or cleared site data) and moves its slot to the new key, a few times per 30 days. "Your devices"
 *   shows the device name, never a key id.
 */
(function (global) {
  'use strict';
  var U = global.U;
  var CFG = (global.APP_CONFIG || {}).premium || {};
  var LIC = 'tunn.license';
  var DEVICE = 'device.key.v1';
  var REMOVED = 'tunn.premium.removed';   // uid whose Premium was removed from THIS device (no automatic restore until asked)
  var listeners = [];

  /* Physical-device name for the device list, e.g. "MacBook", "iPhone",
     "Android". This is the DEVICE, not the browser: a MacBook stays a
     MacBook whether the student opens it in Chrome or Safari, and the
     name is what "Your devices" shows (never a key id). */
  function deviceName() {
    var ua = (global.navigator && global.navigator.userAgent) || '';
    if (/iPhone/.test(ua)) return 'iPhone';
    if (/iPad/.test(ua)) return 'iPad';
    if (/Android/.test(ua)) return 'Android';
    if (/Windows/.test(ua)) return 'Windows PC';
    if (/Mac OS X|Macintosh/.test(ua)) return 'MacBook';
    if (/CrOS/.test(ua)) return 'Chromebook';
    if (/Linux/.test(ua)) return 'Linux PC';
    return 'Unknown device';
  }

  /* Fingerprint of the PHYSICAL device (the same in every browser on
     the same machine): OS + screen size + touch points. CPU cores and
     colour depth are left out on purpose: Safari and Chrome report
     different values on the same Mac. The server uses it to recognise the same device behind a
     new browser/profile (or cleared site data) so it does NOT consume
     a second slot. A plain string hash is enough — this is an identity
     hint, not a secret; the RSA key pair remains the proof of device. */
  function deviceFp() {
    try {
      var nav = global.navigator || {}, scr = global.screen || {};
      var ua = nav.userAgent || '';
      var os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : 'other';
      var w = scr.width || 0, h = scr.height || 0;   // min/max: turning a phone must not change it
      var s = [os, Math.min(w, h), Math.max(w, h), nav.maxTouchPoints ? 1 : 0].join('|');
      var h1 = 5381, h2 = 5381, i;
      for (i = 0; i < s.length; i++) { h1 = ((h1 << 5) + h1 + s.charCodeAt(i)) | 0; h2 = ((h2 << 5) + h2 + s.charCodeAt(s.length - 1 - i)) | 0; }
      return ((h1 >>> 0).toString(16) + (h2 >>> 0).toString(16));
    } catch (e) { return ''; }
  }

  function api(action, payload) {
    if (!CFG.api) return Promise.reject(err('not_configured', 'Premium is not set up yet.'));
    var body = Object.assign({ action: action, v: 4, deviceName: deviceName(), deviceFp: deviceFp() }, payload || {});
    return fetch(CFG.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var j;
        try { j = JSON.parse(t); } catch (e) { throw err('bad_response', 'The Premium server sent an unexpected reply. Is the Apps Script deployed as a web app?'); }
        if (!j.ok) throw err(j.error || 'error', j.message || MESSAGES[j.error] || 'Request failed.');
        return j;
      }, function (e) {
        if (e && e.code) throw e;
        throw err('offline', 'Could not reach the Premium server. Check your connection.');
      });
  }
  function err(code, message) { var e = new Error(message); e.code = code; return e; }

  var MESSAGES = {
    not_found: 'This code does not exist. Check for typos.',
    revoked: 'This code has been disabled. Contact us for help.',
    expired: 'This code has expired. Renew Premium to continue.',
    device_limit: 'Your Premium is already active on 2 devices.',
    device_removed: 'This device was removed from your Premium.',
    no_license: 'No Premium was found for this account.',
    remove_limit: 'You can free up to 3 devices every 30 days. Contact us to reset the list.',
    other_account: 'This code belongs to another account. Sign in with the account that activated it.',
    sign_in: 'Sign in first.',
    bad_device: 'This browser could not prove its device key. Reload and try again.',
    bad_plan: 'Unknown plan.',
    rate_limited: 'Too many requests. Please wait a few minutes and try again.',
    not_premium: 'This test is not Premium.',
    server_key: 'The server is missing its private key (PRIVATE_KEY_JWK).'
  };

  /* ---- device key ----------------------------------------------------------- */
  var deviceP = null;
  function device() {
    if (deviceP) return deviceP;
    deviceP = U.idbGet(DEVICE).then(function (kp) {
      if (kp && kp.privateKey && kp.publicKey) return kp;
      return global.crypto.subtle.generateKey(
        { name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
        false, ['wrapKey', 'unwrapKey', 'encrypt', 'decrypt']
      ).then(function (nk) { return U.idbSet(DEVICE, nk).then(function () { return nk; }); });
    }).then(function (kp) {
      return global.crypto.subtle.exportKey('spki', kp.publicKey).then(function (spki) {
        return { pair: kp, spki: U.bytesToB64(spki) };
      });
    });
    deviceP.catch(function () { deviceP = null; });
    return deviceP;
  }

  /* ---- license --------------------------------------------------------------- */
  function license() { return U.lsGet(LIC, null); }
  function account() { var u = global.Auth && global.Auth.user(); return u ? u.uid : null; }
  function active() {
    var l = license(), a = account();
    if (!l || !a) return false;
    if (l.account && l.account !== a) return false;
    if (l.expires && new Date(l.expires).getTime() < Date.now()) return false;
    return true;
  }

  function emit() { listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }

  /* ---- decrypt ---------------------------------------------------------------- */
  function cacheKey(id) { return 'tk.' + id; }

  function unlockOne(entry, lic, dev) {
    var enc = entry.enc;
    return U.idbGet(cacheKey(entry.id)).then(function (cached) {
      if (cached && cached.account === lic.account && cached.code === lic.code && cached.wk === enc.wk) return cached.wrapped;
      return api('key', { code: lic.code, account: lic.account, deviceKey: dev.spki, id: entry.id, wk: enc.wk }).then(function (r) {
        if (!r.wrapped) throw err('bad_response', 'Server returned an unwrapped key; refusing.');
        return U.idbSet(cacheKey(entry.id), { account: lic.account, code: lic.code, wk: enc.wk, wrapped: r.key }).then(function () { return r.key; });
      });
    }).then(function (wrappedB64) {
      return global.crypto.subtle.unwrapKey('raw', U.b64ToBytes(wrappedB64), dev.pair.privateKey, { name: 'RSA-OAEP' }, { name: 'AES-GCM' }, false, ['decrypt']);
    }).then(function (aes) {
      return global.crypto.subtle.decrypt({ name: 'AES-GCM', iv: U.b64ToBytes(enc.iv), additionalData: new TextEncoder().encode(entry.id) }, aes, U.b64ToBytes(enc.ct));
    }).then(function (plain) {
      global.SATLibrary.unlock(entry.id, new TextDecoder().decode(plain));
    });
  }

  var unlocking = null;
  var badDeviceWarned = false;   // toast the unregistered-device case once per page load
  function unlockAll() {
    if (!active()) { global.SATLibrary.relock(); return Promise.resolve(0); }
    if (unlocking) return unlocking;
    var lic = license();
    /* Lazy loading: index-only Premium entries have no enc until their file
       runs registerEncrypted — load those files first, then unlock. */
    var need = global.SATLibrary.all().filter(function (e) { return e.locked && e.premium && !e.enc && e.file; });
    unlocking = Promise.all(need.map(function (e) { return global.SATLibrary.loadFile(e.file); })).then(function () {
      var locked = global.SATLibrary.all().filter(function (e) { return e.locked && e.enc; });
      if (!locked.length) return 0;
      return device();
    }).then(function (dev) {
      if (typeof dev === 'number') return dev;
      var locked = global.SATLibrary.all().filter(function (e) { return e.locked && e.enc; });
      var n = 0, errors = [];
      // a few at a time: friendly to Apps Script quotas
      var queue = locked.slice();
      function worker() {
        var e = queue.shift();
        if (!e) return Promise.resolve();
        return unlockOne(e, lic, dev).then(function () { n++; }, function (x) { errors.push(x); }).then(worker);
      }
      return Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]).then(function () {
        if (errors.length) {
          var fatal = errors.filter(function (x) { return /revoked|expired|other_account|not_found|device_limit|device_removed/.test(x.code); })[0];
          if (fatal) { handleFatal(fatal); }
          else if (n === 0) U.toast(errors[0].message || 'Premium tests could not be unlocked.', 'warn');
          else {
            /* A test that needs the server stays locked while older tests open
               from cache when this device is no longer registered (bad_device).
               Say so once per page load instead of failing silently. */
            var bd = errors.filter(function (x) { return x.code === 'bad_device'; })[0];
            if (bd && !badDeviceWarned) { badDeviceWarned = true; U.toast(bd.message || MESSAGES.bad_device, 'warn'); }
          }
        }
        return n;
      });
    }).then(function (n) { unlocking = null; if (n) emit(); return n; }, function (e) { unlocking = null; console.error(e); return 0; });
    return unlocking;
  }

  function handleFatal(e) {
    var l = license();
    if (l) { l.problem = e.code; U.lsSet(LIC, l); }
    if (e.code === 'expired' || e.code === 'revoked' || e.code === 'not_found' || e.code === 'device_removed') {
      /* Removed from the device list: stay locked here until the user asks to come back, otherwise a
         device freed on purpose would take its slot straight back. */
      if (e.code === 'device_removed' && account()) U.lsSet(REMOVED, account());
      U.lsDel(LIC); global.SATLibrary.relock(); emit();
    }
    U.toast(e.message, 'warn');
  }

  /* ---- expiry: revoke mid-session -------------------------------------------
     active() already returns false once the license's expiry passes, and
     unlockAll() relocks on a fresh load — but a tab left open past the
     expiry instant keeps its already-decrypted tests until the next reload
     or sign-out, because nothing re-checks the clock. Close that window:
     arm a one-shot timer for the expiry instant; when it fires, relock
     immediately, then try a renewal (a manual restore re-activates if the
     code was extended). onFocus does the same check for a tab that was in
     the background when the timer should have fired. */
  var expiryTimer = null;
  function onExpiryTimer() {
    expiryTimer = null;
    if (!license()) return;   // already gone (signed out / removed / fatal)
    if (expireNow()) restoreLicense({ manual: true });   // renewal? re-activate
    else scheduleExpiryCheck();   // expiry moved later: re-arm
  }
  function scheduleExpiryCheck() {
    if (expiryTimer) { clearTimeout(expiryTimer); expiryTimer = null; }
    var l = license();
    if (!l || !l.expires) return;
    var ms = new Date(l.expires).getTime() - Date.now();
    if (ms <= 0) {
      // At/past the expiry instant (timer fired on the exact boundary):
      // re-check in a second, when the expiry is unambiguously past.
      expiryTimer = setTimeout(onExpiryTimer, 1000);
      return;
    }
    // setTimeout caps at 2^31-1 ms (~24.8 days); a 1–3 month license is
    // longer, so cap the delay and re-arm when it fires instead of
    // overflowing into an immediate fire.
    expiryTimer = setTimeout(onExpiryTimer, Math.min(ms, 2147483647));
  }
  function expireNow() {
    /* Expired local license, no successful restore: drop it and relock now
       instead of leaving already-decrypted tests open. Returns true if it
       expired something. */
    var l = license();
    if (!l || !l.expires || new Date(l.expires).getTime() >= Date.now()) return false;
    U.lsDel(LIC); global.SATLibrary.relock(); emit();
    U.toast(MESSAGES.expired, 'warn');
    return true;
  }

  function recheck() {
    var l = license();
    if (!l || !active()) return;
    var hours = CFG.recheckHours || 1;
    if (l.checkedAt && Date.now() - l.checkedAt < hours * 3600e3) return;
    device().then(function (dev) {
      return api('check', { code: l.code, account: l.account, deviceKey: dev.spki });
    }).then(function (r) {
      var cur = license(); if (!cur) return;
      cur.checkedAt = Date.now(); cur.expires = r.expires || cur.expires; cur.plan = r.plan || cur.plan;
      U.lsSet(LIC, cur); scheduleExpiryCheck(); emit();
    }).catch(function (e) {
      if (/revoked|expired|not_found|other_account|device_removed/.test(e.code)) handleFatal(e);
      // offline: keep working with the cached license
    });
  }

  /* ---- activation ---------------------------------------------------------------- */
  function normCode(c) {
    var s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.indexOf('TUNN') === 0) s = s.slice(4);
    if (s.length !== 12) return null;
    return 'TUNN-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12);
  }

  /* License activation only (one server call): saves the license and
     refreshes the UI immediately. Decrypting the 22 test files (one key
     call each) runs after, in the background — the pay flow shows the
     success screen as soon as the license lands instead of waiting for
     every file to decrypt (that wait was the "Premium lên chậm" after
     payment). */
  function activateLicense(code) {
    var u = global.Auth && global.Auth.user();
    if (!u) return Promise.reject(err('sign_in', MESSAGES.sign_in));
    var c = normCode(code);
    if (!c) return Promise.reject(err('format', 'Codes look like TUNN-7KQ4-M2XD-9HPK.'));
    return device().then(function (dev) {
      return api('activate', { code: c, account: u.uid, email: u.email, deviceKey: dev.spki });
    }).then(function (r) {
      U.lsDel(REMOVED);
      U.lsSet(LIC, { code: c, account: u.uid, email: u.email, expires: r.expires || null, plan: r.plan || '', activatedAt: Date.now(), checkedAt: Date.now() });
      scheduleExpiryCheck();
      cloudSave(license());          // so the account's other devices can unlock themselves
      emit();
      return { code: c, expires: r.expires, plan: r.plan || '' };
    });
  }

  /* ---- same account, another device ---------------------------------------------------- */
  var restoring = null, lastRestoreAt = 0, limitShown = false, devModal = null;
  function removedHere() { var a = account(); return !!a && U.lsGet(REMOVED, null) === a; }

  /* The license lives with the account: keep a copy of the code in the student's own Firestore profile. */
  function cloudSave(lic) {
    var db = global.Auth && global.Auth.db && global.Auth.db(), u = global.Auth && global.Auth.user();
    if (!db || !u || u.dev || !lic || !lic.code || (lic.account && lic.account !== u.uid)) return Promise.resolve(false);
    return db.collection('users').doc(u.uid).set({ premium: { code: lic.code, plan: lic.plan || '', expires: lic.expires || null, at: Date.now() } }, { merge: true })
      .then(function () { return true; }, function () { return false; });
  }
  function cloudCode() {
    var db = global.Auth && global.Auth.db && global.Auth.db(), u = global.Auth && global.Auth.user();
    if (!db || !u || u.dev) return Promise.resolve(null);
    return db.collection('users').doc(u.uid).get().then(function (snap) {
      var d = snap && snap.exists ? snap.data() : null;
      return d && d.premium && d.premium.code ? String(d.premium.code) : null;
    }, function () { return null; });
  }
  /* The account's code: this device's license, else the copy in the profile. */
  function myCode() {
    var l = license();
    return l && l.code && (!l.account || l.account === account()) ? Promise.resolve(l.code) : cloudCode();
  }

  /* Take a device slot for THIS device with the code stored in the account's profile.
     -> {ok, restored?, reason?}. reasons: no_user | removed | throttled | device_limit | no_license | expired | <error code> */
  function restoreLicense(o) {
    o = o || {};
    var u = global.Auth && global.Auth.user();
    if (!u || u.dev || !CFG.api) return Promise.resolve({ ok: false, reason: 'no_user' });
    if (active()) return Promise.resolve({ ok: true, already: true });
    if (!o.manual && removedHere()) return Promise.resolve({ ok: false, reason: 'removed' });
    if (restoring) return restoring;
    if (!o.manual && Date.now() - lastRestoreAt < 60000) return Promise.resolve({ ok: false, reason: 'throttled' });
    lastRestoreAt = Date.now();
    restoring = cloudCode().then(function (code) {
      if (!code) throw err('no_license', MESSAGES.no_license);
      return device().then(function (dev) {
        return api('activate', { code: code, account: u.uid, email: u.email, deviceKey: dev.spki });
      }).then(function (r) { return { code: code, r: r }; });
    }).then(function (x) {
      U.lsDel(REMOVED);
      U.lsSet(LIC, { code: x.code, account: u.uid, email: u.email, expires: x.r.expires || null, plan: x.r.plan || '', activatedAt: Date.now(), checkedAt: Date.now() });
      scheduleExpiryCheck();
      emit();
      return unlockAll().then(function (n) { return { ok: true, restored: true, unlocked: n }; });
    }, function (e) {
      if (e.code === 'not_found' || e.code === 'revoked') e = err('no_license', MESSAGES.no_license);
      if (e.code === 'no_license' || e.code === 'expired') lastRestoreAt = Date.now() + 120000;   // nothing to restore: look again in ~3 min, not every focus
      return { ok: false, reason: e.code || 'error', error: e };
    }).then(function (r) { restoring = null; return r; });
    return restoring;
  }

  /* Signed in, no license on this device: look for the account's Premium (new device, cleared data, paid elsewhere). */
  function autoRestore() {
    return restoreLicense().then(function (r) {
      if (r.restored) U.toast('Premium is active on this device.', 'ok');
      else if (r.reason === 'device_limit' && !limitShown) { limitShown = true; Premium.openDevices({ limit: true }); }
      return r;
    });
  }

  var lastFocusUnlockAt = 0;
  function onFocus() {
    if (!global.Auth || !global.Auth.signedIn() || (global.document && global.document.visibilityState === 'hidden')) return;
    /* A Premium test published after this device's last unlock stays locked
       until unlockAll runs again — re-run it (throttled) when the app comes
       back, so newly published tests open without a sign-out. */
    if (active()) {
      if (Date.now() - lastFocusUnlockAt > 60000) { lastFocusUnlockAt = Date.now(); unlockAll().then(recheck); }
      else recheck();
    } else {
      /* Expired while this tab was in the background: relock now instead of
         leaving already-decrypted tests open until the next reload. A
         renewal is still picked up — autoRestore re-activates first, and
         expireNow only runs if it did not restore. */
      autoRestore().then(function (r) { if (!r.restored) expireNow(); });
    }
  }

  function activate(code) {
    return activateLicense(code).then(function (r) {
      return unlockAll().then(function (n) { return { unlocked: n, expires: r.expires }; });
    });
  }

  /* ---- UI ------------------------------------------------------------------------- */
  function lockedCount() { return global.SATLibrary.all().filter(function (e) { return e.locked; }).length; }

  function expiresText(l) {
    if (!l || !l.expires) return 'No expiry';
    return 'Active until ' + U.fmtDate(l.expires);
  }

  /* "Your devices" list: this account's devices (from the server), with Remove buttons. */
  function renderDevices(host, o) {
    function draw(r) {
      var left = r.removalsLeft;
      host.innerHTML = '<ul class="pr-devs">' + r.devices.map(function (d) {
        return '<li><span class="pr-dev-name"><b>' + U.esc(d.name || 'Unknown device') + '</b>' + (d.current ? ' <span class="pill is-mint">This device</span>' : '') +
          '<small>' + (d.seen ? 'Last used ' + U.esc(U.fmtDate(d.seen)) : 'Last used: unknown') + '</small></span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-dev-remove="' + U.esc(d.id) + '"' + (left < 1 ? ' disabled' : '') + '>Remove</button></li>';
      }).join('') + '</ul>' +
        '<p class="muted small">' + r.devices.length + ' of ' + r.max + ' devices in use. ' +
        (left < 1 ? 'You have used all removals for the last 30 days — contact us to reset the list.' : 'You can remove up to ' + left + ' more in the next 30 days.') + '</p>';
    }
    function fail(e) { host.innerHTML = '<p class="muted small">' + U.esc(e.code === 'no_license' || e.code === 'expired' ? 'No active Premium on this account.' : e.message || 'Could not load devices.') + '</p>'; }
    Promise.all([device(), myCode()]).then(function (v) {
      var dev = v[0], code = v[1], uid = account();
      if (!code) return fail(err('no_license', MESSAGES.no_license));
      function load() { return api('devices', { deviceKey: dev.spki, code: code, account: uid }).then(draw, fail); }
      load();
      host.onclick = function (ev) {
        var b = ev.target.closest('[data-dev-remove]');
        if (!b) return;
        b.disabled = true;
        var id = b.getAttribute('data-dev-remove');
        api('removeDevice', { deviceKey: dev.spki, code: code, account: uid, remove: id }).then(function (r) {
          draw(r);
          var stillHere = r.devices.some(function (d) { return d.current; });
          if (!stillHere && license()) {      // this very device was removed
            if (account()) U.lsSet(REMOVED, account());
            U.lsDel(LIC); global.SATLibrary.relock(); emit();
            U.toast('This device was removed from your Premium.', 'warn');
          } else if (!stillHere && o.restoreAfter) {   // a slot is free now: take it
            restoreLicense({ manual: true }).then(function (x) {
              if (x.restored) { U.toast('Premium is active on this device.', 'ok'); if (o.modal) o.modal.close(true); }
            });
          } else U.toast('Device removed.', 'ok');
        }, function (e) { b.disabled = false; U.toast(e.message, 'warn'); });
      };
    }, fail);
  }

  var Premium = {
    configured: function () { return !!CFG.api; },
    active: active,
    license: license,
    onChange: function (fn) { listeners.push(fn); },
    unlockAll: unlockAll,
    lockedCount: lockedCount,
    normCode: normCode,
    device: device,
    api: api,

    init: function () {
      if (global.Auth) global.Auth.onChange(function () {
        if (!global.Auth.signedIn()) { U.lsDel(REMOVED); limitShown = false; }
        if (active()) { cloudSave(license()); scheduleExpiryCheck(); unlockAll().then(recheck); }
        else { global.SATLibrary.relock(); emit(); autoRestore(); }
      });
      global.addEventListener('focus', onFocus);
      if (global.document) global.document.addEventListener('visibilitychange', onFocus);
      if (active()) { cloudSave(license()); scheduleExpiryCheck(); return unlockAll().then(function (n) { recheck(); return n; }); }   // also covers licenses activated before this feature
      autoRestore();   // not awaited: the page must not wait for the network
      return Promise.resolve(0);
    },
    restore: restoreLicense,
    activate: activate,
    removedHere: removedHere,

    /* Thin bar on the dashboard: only when something is still locked. */
    barHtml: function () {
      var n = lockedCount();
      if (!n || active()) return '';
      return '<div class="pr-bar">' + U.icon('lock') + '<span><b>' + n + ' Premium test' + (n === 1 ? '' : 's') + '</b> are locked.</span>' +
        '<button type="button" class="btn btn-sm btn-primary" data-premium-pay>Pay now</button></div>';
    },

    /* Right-panel card */
    cardHtml: function () {
      var l = license(), on = active();
      if (on) {
        var n = lockedCount();
        return '<section class="aside-card pr-card is-on"><div class="aside-eyebrow">' + U.icon('star') + 'PREMIUM</div>' +
          '<h3>Premium is active</h3><p>' + U.esc(expiresText(l)) + '. ' + (n ? n + ' Premium test' + (n === 1 ? '' : 's') + ' still locked on this device — open one to retry unlocking.' : 'Every Premium test is unlocked on this device.') + '</p>' +
          '<div class="pr-card-actions"><button type="button" class="btn btn-sm btn-ghost" data-premium-pay>Extend</button>' +
          '<button type="button" class="link-btn" data-premium-details>Details</button></div></section>';
      }
      var plans = CFG.plans || [];
      function planByMonths(m) { for (var i = 0; i < plans.length; i++) if (plans[i].months === m) return plans[i]; return null; }
      var p1 = planByMonths(1), p3 = planByMonths(3);
      var priceHtml = (p1 && p3)
        ? '<div class="pr-hero-price"><b>' + U.money(p1.price) + '</b><span>/month</span></div>' +
          '<p class="pr-hero-price2">or ' + U.money(p3.price) + ' for ' + p3.months + ' months</p>'
        : '';
      var checksHtml = ['Real Question Bank', 'Advanced Tests', 'Full Practice Tests', 'Monthly Prediction Tests', 'Fresh tests right after each SAT'].map(function (c) {
        return '<li><span class="pr-hero-check">✓</span><span>' + U.esc(c) + '</span></li>';
      }).join('');
      return '<section class="pr-hero"><div class="pr-hero-eyebrow"><span class="pr-hero-star">☆</span>PREMIUM</div>' +
        '<h3>Unlock everything</h3>' +
        '<ul class="pr-hero-checks">' + checksHtml + '</ul>' +
        '<p class="pr-hero-short">Question Bank, Advanced, Full &amp; Prediction Tests</p>' +
        priceHtml +
        '<button type="button" class="pr-hero-upgrade" data-premium-pay>Upgrade to Premium</button>' +
        '<div class="pr-hero-compare"><button type="button" class="link-btn" data-premium-code>Unlock with a code</button>' +
        (removedHere() ? ' · <button type="button" class="link-btn" data-premium-restore>Use Premium on this device</button>' : '') + '</div></section>';
    },

    openCode: function () {
      if (!global.Auth.signedIn()) return global.Auth.openDialog('login').then(function (ok) { if (ok && global.Auth.signedIn()) return Premium.openCode(); });
      if (!Premium.configured()) return U.modal({ title: 'Premium', html: '<p>Premium is coming soon.</p>', actions: [{ label: 'OK', kind: 'btn-primary' }] });
      return U.modal({
        title: 'Unlock with a code',
        html: '<form class="pr-form" data-code-form><label class="field"><span>Premium code</span><input name="code" placeholder="TUNN-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24"></label>' +
          '<p class="auth-err" role="alert" hidden></p><button type="submit" class="btn btn-primary btn-block">Unlock</button>' +
          '<p class="muted small">A code works on up to ' + (CFG.maxDevices || 2) + ' devices and stays with the account you are signed in with' +
          (CFG.contact ? '. Need a code? <a href="' + U.esc(CFG.contact) + '" target="_blank" rel="noopener">Contact us</a>.' : '.') + '</p></form>',
        onMount: function (box, m) {
          var form = box.querySelector('[data-code-form]'), e = box.querySelector('.auth-err'), btn = form.querySelector('button');
          form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            btn.disabled = true; btn.textContent = 'Checking…'; e.hidden = true;
            activate(form.code.value).then(function (r) {
              m.close(true);
              U.toast('Premium is active! ' + r.unlocked + ' test' + (r.unlocked === 1 ? '' : 's') + ' unlocked.', 'ok');
            }).catch(function (x) {
              e.textContent = x.message; e.hidden = false; btn.disabled = false; btn.textContent = 'Unlock';
            });
          });
        }
      });
    },

    openDetails: function () {
      var l = license();
      return U.modal({
        title: 'Your Premium',
        html: '<dl class="kv"><dt>Code</dt><dd><code>' + U.esc(l ? l.code : '') + '</code></dd><dt>Status</dt><dd>' + U.esc(expiresText(l)) + '</dd><dt>Account</dt><dd>' + U.esc(l ? l.email : '') + '</dd></dl>' +
          '<h4 class="pr-dev-h">Your devices</h4><div data-devices><p class="muted small">Loading…</p></div>' +
          '<p class="muted small">Premium follows your account: sign in on a new device and it unlocks by itself. It works on up to ' + (CFG.maxDevices || 2) + ' devices at a time. Keep the code private.</p>',
        onMount: function (box) { renderDevices(box.querySelector('[data-devices]'), {}); },
        actions: [{ label: 'Close', kind: 'btn-primary' }]
      });
    },

    /* Shown when a third device signs in: free a slot, then Premium switches on here. */
    openDevices: function (o) {
      o = o || {};
      if (devModal) return devModal;      // never stack two of these windows (focus + sign-in can both ask)
      devModal = U.modal({
        title: o.limit ? 'Premium is on 2 devices' : 'Your devices',
        html: '<p>' + (o.limit ? 'Your Premium works on up to ' + (CFG.maxDevices || 2) + ' devices at a time, and both are in use. Remove a device you no longer use, and Premium turns on here.' : 'Premium works on up to ' + (CFG.maxDevices || 2) + ' devices at a time.') + '</p>' +
          '<div data-devices><p class="muted small">Loading…</p></div>',
        onMount: function (box, m) { renderDevices(box.querySelector('[data-devices]'), { modal: m, restoreAfter: !!o.limit }); },
        actions: [{ label: 'Not now', kind: 'btn-ghost' }]
      }).then(function (v) { devModal = null; return v; });
      return devModal;
    },

    /* Pay now → choose plan → VietQR → wait for SePay webhook → Premium is active! */
    openPay: function () {
      if (!global.Auth.signedIn()) return global.Auth.openDialog('login').then(function (ok) { if (ok && global.Auth.signedIn()) return Premium.openPay(); });
      if (!Premium.configured()) return U.modal({ title: 'Premium', html: '<p>Payments are coming soon.</p>', actions: [{ label: 'OK', kind: 'btn-primary' }] });
      var plans = CFG.plans || [];
      var poll = null;
      var paidPlan = null;
      function planByMonths(ms) { for (var i = 0; i < plans.length; i++) if (plans[i].months === ms) return plans[i]; return null; }
      var p1 = planByMonths(1), p3 = planByMonths(3);
      function num(n) { return Math.round(n).toLocaleString('en-US'); }
      var scanSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/></svg>';
      var planHtml;
      if (p1 && p3) {
        var save = p1.price * p3.months - p3.price;
        planHtml = '<div class="pay-step pay-hero" data-step="plan">' +
          '<div class="pay-hero-head">' +
            '<div class="pay-hero-brand"><b>tunn.sat</b><span class="pay-hero-badge">PREMIUM</span></div>' +
            '<h3>More practice. More progress.</h3>' +
            '<p>Build your confidence with Premium SAT practice.</p>' +
          '</div>' +
          '<p class="pay-hero-label">CHOOSE YOUR PLAN</p>' +
          '<div class="pay-hero-plans">' +
            '<label class="pay-hero-plan"><input type="radio" name="plan" value="' + U.esc(p1.id) + '"><span class="pay-hero-card">' +
              '<span class="pay-hero-top"><b>' + U.esc(p1.label) + '</b><span class="pay-hero-radio">✓</span></span>' +
              '<span class="pay-hero-big">' + num(p1.price) + '</span>' +
              '<span class="pay-hero-per">' + U.money(p1.price) + ' / month</span>' +
              '<span class="pay-hero-foot">Flexible, focused practice</span>' +
            '</span></label>' +
            '<label class="pay-hero-plan"><input type="radio" name="plan" value="' + U.esc(p3.id) + '" checked><span class="pay-hero-card">' +
              '<span class="pay-hero-top"><b>' + U.esc(p3.label) + '</b><span class="pay-hero-radio">✓</span></span>' +
              '<span class="pay-hero-big">' + num(p3.price) + '</span>' +
              '<span class="pay-hero-per">' + U.money(Math.round(p3.price / p3.months)) + ' / month</span>' +
              '<span class="pay-hero-save">Save ' + U.money(save) + '</span>' +
            '</span></label>' +
          '</div>' +
          '<div class="pay-hero-total"><span>Total today</span><b data-pay-total>' + U.money(p3.price) + '</b></div>' +
          '<p class="auth-err" role="alert" hidden></p>' +
          '<button type="button" class="pay-hero-go" data-pay-go>Continue · ' + U.money(p3.price) + ' →</button>' +
          '<p class="pay-hero-foot2"><span class="pay-hero-scan">' + scanSvg + '</span>Bank transfer via VietQR</p>' +
          '<button type="button" class="icon-btn pay-hero-x" data-pay-x aria-label="Close">' + U.icon('x') + '</button>' +
        '</div>';
      } else {
        planHtml = '<div class="pay-step" data-step="plan"><p>Choose a plan:</p><div class="pay-plans">' +
          plans.map(function (p, i) {
            return '<label class="pay-plan"><input type="radio" name="plan" value="' + U.esc(p.id) + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + U.esc(p.label) + '</b><em>' + U.money(p.price) + '</em></span></label>';
          }).join('') + '</div><p class="auth-err" role="alert" hidden></p>' +
          '<button type="button" class="btn btn-primary btn-block" data-pay-go>Continue to payment</button></div>';
      }
      return U.modal({
        title: 'Get Premium',
        wide: true,
        html: '<div class="pay" data-pay>' + planHtml +
          '<div class="pay-step" data-step="qr" hidden></div>' +
          '<div class="pay-step" data-step="done" hidden></div></div>',
        onMount: function (box, m) {
          var root = box.querySelector('[data-pay]');
          var hero = !!root.querySelector('.pay-hero');
          function show(step) { U.$$('.pay-step', root).forEach(function (s) { s.hidden = s.getAttribute('data-step') !== step; }); box.classList.toggle('pay-no-head', (hero && step === 'plan') || step === 'done'); }
          var e = root.querySelector('.auth-err');
          var totalEl = root.querySelector('[data-pay-total]');
          var goBtn = root.querySelector('[data-pay-go]');
          function syncPlan() {
            if (!goBtn) return;
            var inp = root.querySelector('input[name=plan]:checked');
            var pl = inp && plans.filter(function (p) { return p.id === inp.value; })[0];
            if (!pl) return;
            if (totalEl) totalEl.textContent = U.money(pl.price);
            goBtn.textContent = totalEl ? 'Continue · ' + U.money(pl.price) + ' →' : 'Continue to payment';
          }
          root.addEventListener('change', function (ev) { if (ev.target && ev.target.name === 'plan') syncPlan(); });
          root.addEventListener('click', function (ev) {
            if (ev.target.closest('[data-pay-x]')) { m.close(); return; }
            if (ev.target.closest('[data-pay-go]')) {
              var plan = root.querySelector('input[name=plan]:checked').value;
              paidPlan = plan;
              var btn = ev.target.closest('[data-pay-go]');
              btn.disabled = true; btn.textContent = 'Creating order…';
              var u = global.Auth.user();
              device().then(function (dev) { return api('order', { plan: plan, account: u.uid, email: u.email, deviceKey: dev.spki }); })
                .then(function (o) { renderQr(o); show('qr'); startPoll(o); })
                .catch(function (x) { e.textContent = x.message; e.hidden = false; btn.disabled = false; syncPlan(); });
            }
            if (ev.target.closest('[data-pay-copy]')) {
              var t = ev.target.closest('[data-pay-copy]').getAttribute('data-pay-copy');
              if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { U.toast('Copied', 'ok'); });
            }
            if (ev.target.closest('[data-pay-start]')) { m.close(); location.hash = '#/advanced'; }
            if (ev.target.closest('[data-pay-close]')) { m.close(); }
          });
          function renderQr(o) {
            var bank = o.bank || CFG.bank || {};
            var qr = 'https://img.vietqr.io/image/' + encodeURIComponent(bank.bin || 'MB') + '-' + encodeURIComponent(bank.account || '') + '-print.png?amount=' + encodeURIComponent(o.amount) +
              '&addInfo=' + encodeURIComponent(o.content) + '&accountName=' + encodeURIComponent(bank.accountName || '');
            root.querySelector('[data-step=qr]').innerHTML =
              '<div class="pay-qr"><h3 class="pay-qr-title">VietQR</h3><img src="' + U.esc(qr) + '" alt="VietQR payment card" width="260" height="336"><p class="pay-qr-cap">Bank transfer</p></div>' +
              '<div class="pay-info"><p>Scan with any banking app. The amount and transfer note are filled in automatically.</p>' +
              '<dl class="kv"><dt>Bank</dt><dd>MB Bank</dd>' +
              '<dt>Account</dt><dd><code>' + U.esc(bank.account || '') + '</code> <button type="button" class="link-btn" data-pay-copy="' + U.esc(bank.account || '') + '">Copy</button></dd>' +
              (bank.accountName ? '<dt>Name</dt><dd>' + U.esc(bank.accountName) + '</dd>' : '') +
              '<dt>Amount</dt><dd><b>' + U.money(o.amount) + '</b></dd>' +
              '<dt>Note</dt><dd><code>' + U.esc(o.content) + '</code> <button type="button" class="link-btn" data-pay-copy="' + U.esc(o.content) + '">Copy</button></dd></dl>' +
              '<p class="pay-wait"><span class="spinner"></span>Waiting for your transfer… keep this window open.</p>' +
              '<p class="muted small">It usually takes a few seconds to a minute after the money arrives.</p></div>';
          }
          function startPoll(o) {
            var tries = 0, u = global.Auth.user(), pollSeconds = CFG.orderPollSeconds || 5;
            poll = setInterval(function () {
              if (!document.body.contains(root)) { clearInterval(poll); return; }
              tries++;
              device().then(function (dev) { return api('orderStatus', { orderId: o.orderId, account: u.uid, deviceKey: dev.spki }); }).then(function (s) {
                if (s.status === 'paid' && s.code) {
                  clearInterval(poll);
                  activateLicense(s.code).then(function (r) {
                    var pl = null;
                    for (var i = 0; i < plans.length; i++) if (plans[i].id === paidPlan) pl = plans[i];
                    root.querySelector('[data-step=done]').innerHTML = '<div class="pay-done">' +
                      '<button type="button" class="icon-btn pay-hero-x" data-pay-x aria-label="Close">' + U.icon('x') + '</button>' +
                      '<div class="pay-done-hero">' +
                        '<span class="pay-done-check">' + U.icon('check') + '</span>' +
                        '<h3>Payment successful!</h3>' +
                        '<p>Premium is active.</p>' +
                      '</div>' +
                      '<dl class="kv pay-done-kv">' +
                        (pl ? '<dt>Plan</dt><dd>' + U.esc(pl.label) + '</dd>' : '') +
                        '<dt>Amount</dt><dd><b>' + U.money(o.amount) + '</b></dd>' +
                        (r.expires ? '<dt>Active until</dt><dd>' + U.fmtDate(r.expires) + '</dd>' : '') +
                        '<dt>Your code</dt><dd><code>' + U.esc(s.code) + '</code> <button type="button" class="link-btn" data-pay-copy="' + U.esc(s.code) + '">Copy</button></dd>' +
                      '</dl>' +
                      '<p class="pay-wait pay-ok" data-pay-unlock-status>' + U.icon('check') + 'Premium unlocked — all Premium tests are open.</p>' +
                      '<p class="muted small pay-done-note">Saved to your account. Sign in on a second device and Premium unlocks by itself (up to 2 devices).</p>' +
                      '<button type="button" class="pay-hero-go" data-pay-start>Start practicing →</button>' +
                      '<button type="button" class="pay-done-close" data-pay-close>Close</button></div>';
                    show('done');
                    /* The license is active now, so the modal shows the unlocked
                       state at once. Decrypting every Premium test needs one
                       server call per test and can take minutes, so it runs in
                       the background; only a real failure changes the message. */
                    unlockAll().then(function (n) {
                      if (!document.body.contains(root)) return;
                      if (n > 0 || lockedCount() === 0) return;
                      var st = root.querySelector('[data-pay-unlock-status]');
                      if (st) { st.className = 'pay-wait'; st.textContent = 'Premium is active, but some tests are still locked on this device. If they stay locked, reopen the app.'; }
                    });
                  }).catch(function (x) { U.toast(x.message, 'warn'); });
                } else if (s.status === 'expired') {
                  clearInterval(poll);
                  root.querySelector('.pay-wait').textContent = 'This order expired. Close this window and start again.';
                }
              }).catch(function () { /* keep polling */ });
              if (tries * pollSeconds > 1800) clearInterval(poll); // 30 min
            }, pollSeconds * 1000);
          }
          show('plan');
        }
      }).then(function () { if (poll) clearInterval(poll); });
    },

    /* Watermark over Premium questions: the signed-in email + account id + time, tiled and faint.
       It cannot stop a screenshot, but a leaked one says whose account it came from. */
    watermarkHtml: function () {
      var u = global.Auth && global.Auth.user();
      if (!u) return '';
      var t = new Date(), two = function (n) { return (n < 10 ? '0' : '') + n; };
      var line = U.esc((u.email || u.name || '') + ' · ' + String(u.uid).slice(0, 8) + ' · ' + t.getFullYear() + '-' + two(t.getMonth() + 1) + '-' + two(t.getDate()) + ' ' + two(t.getHours()) + ':' + two(t.getMinutes()));
      var h = '';
      for (var i = 0; i < 40; i++) h += '<span>' + line + '</span>';
      return '<div class="pr-wm" aria-hidden="true">' + h + '</div>';
    },

    /* Delegated clicks for every Premium button on the page. */
    bindClicks: function (root) {
      root.addEventListener('click', function (e) {
        if (e.target.closest('[data-premium-pay]')) { e.preventDefault(); Premium.openPay(); }
        else if (e.target.closest('[data-premium-code]')) { e.preventDefault(); Premium.openCode(); }
        else if (e.target.closest('[data-premium-details]')) { e.preventDefault(); Premium.openDetails(); }
        else if (e.target.closest('[data-premium-restore]')) {
          e.preventDefault();
          if (!global.Auth.signedIn()) { global.Auth.openDialog('login'); return; }
          restoreLicense({ manual: true }).then(function (r) {
            if (r.restored) U.toast('Premium is active on this device.', 'ok');
            else if (r.reason === 'device_limit') Premium.openDevices({ limit: true });
            else if (r.reason === 'no_license' || r.reason === 'expired') U.toast('No active Premium was found for this account. Use a code or pay to get it.', 'warn');
            else if (r.error) U.toast(r.error.message, 'warn');
          });
        }
      });
    },

    /* Browser-side encryption (admin builder): same format as tools/premium/encrypt.mjs */
    encryptSource: function (id, source, card) {
      return fetch('assets/premium-key.json?v=' + Date.now()).then(function (r) {
        if (!r.ok) throw new Error('assets/premium-key.json is missing. Run tools/premium/keygen.mjs first.');
        return r.json();
      }).then(function (pub) {
        return global.crypto.subtle.importKey('jwk', pub.jwk || pub, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']).then(function (rsa) {
          var raw = global.crypto.getRandomValues(new Uint8Array(32));
          var iv = global.crypto.getRandomValues(new Uint8Array(12));
          return global.crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']).then(function (aes) {
            return Promise.all([
              global.crypto.subtle.encrypt({ name: 'RSA-OAEP' }, rsa, raw),
              global.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: new TextEncoder().encode(id) }, aes, new TextEncoder().encode(source))
            ]);
          }).then(function (out) {
            var def = { id: id, format: 'tunn-premium-1', kid: pub.kid || 'k1', meta: card, wk: U.bytesToB64(out[0]), iv: U.bytesToB64(iv), ct: U.bytesToB64(out[1]) };
            return '/* tunn.sat Premium test (encrypted). Do not edit by hand. */\nSATLibrary.registerEncrypted(' + JSON.stringify(def) + ');\n';
          });
        });
      });
    }
  };

  global.Premium = Premium;
})(window);
