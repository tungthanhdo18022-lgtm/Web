// Shared helpers for the Premium tooling. Node >= 18, built-ins only.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const TESTS = path.join(ROOT, 'tests');

/** Load the site's own parser (util, taxonomy, latex, grading, irt, parser) into a sandbox. */
export function loadSite() {
  const window = { location: { hostname: 'node' }, localStorage: null, console, atob: (s) => Buffer.from(s, 'base64').toString('binary'), btoa: (s) => Buffer.from(s, 'binary').toString('base64') };
  window.window = window;
  const ctx = vm.createContext(window);
  for (const f of ['config.js', 'util.js', 'taxonomy.js', 'latex.js', 'grading.js', 'irt.js', 'parser.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js', f), 'utf8'), ctx, { filename: f });
  }
  return window;
}

/** Evaluate a test file and capture what it registers. */
export function readTestFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const out = { text, registered: null, encrypted: null };
  const sandbox = {
    SATLibrary: {
      register: (d) => { out.registered = d; },
      registerEncrypted: (d) => { out.encrypted = d; },
      /* Older production format (see store.js registerPremium). Normalised to the
         registerEncrypted shape for the test/encrypt checks only: wk = key,
         ct = data. Its payload is JSON without AAD, so decryptDef with the old
         format will NOT open it — without --key the test suite skips content. */
      registerPremium: (d) => {
        out.encrypted = {
          id: d.id, format: 'registerPremium', kid: d.kid, wk: d.key, iv: d.iv, ct: d.data,
          meta: {
            title: d.title || d.id, section: d.section === 'advanced' ? 'advanced' : 'practice',
            subject: 'math', category: d.category || '', description: d.description || '', date: d.date || '',
            count: d.questionCount || 0, mcq: d.mcqCount || 0, spr: d.sprCount || 0, minutes: d.totalTime || 0,
            modules: [], mainDomain: '', difficulty: '', source: 'real'
          }
        };
      },
      manifest: () => {}
    }
  };
  try { vm.runInNewContext(text, sandbox, { filename: file, timeout: 2000 }); }
  catch (e) { out.error = e.message; }
  return out;
}

export function walk(dir, filter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (name === 'node_modules' || name === '.git') continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) out.push(...walk(p, filter));
    else if (!filter || filter(p)) out.push(p);
  }
  return out;
}

export function isPremiumSource(reg) {
  if (!reg) return false;
  if (typeof reg.source === 'string') {
    const m = /^\s*---\s*\n([\s\S]*?)\n---/.exec(reg.source);
    return !!(m && /^\s*premium\s*:\s*(yes|true|1|y)\s*$/im.test(m[1]));
  }
  return !!reg.premium && reg.premium !== 'no';
}

export function looksLikePrivateKey(text) {
  return /-----BEGIN (RSA |EC |ENCRYPTED )?PRIVATE KEY-----/.test(text) ||
    (/"kty"\s*:\s*"RSA"/.test(text) && /"d"\s*:\s*"/.test(text) && /"p"\s*:\s*"/.test(text));
}

export function loadPublicKey() {
  const p = path.join(ROOT, 'assets', 'premium-key.json');
  if (!fs.existsSync(p)) throw new Error('assets/premium-key.json is missing. Run: node tools/premium/keygen.mjs');
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  return { kid: j.kid || 'k1', key: crypto.createPublicKey({ key: j.jwk || j, format: 'jwk' }) };
}

/** Same format the browser builder produces (premium.js encryptSource). */
export function encryptSource(id, source, card, pub) {
  const raw = crypto.randomBytes(32);
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', raw, iv);
  c.setAAD(Buffer.from(id, 'utf8'));
  const ct = Buffer.concat([c.update(source, 'utf8'), c.final(), c.getAuthTag()]);
  const wk = crypto.publicEncrypt({ key: pub.key, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, raw);
  const def = { id, format: 'tunn-premium-1', kid: pub.kid, meta: card, wk: wk.toString('base64'), iv: iv.toString('base64'), ct: ct.toString('base64') };
  return '/* tunn.sat Premium test (encrypted). Do not edit by hand. */\nSATLibrary.registerEncrypted(' + JSON.stringify(def) + ');\n';
}

export function decryptDef(def, privJwk) {
  const priv = crypto.createPrivateKey({ key: privJwk, format: 'jwk' });
  const raw = crypto.privateDecrypt({ key: priv, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(def.wk, 'base64'));
  const all = Buffer.from(def.ct, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', raw, Buffer.from(def.iv, 'base64'));
  d.setAAD(Buffer.from(def.id, 'utf8'));
  d.setAuthTag(all.subarray(all.length - 16));
  return Buffer.concat([d.update(all.subarray(0, all.length - 16)), d.final()]).toString('utf8');
}

/** Card data the home page needs to list a locked test. */
export function cardOf(win, id, source) {
  const t = win.Parser.parseText(source, { id });
  return {
    title: t.title, section: t.section, subject: t.subject, category: t.category, description: t.description,
    date: t.date, count: t.count, mcq: t.mcq, spr: t.spr, minutes: t.minutes, mainDomain: t.mainDomain,
    difficulty: t.difficulty, source: t.source,
    modules: t.modules.map((m) => ({ title: m.title, minutes: m.minutes, count: m.questions.length }))
  };
}

/** manifest.js read/write that keeps the exact format the admin page writes. */
export function readManifest() {
  const p = path.join(TESTS, 'manifest.js');
  let list = [];
  const text = fs.readFileSync(p, 'utf8');
  vm.runInNewContext(text, { SATLibrary: { manifest: (l) => { list = l; } } });
  return list;
}
export function writeManifest(list) {
  const body = list.map((m) => '  { ' + Object.keys(m).map((k) => k + ": '" + String(m[k]).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'").join(', ') + ' }').join(',\n');
  const text = '/* Test list. Order does not matter (the site sorts by date). Bump v when a test changes. */\nSATLibrary.manifest([\n' + body + '\n]);\n';
  // validate before writing
  let ok = false;
  vm.runInNewContext(text, { SATLibrary: { manifest: (l) => { ok = Array.isArray(l) && l.length === list.length; } } });
  if (!ok) throw new Error('Refusing to write a broken manifest.js');
  fs.writeFileSync(path.join(TESTS, 'manifest.js'), text);
}
