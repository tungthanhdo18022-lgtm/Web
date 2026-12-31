/*
 * Admin (site owner only): tests, drafts, builder with live preview, LaTeX import,
 * export as a deploy-ready .zip, optional GitHub publish, students (Firestore).
 * Global: Views.admin
 */
(function (global) {
  'use strict';
  var U = global.U, L = global.SATLibrary, P = global.Parser, Rich = global.Rich;
  var Views = global.Views = global.Views || {};
  var CFG = global.APP_CONFIG || {};
  var GH_KEY = 'tunn.gh.token';
  /* The token can push to the whole site: sessionStorage (this tab only), never localStorage. */
  var ghToken = {
    get: function () { try { return global.sessionStorage.getItem(GH_KEY) || ''; } catch (e) { return ''; } },
    set: function (v) { try { global.sessionStorage.setItem(GH_KEY, v); } catch (e) { /* blocked */ } },
    del: function () { try { global.sessionStorage.removeItem(GH_KEY); } catch (e) { /* blocked */ } }
  };
  U.lsDel(GH_KEY);   // tokens saved by older versions

  /* ---------------------------------------------------------------- zip (stored) */
  var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) { // [{name, bytes}]
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = f.bytes, crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
      central.push(new Uint8Array(c.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var csize = central.reduce(function (s, x) { return s + x.length; }, 0);
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/zip' });
  }
  function dataUrlBytes(u) { return U.b64ToBytes(String(u).split(',')[1] || ''); }

  /* ---------------------------------------------------------------- manifest */
  function fetchManifest() {
    return fetch('tests/manifest.js?fresh=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('Could not read tests/manifest.js (' + r.status + ')');
      return r.text();
    }).then(parseManifest);
  }
  function parseManifest(text) {
    /* Read as data, never executed: [{ key: 'value', … }, …] with single-quoted strings. */
    var list = null, m = /SATLibrary\.manifest\(\s*(\[[\s\S]*\])\s*\)\s*;/.exec(text);
    if (m) {
      var json = m[1].replace(/'((?:[^'\\]|\\.)*)'|"(?:[^"\\]|\\.)*"|\/\*[\s\S]*?\*\/|\/\/[^\n]*|([A-Za-z_$][\w$]*)(?=\s*:)|,(?=\s*[\]}])/g, function (all, str, key) {
        if (str != null) return JSON.stringify(str.replace(/\\(.)/g, '$1'));
        if (key) return '"' + key + '"';
        return all.charAt(0) === '"' ? all : '';
      });
      try { list = JSON.parse(json); } catch (e) { list = null; }
    }
    if (!Array.isArray(list)) throw new Error('tests/manifest.js is broken (no SATLibrary.manifest([...]) call).');
    return list;
  }
  function manifestText(list) {
    var body = list.map(function (m) {
      return '  { ' + Object.keys(m).map(function (k) { return k + ": '" + String(m[k]).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }).join(', ') + ' }';
    }).join(',\n');
    var text = '/* Test list. Order does not matter (the site sorts by date). Bump v when a test changes. */\nSATLibrary.manifest([\n' + body + '\n]);\n';
    if (parseManifest(text).length !== list.length) throw new Error('Refusing to write a broken manifest.');
    return text;
  }
  function upsert(list, file, oldFile) {
    var today = U.dayKey();
    var found = false;
    var out = list.map(function (m) {
      if (m.file === file || (oldFile && m.file === oldFile)) { found = true; return Object.assign({}, m, { file: file, v: String((parseInt(m.v, 10) || 0) + 1) }); }
      return m;
    }).filter(function (m, i, arr) { return arr.findIndex(function (x) { return x.file === m.file; }) === i; });
    if (!found) out.push({ file: file, v: '1', added: today });
    return out;
  }

  /* ---------------------------------------------------------------- test file text */
  function testFileText(id, source) {
    if (/`/.test(source)) throw new Error('The test text contains a backtick (`). Replace it — String.raw cannot hold one.');
    return 'SATLibrary.register({\n  id: ' + JSON.stringify(id) + ',\n  source: String.raw`' + source + '`\n});\n';
  }
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); }

  /* ---------------------------------------------------------------- LaTeX import */
  function latexToText(tex) {
    var s = String(tex).replace(/\r\n?/g, '\n');
    var b = s.indexOf('\\begin{document}');
    if (b > -1) s = s.slice(b + 15);
    s = s.replace(/\\end\{document\}[\s\S]*$/, '').replace(/(^|[^\\])%.*$/gm, '$1');
    var warnings = [];
    s = s.replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g, function () { warnings.push('A TikZ figure was removed: add it again as an image.'); return '\n![Figure — add image](add-image-here)\n'; });
    s = s.replace(/\\includegraphics(\[[^\]]*\])?\{([^}]*)\}/g, function (_, o, f) { warnings.push('Figure "' + f + '" must be uploaded as an image.'); return '\n![Figure](' + f.replace(/^.*\//, '') + ')\n'; });
    s = s.replace(/\\begin\{tabular\}\{[^}]*\}([\s\S]*?)\\end\{tabular\}/g, function (_, body) {
      var rows = body.replace(/\\hline/g, '').split(/\\\\/).map(function (r) { return r.trim(); }).filter(Boolean);
      return '\n' + rows.map(function (r, i) {
        var line = '| ' + r.split(/(?<!\\)&/).map(function (c) { return c.trim(); }).join(' | ') + ' |';
        return i === 0 && rows.length > 1 ? line + '\n|' + r.split(/(?<!\\)&/).map(function () { return '---'; }).join('|') + '|' : line;
      }).join('\n') + '\n';
    });
    s = s.replace(/\\begin\{(center|table|figure)\}(\[[^\]]*\])?|\\end\{(center|table|figure)\}|\\centering/g, '');
    s = s.replace(/\\(section|subsection)\*?\{([^}]*)\}/g, function (_, k, t) { return /answer\s*key/i.test(t) ? '\n## Answer Key\n' : '\n## ' + t + '\n'; });
    s = s.replace(/\\textbf\{([^}]*)\}/g, '**$1**').replace(/\\(textit|emph)\{([^}]*)\}/g, '*$2*').replace(/\\underline\{([^}]*)\}/g, '__$1__');
    s = s.replace(/\\(newpage|clearpage|bigskip|medskip|smallskip|noindent|vspace\{[^}]*\}|hspace\{[^}]*\})/g, '');
    // enumerate: depth 1 = questions, depth 2 = choices
    var out = [], depth = 0, qn = [0], letter = [0];
    var tokens = s.split(/(\\begin\{(?:enumerate|choices|oneparchoices|itemize)\}(?:\[[^\]]*\])?|\\end\{(?:enumerate|choices|oneparchoices|itemize)\}|\\item\b|\\choice\b|\\CorrectChoice\b)/);
    tokens.forEach(function (t) {
      if (/^\\begin\{/.test(t)) { depth++; qn[depth] = 0; letter[depth] = 0; return; }
      if (/^\\end\{/.test(t)) { depth = Math.max(0, depth - 1); out.push('\n'); return; }
      if (t === '\\item' || t === '\\choice' || t === '\\CorrectChoice') {
        if (depth <= 1 && t === '\\item') { qn[1] = (qn[1] || 0) + 1; out.push('\n\n' + qn[1] + '. '); }
        else { var L2 = String.fromCharCode(65 + (letter[depth] || 0)); letter[depth] = (letter[depth] || 0) + 1; out.push('\n' + L2 + '. '); if (t === '\\CorrectChoice') out.push('{{correct}}'); }
        return;
      }
      out.push(t);
    });
    var text = out.join('').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim();
    // \CorrectChoice -> Answer line after the choices
    text = text.replace(/(\n\d+\. [\s\S]*?)(?=\n\n\d+\. |\n## |$)/g, function (block) {
      var m = /\n([A-D])\. \{\{correct\}\}/.exec(block);
      if (!m) return block;
      return block.replace('{{correct}}', '') + (/\nAnswer:/.test(block) ? '' : '\nAnswer: ' + m[1]);
    });
    return { text: text, warnings: warnings };
  }

  /* ---------------------------------------------------------------- GitHub */
  function gh(path, opts) {
    var token = ghToken.get();
    var g = CFG.github || {};
    return fetch('https://api.github.com/repos/' + g.owner + '/' + g.repo + '/contents/' + path.split('/').map(encodeURIComponent).join('/') + (opts && opts.method ? '' : '?ref=' + (g.branch || 'main')), {
      method: (opts && opts.method) || 'GET',
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
      body: opts && opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      if (r.status === 404 && !(opts && opts.method)) return null;
      return r.json().then(function (j) { if (!r.ok) throw new Error('GitHub: ' + (j.message || r.status)); return j; });
    });
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* One file at a time, spaced out: never bulk-push (that is how the account got suspended). */
  function ghPublish(files, message, onStep) {
    var g = CFG.github || {};
    return files.reduce(function (p, f, i) {
      return p.then(function () {
        if (onStep) onStep(i + 1, files.length, f.name);
        return gh(f.name).then(function (cur) {
          return gh(f.name, { method: 'PUT', body: { message: message, content: U.bytesToB64(f.bytes), branch: g.branch || 'main', sha: cur && cur.sha ? cur.sha : undefined } });
        }).then(function () { return sleep(1500); });
      });
    }, Promise.resolve());
  }

  /* ---------------------------------------------------------------- drafts */
  function listDrafts() {
    return U.idbKeys('draft.').then(function (keys) { return Promise.all(keys.map(function (k) { return U.idbGet(k); })); })
      .then(function (ds) { return ds.filter(Boolean).sort(function (a, b) { return b.updatedAt - a.updatedAt; }); })
      .catch(function () { return []; });
  }

  /* ---------------------------------------------------------------- views */
    /* ---------------------------------------------------------------- students (progress of everyone) */
  function rel(t) {
    if (!t) return '—';
    var d = Date.now() - t;
    if (d < 90e3) return 'just now';
    if (d < 3600e3) return Math.round(d / 60e3) + ' min ago';
    if (d < 86400e3) return Math.round(d / 3600e3) + ' h ago';
    if (d < 7 * 86400e3) return Math.round(d / 86400e3) + ' d ago';
    return U.fmtDate(t);
  }
  function fmtTime(sec) {
    var m = Math.round((sec || 0) / 60);
    return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min';
  }
  function pctPill(p) {
    if (p == null || !isFinite(p)) return '<span class="muted">—</span>';
    return '<span class="pill ' + (p >= 80 ? 'is-good' : p >= 50 ? 'is-mid' : 'is-bad') + '">' + Math.round(p) + '%</span>';
  }
  function jparse(t) { try { return clean(JSON.parse(t)); } catch (e) { return null; } }
  /* Students write their own Firestore documents, so nothing in them can be trusted: a "number" may be
     a string of HTML. Every string and key is made harmless BEFORE any of it reaches innerHTML here. */
  function cleanStr(s) { return s.replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”'); }
  function clean(v) {
    if (typeof v === 'string') return cleanStr(v);
    if (Array.isArray(v)) return v.map(clean);
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { if (k !== '__proto__') o[cleanStr(k)] = clean(v[k]); }); return o; }
    return v;
  }
  /* sync.js keeps a whole attempt as JSON text in data.json: leave that text alone, jparse() cleans what comes out of it. */
  function cleanDoc(d) {
    var x = clean(d.data || {});
    if (d.data && typeof d.data.json === 'string') x.json = d.data.json;
    return { id: cleanStr(String(d.id)), data: x };
  }
  function bar(label, c, t) {
    var p = t ? Math.round(c / t * 100) : 0;
    return '<div class="dbar ' + (p >= 80 ? '' : p >= 50 ? 'is-mid' : 'is-bad') + '"><span>' + U.esc(label) + '</span><span class="meter"><i style="width:' + p + '%"></i></span><b>' + c + '/' + t + '</b></div>';
  }

  /* Overview table: one row per student. Fields come from users/{uid} (kept up to date by sync.js). */
  function studentsTable(list, q) {
    q = String(q || '').toLowerCase().trim();
    var rows = list.filter(function (x) { return !q || (String(x.name || '') + ' ' + String(x.email || '')).toLowerCase().indexOf(q) > -1; });
    if (!rows.length) return '<div class="empty"><p>No student matches “' + U.esc(q) + '”.</p></div>';
    return '<div class="rtable-wrap"><table class="atable"><thead><tr><th>Student</th><th>Email</th><th>Finished</th><th>In progress</th><th>Avg %</th><th>Last test</th><th>Practice</th><th>Streak</th><th>Last active</th><th></th></tr></thead><tbody>' +
      rows.map(function (x) {
        var fin = x.finished != null ? x.finished : (x.attempts || 0);
        return '<tr><td><b>' + U.esc(x.name || '—') + '</b></td><td>' + U.esc(x.email || '') + '</td><td>' + fin + '</td>' +
          '<td>' + (x.active ? '<span class="pill is-mint">' + x.active + '</span>' : '0') + '</td><td>' + pctPill(x.avgPct) + '</td>' +
          '<td>' + U.esc(x.lastTest || '') + (x.lastScore ? ' <span class="muted small">· est. ' + x.lastScore + '</span>' : '') + '</td>' +
          '<td class="num">' + (x.seconds ? fmtTime(x.seconds) : '—') + '</td><td>' + (x.streak != null ? x.streak + ' d' : '—') + '</td>' +
          '<td class="num" title="' + (x._last ? U.esc(new Date(x._last).toLocaleString()) : '') + '">' + rel(x._last) + '</td>' +
          '<td><button type="button" class="btn btn-sm btn-primary" data-student="' + U.esc(x.uid) + '">Progress</button></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* One student's full picture, from their stored documents. */
  function studentDetail(st, docs) {
    var results = {}, active = [], legacy = [];
    docs.forEach(function (d) {
      var x = d.data || {};
      if (d.id.indexOf('s_') === 0) {
        var o = x.json ? jparse(x.json) : null;
        if (!o) return;
        if (x.state === 'result') results[o.id] = o;
        else if (x.state === 'active') active.push(o);
      } else if (x.finishedAt) legacy.push({ id: d.id, x: x });
    });
    legacy.forEach(function (l) {      // finished before progress sync existed: summary only
      if (!results[l.id]) results[l.id] = { id: l.id, title: l.x.title, kind: l.x.kind, correct: l.x.correct, total: l.x.total, answered: l.x.total, percent: l.x.percent, estimated: l.x.estimated, timed: l.x.timed, seconds: l.x.seconds, finishedAt: l.x.finishedAt, legacy: true };
    });
    var rs = Object.keys(results).map(function (k) { return results[k]; }).sort(function (a, b) { return (b.finishedAt || 0) - (a.finishedAt || 0); });
    active.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });

    var secs = 0, per = {}, pcts = [], dom = {}, skl = {};
    function addSpent(sp) { Object.keys(sp || {}).forEach(function (d) { per[d] = (per[d] || 0) + (sp[d] || 0); }); }
    rs.forEach(function (r) {
      secs += r.seconds || 0; addSpent(r.spent);
      if (r.total) pcts.push(r.correct / r.total * 100);
      Object.keys(r.domains || {}).forEach(function (k) { var a = dom[k] = dom[k] || { c: 0, t: 0 }; a.c += r.domains[k].c; a.t += r.domains[k].t; });
      Object.keys(r.skills || {}).forEach(function (k) { var a = skl[k] = skl[k] || { c: 0, t: 0 }; a.c += r.skills[k].c; a.t += r.skills[k].t; });
    });
    active.forEach(function (a) { secs += a.seconds || 0; addSpent(a.spent); });
    var goal = (CFG.streakDaySeconds) || 1800, today = new Date(); today.setHours(0, 0, 0, 0);
    var d = new Date(today), streak = 0;
    if ((per[U.dayKey(today.getTime())] || 0) < goal) d.setDate(d.getDate() - 1);
    while ((per[U.dayKey(d.getTime())] || 0) >= goal) { streak++; d.setDate(d.getDate() - 1); }
    var avg = pcts.length ? pcts.reduce(function (x, y) { return x + y; }, 0) / pcts.length : null;
    var lastAct = Math.max(st._last || 0, rs[0] ? rs[0].finishedAt || 0 : 0, active[0] ? active[0].updatedAt || 0 : 0);

    function stat(label, val, sub) { return '<div class="ecard"><span class="muted small">' + label + '</span><b class="sd-num">' + val + '</b>' + (sub ? '<span class="small muted">' + sub + '</span>' : '') + '</div>'; }
    var h = '<h3 class="domain-head">' + U.esc(st.name || st.email || 'Student') + ' <span class="count">' + U.esc(st.email || '') + '</span></h3>' +
      '<div class="grid-cards sd-stats">' +
      stat('Finished tests', rs.length, rs.filter(function (r) { return r.kind === 'test'; }).length + ' full tests') +
      stat('Average score', avg == null ? '—' : Math.round(avg) + '%', pcts.length ? 'best ' + Math.round(Math.max.apply(null, pcts)) + '%' : '') +
      stat('In progress', active.length, active.length ? 'last ' + rel(active[0].updatedAt) : '') +
      stat('Practice time', secs ? fmtTime(secs) : '—', streak + '-day streak') +
      stat('Last active', rel(lastAct), lastAct ? U.fmtDate(lastAct) : '') + '</div>';

    h += '<h3 class="domain-head">In progress <span class="count">' + active.length + '</span></h3>';
    h += active.length ? '<div class="rtable-wrap"><table class="atable"><thead><tr><th>Test</th><th>Started</th><th>Last activity</th><th>Answered</th><th>Now at</th><th>Time spent</th><th>Mode</th></tr></thead><tbody>' +
      active.map(function (a) {
        var total = 0; (a.modules || []).forEach(function (m) { total += (m.qrefs || []).length; });
        var m = (a.modules || [])[a.moduleIndex || 0] || {};
        return '<tr><td><b>' + U.esc(a.title || a.testId || '') + '</b></td><td>' + U.fmtDate(a.createdAt) + '</td><td class="num">' + rel(a.updatedAt) + '</td>' +
          '<td>' + Object.keys(a.answers || {}).length + ' / ' + total + '</td><td>' + U.esc(m.title || '') + ' · Q' + ((a.qIndex || 0) + 1) + '</td><td class="num">' + fmtTime(a.seconds) + '</td><td>' + (a.timed === false ? 'Untimed' : 'Timed') + '</td></tr>';
      }).join('') + '</tbody></table></div>' : '<p class="muted small">Nothing in progress right now.</p>';

    var weak = Object.keys(skl).filter(function (k) { return skl[k].t >= 3; }).sort(function (a, b) { return skl[a].c / skl[a].t - skl[b].c / skl[b].t; }).slice(0, 8);
    if (Object.keys(dom).length) {
      h += '<div class="sd-cols"><div><h3 class="domain-head">Domains</h3>' + Object.keys(dom).sort().map(function (k) { return bar(k, dom[k].c, dom[k].t); }).join('') + '</div>' +
        '<div><h3 class="domain-head">Weakest skills <span class="count">3+ questions</span></h3>' + (weak.length ? weak.map(function (k) { return bar(k, skl[k].c, skl[k].t); }).join('') : '<p class="muted small">Not enough answers yet.</p>') + '</div></div>';
    }

    h += '<h3 class="domain-head">Finished tests <span class="count">' + rs.length + '</span></h3>';
    h += rs.length ? '<div class="rtable-wrap"><table class="atable"><thead><tr><th>Test</th><th>Date</th><th>Mode</th><th>Score</th><th>Est. SAT</th><th>Time</th><th></th></tr></thead><tbody>' +
      rs.map(function (r) {
        var det = '';
        if (!r.legacy) {
          var secsHtml = Object.keys(r.sections || {}).map(function (k) { var x = r.sections[k]; return '<span class="pill">' + (k === 'rw' ? 'Reading & Writing' : k === 'math' ? 'Math' : U.esc(k)) + ' ' + x.correct + '/' + x.total + (x.est ? ' · est. ' + x.est.score : '') + '</span>'; }).join(' ');
          det = '<tr class="atable-detail" data-res-detail="' + U.esc(r.id) + '" hidden><td colspan="7"><div class="sd-cols"><div>' + secsHtml + Object.keys(r.domains || {}).sort().map(function (k) { return bar(k, r.domains[k].c, r.domains[k].t); }).join('') + '</div>' +
            '<div>' + Object.keys(r.skills || {}).sort(function (a, b) { return r.skills[a].c / r.skills[a].t - r.skills[b].c / r.skills[b].t; }).map(function (k) { return bar(k, r.skills[k].c, r.skills[k].t); }).join('') + '</div></div></td></tr>';
        }
        return '<tr><td><b>' + U.esc(r.title || '') + '</b> <span class="pill">' + U.esc(({ test: 'Test', full: 'Full Test', drill: 'Drill', redo: 'Redo' })[r.kind] || 'Test') + '</span></td><td class="num">' + U.fmtDate(r.finishedAt) + '</td>' +
          '<td>' + (r.timed ? 'Timed' : 'Untimed') + '</td><td>' + global.V.scorePill(r.correct, r.total) + '</td><td class="num"><b>' + (r.legacy ? (r.estimated != null ? r.estimated : '—') : global.V.estText(r)) + '</b></td><td class="num">' + fmtTime(r.seconds) + '</td>' +
          '<td>' + (r.legacy ? '<span class="muted small">summary only</span>' : '<button type="button" class="btn btn-sm btn-ghost" data-res-toggle="' + U.esc(r.id) + '">Breakdown</button>') + '</td></tr>' + det;
      }).join('') + '</tbody></table></div>' : '<p class="muted small">No finished tests yet.</p>';
    return h;
  }

Views.admin = function (root, params) {
    if (!global.Auth.isAdmin()) {
      root.innerHTML = '<div class="empty">' + U.icon('shield') + '<p><b>Admin only.</b><br>Sign in with the owner account' + ((CFG.adminEmails || []).length ? '' : ' (add your email to <code>adminEmails</code> in assets/js/config.js)') + '.</p>' +
        (global.Auth.signedIn() ? '' : '<button type="button" class="btn btn-primary" data-signin' + (global.Auth.configured() ? '' : ' disabled') + '>Sign in</button>') + '</div>';
      return;
    }
    if (params.builder) return builder(root, params.id);
    var tab = params.tab || 'tests';

    function head() {
      return '<div class="page-head"><div class="eyebrow">Admin</div><h1>Site admin</h1><p>Only visible to the owner account.</p></div>' +
        '<div class="admin-tabs seg"><button type="button" data-tab="tests" class="' + (tab === 'tests' ? 'is-active' : '') + '">Tests & drafts</button><button type="button" data-tab="students" class="' + (tab === 'students' ? 'is-active' : '') + '">Students</button><button type="button" data-tab="status" class="' + (tab === 'status' ? 'is-active' : '') + '">Status</button></div>';
    }

    function renderTests() {
      listDrafts().then(function (drafts) {
        var entries = L.all().slice().sort(function (a, b) { return (b.added || '').localeCompare(a.added || ''); });
        root.innerHTML = '<div class="admin">' + head() +
          '<div class="filters"><a class="btn btn-primary" href="#/admin/builder">' + U.icon('edit') + 'New test</a></div>' +
          (drafts.length ? '<h3 class="domain-head">Drafts <span class="count">saved in this browser only</span></h3><div class="rtable-wrap"><table class="atable"><thead><tr><th>Draft</th><th>Updated</th><th></th></tr></thead><tbody>' +
            drafts.map(function (d) { return '<tr><td><b>' + U.esc(d.title || d.id) + '</b> <span class="muted small">' + U.esc(d.id) + '</span></td><td>' + U.fmtDate(d.updatedAt) + '</td><td><a class="btn btn-sm btn-ghost" href="#/admin/builder/' + encodeURIComponent(d.id) + '">Edit</a> <button type="button" class="btn btn-sm btn-ghost" data-del-draft="' + U.esc(d.id) + '">' + U.icon('trash') + 'Delete draft</button></td></tr>'; }).join('') +
            '</tbody></table></div>' : '') +
          '<h3 class="domain-head">Published <span class="count">' + entries.length + ' tests</span></h3><div class="rtable-wrap"><table class="atable"><thead><tr><th>Test</th><th>File</th><th>Section</th><th>Q</th><th>v</th><th>Added</th><th>Check</th><th></th></tr></thead><tbody>' +
          entries.map(function (e) {
            var w = e.test ? e.test.warnings.length : null;
            return '<tr><td><b>' + U.esc(e.card.title) + '</b>' + (e.premium ? ' <span class="pill is-premium">' + U.icon(e.locked ? 'lock' : 'star') + 'Premium</span>' : '') + '</td><td><code>' + U.esc(e.file) + '</code></td><td>' + U.esc(e.card.section) + ' · ' + U.esc(e.card.subject) + '</td><td>' + e.card.count + '</td><td>' + U.esc(e.v) + '</td><td>' + U.esc(e.added || '') + '</td>' +
              '<td>' + (w == null ? '<span class="muted small">encrypted</span>' : w ? '<span class="pill is-mid">' + w + ' warning' + (w === 1 ? '' : 's') + '</span>' : '<span class="pill is-good">OK</span>') + '</td>' +
              '<td><a class="btn btn-sm btn-ghost" href="#/admin/builder/' + encodeURIComponent(e.id) + '">' + (e.locked ? 'View' : 'Edit') + '</a> <button type="button" class="btn btn-sm btn-ghost" data-unpublish="' + U.esc(e.file) + '">Unpublish</button></td></tr>';
          }).join('') + '</tbody></table></div>' +
          '<p class="note-line">Unpublishing removes the test from the site. Results students already saved stay in their browsers.</p></div>';
      });
    }

    var stList = [];
    function renderStudents() {
      root.innerHTML = '<div class="admin">' + head() + '<div data-st class="loading"><div class="spinner"></div>Loading students…</div></div>';
      global.Auth.listStudents().then(function (list) {
        list = list.map(clean);
        list.forEach(function (x) { x._last = x.lastActive || x.lastSeen || 0; });
        list.sort(function (p, q) { return q._last - p._last; });
        stList = list;
        var box = root.querySelector('[data-st]');
        box.className = '';
        if (!list.length) { box.innerHTML = '<div class="empty"><p>No students yet.</p></div>'; return; }
        var fin = 0, act = 0, today = Date.now() - 864e5, recent = 0;
        list.forEach(function (x) { fin += x.finished != null ? x.finished : (x.attempts || 0); act += x.active || 0; if (x._last > today) recent++; });
        box.innerHTML = '<div class="filters"><input class="input" type="search" data-st-search placeholder="Search name or email…" style="max-width:280px"> <button type="button" class="btn btn-sm btn-ghost" data-st-refresh>Refresh</button>' +
          '<span class="muted small">' + list.length + ' student' + (list.length === 1 ? '' : 's') + ' · ' + recent + ' active in the last 24 h · ' + fin + ' tests finished · ' + act + ' in progress</span></div>' +
          '<div data-st-table>' + studentsTable(list, '') + '</div>' +
          '<p class="note-line">Progress updates when a student finishes a test or keeps working (every few minutes). Open a student for their tests in progress, every finished test and weak areas.</p><div data-st-detail></div>';
      }).catch(function (e) {
        var box = root.querySelector('[data-st]');
        box.className = 'ed-status is-bad';
        box.textContent = (e && /permission/i.test(e.code || e.message) ? 'Firestore refused: publish firestore.rules (it lets the admin email read all users). ' : '') + (e.message || e);
      });
    }

    function renderStatus() {
      root.innerHTML = '<div class="admin">' + head() + '<div class="grid-cards" data-status></div>' +
        '<div class="card" style="margin-top:14px;max-width:640px"><h3>GitHub publishing (optional)</h3><p class="small muted">Only if the GitHub account is active again. Use a fine-grained token limited to <code>' + U.esc((CFG.github || {}).owner + '/' + (CFG.github || {}).repo) + '</code> with Contents: Read and write. It is kept only in this tab and forgotten when you close it. Files are pushed one at a time, slowly.</p>' +
        '<label class="field"><span>Token</span><input type="password" data-gh value="' + U.esc(ghToken.get() ? '••••••••' : '') + '" placeholder="github_pat_…"></label>' +
        '<button type="button" class="btn btn-sm btn-primary" data-gh-save>Save token</button> <button type="button" class="btn btn-sm btn-ghost" data-gh-clear>Sign out (remove token)</button></div></div>';
      var box = root.querySelector('[data-status]');
      function card(title, ok, text) { return '<div class="ecard"><h4>' + U.esc(title) + '</h4><span class="pill ' + (ok === true ? 'is-good' : ok === false ? 'is-bad' : 'is-mid') + '">' + (ok === true ? 'OK' : ok === false ? 'Problem' : 'Not set') + '</span><p class="small">' + text + '</p></div>'; }
      var tests = L.all();
      var warn = tests.filter(function (e) { return e.test && e.test.warnings.length; }).length;
      box.innerHTML = card('Tests', L.loadError ? false : true, (L.loadError || tests.length + ' tests loaded') + (warn ? ' · ' + warn + ' with warnings' : '')) +
        card('Sign-in', global.Auth.firebaseConfigured() ? true : null, global.Auth.firebaseConfigured() ? 'Firebase is configured.' : 'Fill APP_CONFIG.firebase in config.js.') +
        '<div data-fs>' + card('Firestore', null, 'Checking…') + '</div>' + '<div data-pr>' + card('Premium server', null, 'Checking…') + '</div>' +
        card('Desmos key', CFG.desmosApiKey ? true : null, CFG.desmosApiKey ? 'Production key set.' : 'Using the Desmos demo key. Get your own at desmos.com/api.');
      global.Auth.cloudCheck().then(function (s) { root.querySelector('[data-fs]').innerHTML = card('Firestore', s.ok, U.esc(s.message)); });
      if (!global.Premium.configured()) root.querySelector('[data-pr]').innerHTML = card('Premium server', null, 'Set APP_CONFIG.premium.api to the Apps Script /exec URL.');
      else global.Premium.api('update', {}).then(function (r) { root.querySelector('[data-pr]').innerHTML = card('Premium server', true, 'Reachable · server version ' + U.esc(r.version)); })
        .catch(function (e) { root.querySelector('[data-pr]').innerHTML = card('Premium server', false, U.esc(e.message)); });
    }

    function render() { if (tab === 'students') renderStudents(); else if (tab === 'status') renderStatus(); else renderTests(); }
    render();
    root.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-tab]'))) { tab = b.getAttribute('data-tab'); render(); return; }
      if ((b = e.target.closest('[data-del-draft]'))) {
        var id = b.getAttribute('data-del-draft');
        U.confirm('Delete draft?', 'The draft “' + U.esc(id) + '” is removed from this browser.', 'Delete').then(function (ok) { if (ok) U.idbDel('draft.' + id).then(render); });
        return;
      }
      if ((b = e.target.closest('[data-unpublish]'))) { unpublish(b.getAttribute('data-unpublish')); return; }
      if ((b = e.target.closest('[data-student]'))) {
        var uid = b.getAttribute('data-student'), det = root.querySelector('[data-st-detail]');
        var who = stList.filter(function (x) { return x.uid === uid; })[0] || { uid: uid };
        det.innerHTML = '<div class="loading"><div class="spinner"></div>Loading progress…</div>';
        global.Auth.listStudentActivity(uid).then(function (docs) {
          det.innerHTML = studentDetail(who, docs.map(cleanDoc));
          if (det.scrollIntoView) det.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }).catch(function (er) { det.innerHTML = '<p class="ed-status is-bad">' + U.esc(er.message || er) + '</p>'; });
        return;
      }
      if ((b = e.target.closest('[data-res-toggle]'))) {
        var row = root.querySelector('[data-res-detail="' + b.getAttribute('data-res-toggle') + '"]');
        if (row) row.hidden = !row.hidden;
        return;
      }
      if (e.target.closest('[data-st-refresh]')) { renderStudents(); return; }
      if (e.target.closest('[data-gh-save]')) { var v = root.querySelector('[data-gh]').value.trim(); if (v && v.indexOf('•') < 0) { ghToken.set(v); U.toast('Token saved until you close this tab.', 'ok'); } return; }
      if (e.target.closest('[data-gh-clear]')) { ghToken.del(); U.toast('Token removed. Drafts are kept.'); render(); }
    };

    root.oninput = function (e) {
      var inp = e.target.closest && e.target.closest('[data-st-search]');
      if (inp) { var t = root.querySelector('[data-st-table]'); if (t) t.innerHTML = studentsTable(stList, inp.value); }
    };

    function unpublish(file) {
      U.confirm('Unpublish ' + file + '?', 'The test disappears from the site. Saved student results are kept. You get a new manifest.js (and, with a GitHub token, the change is committed).', 'Unpublish').then(function (ok) {
        if (!ok) return;
        fetchManifest().then(function (list) {
          var next = list.filter(function (m) { return m.file !== file; });
          var text = manifestText(next);
          if (ghToken.get()) {
            return gh('tests/manifest.js').then(function (cur) {
              return gh('tests/manifest.js', { method: 'PUT', body: { message: 'Unpublish ' + file, content: U.bytesToB64(new TextEncoder().encode(text)), sha: cur.sha, branch: (CFG.github || {}).branch || 'main' } });
            }).then(function () { return sleep(1500); }).then(function () { return gh('tests/' + file); }).then(function (cur) {
              if (cur) return gh('tests/' + file, { method: 'DELETE', body: { message: 'Remove ' + file, sha: cur.sha, branch: (CFG.github || {}).branch || 'main' } });
            }).then(function () { U.toast('Unpublished on GitHub. The site updates in 1–2 minutes.', 'ok'); });
          }
          U.download('manifest.js', text, 'text/javascript');
          U.toast('Downloaded the new manifest.js: replace tests/manifest.js, delete tests/' + file + ', then redeploy.', 'ok');
        }).catch(function (e) { U.toast(e.message, 'warn'); });
      });
    }
  };

  /* ---------------------------------------------------------------- builder */
  var TEMPLATE = '---\ntitle: New test\ndate: ' + new Date().toISOString().slice(0, 7) + '\nsubject: math\nsection: practice\n---\n\n## Module 1 | 35\n\n1. Question text with math $x^2$.\nA. one\nB. two\nC. three\nD. four\nAnswer: B\nDomain: Algebra\nDifficulty: Medium\nExplanation: Why B is right, and why the others are wrong.\n';

  function builder(root, id) {
    var draft = { id: id || '', source: TEMPLATE, images: {}, updatedAt: Date.now(), file: '' };
    var entry = id ? L.get(id) : null;
    var start = id ? U.idbGet('draft.' + id).catch(function () { return null; }) : Promise.resolve(null);
    start.then(function (d) {
      if (d) draft = d;
      else if (entry && entry.source) { draft.source = entry.source; draft.file = entry.file; }
      else if (entry && entry.locked) { draft.locked = true; }
      else if (entry) {
        /* Lazy loading: an index-only entry has no source text yet — load
           its file first, then fill the draft from the fresh entry. */
        L.ensure([entry.id]).then(function () {
          var e2 = L.get(id);
          if (e2 && e2.source) { draft.source = e2.source; draft.file = e2.file; }
          mount();
        });
        return;
      }
      mount();
    });

    function meta() { return P.frontMatter(draft.source).meta; }
    function setMeta(key, value) {
      var src = draft.source, fm = /^\s*---\s*\n([\s\S]*?)\n---/.exec(src);
      if (!fm) { draft.source = '---\n' + key + ': ' + value + '\n---\n\n' + src; return; }
      var lines = fm[1].split('\n'), re = new RegExp('^\\s*' + key + '\\s*:', 'i'), hit = false;
      lines = lines.map(function (l) { if (re.test(l)) { hit = true; return value === '' ? null : key + ': ' + value; } return l; }).filter(function (l) { return l !== null; });
      if (!hit && value !== '') lines.push(key + ': ' + value);
      draft.source = src.replace(fm[0], '---\n' + lines.join('\n') + '\n---');
    }

    function mount() {
      if (draft.locked) {
        root.innerHTML = '<div class="admin"><div class="page-head"><div class="eyebrow">Builder</div><h1>' + U.esc(entry.card.title) + '</h1></div><div class="ed-status is-warn">This Premium test is stored encrypted. To edit it, decrypt it on your computer:<pre style="white-space:pre-wrap">node tools/premium/encrypt.mjs --edit ' + U.esc(id) + ' --key /path/outside/the/site/premium-private-key.json</pre>Edit <code>tests/' + U.esc(id) + '.js</code>, then run <code>node tools/premium/encrypt.mjs</code> right away.</div><a class="btn btn-ghost" href="#/admin">Back</a></div>';
        return;
      }
      var m = meta();
      root.innerHTML = '<div class="admin"><div class="page-head"><div class="eyebrow">Builder</div><h1>' + (id ? 'Edit test' : 'New test') + '</h1><p>Write or paste the test, check the live preview, then export or publish.</p></div>' +
        '<div class="ed-meta">' +
        '<label class="field"><span>Test id (file name)</span><input data-id value="' + U.esc(draft.id || slug(m.title)) + '" placeholder="october-2026-math"></label>' +
        '<label class="field"><span>Section</span><select data-meta="section">' + [['practice', 'Practice'], ['topic', 'Topic'], ['advanced', 'Advanced'], ['challenge', 'Elite (challenge)'], ['prediction', 'Prediction']].map(function (o) { return '<option value="' + o[0] + '"' + ((m.section || 'practice') === o[0] || (o[0] === 'challenge' && m.section === 'elite') ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
        '<label class="field"><span>Subject</span><select data-meta="subject"><option value="math"' + (m.subject !== 'rw' ? ' selected' : '') + '>Math</option><option value="rw"' + (m.subject === 'rw' ? ' selected' : '') + '>Reading and Writing</option></select></label>' +
        '<label class="field"><span>Category / domain</span><input data-meta="category" value="' + U.esc(m.category || '') + '" placeholder="Algebra"></label>' +
        '<label class="field"><span>Premium</span><select data-meta="premium"><option value="">Free</option><option value="yes"' + (/^(yes|true)$/i.test(m.premium || '') ? ' selected' : '') + '>Premium (encrypted)</option></select></label>' +
        '</div>' +
        '<div class="ed-tools"><button type="button" class="btn btn-sm btn-ghost" data-img>' + U.icon('image') + 'Image</button>' +
        '<label class="btn btn-sm btn-ghost">' + U.icon('upload') + 'Import .txt/.json/.tex<input type="file" accept=".txt,.json,.tex,.md,.js" data-import hidden></label>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-latex>Paste LaTeX</button>' +
        '<span style="flex:1"></span><button type="button" class="btn btn-sm btn-ghost" data-save>Save draft</button>' +
        '<button type="button" class="btn btn-sm btn-dark" data-export>' + U.icon('download') + 'Export .zip</button>' +
        (ghToken.get() ? '<button type="button" class="btn btn-sm btn-primary" data-publish>Publish to GitHub</button>' : '') + '</div>' +
        '<input type="file" accept="image/*" data-imgfile hidden multiple>' +
        '<div class="ed"><div><textarea class="ed-src" data-src spellcheck="false">' + U.esc(draft.source) + '</textarea><div class="ed-imgs" data-imgs></div></div>' +
        '<div><div data-status></div><div class="ed-preview" data-preview></div></div></div></div>';
      preview();
      imgs();
      var ta = root.querySelector('[data-src]');
      ta.addEventListener('input', U.debounce(function () { draft.source = ta.value; preview(); autosave(); }, 350));
      ta.addEventListener('paste', function (e) {
        var items = (e.clipboardData && e.clipboardData.items) || [];
        for (var i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image/') === 0) { e.preventDefault(); addImage(items[i].getAsFile()); return; }
        }
      });
      root.onchange = onChange;
      root.onclick = onClick;
    }

    var autosave = U.debounce(function () { saveDraft(true); }, 2000);
    function currentId() { var el = root.querySelector('[data-id]'); return slug(el ? el.value : draft.id) || slug(meta().title) || 'test'; }
    function saveDraft(quiet) {
      draft.id = currentId(); draft.updatedAt = Date.now(); draft.title = meta().title || draft.id;
      return U.idbSet('draft.' + draft.id, draft).then(function () { if (!quiet) U.toast('Draft saved in this browser.', 'ok'); }).catch(function (e) { if (!quiet) U.toast('Could not save draft: ' + e.message, 'warn'); });
    }

    function imgs() {
      var box = root.querySelector('[data-imgs]');
      if (!box) return;
      var names = Object.keys(draft.images || {});
      box.innerHTML = names.length ? names.map(function (n) { return '<span>tests/images/' + U.esc(currentId()) + '/' + U.esc(n) + '</span>'; }).join('') : '';
    }

    function addImage(file) {
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var ext = (file.type.split('/')[1] || 'png').replace('svg+xml', 'svg').replace('jpeg', 'jpg');
        var n = 1, name;
        do { name = 'q' + n + '.' + ext; n++; } while (draft.images[name]);
        draft.images[name] = reader.result;
        var path = 'tests/images/' + currentId() + '/' + name;
        var ta = root.querySelector('[data-src]');
        var ins = '\n![Figure](' + path + ')\n';
        var pos = ta.selectionStart || ta.value.length;
        ta.value = ta.value.slice(0, pos) + ins + ta.value.slice(pos);
        draft.source = ta.value;
        preview(); imgs(); autosave();
      };
      reader.readAsDataURL(file);
    }

    function parsed() {
      var t = P.parseText(draft.source, { id: currentId() });
      return t;
    }

    function preview() {
      var t = parsed();
      var st = root.querySelector('[data-status]'), pv = root.querySelector('[data-preview]');
      if (!st || !pv) return;
      var bad = t.errors.length, warn = t.warnings.length;
      st.innerHTML = '<div class="ed-status ' + (bad ? 'is-bad' : warn ? 'is-warn' : 'is-ok') + '"><b>' + t.count + ' questions</b> in ' + t.modules.length + ' module' + (t.modules.length === 1 ? '' : 's') + ' · ' + t.mcq + ' MCQ · ' + t.spr + ' SPR' +
        (bad || warn ? ' — fix these before publishing:<ul>' + t.errors.concat(t.warnings).map(function (w) { return '<li>' + U.esc(w) + '</li>'; }).join('') + '</ul>' : ' — ready to publish.') + '</div>';
      var html = t.modules.map(function (m) {
        return '<h3 class="domain-head">' + U.esc(m.title) + ' <span class="count">' + m.questions.length + ' Q · ' + m.minutes + ' min</span></h3>' + m.questions.map(function (q) {
          var body;
          if (q.subject === 'rw') { var p = P.splitStem(q.prompt); body = Rich.htmlFiguresFirst(p.passage) + (p.stem ? '<div class="q-stem">' + Rich.html(p.stem) + '</div>' : '<p class="small muted">(no stem detected: whole prompt stays on the left)</p>'); }
          else body = Rich.htmlFiguresFirst(q.prompt);
          var choices = q.type === 'mcq' ? '<ul class="rev-choices">' + q.choices.map(function (c) { return '<li class="' + (c.letter === q.answer ? 'is-correct' : '') + '"><span class="L">' + c.letter + ')</span><span>' + Rich.inlineHtml(c.text) + '</span></li>'; }).join('') + '</ul>'
            : '<p class="rev-spr">Answer: <b>' + (q.answer || []).map(U.esc).join(' | ') + '</b></p>';
          return '<article class="rev-item"><div class="rev-head"><b>' + (q.q + 1) + '.</b>' + (q.skill ? '<span class="pill">' + U.esc(q.skill) + '</span>' : '<span class="pill is-mid">no skill</span>') + (q.domain ? '<span class="pill is-mint">' + U.esc(q.domain) + '</span>' : '') + (q.difficulty ? '<span class="pill">' + q.difficulty + '</span>' : '') + '</div><div class="rev-body wm">' + body + '</div>' + choices +
            (q.explanation ? '<div class="rev-expl"><h5>Explanation</h5>' + Rich.html(q.explanation) + '</div>' : '') + '</article>';
        }).join('');
      }).join('');
      // show not-yet-exported images from the draft
      var map = {}, idNow = currentId();
      Object.keys(draft.images || {}).forEach(function (n) { map['tests/images/' + idNow + '/' + n] = draft.images[n]; });
      pv.innerHTML = html || '<p class="muted">Nothing to preview yet.</p>';
      U.$$('img.q-fig', pv).forEach(function (img) { var s = img.getAttribute('src').split('?')[0]; if (map[s]) img.src = map[s]; });
    }

    function onChange(e) {
      var t = e.target;
      if (t.matches('[data-meta]')) { setMeta(t.getAttribute('data-meta'), t.value); root.querySelector('[data-src]').value = draft.source; preview(); autosave(); return; }
      if (t.matches('[data-id]')) { imgs(); return; }
      if (t.matches('[data-imgfile]')) { Array.prototype.forEach.call(t.files, addImage); t.value = ''; return; }
      if (t.matches('[data-import]')) {
        var f = t.files[0]; if (!f) return;
        f.text().then(function (txt) {
          var out = txt, notes = [];
          if (/\.json$/i.test(f.name)) {
            var obj = JSON.parse(txt), tt = P.normalizeObject(obj);
            out = toText(tt);
          } else if (/\.tex$/i.test(f.name)) { var r = latexToText(txt); out = r.text; notes = r.warnings; }
          else if (/\.js$/i.test(f.name)) { var m = /String\.raw`([\s\S]*)`/.exec(txt); if (m) out = m[1]; }
          root.querySelector('[data-src]').value = draft.source = out;
          preview(); autosave();
          if (notes.length) U.toast(notes.join(' '), 'warn');
        }).catch(function (er) { U.toast('Import failed: ' + er.message, 'warn'); });
        t.value = '';
      }
    }

    function toText(t) {
      var lines = ['---', 'title: ' + t.title, 'date: ' + (t.date || ''), 'subject: ' + t.subject, 'section: ' + t.section];
      if (t.category) lines.push('category: ' + t.category);
      if (t.premium) lines.push('premium: yes');
      lines.push('---', '');
      t.modules.forEach(function (m) {
        lines.push('## ' + m.title + ' | ' + m.minutes, '');
        m.questions.forEach(function (q) {
          lines.push((q.q + 1) + '. ' + q.prompt);
          if (q.type === 'mcq') q.choices.forEach(function (c) { lines.push(c.letter + '. ' + c.text); });
          lines.push('Answer: ' + (q.type === 'mcq' ? q.answer : q.answer.join(' | ')));
          if (q.domain) lines.push('Domain: ' + q.domain);
          if (q.skill) lines.push('Skill: ' + q.skill);
          if (q.difficulty) lines.push('Difficulty: ' + q.difficulty);
          lines.push('Explanation: ' + q.explanation, '');
        });
      });
      return lines.join('\n');
    }

    /* files for the zip / GitHub: test file (encrypted if Premium), images, manifest */
    function buildFiles() {
      var t = parsed();
      if (t.errors.length || t.warnings.length) return Promise.reject(new Error('Fix the ' + (t.errors.length + t.warnings.length) + ' problems shown above first (0 warnings are required to publish).'));
      var tid = currentId(), enc = new TextEncoder();
      var files = [];
      Object.keys(draft.images || {}).forEach(function (n) { files.push({ name: 'tests/images/' + tid + '/' + n, bytes: dataUrlBytes(draft.images[n]) }); });
      var oldFile = entry ? entry.file : null;
      var fileP = t.premium
        ? global.Premium.encryptSource(tid, draft.source, Object.assign(L.cardOf(Object.assign(t, { id: tid })), { premium: true })).then(function (js) { return { file: 'premium/' + tid + '.js', text: js }; })
        : Promise.resolve({ file: tid + '.js', text: testFileText(tid, draft.source) });
      return fileP.then(function (f) {
        files.unshift({ name: 'tests/' + f.file, bytes: enc.encode(f.text) });
        return fetchManifest().then(function (list) {
          var next = upsert(list, f.file, oldFile !== f.file ? oldFile : null);
          files.push({ name: 'tests/manifest.js', bytes: enc.encode(manifestText(next)) });
          return { files: files, file: f.file, oldFile: oldFile && oldFile !== f.file ? oldFile : null, premium: t.premium };
        });
      });
    }

    function onClick(e) {
      if (e.target.closest('[data-img]')) { root.querySelector('[data-imgfile]').click(); return; }
      if (e.target.closest('[data-save]')) { saveDraft(); return; }
      if (e.target.closest('[data-latex]')) {
        var texVal = '';
        U.modal({
          title: 'Paste LaTeX', wide: true,
          html: '<p class="small muted">Supports <code>\\begin{enumerate}\\item</code> questions, nested choice lists, math, <code>tabular</code>, <code>\\section*{Answer Key}</code>. TikZ figures must be added again as images.</p><textarea class="ed-src" style="min-height:280px" data-tex></textarea>',
          actions: [{ label: 'Cancel', value: null }, { label: 'Convert', kind: 'btn-primary', value: 'go' }],
          onMount: function (box) { box.querySelector('[data-tex]').addEventListener('input', function (ev) { texVal = ev.target.value; }); }
        }).then(function (v) {
          if (v !== 'go' || !texVal.trim()) return;
          var r = latexToText(texVal);
          var fm = /^\s*---[\s\S]*?\n---\s*\n/.exec(draft.source);
          draft.source = (fm ? fm[0] : '') + r.text + '\n';
          root.querySelector('[data-src]').value = draft.source;
          preview(); autosave();
          if (r.warnings.length) U.toast(r.warnings.join(' '), 'warn');
        });
        return;
      }
      if (e.target.closest('[data-export]')) {
        buildFiles().then(function (out) {
          U.download('tunnsat-' + currentId() + '.zip', zip(out.files));
          saveDraft(true);
          U.modal({
            title: 'Exported', html: '<p>Unzip into the site folder (it contains <code>tests/' + U.esc(out.file) + '</code>' + (Object.keys(draft.images).length ? ', images' : '') + ' and the updated <code>tests/manifest.js</code>)' +
              (out.oldFile ? ' and delete <code>tests/' + U.esc(out.oldFile) + '</code>' : '') + ', then redeploy (Netlify: drag the folder onto Deploys).</p>' +
              (out.premium ? '<p>This test was <b>encrypted in your browser</b>. The plaintext never left this page.</p>' : '') +
              '<p class="small muted">After the deploy, hard-refresh (Ctrl/Cmd+Shift+R) to see it.</p>', actions: [{ label: 'OK', kind: 'btn-primary' }]
          });
        }).catch(function (er) { U.toast(er.message, 'warn'); });
        return;
      }
      if (e.target.closest('[data-publish]')) {
        var btn = e.target.closest('[data-publish]');
        buildFiles().then(function (out) {
          return U.confirm('Publish to GitHub?', out.files.length + ' file(s) will be committed one by one (slowly, to stay under GitHub limits).', 'Publish').then(function (ok) {
            if (!ok) return;
            btn.disabled = true;
            return ghPublish(out.files, 'Publish ' + out.file, function (i, n, name) { btn.textContent = 'Publishing ' + i + '/' + n + '…'; })
              .then(function () { saveDraft(true); U.toast('Published. The site updates in about 1–2 minutes — then hard-refresh.', 'ok'); })
              .finally(function () { btn.disabled = false; btn.textContent = 'Publish to GitHub'; });
          });
        }).catch(function (er) { U.toast(er.message, 'warn'); });
      }
    }
  }

  Views.admin.latexToText = latexToText; // used by tests
  Views.admin.zip = zip;
})(window);
