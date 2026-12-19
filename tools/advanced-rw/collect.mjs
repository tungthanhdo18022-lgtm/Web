// Collect Hard RW questions from the Question Bank "Real Tests" files (raw text blocks +
// parsed fields), de-duplicated, for building the RW Advanced sets.
//   node tools/advanced-rw/collect.mjs --stats
import fs from 'node:fs';
import path from 'node:path';
import { TESTS, readTestFile, readManifest, loadSite } from '../premium/lib.mjs';

const win = loadSite();
const P = win.Parser, Tax = win.Taxonomy;
const CFG = win.APP_CONFIG || {};
const EXCLUDE = new Set((CFG.topic && CFG.topic.drillExclude) || []);

export const SKILL_OF = {
  'central ideas and details': 'Central Ideas and Details', 'command of evidence': 'Command of Evidence', 'inferences': 'Inferences',
  'words in context': 'Words in Context', 'text structure and purpose': 'Text Structure and Purpose', 'cross-text connections': 'Cross-Text Connections',
  'rhetorical synthesis': 'Rhetorical Synthesis', 'transitions': 'Transitions',
  'boundaries': 'Boundaries', 'form, structure, and sense': 'Form, Structure, and Sense', 'form structure and sense': 'Form, Structure, and Sense'
};
export const DOMAIN_OF = {
  'Central Ideas and Details': 'Information and Ideas', 'Command of Evidence': 'Information and Ideas', 'Inferences': 'Information and Ideas',
  'Words in Context': 'Craft and Structure', 'Text Structure and Purpose': 'Craft and Structure', 'Cross-Text Connections': 'Craft and Structure',
  'Rhetorical Synthesis': 'Expression of Ideas', 'Transitions': 'Expression of Ideas',
  'Boundaries': 'Standard English Conventions', 'Form, Structure, and Sense': 'Standard English Conventions'
};

/* Split the body into raw question blocks the same way the bank files are written: "N." alone on a line. */
function rawBlocks(src) {
  const body = src.replace(/^\s*---\s*\n[\s\S]*?\n---\s*\n/, '');
  const lines = body.split('\n');
  const blocks = []; let cur = null;
  for (const line of lines) {
    if (/^#{2,3}\s/.test(line)) { if (cur) blocks.push(cur); cur = null; continue; }
    if (/^\d{1,4}\.\s*$/.test(line)) { if (cur) blocks.push(cur); cur = []; continue; }
    if (cur) cur.push(line);
  }
  if (cur) blocks.push(cur);
  return blocks.map(b => b.join('\n').trim());
}

function norm(s) { return String(s || '').toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]/g, ''); }

export function collect() {
  const manifest = readManifest();
  const ids = manifest.map(m => m.file.replace(/\.js$/, '')).filter(id => /^bank-rw-/.test(id) && !/^bank-rw-(curated|mads|vachuyende)-/.test(id))   // Real Tests bank only;
  const seen = new Map(); const out = []; const issues = { mismatch: [], dup: 0, excluded: 0 };
  for (const id of ids) {
    const def = readTestFile(path.join(TESTS, id + '.js')).registered;
    if (!def) continue;
    const test = P.parseText(def.source, { id });
    if (test.subject !== 'rw') continue;
    const qs = []; test.modules.forEach((m, mi) => m.questions.forEach((q, qi) => qs.push({ q, mi, qi })));
    const blocks = rawBlocks(def.source);
    if (blocks.length !== qs.length) { issues.mismatch.push(id + ' blocks=' + blocks.length + ' parsed=' + qs.length); continue; }
    qs.forEach(({ q, mi, qi }, i) => {
      if (String(q.difficulty || '').toLowerCase() !== 'hard' && !/hard/i.test(blocks[i].match(/^Difficulty:.*$/m)?.[0] || '')) return;
      const num = q.number != null ? q.number : qi + 1;
      if (EXCLUDE.has(id + '#' + mi + '#' + num)) { issues.excluded++; return; }
      const rawSkill = (blocks[i].match(/^Skill:\s*(.*)$/m) || [])[1] || q.skill || '';
      const skill = SKILL_OF[rawSkill.trim().toLowerCase()];
      if (!skill) return;
      const key = norm(q.prompt).slice(0, 600) + '|' + (q.choices || []).map(c => norm(c.text)).join('|');
      if (seen.has(key)) { issues.dup++; return; }
      seen.set(key, 1);
      const expl = String(q.explanation || '').replace(/<[^>]+>/g, '').trim();
      out.push({ src: id, mi, num, skill, domain: DOMAIN_OF[skill], block: blocks[i], explLen: expl.length, expl, answer: q.answer, nChoices: (q.choices || []).length, hasImg: /!\[/.test(blocks[i]) });
    });
  }
  return { out, issues };
}

if (process.argv.includes('--stats')) {
  const { out, issues } = collect();
  console.log('issues', JSON.stringify(issues));
  const by = {};
  for (const q of out) {
    const b = by[q.skill] = by[q.skill] || { n: 0, none: 0, short: 0, img: 0, lens: [] };
    b.n++; if (!q.explLen) b.none++; else if (q.explLen < 120) b.short++; if (q.hasImg) b.img++; b.lens.push(q.explLen);
  }
  for (const [k, b] of Object.entries(by)) { b.lens.sort((x, y) => x - y); console.log(k.padEnd(28), 'n', b.n, 'noExpl', b.none, 'short<120', b.short, 'img', b.img, 'medianLen', b.lens[b.lens.length >> 1]); }
}
