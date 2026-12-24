/*
 * Test parser. Global: Parser
 * Version: 3.0.5 (2026-11-08) — splitStem fragment-stem fallback (whitelist) + single-line / Question: branches.
 *   Parser.parseText(source, {id})   text format  -> test object
 *   Parser.normalizeObject(obj)      JSON format  -> test object
 *   Parser.validate(test)            -> {ok, errors, warnings}   (publish only when ok && warnings == 0)
 *
 * Text format (backward compatible with the old site):
 *   ---
 *   title: October 2026
 *   date: 2026-10
 *   section: practice | topic | advanced | challenge (elite) | prediction | real    (omit = practice)
 *   subject: math | rw
 *   category: Algebra
 *   premium: yes
 *   time: 70
 *   ---
 *   ## Module 1 | 35
 *   1. Prompt text ...
 *   A. choice      (also "A)" or "(A)")
 *   B. choice
 *   C. choice
 *   D. choice
 *   Answer: B                 (SPR: "Answer: 441/677 | .6514")
 *   Domain: Algebra
 *   Skill: Linear Functions   (optional)
 *   Difficulty: Hard          (optional; or "a=1.3 b=0.8 c=0.2")
 *   Explanation: ...          (can span several lines)
 *   ## Answer Key             (optional block: "1. B", "2. 14")
 */
(function (global) {
  'use strict';
  var U = global.U, Tax = global.Taxonomy;

  var META_RE = /^(Answer|Correct Answer|Domain|Skill|Subtype|Difficulty|Explanation|Rationale|Type)\s*:\s*(.*)$/i;
  var MODULE_RE = /^#{2,3}\s*(.+?)\s*(?:\|\s*(\d+(?:\.\d+)?)\s*(?:min(?:utes)?)?)?\s*$/i;
  var KEY_RE = /^#{0,3}\s*Answer\s*Key\s*:?\s*$/i;
  var CHOICE_RE = /^\s*\(?([A-D])[.)]\s*(.*)$/;
  var QNUM_RE = /^\s*(\d{1,3})[.)]\s+(.*)$|^\s*(\d{1,3})[.)]\s*$/;

  var RW_HINT = /verbal|reading|writing|\brw\b|r&w|english/i;

  function frontMatter(src) {
    var meta = {}, body = src;
    var m = /^\s*---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/.exec(src);
    if (m) {
      body = src.slice(m[0].length);
      m[1].split('\n').forEach(function (line) {
        var kv = /^\s*([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line);
        if (kv) meta[kv[1].toLowerCase()] = kv[2].trim().replace(/^["']|["']$/g, '');
      });
    }
    return { meta: meta, body: body };
  }

  var MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  function normDate(date, title) {
    var d = String(date || '').trim();
    var m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(d);
    if (m) return m[1] + '-' + U.pad(+m[2]) + (m[3] ? '-' + U.pad(+m[3]) : '');
    var src = (d + ' ' + (title || '')).toLowerCase();
    for (var i = 0; i < 12; i++) {
      var r = new RegExp('\\b(' + MONTHS[i] + '|' + MONTHS[i].slice(0, 3) + ')\\.?\\s+(\\d{4})\\b').exec(src);
      if (r) return r[2] + '-' + U.pad(i + 1);
    }
    var y = /\b(20\d{2})\b/.exec(src);
    return y ? y[1] : '';
  }

  function normSection(s) {
    s = String(s || '').toLowerCase().trim();
    if (s === 'elite' || s === 'challenge') return 'challenge';
    if (s === 'advanced' || s === 'topic' || s === 'prediction' || s === 'real') return s;
    return 'practice';
  }
  function yes(v) { return /^(yes|true|1|y)$/i.test(String(v || '').trim()); }

  function parseDifficulty(v) {
    v = String(v || '').trim();
    if (!v) return { level: '', irt: null };
    var lv = /^e/i.test(v) ? 'Easy' : /^m/i.test(v) ? 'Medium' : /^h/i.test(v) ? 'Hard' : '';
    var irt = null;
    var a = /a\s*=\s*(-?[\d.]+)/i.exec(v), b = /b\s*=\s*(-?[\d.]+)/i.exec(v), c = /c\s*=\s*(-?[\d.]+)/i.exec(v);
    if (b) {
      irt = { a: a ? +a[1] : 1.1, b: +b[1], c: c ? +c[1] : null };
      if (!lv) lv = irt.b < -0.5 ? 'Easy' : irt.b > 0.6 ? 'Hard' : 'Medium';
    }
    return { level: lv, irt: irt };
  }

  /* SPR answers: "441/677 | .6514", "2/3; .6666", "3 or -3". */
  function parseSprAnswers(v) {
    var parts = String(v == null ? '' : v).split(/\s*(?:\||;|\bor\b)\s*/i);
    var out = [];
    parts.forEach(function (p) {
      p = p.trim().replace(/^\$|\$$/g, '').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/−/g, '-');
      if (!p) return;
      if (/,/.test(p) && /^[-\d./]+(\s*,\s*[-\d./]+)+$/.test(p) && !/^-?\d{1,3}(,\d{3})+$/.test(p)) {
        p.split(',').forEach(function (x) { if (x.trim()) out.push(x.trim()); });
      } else out.push(p.replace(/^(-?\d{1,3}(?:,\d{3})+(?:\.\d+)?)$/, function (s) { return s.replace(/,/g, ''); }));
    });
    return out;
  }

  function finishQuestion(q, test, mod) {
    q.prompt = q.promptLines.join('\n').replace(/^\n+|\n+$/g, '');
    q.explanation = q.explLines.join('\n').replace(/^\n+|\n+$/g, '');
    delete q.promptLines; delete q.explLines; delete q._cur;
    q.choices = q.choices.map(function (c) { return { letter: c.letter, text: c.lines.join('\n').trim() }; });
    q.type = q.choices.length >= 2 ? 'mcq' : 'spr';
    if (q.type === 'mcq') {
      var a = String(q.answerRaw || '').trim().replace(/^\(?([A-Da-d])[.)]?(\s.*)?$/, '$1').toUpperCase();
      q.answer = /^[A-D]$/.test(a) ? a : '';
    } else {
      q.answer = parseSprAnswers(q.answerRaw);
      q.choices = null;
    }
    if (q.sprRule != null && q.type === 'spr') {
      global.Grading.compileSPR(q.sprRule);
      if (q.sprRule.kind === 'range') {
        const r = q.sprRule;
        q.answer = [(r.integerOnly ? 'Integers in ' : '') + (r.includeMin ? '[' : '(') +
          r.min + ', ' + r.max + (r.includeMax ? ']' : ')')];
      } else q.answer = q.sprRule.values.slice();
    }
    var r = Tax.resolve(q.domainRaw, q.skillRaw);
    q.domain = r.domain || '';
    q.skill = r.skill || '';
    q.subject = r.subject || test.subject || '';
    var d = parseDifficulty(q.difficultyRaw);
    q.difficulty = d.level;
    q.irt = d.irt;
    q.fp = U.hash(q.prompt + '||' + (q.choices || []).map(function (c) { return c.text; }).join('|'));
    q.stem = splitStem(q.prompt).stem;
    if (!q.skill) q.skill = Tax.skillOf(q, q.subject) || '';
    if (q.skill && !q.domain) q.domain = Tax.domainOfSkill(q.skill);
    mod.questions.push(q);
  }

  /*
   * Split an RW prompt into passage (left pane) and stem (right pane).
   * The stem is the LAST paragraph when it reads like a question. If nothing
   * matches, everything stays on the left and only the choices move right.
   */
  var STEM_RE = /^(which|what|how|why|based on|as used in the text|according to the text|the student wants|in the context|the author|the text|it can most reasonably|in the notes|which choice|which finding|which quotation|which statement|in the text|in this text)/i;
  function splitStem(prompt) {
    var t = String(prompt || '').replace(/\s+$/, '');
    var paras = t.split(/\n\s*\n/);
    // Rhetorical Synthesis with the stem FIRST (before the notes):
    // "The student wants to ..." opens the question, then
    // "While researching a topic, a student has taken the following notes:".
    // The stem belongs on the right pane, the notes on the left.
    // (splitStem only took the stem from the LAST paragraph, so a stem-first
    // RS question rendered with everything on the left and only choices right.)
    if (paras.length >= 2) {
      var first = paras[0].trim();
      if (/^The student wants/i.test(first) && /\?\s*["\u201d]?\s*$/.test(first) && /the following notes:/i.test(t)) {
        return { passage: paras.slice(1).join('\n\n'), stem: first };
      }
    }
    if (paras.length >= 2) {
      var last = paras[paras.length - 1].trim();
      if (STEM_RE.test(last) || /\?\s*["\u201d]?\s*$/.test(last) || /most logically completes the text|conforms to the conventions/i.test(last)) {
        return { passage: paras.slice(0, -1).join('\n\n'), stem: last };
      }
    }
    // Fragment stem (v3.0.4): the last paragraph IS the stem but has no
    // terminal punctuation and matches none of the patterns above — e.g.
    // Cross-Text stems such as "In both Text 1 and Text 2, the arrival of
    // a male character". Fires only when the previous paragraph ends with
    // terminal punctuation (so a genuinely truncated passage paragraph is
    // not stolen) and the fragment reads like a Cross-Text stem.
    // Fragment stem (v3.0.4 Cross-Text + v3.0.5 whitelist): the last paragraph
    // IS the stem but has no terminal punctuation and matches none of the
    // patterns above. Cross-Text branch kept verbatim (cap 400); the whitelist
    // branch (cap 160) covers old-format fragment stems whose choices complete
    // the sentence (no "?" in the print). Guards: last para must not contain
    // "_" and the WHOLE prompt must not contain "______" (by-design FSS /
    // Transitions questions whose real question is the blank in the passage);
    // the fragment must not end with "?" (a real question is caught above).
    if (paras.length >= 2) {
      var lastF = paras[paras.length - 1].trim();
      var prevF = paras[paras.length - 2].trim();
      var cleanF = lastF.replace(/<\/?[a-z]+>/gi, '').replace(/__/g, '').replace(/\*\*/g, '').trim();
      var cleanP = prevF.replace(/<\/?[a-z]+>/gi, '').replace(/__/g, '').replace(/\*\*/g, '').trim();
      var isXT = /text [12]|both texts/i.test(cleanF);
      var isFrag = !isXT && !/_/.test(lastF) && !/______/.test(t)
        && (/^(as used in the (underlined portion|extended context)|in line \d+|if the theory mentioned in line \d+|if the author were to use the data|each of the following, if true|the primary purpose of the (passage|text) is|the passage is (primarily concerned with|concerned primarily with)|a main purpose of the passage is|the main (purpose|idea) of the (passage|paragraph) is|in this passage, the author is primarily concerned with|from the passage\b|according to the (passage|author|diagram|text)\b|it can be inferred from the passage that|the passage implies that|the narrator\b|in describing\b|one conclusion that can be drawn|throughout the text\b|the underlined portion indicates that|in this text\b|this text mentions|when someone repeats|the reference to|the description of|the primary effect of|the (man|woman)[\'\u2019]s account of|amory|most likely states that)/i.test(cleanF)
          || /most nearly means|refers to\s*:?\s*$|most likely states that/i.test(cleanF));
      if (cleanF.length >= 8 && cleanF.length <= (isXT ? 400 : 160)
        && /[A-Za-z0-9:]$/.test(cleanF)
        && !/^[!|]/.test(cleanF) && !/^Text [12]$/.test(cleanF) && !/^Note:/i.test(cleanF)
        && !/\?\s*["\u201d]?\s*$/.test(cleanF)
        && (isXT || isFrag)
        && /[.?!\"”')\]}]$/.test(cleanP)) {
        return { passage: paras.slice(0, -1).join('\n\n'), stem: lastF };
      }
    }
    // stem stuck to the end of the passage without a blank line.
    // v3.0.5: strip a leading "Question:" label from the last line, and allow
    // a prompt that is a single-line question on its own (<=200 chars, matches
    // STEM_RE, ends with "?"): its stem is the whole prompt, passage is ''.
    // Guard: last line must not contain "__" (blank-in-passage questions).
    var lines = t.split('\n');
    if (lines.length >= 1) {
      var ll = lines[lines.length - 1].trim().replace(/^Question:\s*/i, '');
      var llRaw = lines[lines.length - 1].trim();
      if ((STEM_RE.test(ll) && /\?\s*["\u201d]?\s*$|completes the text|conventions of standard english/i.test(ll)) && !/^\s*\|/.test(llRaw) && !/__/.test(llRaw)) {
        if (lines.length === 1) { if (ll.length <= 200) return { passage: '', stem: ll }; }
        else return { passage: lines.slice(0, -1).join('\n'), stem: ll };
      }
    }
    // stem stuck at the end of the same line ("...text. Which choice best ...?")
    var m = /^([\s\S]*?[.!?"”)])\s+((?:Which|What|Based on the text|As used in the text|According to the text)[^?\n]*\?)\s*$/.exec(t);
    if (m && m[1].length > 40) return { passage: m[1], stem: m[2] };
    return { passage: t, stem: '' };
  }

  function parseText(source, opts) {
    opts = opts || {};
    var fm = frontMatter(String(source || '').replace(/\r\n?/g, '\n').replace(/\t/g, '    '));
    var meta = fm.meta;
    var test = {
      id: opts.id || meta.id || '',
      title: meta.title || opts.id || 'Untitled test',
      author: meta.author || '',
      description: meta.description || '',
      category: meta.category || '',
      section: normSection(meta.section),
      premium: yes(meta.premium),
      noBank: /^(no|false|0)$/i.test(String(meta.bank || '').trim()), // "bank: no" keeps the test's questions out of the Question Bank
      source: /^curated/i.test(meta.source || '') ? 'curated' : 'real',
      time: meta.time ? +meta.time : null,
      meta: meta,
      modules: [],
      warnings: [],
      errors: []
    };
    test.date = normDate(meta.date, test.title);
    var subj = String(meta.subject || '').toLowerCase();
    test.subject = /math/.test(subj) ? 'math' : /(rw|verbal|reading|writing|english)/.test(subj) ? 'rw' : (RW_HINT.test(test.title) ? 'rw' : '');

    var lines = fm.body.split('\n');
    var mod = null, q = null, keyMode = false, keyMod = 0, keys = [];
    function ensureModule() {
      if (!mod) { mod = { title: 'Module 1', minutes: null, questions: [] }; test.modules.push(mod); }
      return mod;
    }
    function closeQ() { if (q) { finishQuestion(q, test, mod); q = null; } }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (KEY_RE.test(line.trim())) { closeQ(); keyMode = true; keyMod = 0; continue; }
      if (keyMode) {
        var mk = /module\s*(\d+)/i.exec(line);
        if (mk && !/^\s*\d+[.)]/.test(line)) { keyMod = +mk[1] - 1; continue; }
        var kl = /^\s*(\d{1,3})[.)]\s*(.+?)\s*$/.exec(line);
        if (kl) { (keys[keyMod] = keys[keyMod] || {})[+kl[1]] = kl[2]; continue; }
        continue;
      }
      var mm = /^#{2,3}\s/.test(line) ? MODULE_RE.exec(line) : null;
      if (mm) {
        closeQ();
        mod = { title: mm[1].replace(/\s*\|\s*$/, ''), minutes: mm[2] ? +mm[2] : null, questions: [] };
        test.modules.push(mod);
        continue;
      }
      var qm = QNUM_RE.exec(line);
      var expected = (mod ? mod.questions.length : 0) + (q ? 2 : 1);
      if (qm) {
        var num = +(qm[1] || qm[3]);
        if (num === expected) {
          closeQ();
          ensureModule();
          q = { number: num, promptLines: [qm[2] || ''], choices: [], explLines: [], answerRaw: null, domainRaw: '', skillRaw: '', difficultyRaw: '', _cur: 'prompt' };
          continue;
        }
      }
      if (!q) { if (line.trim() && !/^#/.test(line)) { ensureModule(); test.warnings.push('Text outside a question was ignored (line ' + (i + 1) + ').'); } continue; }

      var ruleLine = /^SPR Rule:\s*(.+)$/i.exec(line.trim());
      if (ruleLine) {
        q.sprRule = JSON.parse(ruleLine[1]);
        if (!q.sprRule) throw new TypeError('Missing SPR rule for question ' + q.number);
        q._cur = 'none';
        continue;
      }
      var me = META_RE.exec(line.trim());
      if (me) {
        var k = me[1].toLowerCase();
        if (k === 'answer' || k === 'correct answer') { q.answerRaw = me[2]; q._cur = 'none'; }
        else if (k === 'domain') { q.domainRaw = me[2]; q._cur = 'none'; }
        else if (k === 'skill' || k === 'subtype') { q.skillRaw = me[2]; q._cur = 'none'; }
        else if (k === 'difficulty') { q.difficultyRaw = me[2]; q._cur = 'none'; }
        else if (k === 'type') { q._cur = 'none'; }
        else { q.explLines.push(me[2]); q._cur = 'expl'; }
        continue;
      }
      var cm = CHOICE_RE.exec(line);
      if (cm && q._cur !== 'expl') {
        var nextLetter = String.fromCharCode(65 + q.choices.length);
        if (cm[1] === nextLetter) {
          q.choices.push({ letter: cm[1], lines: [cm[2]] });
          q._cur = 'choice';
          continue;
        }
      }
      if (q._cur === 'prompt') q.promptLines.push(line);
      else if (q._cur === 'choice') {
        var cur = q.choices[q.choices.length - 1];
        if (line.trim() || cur.lines.length) cur.lines.push(line);
      }
      else if (q._cur === 'expl') q.explLines.push(line);
      else if (line.trim()) {
        // text after meta lines without a label: treat as explanation continuation
        q.explLines.push(line); q._cur = 'expl';
      }
    }
    closeQ();

    // Fill answers from an Answer Key block
    if (keys.length) {
      test.modules.forEach(function (m, mi) {
        var kk = keys[mi] || (test.modules.length === 1 ? keys[0] : null);
        if (!kk) return;
        m.questions.forEach(function (qq) {
          var v = kk[qq.number];
          if (v == null) return;
          if (qq.type === 'mcq' && !qq.answer) qq.answer = String(v).trim().charAt(0).toUpperCase();
          if (qq.type === 'spr' && (!qq.answer || !qq.answer.length)) qq.answer = parseSprAnswers(v);
        });
      });
    }
    return finalize(test);
  }

  function finalize(test) {
    // drop empty modules, number questions, minutes defaults, subject inference
    test.modules = test.modules.filter(function (m) { return m.questions.length; });
    var total = 0, mcq = 0, spr = 0, rwCount = 0, mathCount = 0;
    test.modules.forEach(function (m, mi) {
      m.index = mi;
      m.questions.forEach(function (q, qi) {
        q.m = mi; q.q = qi; total++;
        if (q.type === 'mcq') mcq++; else spr++;
        if (q.subject === 'rw') rwCount++; else if (q.subject === 'math') mathCount++;
      });
    });
    if (!test.subject) test.subject = rwCount > mathCount ? 'rw' : 'math';
    test.modules.forEach(function (m) {
      m.questions.forEach(function (q) { if (!q.subject) q.subject = test.subject; if (!q.skill) q.skill = Tax.skillOf(q, q.subject) || ''; });
    });
    var totalMin = test.time;
    test.modules.forEach(function (m) {
      if (!m.minutes) m.minutes = totalMin && total ? Math.round(totalMin * m.questions.length / total * 10) / 10 : Math.round(m.questions.length * 1.6 * 10) / 10;
    });
    test.count = total; test.mcq = mcq; test.spr = spr;
    test.minutes = test.modules.reduce(function (s, m) { return s + m.minutes; }, 0);
    // dominant domain (Advanced ordering when no category)
    var dc = {};
    test.modules.forEach(function (m) { m.questions.forEach(function (q) { if (q.domain) dc[q.domain] = (dc[q.domain] || 0) + 1; }); });
    test.mainDomain = Object.keys(dc).sort(function (a, b) { return dc[b] - dc[a]; })[0] || '';
    // overall difficulty label (topic tests)
    var pts = { Easy: 1, Medium: 2, Hard: 3 }, sum = 0, n = 0;
    test.modules.forEach(function (m) { m.questions.forEach(function (q) { if (pts[q.difficulty]) { sum += pts[q.difficulty]; n++; } }); });
    test.difficulty = n && n >= total / 2 ? (sum / n < 1.67 ? 'Easy' : sum / n < 2.34 ? 'Medium' : 'Hard') : '';
    test.sig = U.hash(test.modules.map(function (m) { return m.questions.map(function (q) { return q.fp; }).join(','); }).join('/'));
    validate(test);
    return test;
  }

  function validate(test) {
    var w = test.warnings = (test.warnings || []).filter(function (x) { return !/^Q/.test(x); });
    var e = test.errors = test.errors || [];
    if (!test.modules.length) e.push('No questions found.');
    test.modules.forEach(function (m) {
      m.questions.forEach(function (q) {
        var tag = 'Q' + (m.index + 1) + '.' + (q.q + 1) + ' (' + m.title + ' #' + q.number + ')';
        if (!q.prompt.trim()) w.push(tag + ': empty prompt.');
        if (q.type === 'mcq') {
          if (q.choices.length !== 4) w.push(tag + ': has ' + q.choices.length + ' choices (expected 4).');
          if (!q.answer) w.push(tag + ': missing or invalid answer letter.');
          else if (!q.choices.some(function (c) { return c.letter === q.answer; })) w.push(tag + ': answer ' + q.answer + ' is not one of the choices.');
          q.choices.forEach(function (c) { if (!c.text) w.push(tag + ': choice ' + c.letter + ' is empty.'); });
        } else {
          if (!q.answer || !q.answer.length) w.push(tag + ': SPR question without an answer.');
          else if (!q.sprRule) q.answer.forEach(function (a) { if (global.Grading && global.Grading.sprValue(a) == null) w.push(tag + ': SPR answer "' + a + '" is not a number.'); });
        }
        if (!q.explanation) w.push(tag + ': missing explanation.');
        if (!q.domain) w.push(tag + ': missing domain.');
        if (/<\/?(p|div|span|table|td|tr)\b/i.test(q.prompt)) w.push(tag + ': raw HTML tag in prompt.');
      });
    });
    return { ok: !e.length, errors: e, warnings: w };
  }

  /* JSON format: {title, ..., modules:[{title, minutes, questions:[{prompt, choices, answer, domain, explanation, difficulty}]}]} */
  function normalizeObject(obj, opts) {
    obj = obj || {};
    var test = {
      id: (opts && opts.id) || obj.id || '',
      title: obj.title || 'Untitled test', author: obj.author || '', description: obj.description || '',
      category: obj.category || '', section: normSection(obj.section), premium: !!obj.premium && obj.premium !== 'no',
      source: obj.source === 'curated' ? 'curated' : 'real', time: obj.time ? +obj.time : null,
      meta: obj, modules: [], warnings: [], errors: []
    };
    test.date = normDate(obj.date, test.title);
    var s = String(obj.subject || '').toLowerCase();
    test.subject = /math/.test(s) ? 'math' : /(rw|verbal|reading|writing)/.test(s) ? 'rw' : (RW_HINT.test(test.title) ? 'rw' : '');
    var mods = obj.modules || [{ title: 'Module 1', minutes: obj.minutes, questions: obj.questions || [] }];
    mods.forEach(function (m, mi) {
      var mod = { title: m.title || ('Module ' + (mi + 1)), minutes: m.minutes ? +m.minutes : null, questions: [] };
      test.modules.push(mod);
      (m.questions || []).forEach(function (src, qi) {
        var choices = src.choices;
        if (choices && !Array.isArray(choices)) choices = ['A', 'B', 'C', 'D'].filter(function (L) { return choices[L] != null; }).map(function (L) { return choices[L]; });
        var q = {
          number: qi + 1,
          promptLines: String(src.prompt || src.question || '').split('\n'),
          choices: (choices || []).map(function (c, ci) {
            var txt = typeof c === 'string' ? c : (c.text || '');
            return { letter: String.fromCharCode(65 + ci), lines: [txt.replace(/^\s*\(?[A-D][.)]\s*/, '')] };
          }),
          explLines: String(src.explanation || '').split('\n'),
          sprRule: src.sprRule,
          answerRaw: Array.isArray(src.answer) ? src.answer.join(' | ') : (src.answer == null ? '' : String(src.answer)),
          domainRaw: src.domain || '', skillRaw: src.skill || '', difficultyRaw: src.difficulty || ''
        };
        finishQuestion(q, test, mod);
      });
    });
    return finalize(test);
  }

  global.Parser = {
    parseText: parseText, normalizeObject: normalizeObject, validate: validate, splitStem: splitStem,
    frontMatter: frontMatter, parseSprAnswers: parseSprAnswers, normDate: normDate
  };
})(window);
