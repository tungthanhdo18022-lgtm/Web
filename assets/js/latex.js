/*
 * Math + rich-text rendering for question content.
 * Globals: Latex (KaTeX wrapper), Rich (markdown-ish renderer used everywhere a
 * question is shown: exam, review, redo, builder preview).
 *
 * Supported syntax
 *   $...$  \( ... \)            inline math         \$  literal dollar sign
 *   $$...$$  \[ ... \]          display math
 *   | a | b |                   table (optional |---| header separator)
 *   ![alt|420](tests/images/x/q1.svg)   figure (width optional)
 *   __word__  -> underline       **b** -> bold        *i* -> italic
 *   <u> <i> <em> <b> <strong> <sup> <sub> <br>  are allowed; any other tag is shown as text
 *   - item / • item             bullet list (Rhetorical Synthesis notes)
 *   "Text 1" / "Text 2" on their own line -> plain label above the passage
 *   Paragraphs are separated by a blank line. Single line breaks inside a
 *   paragraph are re-flowed, unless the paragraph looks like verse (poetry),
 *   in which case every line break is kept.
 * v3.0.18 (2026-11-08, staged): systems render left-aligned (array{l});
 *   reverses the v3.0.17 "=" alignment. Bump ?v= in index.html on deploy.
 * v3.0.19 (2026-11-08, staged): Roman-numeral statements (I./II./III.)
 *   always render one per line, even when the data puts them in their own
 *   paragraph (no stem line before them) or on a single line. Bump ?v= in
 *   index.html on deploy.
 */
(function (global) {
  'use strict';

  /* Slow-load fix (2026-11-08, staged): KaTeX is no longer a parser-blocking
     <script>/<link> in index.html. ensure() loads katex.min.js +
     katex.min.css on demand (once, deduped) and resolves when both are
     ready. app.js calls it in the background right after boot so the files
     are warm before anyone opens a test; exam.js awaits it in its existing
     "Loading questions…" gate, so a question never renders math before
     KaTeX is ready. A CSS failure or a 3s stall still resolves (math renders,
     just unstyled) — ensure() can never hang a view. */
  var katexEnsured = null;
  function ensureKatexCss() {
    var doc = global.document;
    if (!doc) return Promise.resolve();
    var href = 'vendor/katex/katex.min.css?v=3.0.13';
    var links = doc.getElementsByTagName('link');
    for (var i = 0; i < links.length; i++) {
      if ((links[i].getAttribute('href') || '').indexOf('vendor/katex/katex.min.css') === 0) return Promise.resolve();
    }
    return new Promise(function (resolve) {
      var done = false, timer = null;
      function fin() { if (!done) { done = true; if (timer) clearTimeout(timer); resolve(); } }
      var l = doc.createElement('link');
      l.rel = 'stylesheet'; l.href = href;
      l.onload = fin; l.onerror = fin;
      timer = setTimeout(fin, 3000);
      doc.head.appendChild(l);
    });
  }
  function ensureKatexJs() {
    if (global.katex) return Promise.resolve();
    var load = (global.SATLibrary && global.SATLibrary.loadScript) || function (src) {
      return new Promise(function (resolve, reject) {
        var s = global.document.createElement('script');
        s.src = src; s.async = true;
        s.onload = function () { resolve(); };
        s.onerror = function () { reject(new Error('load failed: ' + src)); };
        global.document.head.appendChild(s);
      });
    };
    return load('vendor/katex/katex.min.js?v=3.0.0').then(function () {
      if (!global.katex) throw new Error('KaTeX failed to load');
    });
  }

  var Latex = {
    ready: function () { return !!global.katex; },
    ensure: function () {
      if (!katexEnsured) katexEnsured = Promise.all([ensureKatexJs(), ensureKatexCss()]).catch(function (e) {
        katexEnsured = null; // let a later call retry; render() falls back to raw TeX meanwhile
        throw e;
      });
      return katexEnsured;
    },
    render: function (tex, display) {
      if (!global.katex) return '<code class="tex-raw">' + global.U.esc(tex) + '</code>';
      try {
        return global.katex.renderToString(Latex.prep(tex), {
          displayMode: !!display, throwOnError: false, strict: 'ignore', output: 'html',
          trust: false, macros: { '\\dfrac': '\\frac{#1}{#2}' }
        });
      } catch (e) {
        return '<code class="tex-raw">' + global.U.esc(tex) + '</code>';
      }
    },
    /* Make inline fractions stack (SAT style) and keep spacing consistent. */
    prep: function (tex) {
      return alignSystems(String(tex))
        .replace(/\\tfrac/g, '\\frac')
        .replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/≠/g, '\\ne ')
        .replace(/−/g, '-');
    }
  };


  /* Systems of equations/inequalities print LEFT-ALIGNED: every row starts
     at the same left edge inside one centred display block, the way the SAT
     source prints them. (v3.0.18, 2026-11-08, staged — user asked for rows
     that are "cân nhau", same left edge. This reverses the previous design,
     which put "&" before the first relation sign so rows lined up on "="
     / "<" / ">" — that right-aligns the left-hand sides, so a row with a
     short LHS ("y = ...") sits visibly further right than a row with a
     long LHS ("2x + y = ...").) A single left-aligned column
     (\begin{array}{l} ... \end{array}) makes every row share one left edge.
     Any "&" already in a row (author-aligned systems) is stripped at brace
     depth 0, so no system keeps the old "=" alignment; "&" inside {...}
     (text) and "\&" are kept. */
  function stripAmp(row) {
    var depth = 0, out = '';
    for (var i = 0; i < row.length; i++) {
      var c = row.charAt(i);
      if (c === '\\' && i + 1 < row.length) { out += row.slice(i, i + 2); i++; continue; }
      if (c === '{') depth++;
      else if (c === '}') depth--;
      if (c === '&' && depth === 0) continue;
      out += c;
    }
    return out;
  }
  function alignSystems(tex) {
    return tex.replace(/\\begin\{(gathered|aligned|gather|align\*?)\}([\s\S]*?)\\end\{\1\}/g, function (all, env, body) {
      var rows = body.split(/(\\\\(?:\[[^\]]*\])?)/);
      if (rows.length < 3) return all;
      for (var k = 0; k < rows.length; k += 2) rows[k] = stripAmp(rows[k]);
      return '\\begin{array}{l}' + rows.join('') + '\\end{array}';
    });
  }

  /* Source clean-up before rendering (mostly PDF-import artefacts):
     - a prompt that opens with the given equation(s) inline, e.g.
       "$4x^2 - px + w = -87$ In the given equation, ...", shows the
       equation on its own centred line (several equations become one
       left-aligned system), as on the SAT;
     - Roman-numeral statements (I. ... II. ... III. ...) sit on their own
       lines after the stem; statements that the import put before the stem
       are moved after it. */
  function startsSentence(rest) { return /^\.?\s*[A-Z(“"]/.test(rest) || /^\.?\s*$/.test(rest); }
  function leadingMath(par) {
    var m = /^((?:\$(?!\$)[^$\n]+\$[ \t]*)+)/.exec(par);
    if (!m) return par;
    var chunks = m[1].match(/\$[^$]+\$/g);
    var rest = par.slice(m[1].length);
    if (!startsSentence(rest)) return par;
    var texs = chunks.map(function (c) { return c.slice(1, -1).trim(); });
    // only real "given" math: an equation/inequality, or a sizeable expression
    var real = texs.every(function (t) { return /=|<|>|\\le|\\ge|≤|≥/.test(t) || t.replace(/\\[a-z]+|[{}\s]/gi, '').length >= 6; });
    if (!real) return par;
    var disp = texs.length > 1 ? '\\begin{array}{l}' + texs.map(stripAmp).join(' \\\\ ') + '\\end{array}' : texs[0];
    rest = rest.replace(/^\.?\s*/, '');
    // (answer choices never come here: Rich.inlineHtml skips tidy())
    return '$$' + disp + '$$' + (rest ? '\n\n' + rest : '');
  }
  var STMT = /(^|[\s?.:;])(I{1,3}|IV)\.\s+/g;
  function statements(par) {
    if (!/(^|[\s?.:;])I\.\s/.test(par) || !/(^|[\s?.:;])II\.\s/.test(par)) return par;
    var parts = [], last = 0, m, starts = [];
    STMT.lastIndex = 0;
    while ((m = STMT.exec(par))) starts.push({ at: m.index + m[1].length, num: m[2] });
    var order = ['I', 'II', 'III', 'IV'];
    // keep only a run I, II, (III, IV) in order
    var run = [], want = 0;
    starts.forEach(function (s0) { if (s0.num === order[want]) { run.push(s0); want++; } });
    if (run.length < 2) return par;
    var head = par.slice(0, run[0].at).trim();
    var stmts = [];
    for (var k = 0; k < run.length; k++) stmts.push(par.slice(run[k].at, k + 1 < run.length ? run[k + 1].at : par.length).trim());
    // statements first, stem after: the last statement is "II. $...$ The function ..."
    var tail = '';
    var lastS = stmts[stmts.length - 1];
    var mm = /^((?:I{1,3}|IV)\.\s+\$[^$]+\$[.,;]?)\s+([A-Z][\s\S]*)$/.exec(lastS);
    if (mm) { stmts[stmts.length - 1] = mm[1]; tail = mm[2].trim(); }
    if (!head && !tail) {
      // A paragraph that is ONLY statements (no stem before/after them) still
      // needs them split one per line: without this, statements written on a
      // single line in the data (e.g. real-2026-06-asia-v3 Q15: "I. ... II. ..."
      // on one line) stay glued, because blocks() below can only split lines,
      // not mid-line statements. Returns the statements one per line, with the
      // same display-size fractions/radicals as the stem case below.
      var only = stmts.map(function (x) { return x.replace(/\$(?!\$)([^$]*\\(?:frac|sqrt|dfrac)[^$]*)\$/g, function (_, t) { return '$\\displaystyle ' + t + '$'; }); });
      return only.join('\n');
    }
    var stem = [head, tail].filter(Boolean).join(' ');
    // statements are read like displayed math: full-size fractions and radicals
    stmts = stmts.map(function (x) { return x.replace(/\$(?!\$)([^$]*\\(?:frac|sqrt|dfrac)[^$]*)\$/g, function (_, t) { return '$\\displaystyle ' + t + '$'; }); });
    return stem + '\n' + stmts.join('\n');
  }
  function tidy(text) {
    return String(text || '').replace(/\r\n?/g, '\n').split(/\n\s*\n/).map(function (par) {
      if (/^\s*(!\[|\|)/.test(par)) return par;
      var lines = par.split('\n');
      // a first line that is only inline math, followed by the sentence on the next line
      if (lines.length > 1 && /^\s*\$(?!\$)[^$]+\$\s*$/.test(lines[0]) && /^\s*[A-Z]/.test(lines[1])) par = lines[0].trim() + ' ' + lines.slice(1).join('\n');
      // several given equations/expressions, each alone on its own line
      // (e.g. "$f(x)=...$" / "$g(x)=...$"), then the stem: join them on one
      // line so leadingMath() shows them as one left-aligned system instead
      // of the paragraph re-flow gluing them into a single run of text.
      lines = par.split('\n');
      var run = 0;
      while (run < lines.length && /^\s*\$(?!\$)[^$]+\$\s*$/.test(lines[run])) run++;
      if (run >= 2 && (run === lines.length || /^\s*[A-Z(“"]/.test(lines[run]))) {
        par = lines.slice(0, run).map(function (l) { return l.trim(); }).join(' ') + (run < lines.length ? ' ' + lines.slice(run).join('\n') : '');
      }
      par = leadingMath(par);
      return par.split('\n\n').map(statements).join('\n\n');
    }).join('\n\n');
  }

  var ALLOWED = /&lt;(\/?)(u|i|em|b|strong|sup|sub|br)\s*\/?&gt;/gi;
  /* HTML tables stored in a prompt (October 2026 Math Q10: a literal
     <div class="q-table-wrap"><table>… table) must render as tables, not
     as literal tags. Only table tags pass through, and only the two site
     classes are kept; every other attribute is dropped. Quotes arrive
     as &quot; because inline() escapes first. */
  /* Only these attributes survive on table tags; everything else is dropped.
     rowspan/colspan are structural (a spanning header row must keep its span
     or the table misaligns) and are numeric-only. class is kept only for the
     two site wrappers. Quotes arrive as &quot; / &#39; because inline()
     escapes first. Without rowspan/colspan here, a spanning header row
     (e.g. <th rowspan="2">) failed the old class-only pattern and stayed
     escaped, printing as literal tags above its table (Problem Solving
     A1/B1 ribbon + Tijuana tables, 2026-10-30). */
  var TABLE_TAG = /&lt;(\/?)(div|table|thead|tbody|tr|th|td)((?:\s+[\w-]+=(?:&quot;[^&]*?&quot;|&#39;[^&]*?&#39;|[^\s&>]+))*)\s*\/?&gt;/gi;
  var TABLE_ATTR = /([\w-]+)=(?:&quot;([^&]*)&quot;|&#39;([^&]*)&#39;|([^\s&>]+))/g;
  function tableTagHtml(_, slash, tag, attrs) {
    tag = tag.toLowerCase();
    var keep = '', m;
    TABLE_ATTR.lastIndex = 0;
    while ((m = TABLE_ATTR.exec(attrs || ''))) {
      var name = m[1].toLowerCase();
      var val = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : m[4]);
      if (tag === 'div' && name === 'class' && val === 'q-table-wrap') keep += ' class="q-table-wrap"';
      else if (tag === 'table' && name === 'class' && val === 'q-table') keep += ' class="q-table"';
      else if ((tag === 'th' || tag === 'td') && (name === 'rowspan' || name === 'colspan') && /^\d+$/.test(val)) keep += ' ' + name + '="' + val + '"';
    }
    return '<' + slash + tag + keep + '>';
  }

  function protectMath(src, store) {
    var out = '', i = 0, n = src.length;
    function push(tex, display) {
      store.push(Latex.render(tex.trim(), display));
      return '\u0000M' + (store.length - 1) + (display ? 'D' : '') + '\u0000';
    }
    while (i < n) {
      var c = src[i];
      if (c === '\\' && src[i + 1] === '$') { store.push('$'); out += '\u0000M' + (store.length - 1) + '\u0000'; i += 2; continue; }
      if (c === '\\' && (src[i + 1] === '[' || src[i + 1] === '(')) {
        var close = src[i + 1] === '[' ? '\\]' : '\\)';
        var j = src.indexOf(close, i + 2);
        if (j > -1) { out += push(src.slice(i + 2, j), src[i + 1] === '['); i = j + 2; continue; }
      }
      if (c === '$' && src[i + 1] === '$') {
        var k = src.indexOf('$$', i + 2);
        if (k > -1) { out += push(src.slice(i + 2, k), true); i = k + 2; continue; }
      }
      if (c === '$') {
        var e = i + 1;
        while (e < n) {
          if (src[e] === '\\') { e += 2; continue; }
          if (src[e] === '$') break;
          if (src[e] === '\n' && src[e + 1] === '\n') { e = n; break; }
          e++;
        }
        if (e < n && e > i + 1) { out += push(src.slice(i + 1, e), false); i = e + 1; continue; }
      }
      out += c; i++;
    }
    return out;
  }

  function restoreMath(s, store) {
    return s.replace(/\u0000M(\d+)(D?)\u0000/g, function (_, idx, d) {
      var h = store[+idx];
      return d ? '<div class="math-display">' + h + '</div>' : h;
    });
  }

  var PUNCT_OPEN = '(?:\\(|\\[|“|‘|&quot;|&#39;|&#x27;|\\$)';
  var PUNCT_CLOSE = '(?:[?.,;:!%)\\]”’…]|&quot;|&#39;|&#x27;)';
  var GLUE = new RegExp('(' + PUNCT_OPEN + '*)(\\u0000M\\d+\\u0000)(' + PUNCT_CLOSE + '*)', 'g');

  function inline(text, store) {
    var s = global.U.esc(text);
    s = s.replace(ALLOWED, function (_, slash, tag) {
      tag = tag.toLowerCase();
      return tag === 'br' ? '<br>' : '<' + slash + tag + '>';
    });
    s = s.replace(TABLE_TAG, tableTagHtml);
    // images inside running text
    s = s.replace(/!\[([^\]|]*)(?:\|(\d+))?\]\(([^)\s]+)\)/g, function (_, alt, w, src) {
      return imgTag(alt, w, src);
    });
    s = s.replace(/__([^_\n](?:[^\n]*?[^_\n])?)__/g, '<u>$1</u>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    s = s.replace(/(^|[^\w*])\*([^*\s][^*\n]*?)\*(?!\w)/g, '$1<i>$2</i>');
    // True minus sign (U+2212) for negative numbers / variables, keep hyphens in words.
    s = s.replace(/(^|[\s(\[=+×÷,;:])-(?=\d|\.\d|[a-zA-Z](?![a-zA-Z]))/g, '$1−');
    // Keep inline math glued to the punctuation around it ("$CD$?", "($x$)"), so a
    // "?" / "." / ")" can never wrap to the next line on its own.
    // Short expressions only: a long equation must still be free to wrap between its terms.
    s = s.replace(GLUE, function (all, pre, m, post) {
      if (!pre && !post) return all;
      var h = store[+m.slice(2, -1)] || '';
      return h.replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/gi, 'x').length <= 24 ? '<span class="nobr">' + all + '</span>' : all;
    });
    return restoreMath(s, store);
  }

  function imgTag(alt, w, src) {
    if (!/^(https?:|data:image\/|tests\/|assets\/|blob:|\.\/)/.test(src)) src = 'tests/images/' + src;
    var safeSrc = src.replace(/"/g, '%22');
    return '<img class="q-fig" src="' + safeSrc + '" alt="' + alt + '"' + (w ? ' style="width:' + (+w) + 'px"' : '') + ' loading="lazy" decoding="async">';
  }

  function isTableLine(l) { return /^\s*\|.*\|\s*$/.test(l); }
  function isSep(l) { return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l); }

  function splitRow(line) {
    var t = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    return t.split('|').map(function (c) { return c.trim(); });
  }

  /* Compact tables (2026-11-06, RW table size audit): a table whose
     columns cannot fit the exam pane gets class "is-compact" on its wrap,
     shrinking the type + cell padding (see exam.css) so it fits without
     horizontal scrolling. The class is decided from the table DATA at
     render time — never from layout — by two signals:
       (1) column count >= 6: every 6+-column table in the 482-table audit
           is structurally narrow-columned (30/33 exceed 600px preferred
           width; 19/33 exceed 600px min-content width);
       (2) estimated min-content width > TABLE_PANE (560px, the live
           .ex-col max-width at default font scale): the width below which
           the browser cannot shrink the table even by wrapping cell text
           (longest unbreakable word per column). Min-content, not
           preferred width, is the true scroll threshold: a table whose
           preferred width exceeds the pane still renders at pane width
           with wrapping, while one whose min-content exceeds it must
           scroll. Audit numbers: 231/482 tables exceed 600px preferred
           width (wrapping absorbs them), but only 20 exceed 600px
           min-content and 37 exceed 560px; compacting on preferred width
           would shrink 231 tables and still leave 179 "overflowing".
     Estimator (same numbers as the audit script): ~8px per character at
     16px serif (table type is .95em, i.e. 15.2px) + 22px per column for
     cell padding (4px 10px = 20px) + borders. Compact (.85em, 3px 6px
     padding) scales that to ~7.16px/char + 14px/col, and under it all 44
     compacted tables fit 600px min-content (41/44 fit the real 560px
     pane; the other 3 exceed it by 12-27px and are flagged in the audit
     report, not shrunk further). Markup ($...$ math, **bold**, <u>, LaTeX
     commands) is stripped before counting; lengths count Unicode code
     points. jsdom does no real layout, so these are estimates, not
     measurements — the audit report states the limits. */
  var TABLE_PANE = 560;
  var TABLE_COMPACT_MIN_COLS = 6;
  function tablePlainLen(s) {
    var t = String(s || '');
    t = t.replace(/<[^>]+>/g, '');
    t = t.replace(/&[a-zA-Z#0-9]+;/g, 'x');
    t = t.replace(/\*\*|__|\*|_/g, '');
    t = t.replace(/`+/g, '');
    t = t.replace(/\$/g, '');
    t = t.replace(/\\[a-zA-Z]+/g, '');
    t = t.replace(/[{}\\^]/g, '');
    /* protectMath placeholders (\u0000M<N>\u0000, \u0000M<N>D\u0000) stand
       for ONE rendered unit — a literal "$" for an escaped \$ or one
       math expression. Counted raw they are 4–5 chars, which inflates
       the min-content estimate: the Films table (8 \$ money cells)
       measured 587px instead of its true 544px and wrongly reached
       the xtight tier. Collapse each placeholder to one char. */
    t = t.replace(/\u0000M\d+D?\u0000/g, 'x');
    t = t.replace(/\s+/g, ' ').trim();
    // Count Unicode code points: split('') counts UTF-16 units, so
    // subtract one per high surrogate (each astral character = 2 units).
    var astral = t.match(/[\uD800-\uDBFF]/g);
    return t.split('').length - (astral ? astral.length : 0);
  }
  function tableWords(cellText) {
    /* Split a raw cell into breakable words. Each $...$ math span is one
       unbreakable unit (KaTeX renders it as a single inline unit), so
       "$a + b$" counts as one ~5-char word, not three short ones.
       An escaped dollar (\$) is protected first so it can never open a
       false math span across two amounts in one cell. */
    var s = String(cellText || '').replace(/\\\$/g, '\u0001');
    var words = [], re = /\$[^$\n]*\$/g, last = 0, m;
    function pushText(t) { t.split(/\s+/).forEach(function (w) { if (w) words.push(w); }); }
    while ((m = re.exec(s))) { pushText(s.slice(last, m.index)); words.push(m[0]); last = m.index + m[0].length; }
    pushText(s.slice(last));
    return words;
  }
  function tableMinWidth(rows, charPx, colPx) {
    var ncols = 0, j, k;
    for (k = 0; k < rows.length; k++) ncols = Math.max(ncols, rows[k].length);
    var w = 2;
    for (j = 0; j < ncols; j++) {
      var mxWord = 0;
      for (k = 0; k < rows.length; k++) {
        var words = tableWords(rows[k][j] || '');
        for (var q = 0; q < words.length; q++) mxWord = Math.max(mxWord, tablePlainLen(words[q]));
      }
      w += mxWord * (charPx == null ? 8 : charPx) + (colPx == null ? 22 : colPx);
    }
    return w;
  }
  function tableIsCompact(rows) {
    if (!rows.length) return false;
    var ncols = 0;
    for (var k = 0; k < rows.length; k++) ncols = Math.max(ncols, rows[k].length);
    return ncols >= TABLE_COMPACT_MIN_COLS || tableMinWidth(rows) > TABLE_PANE;
  }
  /* A table that STILL overflows the 560px pane after the compact step
     (13.6px, 3px 6px) gets a second, smaller tier: .78em / 2px 4px
     (char ~6.57px, col 10px). Only the 3 CoE tables that stay over at
     compact (Q38 +27, Q85 +20, Q186 +12) reach this tier; the other 41
     compact tables fit at compact and are untouched. */
  function tableIsXtight(rows) {
    if (!rows.length) return false;
    return tableMinWidth(rows, 7.16, 14) > TABLE_PANE;
  }
  function tableWrapClass(rows) {
    if (!tableIsCompact(rows)) return 'q-table-wrap';
    return tableIsXtight(rows) ? 'q-table-wrap is-compact is-xtight' : 'q-table-wrap is-compact';
  }

  function tableHtml(lines, store) {
    var rows = [], head = null, align = [];
    for (var i = 0; i < lines.length; i++) {
      if (isSep(lines[i])) {
        if (rows.length === 1 && !head) head = rows.pop();
        align = splitRow(lines[i]).map(function (c) {
          return /^:-+:$/.test(c) ? 'center' : /-+:$/.test(c) ? 'right' : '';
        });
        continue;
      }
      rows.push(splitRow(lines[i]));
    }
    function cell(tag, c, j) {
      var a = align[j] ? ' style="text-align:' + align[j] + '"' : '';
      return '<' + tag + a + '>' + inline(c, store) + '</' + tag + '>';
    }
    var allRows = head ? [head].concat(rows) : rows;
    var h = '<div class="' + tableWrapClass(allRows) + '"><table class="q-table">';
    if (head) h += '<thead><tr>' + head.map(function (c, j) { return cell('th', c, j); }).join('') + '</tr></thead>';
    h += '<tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c, j) { return cell('td', c, j); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return h;
  }

  function looksLikeVerse(lines) {
    if (lines.length < 3) return false;
    var short = 0, endPunct = 0;
    lines.forEach(function (l) {
      if (l.trim().length <= 72) short++;
      if (/[.!?]["”’)]?$/.test(l.trim())) endPunct++;
    });
    return short / lines.length >= 0.8 && endPunct / lines.length < 0.7;
  }

  /*
   * Split text into blocks: [{type, html}] where type is
   * p | verse | table | fig | list | label | math
   */
  function blocks(text, plain) {
    var store = [];
    // answer choices / short labels (plain) are never restructured
    var src = protectMath(plain ? String(text || '').replace(/\r\n?/g, '\n') : tidy(text), store);
    var lines = src.split('\n');
    var out = [], para = [];

    function flush() {
      if (!para.length) return;
      var trimmed = para.map(function (l) { return l.replace(/\s+$/, ''); });
      /* A literal HTML table inside a paragraph (October 2026 Math Q10)
         must not stay glued inside a <p>: split it out as its own table
         block so it renders in place, between the text before and after
         it, instead of printing as literal tags. */
      var joined0 = trimmed.join(' ').replace(/\s+/g, ' ').trim();
      if (joined0.indexOf('<table') > -1) {
        var rest0 = joined0, guard = 0;
        while (guard++ < 5) {
          var tStart = rest0.indexOf('<table');
          if (tStart < 0) break;
          var divStart = rest0.lastIndexOf('<div', tStart);
          var blockStart = (divStart > -1 && rest0.slice(divStart, tStart).indexOf('q-table-wrap') > -1) ? divStart : tStart;
          var tEnd = rest0.indexOf('</table>', tStart);
          if (tEnd < 0) break;
          var blockEnd = tEnd + 8;
          if (blockStart === divStart) { var dEnd = rest0.indexOf('</div>', blockEnd); if (dEnd > -1) blockEnd = dEnd + 6; }
          var before0 = rest0.slice(0, blockStart).trim();
          var table0 = rest0.slice(blockStart, blockEnd);
          if (before0) out.push({ type: 'p', html: '<p>' + inline(before0, store) + '</p>' });
          var tableHtml0 = inline(table0, store);
          /* Literal HTML tables (October 2026 Math Q10 path): no markdown
             cells to estimate from — the cell text is post-inline HTML —
             so only the column-count half of the compact rule applies.
             No table in the 482-table audit scope uses this path (0
             "<table" occurrences in the 25 files); this keeps the two
             paths consistent for future literal tables. */
          var firstRow = /<tr[^>]*>([\s\S]*?)<\/tr>/i.exec(tableHtml0);
          var litCols = firstRow ? (firstRow[1].match(/<(?:th|td)[\s>]/gi) || []).length : 0;
          if (litCols >= TABLE_COMPACT_MIN_COLS) {
            if (blockStart !== divStart) tableHtml0 = '<div class="q-table-wrap is-compact">' + tableHtml0 + '</div>';
            else tableHtml0 = tableHtml0.replace('class="q-table-wrap"', 'class="q-table-wrap is-compact"');
          } else if (blockStart !== divStart) {
            tableHtml0 = '<div class="q-table-wrap">' + tableHtml0 + '</div>';
          }
          out.push({ type: 'table', html: tableHtml0 });
          rest0 = rest0.slice(blockEnd).trim();
        }
        if (rest0) out.push({ type: 'p', html: '<p>' + inline(rest0, store) + '</p>' });
        para = [];
        return;
      }
      /* Roman-numeral statements (I. / II. / III.) that the source puts
         on their own lines must stay on their own lines: a stem like
         "...could be a value of w − y?\nI. 23°\nII. 35°" must not be
         re-flowed into one flowing paragraph. The same holds when the
         statements form their own paragraph with no stem line before
         them (romanIdx 0: the data puts a blank line before "I.", e.g.
         real-2026-08-us-v2 Q20/Q15, real-2026-08-asia-v2 Q22) — the old
         romanIdx > 0 guard skipped that case entirely, so the lines were
         re-flowed with join(' ') and "I. ..." / "II. ..." glued onto one
         line. A statements-only paragraph has no head paragraph. */
      var romanIdx = -1;
      for (var ri = 0; ri < trimmed.length; ri++) { if (/^(I{1,3}|IV|V)\.\s/.test(trimmed[ri].trim())) { romanIdx = ri; break; } }
      if (romanIdx >= 0) {
        var romanLines = trimmed.slice(romanIdx);
        var allRoman = romanLines.every(function (l) { return /^(I{1,3}|IV|V)\.\s/.test(l.trim()); });
        if (allRoman) {
          var head = trimmed.slice(0, romanIdx).join(' ').replace(/\s+/g, ' ').trim();
          // one line per statement, with room for tall fractions/radicals
          var headHtml = head ? '<p>' + inline(head, store) + '</p>' : '';
          out.push({ type: 'p', html: headHtml + romanLines.map(function (l) { return '<p class="q-stmt">' + inline(l.trim(), store) + '</p>'; }).join('') });
          para = [];
          return;
        }
      }
      var forced = trimmed.some(function (l, i) { return i < trimmed.length - 1 && /\s{2}$/.test(para[i]); });
      if (looksLikeVerse(trimmed) || forced) {
        out.push({ type: 'verse', html: '<p class="q-verse">' + trimmed.map(function (l) { return inline(l, store); }).join('<br>') + '</p>' });
      } else {
        var joined = trimmed.join(' ').replace(/\s+/g, ' ').trim();
        var html = inline(joined, store);
        if (/^<div class="math-display">[\s\S]*<\/div>$/.test(html.trim())) out.push({ type: 'math', html: html });
        else out.push({ type: 'p', html: '<p>' + html + '</p>' });
      }
      para = [];
    }

    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (!l.trim()) { flush(); continue; }
      if (isTableLine(l)) {
        flush();
        var tl = [];
        while (i < lines.length && (isTableLine(lines[i]) || isSep(lines[i]))) { tl.push(lines[i]); i++; }
        i--;
        out.push({ type: 'table', html: tableHtml(tl, store) });
        continue;
      }
      var img = /^\s*!\[([^\]|]*)(?:\|(\d+))?\]\(([^)\s]+)\)\s*$/.exec(l);
      if (img) {
        flush();
        out.push({ type: 'fig', html: '<figure class="q-figure">' + imgTag(global.U.esc(img[1]), img[2], img[3]) + '</figure>' });
        continue;
      }
      // "Text 1" / "Text 2" label: plain, never bold — even when the data
      // carries it bold (<b>Text 1</b>, **Text 1**, <strong>Text 1</strong>,
      // e.g. a Premium-test copy). The label is always the plain class.
      var lm = /^\s*(?:<(?:b|strong)>|\*\*)?\s*(Text [12])\s*(?:<\/(?:b|strong)>|\*\*)?\s*$/.exec(l);
      if (lm) {
        flush();
        out.push({ type: 'label', html: '<p class="q-text-label">' + lm[1] + '</p>' });
        continue;
      }
      if (/^\s*Note: Figure not drawn to scale\.?\s*$/i.test(l)) {
        flush();
        out.push({ type: 'fig', html: '<p class="q-fig-note">Note: Figure not drawn to scale.</p>' });
        continue;
      }
      if (/^\s*(?:[-•▪●]\s+)/.test(l)) {
        flush();
        var items = [];
        while (i < lines.length && /^\s*(?:[-•▪●]\s+)/.test(lines[i])) {
          var item = lines[i].replace(/^\s*[-•▪●]\s+/, '');
          while (i + 1 < lines.length && lines[i + 1].trim() && /^\s{2,}\S/.test(lines[i + 1]) && !/^\s*[-•▪●]\s+/.test(lines[i + 1])) { item += ' ' + lines[++i].trim(); }
          items.push(item);
          i++;
        }
        i--;
        out.push({ type: 'list', html: '<ul class="q-list">' + items.map(function (t) { return '<li>' + inline(t, store) + '</li>'; }).join('') + '</ul>' });
        continue;
      }
      // display math alone on a line becomes its own block
      if (/^\s*\u0000M\d+D\u0000\s*$/.test(l)) { flush(); out.push({ type: 'math', html: restoreMath(l.trim(), store) }); continue; }
      para.push(l);
    }
    flush();
    return out;
  }

  var Rich = {
    blocks: blocks,
    /* Full HTML of a text, blocks in source order. */
    html: function (text) { return blocks(text).map(function (b) { return b.html; }).join(''); },
    /* Single-line rendering (answer choices, short labels): no <p> wrapper when one paragraph. */
    inlineHtml: function (text) {
      var b = blocks(text, true);
      if (b.length === 1 && b[0].type === 'p') return b[0].html.replace(/^<p>|<\/p>$/g, '');
      return b.map(function (x) { return x.html; }).join('');
    },
    /* Figures + tables first, then everything else (site-wide rule).
       A table-title paragraph immediately before its table stays
       with the table, above it: without this, hoisting the table to
       the top leaves the title stranded below the table, which is
       the bug reported 2026-10-29 on CoE questions (415 "Table:"
       captions in the bank, all immediately before their table) and
       again 2026-11-06 after the "Table:" word was stripped from the
       data (the title became a bare paragraph and fell below the
       table). The title now goes INSIDE the table wrap as <b>,
       bold and centered directly above the table (the exam.css
       .q-table-wrap > b:first-child design).
       Same for a table's own intro sentence ("The table below shows
       ..."): it travels with its table, above it, whether it sits
       immediately before or immediately after the table in source
       order. Without this, the ribbon table (Problem Solving A1 Q32,
       2026-10-30) rendered with its description stranded underneath
       it. Only "below"/bare verbs: a sentence saying "above"
       describes an earlier table, not this one. Tables only, never
       figures, and never a passage paragraph (those stay below the
       table, per the site-wide rule). */
    htmlFiguresFirst: function (text) {
      var b = blocks(text);
      var first = [], rest = [], consumed = {};
      function plain(x) { return x.html.replace(/<[^>]+>/g, '').trim(); }
      // A table title is a paragraph immediately before its table. It used to
      // start with "Table:"; the word was stripped from the data 2026-11-06, so
      // a bare title must count too. Titles have no terminal period; a passage
      // sentence before a table does (27 such in the banks + real tests), so
      // "no terminal period" separates them exactly. A Roman-statements block
      // (v3.0.19) is NOT a caption even though it also has no terminal period
      // ("I. 23° II. 35°"): without this guard it is hoisted above its figure
      // — or merged as a <b> title into a following table's wrap — leaving the
      // stem stranded below (real-2026-08-asia-v2 Q22). Statements stay with
      // their stem, in source order, below the hoisted figure/table.
      function isCaption(x) { return x.type === 'p' && !/q-stmt/.test(x.html) && (/^Table:/.test(plain(x)) || !/[.!?]$/.test(plain(x))); }
      function isTableDesc(x) { return x.type === 'p' && /^The table (below )?(shows|gives|lists|presents|provides|contains|displays|records|summarizes)\b/i.test(plain(x)); }
      for (var i = 0; i < b.length; i++) {
        if (consumed[i]) continue;
        var x = b[i];
        if (x.type === 'fig' || x.type === 'table') {
          if (x.type === 'table' && i - 1 >= 0 && isTableDesc(b[i - 1]) && !consumed[i - 1]) { first.push(b[i - 1]); consumed[i - 1] = true; }
          if (x.type === 'table' && i + 1 < b.length && isTableDesc(b[i + 1]) && !consumed[i + 1] &&
              (i + 2 >= b.length || b[i + 2].type !== 'table')) { first.push(b[i + 1]); consumed[i + 1] = true; }
          first.push(x); consumed[i] = true; continue;
        }
        if (isCaption(x) && i + 1 < b.length && b[i + 1].type === 'table') {
          // Title travels INSIDE the table wrap as <b>: bold, centered, directly
          // above the table (exam.css .q-table-wrap > b:first-child). Falls back
          // to the old separate-paragraph form if the wrap is missing. The
          // regex form (not a literal string) also matches a compact wrap
          // (<div class="q-table-wrap is-compact">); the function form keeps
          // a "$" in the title from being read as a replace pattern.
          var inner = x.html.replace(/^<p[^>]*>/, '').replace(/<\/p>$/, '');
          var merged = b[i + 1].html.replace(/(<div class="q-table-wrap[^"]*">)/, function (m) { return m + '<b>' + inner + '</b>'; });
          if (merged !== b[i + 1].html) { b[i + 1].html = merged; consumed[i] = true; continue; }
          first.push(x); consumed[i] = true; continue;
        }
        if (isCaption(x) && i + 1 < b.length && b[i + 1].type === 'fig') { first.push(x); consumed[i] = true; continue; }
        if (isTableDesc(x) && i + 1 < b.length && b[i + 1].type === 'table') { continue; }
        rest.push(x);
      }
      return first.concat(rest).map(function (x) { return x.html; }).join('');
    },
    /* Math prompts: Prediction Tests keep the authored order (text, then figure), like the printed tests. */
    htmlPrompt: function (text, test) {
      return test && test.section === 'prediction' ? Rich.html(text) : Rich.htmlFiguresFirst(text);
    },
    plain: function (text) {
      return String(text || '').replace(/\$\$?([^$]*)\$\$?/g, '$1').replace(/!\[[^\]]*\]\([^)]*\)/g, '[figure]')
        .replace(/\|/g, ' ').replace(/__|\*\*|\*/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    }
  };

  global.Latex = Latex;
  global.Rich = Rich;
})(window);
