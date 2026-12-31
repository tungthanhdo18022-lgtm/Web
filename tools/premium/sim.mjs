#!/usr/bin/env node
// Premium server simulator: runs the REAL backend/Code.gs in Node with fake
// Apps Script services, so the site can be tested end to end without Google.
//
//   node tools/premium/sim.mjs --key <private.json> [--port 8787] [--state sim-state.json]
// Then set APP_CONFIG.premium.api = 'http://localhost:8787/exec' (local testing only).
//
// Extra endpoints (simulator only):
//   POST /__sim/code   {months}           -> {code}           create a code
//   POST /__sim/pay    {orderId}          -> fires the SePay webhook for that order
//   GET  /__sim/sheets                    -> dump all sheets
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import http from 'node:http';
import crypto from 'node:crypto';
import { ROOT } from './lib.mjs';

function signed(buf) { return Array.from(buf, (x) => (x > 127 ? x - 256 : x)); }

export function createSim({ privateJwk, state } = {}) {
  const sheets = state || {};
  const props = { HOOK_TOKEN: 'simtoken' };
  const tokens = {}; // fake Firebase ID tokens: token -> { uid, email }
  const cacheStore = {};
  if (privateJwk) props.PRIVATE_KEY_JWK = typeof privateJwk === 'string' ? privateJwk : JSON.stringify(privateJwk);

  function makeSheet(name) {
    const rows = sheets[name] = sheets[name] || [];
    return {
      appendRow: (r) => { rows.push(r.map((x) => (x instanceof Date ? x.toISOString() : x))); },
      getDataRange: () => ({ getValues: () => rows.map((r) => r.slice()) }),
      getLastRow: () => rows.length,
      getRange: (r, c, nr = 1, nc = 1) => ({
        getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (rows[r - 1 + i] || [])[c - 1 + j] ?? '')),
        setValue: (v) => { while (rows.length < r) rows.push([]); rows[r - 1][c - 1] = v instanceof Date ? v.toISOString() : v; },
        setValues: (vals) => { vals.forEach((row, i) => row.forEach((v, j) => { rows[r - 1 + i][c - 1 + j] = v instanceof Date ? v.toISOString() : v; })); }
      }),
      setFrozenRows: () => {}
    };
  }
  const ctx = {
    console,
    BigInt,
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: (n) => (sheets[n] ? makeSheet(n) : null),
        insertSheet: (n) => { sheets[n] = []; return makeSheet(n); }
      }),
      flush() {},
      getUi: () => { throw new Error('no UI in simulator'); }
    },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k in props ? props[k] : null), setProperty: (k, v) => { props[k] = v; } }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ content: s, setMimeType() { return this; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    HtmlService: {},
    CacheService: { getScriptCache: () => ({ get: (k) => (k in cacheStore ? cacheStore[k] : null), put: (k, v) => { cacheStore[k] = v; }, remove: (k) => { delete cacheStore[k]; } }) },
    UrlFetchApp: {
      // Stands in for Google's accounts:lookup: answers for the tokens made by sim.token()
      fetch: (url, opts) => {
        const tok = JSON.parse(opts.payload).idToken, u = tokens[tok];
        const body = u ? JSON.stringify({ users: [{ localId: u.uid, email: u.email }] }) : JSON.stringify({ error: { code: 400, message: 'INVALID_ID_TOKEN' } });
        return { getResponseCode: () => (u ? 200 : 400), getContentText: () => body };
      }
    },
    Utilities: {
      getUuid: () => crypto.randomUUID(),
      base64Decode: (s) => signed(Buffer.from(s, 'base64')),
      base64Encode: (b) => Buffer.from(b.map((x) => x & 255)).toString('base64'),
      newBlob: (s) => ({ getBytes: () => signed(Buffer.from(s, 'utf8')) }),
      computeDigest: (_alg, bytes) => signed(crypto.createHash('sha256').update(Buffer.from(bytes.map((x) => x & 255))).digest()),
      DigestAlgorithm: { SHA_256: 'sha256' }
    }
  };
  vm.createContext(ctx);
  const codeFile = ['Code.gs', 'code.gs'].map((n) => path.join(ROOT, 'backend', n)).find((f) => fs.existsSync(f));
  vm.runInContext(fs.readFileSync(codeFile, 'utf8'), ctx, { filename: 'Code.gs' });
  vm.runInContext('setupSheets()', ctx);

  return {
    sheets, props, ctx,
    /* Forget rate-limit counters and cached rows (as if the time window had passed). */
    clearCache() { for (const k of Object.keys(cacheStore)) delete cacheStore[k]; },
    /* A fake (but long enough) Firebase ID token for an account. */
    token(uid, email) { const t = 'sim.' + uid + '.' + crypto.randomBytes(60).toString('hex'); tokens[t] = { uid, email: email || uid + '@example.com' }; return t; },
    post(body, parameter = {}) {
      const out = ctx.doPost({ postData: { contents: JSON.stringify(body) }, parameter });
      return JSON.parse(out.content);
    },
    get() { return JSON.parse(ctx.doGet({}).content); },
    createCode(months) {
      const code = ctx.newCode();
      const exp = months ? new Date(Date.now() + months * 30 * 864e5).toISOString() : '';
      sheets.Codes.push([code, months ? months + 'm' : 'manual', exp, '', '', '', 'active', new Date().toISOString(), '', 'sim', '']);
      return code;
    },
    pay(orderId, amount) {
      const o = sheets.Orders.find((r) => r[0] === orderId);
      if (!o) return { success: false, error: 'no such order' };
      return this.post({ id: Date.now(), gateway: 'MBBank', transferType: 'in', transferAmount: amount ?? o[5], content: 'CT DEN:123 ' + o[6] + ' FT26' }, { hook: props.HOOK_TOKEN });
    }
  };
}

// ---- CLI server ----------------------------------------------------------------
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const args = process.argv.slice(2);
  const get = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
  const keyFile = get('--key');
  if (!keyFile) { console.error('Usage: node tools/premium/sim.mjs --key <private.json> [--port 8787]'); process.exit(1); }
  const statePath = get('--state');
  const state = statePath && fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, 'utf8')) : undefined;
  const sim = createSim({ privateJwk: fs.readFileSync(keyFile, 'utf8'), state });
  const save = () => { if (statePath) fs.writeFileSync(statePath, JSON.stringify(sim.sheets, null, 1)); };
  const port = +(get('--port') || 8787);
  http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Content-Type': 'application/json' };
    if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      let out;
      try {
        const j = body ? JSON.parse(body) : {};
        if (url.pathname === '/__sim/code') out = { code: sim.createCode(j.months) };
        else if (url.pathname === '/__sim/pay') out = sim.pay(j.orderId, j.amount);
        else if (url.pathname === '/__sim/sheets') out = sim.sheets;
        else if (req.method === 'GET') out = sim.get();
        else out = sim.post(j, Object.fromEntries(url.searchParams));
      } catch (e) { out = { ok: false, error: 'sim', message: e.message }; }
      save();
      res.writeHead(200, cors); res.end(JSON.stringify(out));
    });
  }).listen(port, () => console.log('Premium simulator on http://localhost:' + port + '/exec'));
}
