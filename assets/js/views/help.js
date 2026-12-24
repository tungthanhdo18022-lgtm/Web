/* Help: student guide + syntax guide for the site owner. Global: Views.help */
(function (global) {
  'use strict';
  var Views = global.Views = global.Views || {};

  var SAMPLE = [
    '---',
    'title: October 2026',
    'date: 2026-10',
    'subject: math',
    'section: practice        # practice | topic | advanced | challenge (Elite)',
    'premium: yes             # optional; encrypted before deploying',
    'category: Algebra        # Advanced / Topic tests',
    '---',
    '',
    '## Module 1 | 35',
    '',
    '1. The table shows the cost $c$, in dollars, of renting a bike for $h$ hours.',
    '',
    '| Hours | Cost ($) |',
    '|---|---|',
    '| 1 | 12 |',
    '| 3 | 26 |',
    '',
    'Which equation represents the relationship?',
    'A. $c=7h+5$',
    'B) $c=12h$',
    'C. $c=5h+7$',
    'D. $c=14h-2$',
    'Answer: A',
    'Domain: Algebra',
    'Skill: Linear Functions',
    'Difficulty: Medium',
    'Explanation: The cost rises by \\$14 over 2 hours, so the rate is \\$7 per hour. ...',
    '',
    '2. If $\\frac{x}{3}=\\frac{7}{6}$, what is the value of $x$?',
    'Answer: 7/2 | 3.5',
    'Domain: Algebra',
    'Explanation: Multiply both sides by 3.',
    '',
    '## Module 2 | 35',
    '1. ...',
    '',
    '## Answer Key            # optional: fills any missing Answer: lines',
    '1. A',
    '2. 7/2'
  ].join('\n');

  function esc(s) { return global.U.esc(s); }

  Views.help = function (root) {
    root.innerHTML = '<div class="help"><div class="page-head"><div class="eyebrow">Help</div><h1>How tunn.sat works</h1><p>A Bluebook-style practice room for the Digital SAT.</p></div>' +
      '<section><h2>Getting started</h2><ul>' +
      '<li>Sign in with Google or with an email and password. You must be signed in to start a test.</li>' +
      '<li>Pick a test: <b>Practice Tests</b> (sections from each month\'s SAT), <b>Real Tests</b> (full-length tests by exam month), <b>Advanced Tests</b> (harder sets by chapter) or <b>Prediction Tests</b> (full tests for the next SAT).</li>' +
      '<li>Or build your own drill in the <b>Question Bank</b>: pick the skills, difficulty and number of questions.</li>' +
      '<li>Your answers save automatically to your account. Leave at any time and press <b>Resume</b> on this or any other device where you are signed in.</li>' +
      '<li>Practising 30 minutes in a day counts toward your streak.</li></ul></section>' +
      '<section><h2>Testing tools</h2><ul>' +
      '<li><b>Calculator</b> — the Desmos graphing and scientific calculators. Drag the window by its title bar and resize it from the bottom-right corner. It needs an internet connection.</li>' +
      '<li><b>Reference</b> — the SAT Math formula sheet.</li>' +
      '<li><b>Timer</b> — at the top centre. Press <b>Hide</b> to hide it. With 5 minutes left it shows again with a warning. When time runs out the module ends (the last module submits the test).</li>' +
      '<li><b>Mark for Review</b> — flags a question; it shows a red bookmark in the question navigator.</li>' +
      '<li><b>Answer eliminator</b> — press <b>ABC</b>, then the letter to the right of a choice to cross it out. Press <b>Undo</b> to bring it back.</li>' +
      '<li><b>Highlight</b> (Reading and Writing) — select text in the passage and a toolbar appears at the bottom: pick a colour to highlight it. The toolbar stays open (the ringed dot is the current colour), so you can highlight the next passage at once; ↩ undoes the last highlight, the trash deletes it, and DONE closes the toolbar. Click an existing highlight to recolour or delete it. The <b>Highlight</b> button at the top hides or shows all highlights.</li>' +
      '<li><b>Question navigator</b> — the “Question X of Y” button at the bottom opens a map of every question in the module.</li>' +
      '<li><b>Check Your Work</b> — after the last question you see every unanswered and marked question before you move on or submit.</li>' +
      '<li><b>More → Text size</b> — small, medium or large.</li></ul></section>' +
      '<section><h2>Entering answers (student-produced response)</h2><ul>' +
      '<li>Up to 5 characters for a positive answer, 6 for a negative answer (the minus sign counts).</li>' +
      '<li>Fractions or decimals are fine; mixed numbers are not (enter 3½ as 7/2 or 3.5).</li>' +
      '<li>A long decimal can be truncated or rounded to fill the box: 2/3 → .6666 or .6667.</li>' +
      '<li>No symbols: no %, $ or commas. If there are several correct answers, enter one.</li></ul></section>' +
      '<section><h2>Scoring</h2>' +
      '<p>Each section is scored on a 200–800 scale (400–1600 for a full test). The estimate uses <b>Item Response Theory</b> (a 3-parameter model): a question\'s difficulty and its chance of a lucky guess change how much it counts, so two students with the same number right can get different estimates. The site then shows a likely range.</p>' +
      '<p>Questions without a difficulty label count as medium. Scores are estimates, not official College Board scores. Blank answers count as incorrect, and there is no penalty for guessing.</p></section>' +
      /* The syntax guide is for the site owner only: students never see it. */
      (!(global.Auth && global.Auth.isAdmin && global.Auth.isAdmin()) ? '</div>' :
      '<section><h2>Syntax guide (for the site owner)</h2>' +
      '<p>Each test is a file in <code>tests/</code> that calls <code>SATLibrary.register({ id, source: String.raw`…` })</code>. The id should equal the file name, and the text must not contain a backtick. Add the file to <code>tests/manifest.js</code> as <code>{ file: \'name.js\', v: \'1\', added: \'YYYY-MM-DD\' }</code>; bump <code>v</code> every time you change it.</p>' +
      '<pre><code>' + esc(SAMPLE) + '</code></pre>' +
      '<h3>Formatting</h3><table><tbody>' +
      '<tr><td><code>$x^2$</code>, <code>$$…$$</code>, <code>\\[…\\]</code></td><td>Math (KaTeX). Write a real dollar sign as <code>\\$</code>.</td></tr>' +
      '<tr><td><code>| a | b |</code></td><td>Table with a full black grid (also inside answer choices). Tables and figures always show above the passage.</td></tr>' +
      '<tr><td><code>![Graph|420](tests/images/oct-2026/q12.svg)</code></td><td>Figure; the number after <code>|</code> is the width in pixels.</td></tr>' +
      '<tr><td><code>__word__</code></td><td>Underlined word (Words in Context / Text Structure and Purpose).</td></tr>' +
      '<tr><td><code>*Title*</code>, <code>&lt;i&gt;</code>, <code>&lt;u&gt;</code>, <code>&lt;b&gt;</code></td><td>Italic / underline / bold.</td></tr>' +
      '<tr><td>A line with only <code>Text 1</code> / <code>Text 2</code></td><td>Plain label above each passage (Cross-Text).</td></tr>' +
      '<tr><td><code>- note</code></td><td>Bullet notes (Rhetorical Synthesis).</td></tr>' +
      '<tr><td>Short lines without a blank line</td><td>Kept as poetry line breaks. Prose lines are re-flowed into one paragraph.</td></tr>' +
      '<tr><td><code>Difficulty: Hard</code> or <code>a=1.3 b=0.8 c=0.2</code></td><td>Used by the IRT score estimate.</td></tr>' +
      '<tr><td><code>Skill:</code></td><td>Optional. Without it the site classifies the question from its structure.</td></tr>' +
      '</tbody></table>' +
      '<h3>Premium</h3><p>Put <code>premium: yes</code> in the front matter, then run <code>node tools/premium/encrypt.mjs</code>. It writes the encrypted file to <code>tests/premium/</code> and updates the manifest. Run <code>node tools/premium/encrypt.mjs --check</code> before every deploy. Never upload a plaintext Premium test.</p>' +
      '</section></div>');
  };
})(window);
