// Build the RW Advanced sets (Premium) from the Real Tests bank's Hard questions.
//   node tools/advanced-rw/build.mjs            writes tests/adv-rw-*.js (plaintext, premium: yes)
// Then: node tools/premium/encrypt.mjs && node tools/build-index.mjs
// Explanations that are only one short line are replaced from explanations.json (by source#module#number).
import fs from 'node:fs';
import path from 'node:path';
import { TESTS, loadSite } from '../premium/lib.mjs';
import { collect } from './collect.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const PLAN = [   // skill, questions per set (set count = total / size, rounded)
  ['Central Ideas and Details', 40], ['Command of Evidence', 30], ['Inferences', 30],
  ['Words in Context', 60], ['Text Structure and Purpose', 40], ['Cross-Text Connections', 30],
  ['Rhetorical Synthesis', 32], ['Transitions', 60],
  ['Boundaries', 70], ['Form, Structure, and Sense', 70]
];
const SEC_PER_Q = 71;   // SAT RW pace: 32 min / 27 questions
const EXTRA = fs.existsSync(path.join(HERE, 'explanations.json')) ? JSON.parse(fs.readFileSync(path.join(HERE, 'explanations.json'), 'utf8')) : {};

/* Deterministic shuffle so a rebuild gives the same sets. */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

const { out } = collect();
const win = loadSite();
let report = [];
for (const [skill, size] of PLAN) {
  const pool = out.filter(q => q.skill === skill);
  const r = rng(hash(skill));
  const shuffled = pool.map(q => [r(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  // graphs/tables first, then dealt round-robin so every set gets its share
  const ordered = shuffled.filter(q => q.hasImg || /^\|/m.test(q.block)).concat(shuffled.filter(q => !(q.hasImg || /^\|/m.test(q.block))));
  const n = Math.max(1, Math.round(pool.length / size));
  const sets = Array.from({ length: n }, () => []);
  ordered.forEach((q, i) => sets[i % n].push(q));
  sets.forEach((qs, i) => {
    const letter = String.fromCharCode(65 + i);
    const id = 'adv-rw-' + slug(skill) + '-' + letter.toLowerCase();
    const title = skill + ' ' + letter;
    const domain = qs[0].domain;
    const minutes = Math.round(qs.length * SEC_PER_Q / 60);
    const body = qs.map((q, k) => {
      let b = q.block
        .replace(/^Domain:.*$/m, 'Domain: ' + q.domain)
        .replace(/^Skill:.*$/m, 'Skill: ' + q.skill);
      const key = q.src + '#' + q.mi + '#' + q.num;
      if (EXTRA[key]) b = b.replace(/^Explanation:[\s\S]*$/m, 'Explanation: ' + EXTRA[key]);
      return (k + 1) + '.\n\n' + b;
    }).join('\n\n');
    const source = '---\ntitle: ' + title + '\nsection: advanced\nsubject: rw\ncategory: ' + domain + '\npremium: yes\n' +
      'description: ' + qs.length + ' hard ' + skill + ' questions from real SAT tests, with an explanation for every question.\n---\n\n' +
      '## Reading and Writing | ' + minutes + '\n\n' + body + '\n';
    const test = win.Parser.parseText(source, { id });
    const v = win.Parser.validate(test);
    const nq = test.modules.reduce((n, m) => n + m.questions.length, 0);
    if (!v.ok || v.warnings.length || nq !== qs.length) {
      console.error('✗', id, 'questions', nq, '/', qs.length, JSON.stringify(v.errors.slice(0, 3)), JSON.stringify(v.warnings.slice(0, 3)));
      process.exitCode = 1;
    }
    fs.writeFileSync(path.join(TESTS, id + '.js'), 'SATLibrary.register({\n  id: ' + JSON.stringify(id) + ',\n  source: String.raw`' + source.replace(/`/g, '\\u0060') + '`\n});\n');
    report.push(title.padEnd(32) + String(qs.length).padStart(3) + ' Qs  ' + minutes + ' min');
  });
}
console.log(report.join('\n'));
console.log(report.length + ' sets');
