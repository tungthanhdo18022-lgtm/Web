/*
 * SAT content taxonomy + per-question classifiers. Global: Taxonomy
 *
 * RW: 4 official domains, 10 skills (Poetry is NOT a skill: it is Text Structure
 *     and Purpose; the old "Grammar" sets are Boundaries).
 * Math: 4 domains used only for ordering; 21 subtypes are the top-level sections.
 */
(function (global) {
  'use strict';

  var RW = [
    { domain: 'Craft and Structure', skills: ['Words in Context', 'Text Structure and Purpose', 'Cross-Text Connections'] },
    { domain: 'Information and Ideas', skills: ['Central Ideas and Details', 'Command of Evidence', 'Inferences'] },
    { domain: 'Standard English Conventions', skills: ['Boundaries', 'Form, Structure, and Sense'] },
    { domain: 'Expression of Ideas', skills: ['Transitions', 'Rhetorical Synthesis'] }
  ];
  // Skills with sub-kinds get a dropdown in the drill builder.
  var RW_SUBS = {
    'Command of Evidence': ['Support', 'Weaken', 'Quantitative'],
    'Central Ideas and Details': ['Main Idea', 'Details']
  };
  var MATH = [
    { domain: 'Algebra', skills: ['Expressions', 'Linear Equations', 'Linear System of Equations', 'Linear Functions', 'Linear Inequalities'] },
    { domain: 'Advanced Math', skills: ['Polynomials', 'Exponents & Radicals', 'Functions & Function Notation', 'Exponential Functions', 'Quadratics'] },
    { domain: 'Problem-Solving and Data Analysis', skills: ['Percent/Ratio & Proportion', 'Unit Conversion', 'Probability', 'Mean/Median/Mode & Range', 'Scatterplots', 'Research Organizing'] },
    { domain: 'Geometry and Trigonometry', skills: ['Lines & Angles', 'Triangles', 'Trigonometry', 'Circles', 'Areas & Volumes'] }
  ];

  function norm(s) { return String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim(); }

  // Aliases accepted in `Domain:` / `Skill:` lines.
  var ALIAS = {
    'grammar': 'Boundaries', 'punctuation': 'Boundaries', 'boundaries': 'Boundaries',
    'form structure and sense': 'Form, Structure, and Sense', 'fss': 'Form, Structure, and Sense',
    'poetry': 'Text Structure and Purpose', 'tsp': 'Text Structure and Purpose',
    'text structure and purpose': 'Text Structure and Purpose', 'purpose': 'Text Structure and Purpose',
    'words in context': 'Words in Context', 'wic': 'Words in Context', 'vocabulary': 'Words in Context',
    'cross text connections': 'Cross-Text Connections', 'cross text': 'Cross-Text Connections',
    'central ideas and details': 'Central Ideas and Details', 'central ideas': 'Central Ideas and Details',
    'command of evidence': 'Command of Evidence', 'coe': 'Command of Evidence',
    'command of evidence textual': 'Command of Evidence', 'command of evidence quantitative': 'Command of Evidence',
    'inferences': 'Inferences', 'inference': 'Inferences',
    'transitions': 'Transitions', 'transition': 'Transitions',
    'rhetorical synthesis': 'Rhetorical Synthesis', 'synthesis': 'Rhetorical Synthesis',
    'percent': 'Percent/Ratio & Proportion', 'percentage': 'Percent/Ratio & Proportion',
    'percent ratio and proportion': 'Percent/Ratio & Proportion', 'percentage ratio and proportion': 'Percent/Ratio & Proportion',
    'ratios rates proportional relationships and units': 'Percent/Ratio & Proportion',
    'unit conversion': 'Unit Conversion',
    'probability': 'Probability', 'probability and conditional probability': 'Probability',
    'mean median mode and range': 'Mean/Median/Mode & Range', 'statistics': 'Mean/Median/Mode & Range',
    'one variable data distributions and measures of center and spread': 'Mean/Median/Mode & Range',
    'scatterplots': 'Scatterplots', 'two variable data models and scatterplots': 'Scatterplots',
    'research organizing': 'Research Organizing', 'inference from sample statistics and margin of error': 'Research Organizing',
    'evaluating statistical claims observational studies and experiments': 'Research Organizing',
    'lines and angles': 'Lines & Angles', 'lines angles and triangles': 'Triangles', 'triangles': 'Triangles',
    'trigonometry': 'Trigonometry', 'right triangles and trigonometry': 'Trigonometry',
    'circles': 'Circles', 'areas and volumes': 'Areas & Volumes', 'area and volume': 'Areas & Volumes',
    'expressions': 'Expressions', 'linear equations': 'Linear Equations',
    'linear equations in one variable': 'Linear Equations', 'linear equations in two variables': 'Linear Equations',
    'linear system of equations': 'Linear System of Equations', 'systems of two linear equations in two variables': 'Linear System of Equations',
    'linear functions': 'Linear Functions', 'linear inequalities': 'Linear Inequalities',
    'linear inequalities in one or two variables': 'Linear Inequalities',
    'polynomials': 'Polynomials', 'equivalent expressions': 'Expressions',
    'exponents and radicals': 'Exponents & Radicals', 'functions and function notation': 'Functions & Function Notation',
    'functions': 'Functions & Function Notation', 'exponential functions': 'Exponential Functions',
    'quadratics': 'Quadratics', 'nonlinear functions': 'Functions & Function Notation',
    'nonlinear equations in one variable and systems of equations in two variables': 'Quadratics'
  };
  var DOMAIN_ALIAS = {
    'algebra': 'Algebra', 'advanced math': 'Advanced Math', 'advanced mathematics': 'Advanced Math',
    'problem solving and data analysis': 'Problem-Solving and Data Analysis', 'problem solving': 'Problem-Solving and Data Analysis',
    'psda': 'Problem-Solving and Data Analysis', 'data analysis': 'Problem-Solving and Data Analysis',
    'geometry and trigonometry': 'Geometry and Trigonometry', 'geometry': 'Geometry and Trigonometry', 'geometry and trig': 'Geometry and Trigonometry',
    'craft and structure': 'Craft and Structure', 'information and ideas': 'Information and Ideas',
    'standard english conventions': 'Standard English Conventions', 'conventions': 'Standard English Conventions',
    'expression of ideas': 'Expression of Ideas'
  };

  var skillToDomain = {};
  RW.forEach(function (d) { d.skills.forEach(function (s) { skillToDomain[s] = { domain: d.domain, subject: 'rw' }; }); });
  MATH.forEach(function (d) { d.skills.forEach(function (s) { skillToDomain[s] = { domain: d.domain, subject: 'math' }; }); });
  var domainSubject = {};
  RW.forEach(function (d) { domainSubject[d.domain] = 'rw'; });
  MATH.forEach(function (d) { domainSubject[d.domain] = 'math'; });

  /* Resolve free-text `Domain:` / `Skill:` into {domain, skill, subject}. */
  function resolve(domainText, skillText) {
    var out = { domain: '', skill: '', subject: '' };
    [skillText, domainText].forEach(function (t) {
      if (!t) return;
      // "Algebra — Linear Functions" / "Craft and Structure: Words in Context"
      String(t).split(/\s*(?:—|–|:|\/\/|>|\|)\s*/).forEach(function (part) {
        var n = norm(part);
        if (!n) return;
        if (!out.skill && ALIAS[n]) out.skill = ALIAS[n];
        if (!out.domain && DOMAIN_ALIAS[n]) out.domain = DOMAIN_ALIAS[n];
      });
      var whole = norm(t);
      if (!out.skill && ALIAS[whole]) out.skill = ALIAS[whole];
      if (!out.domain && DOMAIN_ALIAS[whole]) out.domain = DOMAIN_ALIAS[whole];
    });
    if (out.skill && skillToDomain[out.skill]) {
      if (!out.domain) out.domain = skillToDomain[out.skill].domain;
      out.subject = skillToDomain[out.skill].subject;
    } else if (out.domain) {
      out.subject = domainSubject[out.domain] || '';
    }
    if (!out.domain && domainText) out.domain = String(domainText).trim();
    return out;
  }

  /* ---- RW structural classifier (signals first, never the set name) ------- */
  var TRANSITION_WORDS = /^(however|therefore|thus|consequently|moreover|furthermore|in addition|additionally|for example|for instance|similarly|likewise|in contrast|by contrast|nevertheless|nonetheless|meanwhile|instead|still|indeed|in fact|as a result|hence|accordingly|finally|first|second|third|next|then|subsequently|later|afterward|specifically|in other words|that is|namely|conversely|alternatively|on the other hand|regardless|besides|ultimately|eventually|previously|granted|of course|after all|to that end|in turn|for this reason|in comparison|by the same token|even so|that said|in short|in sum|overall|notably|admittedly|rather|otherwise|likewise)\b/i;

  function choiceTexts(q) { return (q.choices || []).map(function (c) { return String(c.text || '').trim(); }); }
  function stripPunct(s) { return s.replace(/[\s.,;:!?'"’“”—–()-]/g, '').toLowerCase(); }

  /* College Board question stems decide the skill; the choices only split
     Boundaries from Form, Structure, and Sense. Order matters. */
  var SEC_LINK = /^(and|but|or|so|yet|nor|for|which|who|whom|whose|that|when|where|while|because|although|though|since|also|then|however|therefore|thus|moreover|furthermore|indeed|instead|meanwhile|consequently|nevertheless|nonetheless|still|besides|namely|such|as|including|like|hence|accordingly|otherwise|likewise|similarly|specifically|afterward|later|first|finally|too|either|neither|both|not|only|even|if|after|before|until|unless|whereas|once)$/;
  function secSkill(ch) {
    if (ch.length < 2) return 'Form, Structure, and Sense';
    var letters = ch.map(function (c) { return c.toLowerCase().replace(/[^a-z0-9]/g, ''); });
    var withApos = ch.map(function (c) { return c.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9']/g, ''); });
    var allSame = letters.every(function (x) { return x === letters[0]; });
    if (allSame) return withApos.every(function (x) { return x === withApos[0]; }) ? 'Boundaries' : 'Form, Structure, and Sense';
    var W = ch.map(function (c) { return c.toLowerCase().replace(/[’]/g, "'").match(/[a-z0-9]+(?:'[a-z]+)?/g) || []; });
    var count = {};
    W.forEach(function (ws) { var seen = {}; ws.forEach(function (w) { if (!seen[w]) { seen[w] = 1; count[w] = (count[w] || 0) + 1; } }); });
    var diff = Object.keys(count).filter(function (w) { return count[w] < W.length; });
    var punctDiffers = ch.map(function (c) { return c.replace(/[A-Za-z0-9\s’']/g, ''); }).some(function (x, i, a) { return x !== a[0]; });
    // Question mark vs period (direct / indirect question) is Boundaries.
    var ends = ch.map(function (c) { var m = c.trim().match(/[?.]["”’]?$/); return m ? m[0].charAt(0) : ''; });
    if (ends.indexOf('?') > -1 && ends.indexOf('.') > -1) return 'Boundaries';
    // Only linking words change along with the punctuation: Boundaries.
    if (punctDiffers && diff.length && diff.every(function (w) { return SEC_LINK.test(w); })) return 'Boundaries';
    // Punctuation changes and at most one other word changes in short choices
    // ("music, featuring" / "music. Featuring"): Boundaries. Long reworded
    // clauses (modifier placement) and pure word-form changes: Form.
    var avgLen = W.reduce(function (a, ws) { return a + ws.length; }, 0) / W.length;
    var nonLink = diff.filter(function (w) { return !SEC_LINK.test(w); });
    if (punctDiffers && avgLen <= 5 && nonLink.length <= 2) return 'Boundaries';
    return 'Form, Structure, and Sense';
  }

  function classifyRW(q) {
    var p = String(q.prompt || '');
    var parts = p.trim().split(/\n\s*\n/);
    var stem = String(q.stem || parts[parts.length - 1] || '').toLowerCase().replace(/\s+/g, ' ');
    var low = p.toLowerCase();
    var ch = choiceTexts(q);
    var hasData = /^\s*\|.*\|\s*$/m.test(p) || /!\[[^\]]*\]\(/.test(p) || /\btable:/i.test(p);
    if (/while researching a topic, a student has taken the following notes|uses? (relevant )?(information|data) from the (given sentences|notes)|student’s goal|student's goal/.test(low + ' ' + stem)) return 'Rhetorical Synthesis';
    if (/most logical (transition|translation)/.test(stem)) return 'Transitions';
    if (/logical and precise word or phrase|most nearly mean|as used in the text, what does|what does the (word|phrase|term) [^?]*most (likely|nearly)/.test(stem)) return 'Words in Context';
    if (/conventions of standard english/.test(stem)) return secSkill(ch);
    if (/\btext 1\b/.test(low) && /\btext 2\b/.test(low)) return 'Cross-Text Connections';
    if (/main purpose|primary purpose|overall purpose|overall structure|best describes the (function|structure|purpose)|function of the|serves? (which|what|the) (function|purpose)|serve which function|most clearly serve|role of the|purpose of the/.test(stem)) return 'Text Structure and Purpose';
    if (/quotation|\bquote\b|illustrates? the|would best support|best supports? the (?!text)[a-z’' ]*(results?|claim|conclusion|hypothesis|argument|finding)|best supports? the underlined|, if true,|finding, if true|findings?, if true|if true, would|which quotation|most effectively illustrates|best illustrates?|would most directly (support|weaken|undermine|challenge)|most directly (support|weaken|undermine|challenge)|weaken|undermine|data (from|in) the (table|graph|chart|figure)|uses? data|information (from|in) the (table|graph|chart)|according to the (table|graph|chart|data)|the (table|graph|chart) (best )?support|best supports? the (student|researcher|claim|conclusion|hypothesis|argument|assertion)|support the (student|researcher|claim|conclusion|hypothesis)|is the [a-z’' ]+ conclusion supported|best accounts? for/.test(stem)) return 'Command of Evidence';
    if (hasData && /(table|graph|chart|data)/.test(stem)) return 'Command of Evidence';
    if (/most logically completes the text|most logically complete/.test(stem)) return 'Inferences';
    if (/most reasonably be (inferred|concluded)|can be (inferred|concluded)|most strongly (suggests?|implies?)|most directly (suggests?|implies?)|most likely|what is (one )?likely|implies?|infer/.test(stem)) return 'Inferences';
    return 'Central Ideas and Details';
  }

  /* Sub-kind for skills with a dropdown. */
  function rwSubOf(q, skill) {
    var p = String(q.prompt || ''), stem = String(q.stem || p).toLowerCase();
    if (skill === 'Command of Evidence') {
      if (/^\s*\|.*\|\s*$/m.test(p) || /!\[[^\]]*\]\(/.test(p) || /\b(graph|table|chart|data from)\b/.test(stem)) return 'Quantitative';
      if (/weaken|undermine|challenge|cast doubt/.test(stem)) return 'Weaken';
      return 'Support';
    }
    if (skill === 'Central Ideas and Details') {
      if (/main idea|main point|central idea|best summarizes|best states/.test(stem)) return 'Main Idea';
      return 'Details';
    }
    return '';
  }

  /* Math subtype from the question's own signals (prompt + choices), checked
     from the most specific topic to the most general. */
  function mathSubOf(q) {
    var raw = String(q.prompt || '') + ' \n ' + (q.choices || []).map(function (c) { return c.text; }).join(' \n ') + ' ' + String(q.stem || '');
    var t = raw.toLowerCase().replace(/−/g, '-').replace(/\\left|\\right|\\displaystyle/g, '');
    var hasImg = /!\[[^\]]*\]\(/.test(raw);
    var imgAlt = (raw.match(/!\[([^\]|]*)/g) || []).join(' ').toLowerCase();
    var eqs = (t.match(/=/g) || []).length;
    var sys = /system of (two )?(linear )?equations|system of inequalities|\\begin\{(gathered|aligned|cases|array)\}|given system/.test(t);
    var sq = /\^\{?2\}?|²|squared|quadratic|parabola|vertex/.test(t);
    var cube = /\^\{?[3-9]\}?|³|polynomial|cubic/.test(t);
    var expo = /\^\{?\s*[-(]?\s*(\\frac\{)?[a-z]|\^\{[^}]*[a-z]|exponential|doubles|half-life|decay|growth factor/.test(t);
    var ineq = /[<>≤≥]|\\le\b|\\ge\b|\\leq|\\geq|\\lt|\\gt|&lt;|&gt;|at least|at most|no more than|no less than|greater than or equal|less than or equal|maximum number|minimum number|inequalit/.test(t);
    var chs = (q.choices || []).map(function (c) { return String(c.text || '').toLowerCase(); }).join(' ');
    var strongIneq = /inequalit/.test(t) || /[<>≤≥]|\\le\b|\\ge\b|\\leq|\\geq|&lt;|&gt;/.test(chs) || /(what are all|all possible) (the )?values of|maximum number|minimum number|greatest (possible )?number|least (possible )?number|to stay (within|under)/.test(t) && !/x\^|\^\{?2/.test(t);
    var conv = /\(\s*\$?\s*1\s*\$?\s*(nautical )?(mile|foot|feet|yard|meter|kilometer|centimeter|millimeter|inch|hour|minute|pound|gallon|quart|pint|cup|ounce|liter|kilogram|gram|day|week|year)s?\s*\$?\s*=/.test(t) || /\b(convert|conversion)\b/.test(t);
    if (/\\sin|\\cos|\\tan|\bsin\b|\bcos\b|\btan\b|radian/.test(t)) return 'Trigonometry';
    if (/probabilit/.test(t)) return 'Probability';
    if (/margin of error|confidence interval|random sample|randomly (selected|chosen|assigned)|surveyed|a survey|observational|the study|this study|an experiment|the experiment|sample of [\d,]+/.test(t) && !/scatterplot|line of best fit/.test(t)) {
      if (/\bmean\b|\bmedian\b|standard deviation/.test(t) && !/margin of error|population|random/.test(t)) return 'Mean/Median/Mode & Range';
      return 'Research Organizing';
    }
    if (/scatterplot|line of best fit|best fit|data points/.test(t) || /scatterplot/.test(imgAlt)) return 'Scatterplots';
    if (/\bmedian\b|\bmean\b|\bmode\b|standard deviation|\baverage\b|dot plot|histogram|box plot|frequency table|data set|\brange of the (data|values|list)/.test(t)) return 'Mean/Median/Mode & Range';
    if (conv) return 'Unit Conversion';
    if (/volume|surface area|\bcube\b|prism|cylinder|\bcone\b|sphere|pyramid/.test(t)) return 'Areas & Volumes';
    if (/\(x\s*[-+]\s*[\d.]+\)\^\{?2\}?\s*\+\s*\(y\s*[-+]|x\^\{?2\}?\s*\+\s*y\^\{?2\}?|\bcircle\b|\barc\b|\bsector\b|circumference|\bchord\b/.test(t)) {
      if (/\barea\b/.test(t) && !/arc|sector|center|chord|tangent|inscribed|central|\(x\s*[-+]|x\^\{?2\}?\s*\+\s*y/.test(t) && /\bcircle\b/.test(t)) return 'Areas & Volumes';
      if (sys && /=/.test(t) && !/\bcircle\b/.test(t)) return 'Linear System of Equations';
      return 'Circles';
    }
    if (/triangle|hypotenuse|pythagorean|isosceles|equilateral/.test(t)) return 'Triangles';
    if (/similar|congruent|corresponding side/.test(t) && /area|rectangle|parallelogram|square|polygon/.test(t)) return 'Areas & Volumes';
    if (/\b(angle|angles)\b|parallel lines|transversal|vertical angles|intersect at point|degrees?\)?\b|°|\^\{?\\circ/.test(t) && !/slope|xy-plane/.test(t)) return 'Lines & Angles';
    if (/\barea\b|perimeter|rectangle|square (feet|meters|inches|centimeters|units|miles|yards)|\bsquare\b.*\bside\b/.test(t) && !/function|f\(x\)|xy-plane/.test(t)) return 'Areas & Volumes';
    if (/\(\s*1 (mile|foot|feet|yard|meter|kilometer|centimeter|millimeter|inch|hour|minute|pound|gallon|quart|pint|cup|ounce|liter|kilogram|gram|day|week|year)s? = /.test(t) || /\b(convert|conversion)\b/.test(t)) return 'Unit Conversion';
    if (expo && !/\\sqrt|radical/.test(t) && /f\(|g\(|h\(|p\(|v\(|=\s*[\d.,{}]+\s*\(|function|model|value of|grows|increases|decreases|each (year|day|hour|month|minute)|every/.test(t)) return 'Exponential Functions';
    if (strongIneq && !sq) return 'Linear Inequalities';
    if (/percent|%/.test(t)) return 'Percent/Ratio & Proportion';
    if (/\bratio\b|proportion|\brate\b|per (hour|minute|second|day|week|year|gallon|mile|pound)|for every|\bper\b/.test(t) && !/f\(x\)|slope|function|=\s*-?[\d.]*\s*x\s*[-+]/.test(t) && eqs < 2) return 'Percent/Ratio & Proportion';
    if (sys || /how many solutions|solutions? \(x, ?y\)|ordered pair|intersect at the point|\(x, ?y\) is a solution|infinitely many solutions|no solution/.test(t) && /y/.test(t) && eqs >= 2) {
      if (ineq) return 'Linear Inequalities';
      return sq && !/system of two linear/.test(t) ? 'Quadratics' : 'Linear System of Equations';
    }
    if (ineq && !sq) return 'Linear Inequalities';
    if (/linear (relationship|function|model|equation)|which (function|equation) (gives|represents|models|best models)|[a-z]\([a-z]\)\s*=\s*-?[\d.,{}\\a-z]*\s*[a-z]\s*[-+]\s*[\d.,{}\\]+/.test(t) && !sq && !cube && !expo) return 'Linear Functions';
    if (cube) return 'Polynomials';
    if (sq || /\([a-z]\s*[-+]\s*[\d.]+\)\s*\(\s*[a-z]\s*[-+]/.test(t)) return 'Quadratics';
    if (/\\sqrt|radical|\^\{?\\frac|\^\{?-|\^\{?\d+\/\d+|exponent/.test(t)) return 'Exponents & Radicals';
    if (/\|[^|]*x[^|]*\|/.test(t) || /f\(g\(|g\(f\(|\bf\(-?\d|\bg\(-?\d|\bh\(-?\d|function [a-z] is defined|for the function|\btranslated\b|\bshifted\b|transform/.test(t) && !/linear function|slope|\by-intercept|x-intercept/.test(t)) return 'Functions & Function Notation';
    if (/linear function|slope|intercept|xy-plane|\bline\b|rate of change|graph of|the graph/.test(t) || /f\(x\)\s*=\s*-?[\d.\\{}a-z]*\s*x\s*([-+]|$)/.test(t)) return 'Linear Functions';
    if (/equivalent to|expression|in terms of|which of the following is equivalent/.test(t) && !/=\s*[\d.]+\s*[,?]|what is the value of x|solution/.test(t)) return 'Expressions';
    if (/=/.test(t) || /how (many|much)|what (is|was) the (value|original|price|cost|number)|what is the value/.test(t)) return 'Linear Equations';
    return 'Expressions';
  }

  /* Best skill for a question: explicit Skill/Domain lines win, then structure. */
  function skillOf(q, subject) {
    if (q.skill && skillToDomain[q.skill]) return q.skill;
    if ((subject || q.subject) === 'rw') return classifyRW(q);
    return mathSubOf(q);
  }

  global.Taxonomy = {
    RW: RW, MATH: MATH, RW_SUBS: RW_SUBS,
    resolve: resolve, classifyRW: classifyRW, rwSubOf: rwSubOf, mathSubOf: mathSubOf, skillOf: skillOf,
    domainOfSkill: function (s) { return skillToDomain[s] ? skillToDomain[s].domain : ''; },
    subjectOfDomain: function (d) { return domainSubject[d] || ''; },
    mathDomainOrder: MATH.map(function (d) { return d.domain; }),
    rwDomainOrder: RW.map(function (d) { return d.domain; })
  };
})(window);
