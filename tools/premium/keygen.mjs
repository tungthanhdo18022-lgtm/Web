#!/usr/bin/env node
// Create the site Premium key pair (run once).
//   node tools/premium/keygen.mjs [--private ../tunnsat-private/premium-private-key.json] [--force]
// Writes the PUBLIC key to assets/premium-key.json (safe to publish) and the
// PRIVATE key to a file OUTSIDE the site folder. Paste the private key into the
// Apps Script (menu "tunn.sat Premium → Đặt private key…"), then keep the file
// somewhere safe (password manager / USB). Losing it = Premium tests can't be re-keyed.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT } from './lib.mjs';

const args = process.argv.slice(2);
const get = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
const privPath = path.resolve(get('--private') || path.join(ROOT, '..', 'tunnsat-private', 'premium-private-key.json'));
const pubPath = path.join(ROOT, 'assets', 'premium-key.json');

if (privPath.startsWith(ROOT + path.sep)) {
  console.error('Refusing: the private key must be stored OUTSIDE the site folder (' + ROOT + ').');
  process.exit(1);
}
if ((fs.existsSync(pubPath) || fs.existsSync(privPath)) && !args.includes('--force')) {
  console.error('A key already exists. Re-keying makes every existing Premium file unreadable until you re-encrypt it.\nUse --force if you really mean it.');
  process.exit(1);
}

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, publicExponent: 65537 });
const pub = publicKey.export({ format: 'jwk' });
const priv = privateKey.export({ format: 'jwk' });
const kid = 'k1';
fs.mkdirSync(path.dirname(privPath), { recursive: true });
fs.writeFileSync(privPath, JSON.stringify({ ...priv, alg: 'RSA-OAEP-256', kid }), { mode: 0o600 });
fs.writeFileSync(pubPath, JSON.stringify({ kid, jwk: { kty: pub.kty, n: pub.n, e: pub.e, alg: 'RSA-OAEP-256', ext: true, key_ops: ['encrypt'] } }, null, 2) + '\n');
console.log('Public key  -> ' + path.relative(ROOT, pubPath));
console.log('Private key -> ' + privPath + '  (NOT in the site folder; keep it safe)');
