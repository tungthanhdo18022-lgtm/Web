#!/usr/bin/env node
// Site test suite. Runs the REAL site scripts (parser, grading, IRT, rendering)
// in Node and checks every test file, plus the Premium server simulator.
//   node scripts/test.mjs [--key <private key json>]   (with --key, Premium tests are decrypted and checked too)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { ROOT, TESTS, walk, readTestFile, decryptDef, readManifest } from '../tools/premium/lib.mjs';

let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) pass++; else { fail++; console.error('  ✗ ' + msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + ' — expected ' + JSON.stringify(b) + ', got ' + JSON.stringify(a)); }

// ---- load the site into a sandbox (with KaTeX) --------------------------------
const win = { location: { hostname: 'node' }, console, atob: (s) => Buffer.from(s, 'base64').toString('binary'), btoa: (s) => Buffer.from(s, 'binary').toString('base64') };
win.window = win; win.self = win;
const ctx = vm.createContext(win);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'vendor/katex/katex.min.js'), 'utf8'), ctx);
for (const f of ['config.js', 'util.js', 'taxonomy.js', 'latex.js', 'grading.js', 'irt.js', 'parser.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js', f), 'utf8'), ctx, { filename: f });
const { Parser, Grading, IRT, Rich, Taxonomy } = win;
ok(!!win.katex, 'KaTeX loads');

// ---- parser -------------------------------------------------------------------------
console.log('Parser');
{
  const t = Parser.parseText(`---
title: Demo
subject: math
---
## Module 1 | 10
1. What is $2+2$?
A) 3
B) 4
C) 5
D) 6
Domain: Algebra
Explanation: Add.

2. Enter $\\frac{1}{3}$.
Domain: Algebra
Explanation: One third.

## Module 2
1. Table choice:
A. | x | y |
|---|---|
| 1 | 2 |
B. none
C. some
D. all
Answer: (A)
Domain: Algebra
Explanation: Table.

## Answer Key
Module 1
1. B
2. 1/3 | .3333
`, { id: 'demo' });
  eq(t.modules.length, 2, 'two modules');
  eq(t.modules[0].minutes, 10, 'module minutes from heading');
  eq(t.modules[0].questions[0].answer, 'B', 'A) choice format + answer key fill');
  eq(t.modules[0].questions[1].answer, ['1/3', '.3333'], 'SPR answer key with |');
  eq(t.modules[0].questions[1].type, 'spr', 'no choices = SPR');
  eq(t.modules[1].questions[0].answer, 'A', '"(A)" answer accepted');
  ok(/\|---\|/.test(t.modules[1].questions[0].choices[0].text), 'table kept inside a choice');
  eq(t.modules[1].minutes, 1.6, 'default 1.6 min per question');
  eq(t.warnings.length, 0, 'no warnings: ' + t.warnings.join('; '));
  const w = Parser.parseText('1. Q\nA. a\nB. b\nAnswer: E\n', { id: 'w' });
  ok(w.warnings.some((x) => /choices/.test(x)) && w.warnings.some((x) => /answer/.test(x)) && w.warnings.some((x) => /explanation/.test(x)) && w.warnings.some((x) => /domain/.test(x)), 'warnings for 2 choices, bad answer, no explanation, no domain');
  const sp = Parser.splitStem('Passage text here that is long enough to be a passage.\n\nWhich choice best states the main idea?');
  eq(sp.stem, 'Which choice best states the main idea?', 'stem split on blank line');
  const sp2 = Parser.splitStem('A passage with a stem stuck at the end of the same line for sure. Which choice best states the main idea of the text?');
  eq(sp2.stem, 'Which choice best states the main idea of the text?', 'stem split on the same line');
  const sp3 = Parser.splitStem('Only a passage with no question at all.');
  eq(sp3.stem, '', 'no stem: everything stays left');
  const html = Parser.parseText('1. <p>bad</p>\nA. a\nB. b\nC. c\nD. d\nAnswer: A\nDomain: Algebra\nExplanation: x', {});
  ok(html.warnings.some((x) => /raw HTML/.test(x)), 'raw HTML tag flagged');
}

// ---- rendering -----------------------------------------------------------------------------
console.log('Rendering');
{
  const r = Rich.html('Cost is \\$5 and $x^2$ and -3 and x-intercepts.');
  ok(r.includes('$5') && r.includes('katex') && r.includes('−3') && r.includes('x-intercepts'), 'literal $, math, minus sign, hyphen kept');
  const v = Rich.blocks('The river does not hurry, yet it reaches the sea;\nit bends around the stubborn stone\nand carves, in patient centuries,\nthe canyon where the hawks now nest.');
  eq(v[0].type, 'verse', 'poetry keeps line breaks');
  const p = Rich.blocks('This is a long line of prose that was wrapped by a PDF export tool and should be joined again into one paragraph.\nIt continues here on a second line that is also quite long and ends with a period.');
  eq(p[0].type, 'p', 'prose re-flowed');
  const t = Rich.html('Text 1\nFirst passage.\n\nText 2\nSecond passage.');
  ok(/<p class="q-text-label">Text 1<\/p>/.test(t) && !/<b>Text 1/.test(t), 'Text 1 plain label on its own line');
  ok(Rich.html('the __word__ here').includes('<u>word</u>'), '__word__ underline');
  ok(Rich.html('<script>x</script> <u>ok</u>').includes('&lt;script&gt;') && Rich.html('<u>ok</u>').includes('<u>ok</u>'), 'only whitelisted tags pass');
  const ff = Rich.htmlFiguresFirst('Intro text.\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n![f](tests/images/x/q1.svg)');
  ok(ff.indexOf('q-table') < ff.indexOf('Intro text') && ff.indexOf('q-figure') < ff.indexOf('Intro text'), 'figures and tables render above the passage');
  ok(Rich.html('| a | b |\n|---|---|\n| $1$ | 2 |').includes('<thead>'), 'table header row');
}

// ---- grading ----------------------------------------------------------------------------------
console.log('Grading');
{
  const spr = (ans, resp) => Grading.isCorrect({ type: 'spr', answer: ans }, resp);
  ok(spr(['2/3'], '2/3') && spr(['2/3'], '4/6') && spr(['2/3'], '.6666') && spr(['2/3'], '.6667') && spr(['2/3'], '0.666') && spr(['2/3'], '0.667'), 'SPR 2/3 equivalents');
  ok(!spr(['2/3'], '.66') && !spr(['2/3'], '0.67'), 'SPR 2/3 too short rejected');
  ok(spr(['441/677', '.6514'], '.6514') && spr(['441/677', '.6514'], '441/677') && !spr(['441/677', '.6514'], '.651'), 'SPR 441/677 | .6514');
  ok(spr(['-1/3'], '-.3333') && spr(['-1/3'], '-1/3') && !spr(['-1/3'], '-.33'), 'SPR negative');
  ok(spr(['7/2', '3.5'], '3.50') && !spr(['7/2'], '3 1/2'), 'SPR mixed numbers rejected, 3.50 ok');
  ok(Grading.sprTypable('-12345') && !Grading.sprTypable('123456') && !Grading.sprTypable('1-2') && !Grading.sprTypable('1/2/3'), 'SPR typing rules (5 / 6 chars)');
  ok(Grading.isCorrect({ type: 'mcq', answer: 'C' }, 'C') && !Grading.isCorrect({ type: 'mcq', answer: 'C' }, '') , 'MCQ; blank = wrong');
  const qs = [];
  for (let i = 0; i < 20; i++) qs.push({ type: i % 4 ? 'mcq' : 'spr', difficulty: ['Easy', 'Medium', 'Hard'][i % 3], answer: 'A' });
  const all = IRT.score(qs, qs.map(() => true)), none = IRT.score(qs, qs.map(() => false));
  eq([all.score, none.score], [800, 200], 'IRT anchors 200 / 800');
  const easyRight = IRT.score(qs, qs.map((q) => q.difficulty === 'Easy'));
  const hardRight = IRT.score(qs, qs.map((q) => q.difficulty === 'Hard'));
  ok(easyRight.score > hardRight.score && hardRight.score > 200, 'IRT: a consistent pattern (easy right) beats a guess-like pattern (only hard right)');
  let mono = true, prev = 0;
  for (let k = 0; k <= 20; k++) { const s = IRT.score(qs, qs.map((_, i) => i < k)).score; if (s < prev - 10) mono = false; prev = s; }
  ok(mono, 'IRT roughly monotonic in number correct');
  const g = Grading.grade([{ q: { type: 'mcq', answer: 'A', subject: 'rw', domain: 'Craft and Structure' }, resp: 'A', module: 0 }, { q: { type: 'mcq', answer: 'A', subject: 'math', domain: 'Algebra' }, resp: 'B', module: 1 }]);
  ok(g.sections.rw && g.sections.math && g.estTotal >= 400 && g.estTotal <= 1600, 'full-test sections graded separately');
}

// ---- taxonomy ------------------------------------------------------------------------------------
console.log('Classifier');
{
  eq(Taxonomy.resolve('Grammar', '').skill, 'Boundaries', 'Grammar → Boundaries');
  eq(Taxonomy.resolve('Poetry', '').skill, 'Text Structure and Purpose', 'Poetry → Text Structure and Purpose');
  eq(Taxonomy.classifyRW({ prompt: 'x\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\nWhich choice best describes data from the table?', choices: [{ text: 'a' }] }), 'Command of Evidence', 'table → CoE');
  eq(Taxonomy.rwSubOf({ prompt: '| a |\n\nWhich?' }, 'Command of Evidence'), 'Quantitative', 'CoE quantitative');
  eq(Taxonomy.rwSubOf({ prompt: 'Which finding would most directly weaken the claim?' }, 'Command of Evidence'), 'Weaken', 'CoE weaken');
  eq(Taxonomy.rwSubOf({ prompt: 'Which choice best states the main idea of the text?' }, 'Central Ideas and Details'), 'Main Idea', 'Central ideas main idea');
  eq(Taxonomy.classifyRW({ prompt: 'Text 1\nA\n\nText 2\nB\n\nBased on the texts, how would?', choices: [{ text: 'x' }] }), 'Cross-Text Connections', 'Text 1/2 → cross-text');
  eq(Taxonomy.classifyRW({ prompt: 'blah ______ blah', stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?', choices: [{ text: 'photos;' }, { text: 'photos,' }, { text: 'photos' }, { text: 'photos and' }] }), 'Form, Structure, and Sense', 'different words → FSS (not identical)');
  eq(Taxonomy.classifyRW({ prompt: 'x ______', stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?', choices: [{ text: 'photos;' }, { text: 'photos,' }, { text: 'photos' }, { text: 'photos:' }] }), 'Boundaries', 'punctuation-only choices → Boundaries');
}

// ---- every test file ------------------------------------------------------------------------------
console.log('Test files');
const keyIdx = process.argv.indexOf('--key');
const priv = keyIdx > -1 ? JSON.parse(fs.readFileSync(process.argv[keyIdx + 1], 'utf8')) : null;
const manifest = readManifest();
const files = walk(TESTS, (p) => p.endsWith('.js') && path.basename(p) !== 'manifest.js');
const listed = new Set(manifest.map((m) => m.file));
for (const f of files) {
  const rel = path.relative(TESTS, f).split(path.sep).join('/');
  ok(listed.has(rel), rel + ' is listed in manifest.js');
  const r = readTestFile(f);
  ok(!r.error, rel + ' evaluates (' + r.error + ')');
  let source = null, id = null;
  if (r.registered) { source = r.registered.source; id = r.registered.id; ok(id === path.basename(f, '.js'), rel + ': id equals file name'); }
  if (r.encrypted) {
    id = r.encrypted.id;
    ok(id === path.basename(f, '.js'), rel + ': id equals file name');
    if (priv) source = decryptDef(r.encrypted, priv);
  }
  if (source == null) continue;
  const t = Parser.parseText(source, { id });
  ok(t.errors.length === 0, rel + ': no errors ' + t.errors.join('; '));
  ok(t.warnings.length === 0, rel + ': 0 warnings — ' + t.warnings.join(' | '));
  for (const m of t.modules) for (const q of m.questions) {
    const html = Rich.html(q.prompt) + (q.choices || []).map((c) => Rich.inlineHtml(c.text)).join('') + Rich.html(q.explanation);
    ok(!/katex-error/.test(html), rel + ' ' + m.title + ' #' + q.number + ': KaTeX renders');
    ok(!/&lt;(p|div|b|table)&gt;/i.test(html), rel + ' #' + q.number + ': no raw HTML leaks');
    ok(!!q.skill, rel + ' #' + q.number + ': has a skill (' + q.domain + ')');
    const imgs = [...q.prompt.matchAll(/!\[[^\]]*\]\(([^)\s?]+)/g)].map((x) => x[1]);
    for (const src of imgs) ok(fs.existsSync(path.join(ROOT, src)), rel + ': image exists ' + src);
    const correct = q.type === 'mcq' ? q.answer : q.answer[0];
    ok(Grading.isCorrect(q, correct), rel + ' #' + q.number + ': its own answer grades as correct');
  }
}
for (const m of manifest) ok(fs.existsSync(path.join(TESTS, m.file)), 'manifest entry exists: ' + m.file);

// ---- Premium server (real Code.gs in the simulator) -----------------------------------------------
console.log('Premium server');
if (priv) {
  const { createSim } = await import('../tools/premium/sim.mjs');
  const sim = createSim({ privateJwk: priv });
  const dev = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const spki = dev.publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  const code = sim.createCode(1);
  ok(sim.post({ action: 'activate', code, account: 'u1', deviceKey: spki }).ok, 'activate');
  ok(sim.post({ action: 'activate', code, account: 'u2', deviceKey: spki }).error === 'other_account', 'other account refused');
  ok(sim.post({ action: 'check', code, account: 'u1' }).error === 'bad_device', 'request without deviceKey refused');
  const enc = readTestFile(path.join(TESTS, 'premium', 'math-1.js')).encrypted;
  const k = sim.post({ action: 'key', code, account: 'u1', deviceKey: spki, id: 'math-1', wk: enc.wk });
  ok(k.ok && k.wrapped === true, 'key comes back wrapped');
  const raw = crypto.privateDecrypt({ key: dev.privateKey, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(k.key, 'base64'));
  const all = Buffer.from(enc.ct, 'base64'); const d = crypto.createDecipheriv('aes-256-gcm', raw, Buffer.from(enc.iv, 'base64'));
  d.setAAD(Buffer.from('math-1')); d.setAuthTag(all.subarray(all.length - 16));
  ok(Buffer.concat([d.update(all.subarray(0, all.length - 16)), d.final()]).toString().includes('Elite Math 1'), 'device can decrypt the test with the re-wrapped key');
  const o = sim.post({ action: 'order', plan: '1m', account: 'u5', deviceKey: spki });
  sim.pay(o.orderId);
  const s = sim.post({ action: 'orderStatus', orderId: o.orderId, account: 'u5', deviceKey: spki });
  ok(s.status === 'paid' && /^TUNN-/.test(s.code), 'SePay webhook → paid → code');
  ok(sim.post({}, { hook: 'wrong' }).success === false, 'webhook with wrong token refused');
} else console.log('  (skipped: pass --key <private key json> to test decryption and the server)');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
