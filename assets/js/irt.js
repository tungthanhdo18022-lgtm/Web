/*
 * IRT scoring (3PL model, EAP ability estimate). Global: IRT
 *
 * Each question gets (a, b, c): discrimination, difficulty, guessing.
 * From `Difficulty:` labels: Easy b=-1.3, Medium b=0, Hard b=1.3 (or explicit a/b/c).
 * MCQ guessing c = 0.2, SPR c = 0. Ability is the mean of the posterior over a
 * grid with a standard-normal prior. The 200–800 scale is anchored per test:
 * all wrong -> 200, all right -> 800, so scores are comparable within a test,
 * not an official College Board conversion.
 */
(function (global) {
  'use strict';
  var D = 1.7;
  var BY_LEVEL = { Easy: { a: 1.0, b: -1.3 }, Medium: { a: 1.2, b: 0 }, Hard: { a: 1.4, b: 1.3 } };

  function params(q) {
    var base = q.irt && q.irt.b != null ? { a: q.irt.a || 1.1, b: q.irt.b } : (BY_LEVEL[q.difficulty] || { a: 1.0, b: 0 });
    var c = q.irt && q.irt.c != null ? q.irt.c : (q.type === 'mcq' ? 0.2 : 0);
    return { a: base.a, b: base.b, c: c };
  }
  function prob(theta, p) { return p.c + (1 - p.c) / (1 + Math.exp(-D * p.a * (theta - p.b))); }

  var GRID = [];
  for (var t = -4; t <= 4.0001; t += 0.05) GRID.push(+t.toFixed(2));

  /* items: [{a,b,c}], resp: [true/false] -> {theta, sd} */
  function eap(items, resp) {
    var num = 0, den = 0, num2 = 0, g, i;
    var max = -Infinity, ws = [];
    for (g = 0; g < GRID.length; g++) {
      var th2 = GRID[g], l = -th2 * th2 / 2;
      for (i = 0; i < items.length; i++) { var pp = prob(th2, items[i]); l += Math.log(resp[i] ? pp : 1 - pp); }
      ws.push(l); if (l > max) max = l;
    }
    for (g = 0; g < GRID.length; g++) {
      var w = Math.exp(ws[g] - max);
      num += w * GRID[g]; num2 += w * GRID[g] * GRID[g]; den += w;
    }
    var mean = num / den;
    return { theta: mean, sd: Math.sqrt(Math.max(0, num2 / den - mean * mean)) };
  }

  function round10(x) { return Math.round(x / 10) * 10; }

  /* questions: parsed questions, correct: [bool] -> {score, low, high, theta} */
  function score(questions, correct) {
    if (!questions.length) return null;
    var items = questions.map(params);
    var est = eap(items, correct);
    var lo = eap(items, items.map(function () { return false; })).theta;
    var hi = eap(items, items.map(function () { return true; })).theta;
    var span = Math.max(0.5, hi - lo);
    var s = 200 + 600 * (est.theta - lo) / span;
    s = Math.min(800, Math.max(200, s));
    var half = Math.max(20, est.sd * 600 / span);
    return {
      score: round10(s),
      low: Math.max(200, round10(s - half)),
      high: Math.min(800, round10(s + half)),
      theta: est.theta, method: 'irt'
    };
  }

  global.IRT = { params: params, prob: prob, eap: eap, score: score };
})(window);
