// Trial: ask Claude for step-by-step solutions to a few Math Hard questions from the
// Question Bank (Real Tests), check each final answer against the answer key, and
// write tools/ai-explain/out/trial.json + preview.html.
//   npm install --no-save @anthropic-ai/sdk
//   ANTHROPIC_API_KEY=... node tools/ai-explain/trial.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { TESTS, readTestFile, loadSite } from '../premium/lib.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, 'out');
const MODEL = 'claude-opus-5-5';
const PICKS = [
  'bank-math-quadratics#0#9',
  'bank-math-exponential-functions#0#86',
  'bank-math-expressions#0#54',
  'bank-math-areas-volumes#0#20',
  'bank-math-mean-median-mode-range#0#10',
];

const SYSTEM = `You write solutions for hard SAT Math questions on a student practice website.
Write for a student who got the question wrong: short, clear steps, no filler.
Format:
- Start with one sentence naming the key idea.
- Then numbered steps. Each step does one thing. Put math in LaTeX between $...$ (display math between $$...$$).
- For multiple-choice questions, end with a short "Why the other choices are wrong" list: one line per wrong choice, naming the likely mistake.
- End with one line "Takeaway:" giving the reusable idea in one sentence.
- The very last line must be exactly "FINAL ANSWER: <answer>", where <answer> is the choice letter for multiple choice, or the number for a student-produced response.
Check your arithmetic carefully before writing.`;

const P = loadSite().Parser;
const client = new Anthropic();

function getQuestion(key) {
  const [id, mi, num] = key.split('#');
  const def = readTestFile(path.join(TESTS, id + '.js')).registered;
  const t = P.parseText(def.source, { id });
  return t.modules[+mi].questions.find(q => String(q.number) === num);
}

function userText(q) {
  let s = `Question:\n${q.prompt}\n`;
  if (q.choices && q.choices.length) s += '\nChoices:\n' + q.choices.map(c => `${c.letter}. ${c.text}`).join('\n') + '\n';
  else s += '\n(Student-produced response: the answer is a number.)\n';
  return s;
}

const norm = a => String(a).replace(/[−–]/g, '-').replace(/[\s,$]/g, '').toLowerCase();
function correct(q, final) {
  const keys = String(q.answerRaw).split('|').map(norm);
  const f = norm(final);
  if (keys.includes(f)) return true;
  const num = x => { const m = x.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/); return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN; };
  return keys.some(k => !isNaN(num(k)) && Math.abs(num(k) - num(f)) < 1e-6);
}

async function solve(q) {
  if (process.env.DRY) return { text: q.explanation, final: String(q.answerRaw).split('|')[0], usage: { input_tokens: 0, output_tokens: 0 }, model: 'dry-run' };
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: 'high' },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: SYSTEM,
    messages: [{ role: 'user', content: userText(q) }],
  });
  if (response.stop_reason === 'refusal') throw new Error('refused');
  const text = response.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
  const m = text.match(/FINAL ANSWER:\s*(.+)\s*$/i);
  return { text: text.replace(/\n?FINAL ANSWER:.*$/i, '').trim(), final: m ? m[1].trim() : '', usage: response.usage, model: response.model };
}

fs.mkdirSync(OUT, { recursive: true });
const results = [];
let inTok = 0, outTok = 0;
for (const key of PICKS) {
  const q = getQuestion(key);
  let r, tries = 0;
  do {
    tries++;
    try { r = await solve(q); }
    catch (error) {
      if (error instanceof Anthropic.AuthenticationError) { console.error('Invalid API key.'); process.exit(1); }
      if (error instanceof Anthropic.APIError) { console.error(`API error ${error.status}: ${error.message}`); r = null; break; }
      throw error;
    }
    inTok += r.usage.input_tokens; outTok += r.usage.output_tokens;
  } while (!correct(q, r.final) && tries < 2);
  const ok = !!r && correct(q, r.final);
  console.log(`${ok ? 'OK ' : 'BAD'} ${key}  key=${q.answerRaw}  ai=${r ? r.final : '-'}  tries=${tries}`);
  results.push({ key, domain: q.domain, skill: q.skill, type: q.type, prompt: q.prompt, choices: q.choices, answer: q.answerRaw,
    oldExplanation: q.explanation, ai: r ? r.text : '', aiFinal: r ? r.final : '', ok, tries, model: r ? r.model : '' });
}
const cost = inTok / 1e6 * 4 + outTok / 1e6 * 20;
console.log(`tokens in=${inTok} out=${outTok}  ~$${cost.toFixed(3)}`);
fs.writeFileSync(path.join(OUT, 'trial.json'), JSON.stringify({ model: MODEL, inTok, outTok, results }, null, 2));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const data = JSON.stringify(results).replace(/</g, '\\u003c');
fs.writeFileSync(path.join(OUT, 'preview.html'), `<!DOCTYPE html><html><head><meta charset="utf-8"><base href="../../../">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>AI solutions – trial</title>
<link rel="stylesheet" href="vendor/katex/katex.min.css"><script src="vendor/katex/katex.min.js"></script><script src="assets/js/util.js"></script><script src="assets/js/latex.js"></script>
<style>body{font:16px/1.6 Georgia,serif;max-width:900px;margin:0 auto;padding:20px;background:#faf6ef;color:#2b2119}
.q{background:#fff;border:1px solid #e6dccd;border-radius:14px;padding:18px 20px;margin:18px 0}.tag{font:700 12px system-ui;padding:2px 8px;border-radius:99px;background:#e8f5ec;color:#2f7d4f}.tag.bad{background:#fdeceb;color:#c0442f}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}.col{border-top:2px solid #e6dccd;padding-top:8px}.col h4{font:700 12px system-ui;text-transform:uppercase;color:#7a6a5a;margin:4px 0}
.ch{display:flex;gap:8px;align-items:baseline;margin:2px 0}.ch p,.ch div{margin:0}@media(max-width:760px){.cols{grid-template-columns:1fr}}</style></head><body><h2>AI solutions – trial (${esc(MODEL)})</h2><div id="app"></div>
<script>const R=${data};Latex.ensure().then(()=>{document.getElementById('app').innerHTML=R.map((r,i)=>'<div class="q"><b>'+(i+1)+'. '+r.domain+' · '+r.skill+'</b> <span class="tag '+(r.ok?'':'bad')+'">'+(r.ok?'Đáp án AI khớp đáp án đúng ('+r.answer+')':'AI ra '+r.aiFinal+', đáp án đúng '+r.answer)+'</span>'
+'<div>'+Rich.html(r.prompt)+'</div>'+(r.choices&&r.choices.length?'<div>'+r.choices.map(c=>'<div class="ch"><b>'+c.letter+'.</b> '+Rich.html(c.text)+'</div>').join('')+'</div>':'')
+'<div class="cols"><div class="col"><h4>Lời giải AI</h4>'+Rich.html(r.ai)+'</div><div class="col"><h4>Explanation hiện tại trên web</h4>'+Rich.html(r.oldExplanation||'')+'</div></div></div>').join('')})</script></body></html>`);
console.log('wrote', path.relative(process.cwd(), path.join(OUT, 'preview.html')));
