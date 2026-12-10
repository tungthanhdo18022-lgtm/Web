#!/usr/bin/env node
// Append newly listed tests (tests/manifest.js) to tests/index.js so the site keeps its fast "cards only" start.
// Use it after adding a test to the manifest (plain or Premium-encrypted). It never touches existing entries and
// only appends: the order of tests/index.js "files" must equal the manifest order (store.js checks it).
//   node tools/index-add.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { TESTS, readTestFile, readManifest, loadSite } from './premium/lib.mjs';

const idxPath = path.join(TESTS, 'index.js');
const text = fs.readFileSync(idxPath, 'utf8');
const a = text.indexOf('SATLibrary.index(') + 'SATLibrary.index('.length;
const b = text.lastIndexOf(')');
const data = JSON.parse(text.slice(a, b));
const manifest = readManifest();

const stale = [];
for (let i = 0; i < data.files.length; i++) {
  if (!manifest[i] || manifest[i].file !== data.files[i].f) {
    console.error('✗ tests/index.js no longer matches the start of tests/manifest.js (entry ' + i + '). Rebuild the index with tools/build-index.mjs instead.');
    process.exit(1);
  }
  if (String(manifest[i].v || '1') !== String(data.files[i].v)) stale.push(i); // same file, new version: refresh its entry
}
const win = loadSite();
let added = 0;
function entryFor(m) {
  const r = readTestFile(path.join(TESTS, m.file));
  if (r.error) { console.error('✗ ' + m.file + ': ' + r.error); process.exit(1); }
  let id, card;
  if (r.encrypted) {
    id = r.encrypted.id; const meta = r.encrypted.meta || {};
    card = { id, title: meta.title || id, section: meta.section || 'practice', subject: meta.subject || 'math', category: meta.category || '', description: meta.description || '', date: meta.date || '',
      count: meta.count || 0, mcq: meta.mcq || 0, spr: meta.spr || 0, minutes: meta.minutes || 0, modules: meta.modules || [], mainDomain: meta.mainDomain || '', difficulty: meta.difficulty || '', source: meta.source || 'real', premium: true };
  } else if (r.registered && typeof r.registered.source === 'string') {
    id = r.registered.id || path.basename(m.file, '.js');
    const t = win.Parser.parseText(r.registered.source, { id });
    if (t.errors.length) { console.error('✗ ' + m.file + ': ' + t.errors.join('; ')); process.exit(1); }
    card = { id, title: t.title, section: t.section, subject: t.subject, category: t.category, description: t.description, date: t.date, count: t.count, mcq: t.mcq, spr: t.spr,
      minutes: t.minutes, modules: t.modules.map((x) => ({ title: x.title, minutes: x.minutes, count: x.questions.length })), mainDomain: t.mainDomain, difficulty: t.difficulty, source: t.source, premium: t.premium };
  } else { console.error('✗ ' + m.file + ': not a text test'); process.exit(1); }
  return { entry: { f: m.file, v: String(m.v || '1'), added: m.added || '', id }, card };
}
for (const i of stale) {
  const { entry, card } = entryFor(manifest[i]);
  data.files[i] = entry; data.cards[entry.id] = card; added++;
  console.log('Refreshed ' + manifest[i].file + ' (v' + entry.v + ')');
}
for (let i = data.files.length; i < manifest.length; i++) {
  const { entry, card } = entryFor(manifest[i]);
  data.files.push(entry); data.cards[entry.id] = card; added++;
  console.log('Indexed ' + manifest[i].file + ' (' + entry.id + ')');
}
if (!added) { console.log('Index already up to date.'); process.exit(0); }
const out = text.slice(0, a) + JSON.stringify(data) + text.slice(b);
vm.runInNewContext(out, { SATLibrary: { index: (d) => { if (d.files.length !== manifest.length) throw new Error('count mismatch'); } } });
fs.writeFileSync(idxPath, out);
console.log('tests/index.js updated (' + data.files.length + ' files).');
