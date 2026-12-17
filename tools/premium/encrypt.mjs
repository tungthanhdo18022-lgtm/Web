#!/usr/bin/env node
// Encrypt every plaintext Premium test under tests/ (any subfolder, listed in
// the manifest or not) into tests/premium/<id>.js and point the manifest at it.
//
//   node tools/premium/encrypt.mjs            encrypt + update manifest
//   node tools/premium/encrypt.mjs --check    read-only: fail if any Premium test is plaintext,
//                                             a premium file is in another format, or a private key is present
//   node tools/premium/encrypt.mjs --decrypt <id> --key <private.json> --out <file outside the site>
//   node tools/premium/encrypt.mjs --edit <id> --key <private.json>
//        writes tests/<id>.js (plaintext) for editing; run this script again right after to re-encrypt.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, TESTS, walk, readTestFile, isPremiumSource, looksLikePrivateKey, loadPublicKey, encryptSource, decryptDef, loadSite, cardOf, readManifest, writeManifest } from './lib.mjs';

const args = process.argv.slice(2);
const get = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
const CHECK = args.includes('--check');

function fail(msg) { console.error('✗ ' + msg); process.exitCode = 1; }

if (get('--decrypt') || get('--edit')) {
  const id = get('--decrypt') || get('--edit');
  const keyFile = get('--key');
  if (!keyFile) { console.error('--key <private key json> is required'); process.exit(1); }
  const enc = readTestFile(path.join(TESTS, 'premium', id + '.js')).encrypted;
  if (!enc) { console.error('tests/premium/' + id + '.js is not an encrypted test'); process.exit(1); }
  const src = decryptDef(enc, JSON.parse(fs.readFileSync(keyFile, 'utf8')));
  let out;
  if (get('--edit')) out = path.join(TESTS, id + '.js');
  else {
    out = path.resolve(get('--out') || '');
    if (!get('--out') || out.startsWith(ROOT + path.sep)) { console.error('--out must be a path OUTSIDE the site folder.'); process.exit(1); }
  }
  const js = '/* PLAINTEXT PREMIUM — re-encrypt before deploying: node tools/premium/encrypt.mjs */\nSATLibrary.register({\n  id: ' + JSON.stringify(id) + ',\n  source: String.raw`' + src.replace(/`/g, '\\u0060') + '`\n});\n';
  fs.writeFileSync(out, get('--edit') ? js : src);
  console.log('Wrote ' + out);
  process.exit(0);
}

// 1) private keys anywhere in the site folder
for (const f of walk(ROOT, (p) => /\.(json|js|mjs|txt|pem|key|gs|md)$/.test(p))) {
  if (f.includes(path.sep + 'node_modules' + path.sep)) continue;
  const t = fs.readFileSync(f, 'utf8');
  if (looksLikePrivateKey(t)) fail('Looks like a private key inside the site folder: ' + path.relative(ROOT, f));
}

// 2) scan tests/
const files = walk(TESTS, (p) => p.endsWith('.js') && path.basename(p) !== 'manifest.js' && path.basename(p) !== 'index.js' && path.basename(p) !== 'groups.js');
const plain = [];
for (const f of files) {
  const rel = path.relative(TESTS, f).split(path.sep).join('/');
  const r = readTestFile(f);
  if (r.error) { fail(rel + ': cannot be read (' + r.error + ')'); continue; }
  const inPremiumDir = rel.startsWith('premium/');
  if (r.encrypted) {
    const e = r.encrypted;
    if (!e.wk || !e.iv || !e.ct || !e.meta) fail(rel + ': encrypted file is incomplete');
    continue;
  }
  if (inPremiumDir) { fail(rel + ': file in tests/premium/ is not in the encrypted format'); continue; }
  if (isPremiumSource(r.registered)) plain.push({ f, rel, reg: r.registered });
}

if (CHECK) {
  plain.forEach((p) => fail(p.rel + ': Premium test stored as PLAINTEXT'));
  if (!process.exitCode) console.log('✓ Premium check OK (' + files.length + ' test files scanned).');
  process.exit(process.exitCode || 0);
}

if (!plain.length) { console.log('Nothing to encrypt.' + (process.exitCode ? '' : ' ✓')); process.exit(process.exitCode || 0); }

const pub = loadPublicKey();
const win = loadSite();
let manifest = readManifest();
fs.mkdirSync(path.join(TESTS, 'premium'), { recursive: true });
for (const p of plain) {
  const id = p.reg.id || path.basename(p.f, '.js');
  const source = typeof p.reg.source === 'string' ? p.reg.source : null;
  if (!source) { fail(p.rel + ': only String.raw text tests can be encrypted (convert JSON first)'); continue; }
  const test = win.Parser.parseText(source, { id });
  if (test.errors.length) { fail(p.rel + ': ' + test.errors.join('; ')); continue; }
  const out = path.join(TESTS, 'premium', id + '.js');
  fs.writeFileSync(out, encryptSource(id, source, cardOf(win, id, source), pub));
  fs.unlinkSync(p.f);
  const oldRel = p.rel, newRel = 'premium/' + id + '.js';
  let found = false;
  manifest = manifest.map((m) => {
    if (m.file === oldRel || m.file === newRel) { found = true; return { ...m, file: newRel, v: String((parseInt(m.v, 10) || 0) + 1) }; }
    return m;
  });
  if (!found) manifest.push({ file: newRel, v: '1', added: new Date().toISOString().slice(0, 10) });
  console.log('Encrypted ' + oldRel + ' -> ' + newRel);
}
writeManifest(manifest);
console.log('manifest.js updated. Run with --check before deploying.');
