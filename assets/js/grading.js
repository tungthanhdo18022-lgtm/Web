/*
 * Grading. Global: Grading
 * - MCQ: exact letter.  Blank = wrong.
 * - SPR (Digital SAT rules): fractions or decimals, no mixed numbers, max 5
 *   characters (6 with a leading minus). Equivalent fractions are accepted. A
 *   long decimal is accepted when it fills the box and is the value truncated or
 *   rounded (2/3 -> .6666 or .6667).
 * - Scale score: IRT (irt.js) when available, otherwise a percent-correct curve.
 */
(function (global) {
  'use strict';

  // Digital SAT Math practice grader. No runtime dependencies.
  // Key values are strings so their precision survives JSON serialization.
  const numberForm = /^-?(?:[0-9]+\/[0-9]+|[0-9]+|[0-9]*\.[0-9]+)$/;

  function rational(text) {
    if (typeof text !== "string" || !text.length || text.length > 160 ||
        /\s/.test(text) || !numberForm.test(text)) return null;
    const negative = text.startsWith("-");
    const body = negative ? text.slice(1) : text;
    let numerator, denominator;
    if (body.includes("/")) {
      const [top, bottom] = body.split("/");
      numerator = BigInt(top);
      denominator = BigInt(bottom);
      if (denominator === 0n) return null;
    } else {
      const decimals = body.split(".")[1] || "";
      numerator = BigInt(body.replace(".", ""));
      denominator = 10n ** BigInt(decimals.length);
    }
    return { n: negative ? -numerator : numerator, d: denominator };
  }

  function compare(a, b) {
    const delta = a.n * b.d - b.n * a.d;
    return delta < 0n ? -1 : delta > 0n ? 1 : 0;
  }

  // Pure validation on submission: do not mutate the student's saved string.
  function validateSPR(raw) {
    if (raw === "") return "blank";
    if (typeof raw !== "string" || raw.length > (raw.startsWith("-") ? 6 : 5))
      return "invalid_format";
    return rational(raw) ? "valid" : "invalid_format";
  }

  function readKey(text) {
    const value = rational(text);
    if (!value) throw new TypeError("Invalid SPR key value: " + String(text));
    return value;
  }

  function decimalAlternatives(target) {
    const magnitude = target.n < 0n ? -target.n : target.n;
    const whole = magnitude / target.d;
    const wholeDigits = whole.toString().length;
    // For |x| < 1, the leading zero can be either included or omitted.
    const placesList = whole === 0n ? [4, 3] : [4 - wholeDigits];
    // A terminating decimal that already fits needs no approximation.
    const maxPlaces = placesList[0];
    if (maxPlaces < 0 || (magnitude * 10n ** BigInt(maxPlaces)) % target.d === 0n)
      return [];
    const result = [];
    for (const places of placesList) {
      if (places < 0) continue;
      const scale = 10n ** BigInt(places);
      const scaled = magnitude * scale;
      const truncated = scaled / target.d;
      const remainder = scaled % target.d;
      if (!remainder) continue;
      const rounded = truncated + (2n * remainder >= target.d ? 1n : 0n);
      const sign = target.n < 0n ? -1n : 1n;
      for (const digits of [truncated, rounded]) {
        result.push({ n: digits * sign, d: scale });
      }
    }
    return result;
  }

  function compileSPR(rule) {
    if (!rule || typeof rule !== "object") throw new TypeError("Missing SPR rule");
    if (!["values", "range"].includes(rule.kind)) throw new TypeError("Unknown SPR rule");
    let matches;
    if (rule.kind === "values") {
      if (!Array.isArray(rule.values) || !rule.values.length ||
          !["standard", "exact"].includes(rule.mode))
        throw new TypeError("Supply exact reference values and an explicit grading mode");
      const targets = Array.from(rule.values, readKey);
      const decimals = rule.mode === "standard" ? targets.flatMap(decimalAlternatives) : [];
      matches = (value, raw) => targets.some(t => compare(t, value) === 0) ||
        (!raw.includes("/") && decimals.some(t => compare(t, value) === 0));
    } else {
      const { includeMin, includeMax, integerOnly } = rule;
      if (![includeMin, includeMax, integerOnly].every(v => typeof v === "boolean"))
        throw new TypeError("Set range endpoints and integerOnly explicitly");
      const min = readKey(rule.min);
      const max = readKey(rule.max);
      if (compare(min, max) > 0 || (compare(min, max) === 0 && !(includeMin && includeMax)))
        throw new TypeError("Empty or inverted SPR interval");
      if (integerOnly) {
        // BigInt division truncates toward zero, so account for negative bounds.
        let first = min.n / min.d;
        if (first * min.d < min.n || (!includeMin && first * min.d === min.n)) first++;
        let last = max.n / max.d;
        if (last * max.d > max.n || (!includeMax && last * max.d === max.n)) last--;
        if (first > last || first > 99999n || last < -99999n)
          throw new TypeError("No enterable integer in SPR interval");
      }
      matches = value => {
        const lo = compare(value, min), hi = compare(value, max);
        return (!integerOnly || value.n % value.d === 0n) &&
          (lo > 0 || (lo === 0 && includeMin)) && (hi < 0 || (hi === 0 && includeMax));
      };
    }
    return raw => {
      const status = validateSPR(raw);
      if (status !== "valid") return status;
      return matches(rational(raw), raw) ? "correct" : "incorrect";
    };
  }

  function sprValue(s) {
    const value = rational(String(s == null ? '' : s));
    return value ? Number(value.n) / Number(value.d) : null;
  }

  // Keep the original API available to the keypad while permitting unfinished edits.
  function sprTypable(s) {
    return typeof s === 'string' && s.length <= (s.startsWith('-') ? 6 : 5) &&
      !/\s/.test(s) && /^-?(?:\d+(?:\/\d*)?|\d*\.\d*|)$/.test(s);
  }

  function sprCorrect(q, response) {
    const raw = typeof response === 'number' ? String(response) : response;
    if (q.sprRule) return compileSPR(q.sprRule)(raw) === 'correct';
    // Existing banks have arrays of answer strings. Preserve each listed value;
    // never extrapolate a fraction from a rounded key that already fits.
    const keys = Array.isArray(q.answer) ? q.answer : [q.answer];
    const values = keys.map(a => String(a == null ? '' : a)).filter(a => rational(a));
    return values.length > 0 && compileSPR({kind:'values', mode:'standard', values})(raw) === 'correct';
  }

  function isCorrect(q, resp) {
    if (resp == null || resp === '') return false;
    if (q.type === 'mcq') return String(resp).toUpperCase() === String(q.answer).toUpperCase();
    return sprCorrect(q, resp);
  }

  // Reference curve: fraction correct -> 200–800 (used only without irt.js)
  var CURVE = [[0, 200], [0.1, 260], [0.2, 330], [0.3, 400], [0.4, 460], [0.5, 520], [0.6, 570], [0.7, 620], [0.8, 680], [0.9, 740], [1, 800]];
  function curveScore(frac) {
    for (var i = 1; i < CURVE.length; i++) {
      if (frac <= CURVE[i][0]) {
        var a = CURVE[i - 1], b = CURVE[i];
        return Math.round((a[1] + (b[1] - a[1]) * (frac - a[0]) / (b[0] - a[0])) / 10) * 10;
      }
    }
    return 800;
  }

  function scale(questions, flags) {
    if (!questions.length) return null;
    if (global.IRT) return global.IRT.score(questions, flags);
    var c = flags.filter(Boolean).length, s = curveScore(c / questions.length);
    return { score: s, low: Math.max(200, s - 30), high: Math.min(800, s + 30), method: 'percent' };
  }

  /*
   * Grade a list of entries [{q, resp, module, key}] -> result summary.
   * Sections are graded separately (RW and Math each get a 200–800 score).
   */
  function grade(entries) {
    var res = { correct: 0, total: entries.length, answered: 0, items: [], modules: {}, domains: {}, skills: {}, types: { mcq: { c: 0, t: 0 }, spr: { c: 0, t: 0 } }, sections: {} };
    var bySubject = {};
    entries.forEach(function (e) {
      var ok = isCorrect(e.q, e.resp);
      var answered = !(e.resp == null || e.resp === '');
      if (answered) res.answered++;
      if (ok) res.correct++;
      res.items.push({ key: e.key, ok: ok, answered: answered, resp: e.resp == null ? '' : e.resp, module: e.module });
      var mk = e.moduleTitle || ('Module ' + (e.module + 1));
      var mm = res.modules[mk] = res.modules[mk] || { c: 0, t: 0, order: e.module };
      mm.t++; if (ok) mm.c++;
      var dk = e.q.domain || 'Other';
      var dd = res.domains[dk] = res.domains[dk] || { c: 0, t: 0, subject: e.q.subject };
      dd.t++; if (ok) dd.c++;
      if (e.q.skill) { var sk = res.skills[e.q.skill] = res.skills[e.q.skill] || { c: 0, t: 0 }; sk.t++; if (ok) sk.c++; }
      var tk = res.types[e.q.type]; tk.t++; if (ok) tk.c++;
      var subj = e.q.subject === 'rw' ? 'rw' : 'math';
      (bySubject[subj] = bySubject[subj] || { qs: [], flags: [] });
      bySubject[subj].qs.push(e.q); bySubject[subj].flags.push(ok);
    });
    Object.keys(bySubject).forEach(function (s) {
      var b = bySubject[s];
      var sc = scale(b.qs, b.flags);
      res.sections[s] = { correct: b.flags.filter(Boolean).length, total: b.qs.length, est: sc };
    });
    res.percent = res.total ? Math.round(res.correct / res.total * 100) : 0;
    var secs = Object.keys(res.sections);
    res.method = secs.length && res.sections[secs[0]].est ? res.sections[secs[0]].est.method : 'percent';
    res.estTotal = secs.length === 2 ? res.sections.rw.est.score + res.sections.math.est.score : null;
    res.estimated = secs.length === 1 ? res.sections[secs[0]].est.score : res.estTotal;
    return res;
  }

  function disclaimer(method) {
    return method === 'irt'
      ? '200–800 scale, estimated from which questions you answered correctly and how hard they are. Not an official score.'
      : '200–800 scale, estimated from your percentage correct. Not an official score.';
  }

  global.Grading = { compileSPR: compileSPR, validateSPR: validateSPR, sprValue: sprValue, sprTypable: sprTypable, isCorrect: isCorrect, grade: grade, curveScore: curveScore, disclaimer: disclaimer };
})(window);
