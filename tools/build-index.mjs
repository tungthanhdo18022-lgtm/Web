#!/usr/bin/env node
// Rebuild tests/index.js from tests/manifest.js: cards for every test, plus the de-duplicated
// question groups the Topic Tests drill builder pools from (free tests only; Premium questions are
// merged in the browser after unlock). Run it after editing, adding or removing questions in any
// free test (bank files included): tools/index-add.mjs only refreshes cards, not groups.
//   node tools/build-index.mjs            (writes tests/index.js + tests/groups.js)
//   node tools/build-index.mjs --check    (exit 1 if either file is out of date)
//   TESTS_DIR=/other/tests node tools/build-index.mjs --stdout   (testing)
// Mirrors assets/js/views/topicmap.js: dedupeKey(), resolveGroup() (bank-wins rule).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { TESTS as TESTS0, readTestFile, readManifest, loadSite } from './premium/lib.mjs';

const TESTS = process.env.TESTS_DIR || TESTS0;
const args = new Set(process.argv.slice(2));
const win = loadSite();
const CFG = win.APP_CONFIG || {};
const CURATED_IDS = (CFG.topic && CFG.topic.curatedIds) || CFG.curatedIds || [];
const DRILL_EXCLUDE = new Set((CFG.topic && CFG.topic.drillExclude) || []);
const Tax = win.Taxonomy;
const manifest = readManifest();

function dedupeKey(q) {
  let prompt = String(q.prompt || '').split('\n').filter((l) => l.charAt(0) !== '!').join('\n');
  prompt = prompt.replace(/\$/g, '').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
  const choices = (q.choices || []).map((c) => String(c.text || '').replace(/\$/g, '').replace(/−/g, '-').replace(/\s+/g, ' ').trim()).join('|');
  const ans = Array.isArray(q.answer) ? q.answer.join(',') : (q.answer || '');
  return prompt + '||' + choices + '||' + ans;
}
const sha = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const hasFig = (p) => String(p || '').split('\n').some((l) => /^!\[.*\]\(.*\)/.test(l.trim()));
const explMiss = (q) => (win.V && win.V.isPlaceholderExpl ? win.V.isPlaceholderExpl(q.explanation) : placeholder(q.explanation));
function placeholder(e) { const s = String(e || '').trim(); return !s || /^answer key only/i.test(s); }
const isBank = (f) => path.basename(f).indexOf('bank-') === 0;
function cmpStable(a, b) { if (a.t !== b.t) return a.t < b.t ? -1 : 1; if (a.mi !== b.mi) return a.mi - b.mi; return a.q - b.q; }

const files = [], cards = {}, copiesByHash = new Map(), order = [];
manifest.forEach((m, fi) => {
  const r = readTestFile(path.join(TESTS, m.file));
  if (r.error) { console.error('✗ ' + m.file + ': ' + r.error); process.exit(1); }
  let id, card, test = null;
  if (r.encrypted) {
    id = r.encrypted.id; const meta = r.encrypted.meta || {};
    card = { id, title: meta.title || id, section: meta.section || 'practice', subject: meta.subject || 'math', category: meta.category || '', description: meta.description || '', date: meta.date || '',
      count: meta.count || 0, mcq: meta.mcq || 0, spr: meta.spr || 0, minutes: meta.minutes || 0, modules: meta.modules || [], mainDomain: meta.mainDomain || '', difficulty: meta.difficulty || '', source: meta.source || 'real', premium: true };
  } else {
    id = r.registered.id || path.basename(m.file, '.js');
    test = win.Parser.parseText(r.registered.source, { id });
    if (test.errors.length) { console.error('✗ ' + m.file + ': ' + test.errors.join('; ')); process.exit(1); }
    card = { id, title: test.title, section: test.section, subject: test.subject, category: test.category, description: test.description, date: test.date, count: test.count, mcq: test.mcq, spr: test.spr,
      minutes: test.minutes, modules: test.modules.map((x) => ({ title: x.title, minutes: x.minutes, count: x.questions.length })), mainDomain: test.mainDomain, difficulty: test.difficulty, source: test.source, premium: test.premium };
  }
  files.push({ f: m.file, v: String(m.v || '1'), added: m.added || '', id });
  cards[id] = card;
  if (!test || card.premium || test.noBank) return; // "bank: no" tests never feed the Question Bank
  const curated = CURATED_IDS.indexOf(id) > -1 || card.source === 'curated';
  test.modules.forEach((mod, mi) => mod.questions.forEach((q) => {
    const subject = q.subject;
    if (subject !== 'math' && subject !== 'rw') return;
    if (DRILL_EXCLUDE.has(id + '#' + mi + '#' + q.number)) return;
    const h = sha(dedupeKey(q)).slice(0, 12);
    const copy = { fi, t: id, mi, q: q.q, fp: q.fp, subject, skill: q.skill || Tax.skillOf(q, subject) || '', skillRaw: !!q.skillRaw, level: q.difficulty || '', fig: hasFig(q.prompt) ? 1 : 0, explMiss: explMiss(q) ? 1 : 0, bank: isBank(m.file), curated };
    const key = subject + '|' + h;
    if (!copiesByHash.has(key)) { copiesByHash.set(key, { h, copies: [] }); order.push(key); }
    copiesByHash.get(key).copies.push(copy);
  }));
});

const skills = [], levels = [''], groups = [], backfill = {};
const idxOf = (arr, v) => { let i = arr.indexOf(v); if (i < 0) { arr.push(v); i = arr.length - 1; } return i; };
const ref = (c) => ({ t: c.t, m: c.mi, q: c.q, fp: c.fp, key: c.t + '|' + c.fp });
for (const key of order) {
  const { h, copies } = copiesByHash.get(key);
  const bank = copies.filter((c) => c.bank);
  const pool = (bank.length ? bank : copies).slice().sort(cmpStable);
  const winner = pool[0];
  const rest = copies.filter((c) => c !== winner).sort(cmpStable);
  let skill = winner.skill, level = winner.level, skillRaw = winner.skillRaw;
  for (const c of rest) {
    if (c.skillRaw && !winner.skillRaw) { skill = c.skill; skillRaw = true; }
    if (c.level && !level) level = c.level;
  }
  const figFrom = !winner.fig ? (rest.filter((c) => c.fig)[0] || null) : null;
  const explFrom = winner.explMiss ? (rest.filter((c) => !c.explMiss)[0] || null) : null;
  if (figFrom || explFrom) backfill[winner.t + '|' + winner.mi + '|' + winner.q] = { f: figFrom ? ref(figFrom) : null, e: explFrom ? ref(explFrom) : null };
  groups.push([winner.fi, winner.mi, winner.q, winner.fp, winner.subject === 'math' ? 1 : 0, skill ? idxOf(skills, skill) : -1, idxOf(levels, level), skillRaw ? 1 : 0, winner.curated ? 1 : 0, h,
    winner.fig, winner.explMiss]);
}
/* Two files (store.js): the boot index without `groups`, and tests/groups.js
   with the drill groups, loaded on demand by the Question Bank. They are
   always written together: groups point into index.js `files` by position,
   so one without the other sends drills to the wrong questions. */
const head = '/* tunn.sat question index. Generated by tools/build-index.mjs — do not edit by hand. */\n';
const outIndex = head + 'SATLibrary.index(' + JSON.stringify({ files, cards, skills, levels, backfill }) + ');\n';
const outGroups = head + 'SATLibrary.groups(' + JSON.stringify(groups) + ');\n';
if (args.has('--stdout')) { process.stdout.write(head + 'SATLibrary.index(' + JSON.stringify({ files, cards, skills, levels, groups, backfill }) + ');\n'); process.exit(0); }
const idxPath = path.join(TESTS, 'index.js'), grpPath = path.join(TESTS, 'groups.js');
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
if (args.has('--check')) {
  const stale = [[idxPath, outIndex], [grpPath, outGroups]].filter(([f, o]) => read(f).trim() !== o.trim()).map(([f]) => path.basename(f));
  if (stale.length) { console.error('✗ tests/' + stale.join(' and tests/') + ' out of date: run node tools/build-index.mjs'); process.exit(1); }
  console.log('✓ tests/index.js and tests/groups.js up to date'); process.exit(0);
}
fs.writeFileSync(idxPath, outIndex);
fs.writeFileSync(grpPath, outGroups);
console.log('tests/index.js + tests/groups.js rebuilt: ' + files.length + ' files, ' + groups.length + ' question groups.');
