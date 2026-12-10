/*
 * Sign-in (Firebase Auth: Google + email/password) and Firestore tracking.
 * Global: Auth
 *   Auth.init(), Auth.configured(), Auth.signedIn(), Auth.user(), Auth.isAdmin()
 *   Auth.openDialog('login'|'signup'), Auth.signOut(), Auth.onChange(fn)
 *   Auth.trackAttempt(result), Auth.listStudents(), Auth.cloudCheck()
 *   Auth.idToken()  -> Promise<string|null>  Firebase ID token (the Premium server verifies it with Google)
 *   Auth.db()       -> Firestore handle (null when off); used by sync.js
 * If Firebase is not configured the Sign in button shows disabled (no crash).
 * On localhost only, a "Local test account" makes the site testable offline.
 */
(function (global) {
  'use strict';
  var U = global.U;
  var CFG = global.APP_CONFIG || {};
  var FB_VER = '10.12.2';
  var DEV_KEY = 'tunn.devuser';

  var state = { ready: false, user: null, fb: null, db: null, listeners: [], cloud: { ok: null, message: '' } };

  function configured() { return !!(CFG.firebase && CFG.firebase.apiKey && CFG.firebase.authDomain); }
  function devAllowed() { return !!CFG.devSignIn && U.isLocalhost(); }

  function emit() { state.listeners.forEach(function (fn) { try { fn(state.user); } catch (e) { console.error(e); } }); }

  function mapUser(u) {
    if (!u) return null;
    return { uid: u.uid, email: u.email || '', name: u.displayName || (u.email ? u.email.split('@')[0] : 'Student'), photo: u.photoURL || '', provider: (u.providerData && u.providerData[0] && u.providerData[0].providerId) || 'password', verified: !!u.emailVerified };
  }

  var Auth = {
    configured: function () { return configured() || devAllowed(); },
    firebaseConfigured: configured,
    signedIn: function () { return !!state.user; },
    user: function () { return state.user; },
    isAdmin: function () {
      var u = state.user;
      if (!u) return false;
      if (u.dev) return true;
      return (CFG.adminEmails || []).map(function (e) { return String(e).toLowerCase(); }).indexOf(String(u.email).toLowerCase()) > -1;
    },
    onChange: function (fn) { state.listeners.push(fn); },

    init: function () {
      if (state.initP) return state.initP;
      state.initP = new Promise(function (resolve) {
        var dev = devAllowed() ? U.lsGet(DEV_KEY, null) : null;
        if (!configured()) {
          state.user = dev; state.ready = true; emit(); return resolve();
        }
        var base = 'https://www.gstatic.com/firebasejs/' + FB_VER + '/';
        var scripts = ['firebase-app-compat.js', 'firebase-auth-compat.js'];
        if (CFG.firestoreTracking) scripts.push('firebase-firestore-compat.js');
        scripts.reduce(function (p, f) { return p.then(function () { return global.SATLibrary.loadScript(base + f); }); }, Promise.resolve())
          .then(function () {
            var fb = global.firebase;
            state.fb = fb.initializeApp(CFG.firebase);
            if (CFG.firestoreTracking && fb.firestore) state.db = fb.firestore();
            var first = true;
            fb.auth().onAuthStateChanged(function (u) {
              state.user = mapUser(u) || dev;
              state.ready = true;
              if (state.user && !state.user.dev) Auth.touchProfile();
              emit();
              if (first) { first = false; resolve(); }
            });
          })
          .catch(function (e) {
            console.error('[tunn.sat] Firebase failed to load', e);
            state.user = dev; state.ready = true; state.loadError = 'Sign-in could not load. Check your internet connection.';
            emit(); resolve();
          });
      });
      return state.initP;
    },

    /* Firebase ID token of the signed-in account (null for the local test account / signed out). */
    idToken: function () {
      var fb = global.firebase;
      if (!fb || !state.fb || !state.user || state.user.dev) return Promise.resolve(null);
      var u = fb.auth().currentUser;
      return u ? u.getIdToken() : Promise.resolve(null);
    },
    db: function () { return state.db; },

    signOut: function () {
      /* Send unsent progress first (sync.js), so signing out never loses work. */
      var pre = global.Sync && global.Sync.beforeSignOut ? global.Sync.beforeSignOut().catch(function () {}) : Promise.resolve();
      return pre.then(function () {
        U.lsDel(DEV_KEY);
        if (state.user && state.user.dev) { state.user = null; emit(); return null; }
        if (global.firebase && state.fb) return global.firebase.auth().signOut();
        state.user = null; emit();
        return null;
      });
    },

    openDialog: function (mode) {
      mode = mode || 'login';
      if (!Auth.configured()) {
        return U.modal({ title: 'Sign in', html: '<p>Sign-in is not set up on this site yet.</p>', actions: [{ label: 'OK', kind: 'btn-primary' }] });
      }
      var fbOn = configured();
      var html =
        '<div class="auth">' +
        (fbOn ? '<button type="button" class="btn btn-google" data-auth-google>' + googleLogo() + 'Continue with Google</button>' +
          '<div class="auth-or"><span>or</span></div>' +
          '<div class="tabs" role="tablist"><button type="button" role="tab" class="tab" data-auth-tab="login">Log in</button><button type="button" role="tab" class="tab" data-auth-tab="signup">Sign up</button></div>' +
          '<form class="auth-form" data-auth-form novalidate>' +
          '<label class="field" data-auth-name><span>Name</span><input name="name" autocomplete="name" maxlength="60"></label>' +
          '<label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>' +
          '<label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" minlength="6" required></label>' +
          '<p class="auth-err" role="alert" hidden></p>' +
          '<button type="submit" class="btn btn-primary btn-block" data-auth-submit>Log in</button>' +
          '<button type="button" class="link-btn" data-auth-forgot>Forgot password?</button>' +
          '</form>' : '<p class="muted">Firebase sign-in is not configured.</p>') +
        (devAllowed() ? '<div class="auth-dev"><p class="muted small">Localhost only:</p><button type="button" class="btn btn-ghost btn-block" data-auth-dev>Use a local test account</button></div>' : '') +
        '</div>';
      return U.modal({
        title: 'Sign in to tunn.sat',
        html: html,
        onMount: function (box, api) {
          var tab = mode;
          function setTab(t) {
            tab = t;
            U.$$('[data-auth-tab]', box).forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-auth-tab') === t); b.setAttribute('aria-selected', b.getAttribute('data-auth-tab') === t); });
            var nm = box.querySelector('[data-auth-name]'); if (nm) nm.hidden = t !== 'signup';
            var sb = box.querySelector('[data-auth-submit]'); if (sb) sb.textContent = t === 'signup' ? 'Create account' : 'Log in';
            var pw = box.querySelector('input[name=password]'); if (pw) pw.setAttribute('autocomplete', t === 'signup' ? 'new-password' : 'current-password');
          }
          function err(msg) { var e = box.querySelector('.auth-err'); if (e) { e.textContent = msg; e.hidden = !msg; } }
          if (fbOn) setTab(tab);
          box.addEventListener('click', function (e) {
            var t = e.target.closest('[data-auth-tab]');
            if (t) { setTab(t.getAttribute('data-auth-tab')); err(''); return; }
            if (e.target.closest('[data-auth-google]')) {
              var prov = new global.firebase.auth.GoogleAuthProvider();
              global.firebase.auth().signInWithPopup(prov).then(function () { api.close(true); }).catch(function (x) { err(friendly(x)); });
              return;
            }
            if (e.target.closest('[data-auth-forgot]')) {
              var em = box.querySelector('input[name=email]').value.trim();
              if (!em) { err('Type your email first, then tap “Forgot password?”.'); return; }
              Auth.resetPassword(em).then(function () { err(''); U.toast('Password reset email sent to ' + em + '. Check Spam too.', 'ok'); })
                .catch(function (x) { err(friendly(x)); });
              return;
            }
            if (e.target.closest('[data-auth-dev]')) {
              state.user = { uid: 'dev-local', email: 'student@localhost', name: 'Local Student', photo: '', provider: 'dev', dev: true };
              U.lsSet(DEV_KEY, state.user); emit(); api.close(true);
            }
          });
          var form = box.querySelector('[data-auth-form]');
          if (form) form.addEventListener('submit', function (e) {
            e.preventDefault();
            var fd = new FormData(form), email = String(fd.get('email') || '').trim(), pw = String(fd.get('password') || '');
            if (!email || !pw) { err('Enter your email and password.'); return; }
            var a = global.firebase.auth(), p;
            if (tab === 'signup') {
              var name = String(fd.get('name') || '').trim();
              p = a.createUserWithEmailAndPassword(email, pw).then(function (cred) {
                return name ? cred.user.updateProfile({ displayName: name }).then(function () { state.user = mapUser(a.currentUser); emit(); }) : null;
              });
            } else p = a.signInWithEmailAndPassword(email, pw);
            p.then(function () { api.close(true); }).catch(function (x) { err(friendly(x)); });
          });
        }
      });
    },

    /* Firebase email reset link. The 6-digit OTP flow (APP_CONFIG.passwordReset = 'otp') is reserved. */
    resetPassword: function (email) {
      if (CFG.passwordReset === 'otp') return Promise.reject({ code: 'otp-not-ready' });
      return global.firebase.auth().sendPasswordResetEmail(email, { url: CFG.siteUrl || global.location.origin });
    },

    /* ---- Firestore ------------------------------------------------------- */
    touchProfile: function () {
      if (!state.db || !state.user) return;
      var u = state.user;
      state.db.collection('users').doc(u.uid).set({
        name: u.name, email: u.email, lastSeen: Date.now()
      }, { merge: true }).then(function () { state.cloud = { ok: true, message: '' }; })
        .catch(function (e) { cloudFail(e); });
    },
    trackAttempt: function (res) {
      if (!state.db || !state.user || state.user.dev) return Promise.resolve(false);
      var u = state.user;
      var doc = {
        testId: res.testId, title: res.title, kind: res.kind, correct: res.correct, total: res.total,
        percent: res.percent, estimated: res.estimated || null, timed: !!res.timed, seconds: Math.round(res.seconds || 0),
        finishedAt: res.finishedAt, sections: res.sectionsBrief || null
      };
      var users = state.db.collection('users').doc(u.uid);
      return users.collection('attempts').doc(res.id).set(doc)
        .then(function () {
          state.cloud = { ok: true, message: '' };
          return users.set({ name: u.name, email: u.email, lastSeen: Date.now(), attempts: global.firebase.firestore.FieldValue.increment(1), lastScore: doc.estimated, lastTest: doc.title }, { merge: true });
        })
        .then(function () { return true; })
        .catch(function (e) { cloudFail(e); return false; });
    },
    /* Every student profile (no orderBy: a profile without lastSeen must not drop out of the list). */
    listStudents: function () {
      if (!state.db) return Promise.reject(new Error('Firestore is not configured (APP_CONFIG.firebase / firestoreTracking).'));
      return state.db.collection('users').limit(1000).get().then(function (snap) {
        var out = [];
        snap.forEach(function (d) { var x = d.data(); x.uid = d.id; out.push(x); });
        return out;
      });
    },
    /* Old summary rows (finished tests only), newest first. Kept for compatibility. */
    listStudentAttempts: function (uid) {
      return state.db.collection('users').doc(uid).collection('attempts').orderBy('finishedAt', 'desc').limit(100).get().then(function (snap) {
        var out = []; snap.forEach(function (d) { var x = d.data(); x.id = d.id; out.push(x); }); return out;
      });
    },
    /* Everything one student has stored: summary rows from Auth.trackAttempt AND the synced documents of
       sync.js (s_<id>: tests in progress + full results). -> [{id, data}] */
    listStudentActivity: function (uid) {
      if (!state.db) return Promise.reject(new Error('Firestore is not configured.'));
      return state.db.collection('users').doc(uid).collection('attempts').limit(600).get().then(function (snap) {
        var out = []; snap.forEach(function (d) { out.push({ id: d.id, data: d.data() }); }); return out;
      });
    },
    cloudStatus: function () { return state.cloud; },
    cloudCheck: function () {
      if (!configured()) return Promise.resolve({ ok: false, message: 'Firebase is not configured in assets/js/config.js.' });
      if (!state.db) return Promise.resolve({ ok: false, message: 'Firestore is off (APP_CONFIG.firestoreTracking) or the SDK did not load.' });
      return state.db.collection('users').limit(1).get().then(function () { return { ok: true, message: 'Firestore is reachable and the rules allow admin reads.' }; })
        .catch(function (e) { cloudFail(e); return state.cloud; });
    },
    loadError: function () { return state.loadError || ''; }
  };

  function cloudFail(e) {
    var code = (e && (e.code || e.name)) || '';
    var msg = /permission-denied/.test(code) ? 'Firestore refused the request: publish the rules from firestore.rules in the Firebase console.'
      : /not-found|failed-precondition/.test(code) ? 'Firestore is not enabled for this Firebase project. Create the database in the Firebase console.'
      : /unavailable/.test(code) ? 'Firestore is unreachable (offline?).'
      : 'Firestore error: ' + ((e && e.message) || code);
    state.cloud = { ok: false, message: msg };
    console.warn('[tunn.sat] ' + msg, e);
    if (Auth.isAdmin()) U.toast(msg, 'warn');
  }

  function friendly(e) {
    var c = (e && e.code) || '';
    var map = {
      'auth/invalid-email': 'That email address does not look right.',
      'auth/user-not-found': 'No account with this email. Switch to Sign up.',
      'auth/wrong-password': 'Wrong password. Try again or reset it.',
      'auth/invalid-credential': 'Email or password is incorrect.',
      'auth/invalid-login-credentials': 'Email or password is incorrect.',
      'auth/email-already-in-use': 'This email already has an account. Switch to Log in.',
      'auth/weak-password': 'Use at least 6 characters for the password.',
      'auth/popup-closed-by-user': 'The Google window was closed before finishing.',
      'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
      'auth/unauthorized-domain': 'This domain is not authorized in Firebase (Authentication → Settings → Authorized domains).',
      'auth/too-many-requests': 'Too many attempts. Wait a minute and try again.',
      'auth/network-request-failed': 'Network error. Check your connection.',
      'otp-not-ready': 'Code-based reset is not available yet.'
    };
    return map[c] || (e && e.message) || 'Something went wrong. Please try again.';
  }

  function googleLogo() {
    return '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  }

  global.Auth = Auth;
})(window);
