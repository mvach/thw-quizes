/* Fragen-Editor (page/editor.html)
 * Laedt die Kategoriedateien (kategorien/*.js) per Script-Tag und zeigt jede
 * Frage als Formular – mit Live-Vorschau des Zeichenbilds. "Speichern" schreibt
 * die kap<NR>.js im kanonischen Format zurueck:
 *   <Header-Kommentar der Datei> + CATEGORIES_DATA.push(<JSON, 2-Space-Indent>);\n
 * Der Header-Kommentar wird per fetch() erhalten (ueber file:// blockiert ->
 * Standard-Kopf "// Kategorie: <name>"). Speichern nutzt die File-System-Access-
 * API (showSaveFilePicker); ohne sie gibt es den Download-Fallback.
 * Validierung wie in app.js, je Block. Reine Funktionen hängen an
 * globalThis.EDITOR_LIB (fuer den Test).
 */
(function () {
  'use strict';

  // ---------- Reine Funktionen (Serialisierung/Validierung) ----------

  function blockJson(b, withText) {
    const o = { prompt: b.prompt };
    if (withText && b.text !== undefined) o.text = b.text;
    o.options = b.options.slice();
    o.correctIndex = b.correctIndex;
    return o;
  }

  // Kanonische Datei-Repraesentation: Schluesselreihenfolge wie in den kap-Dateien.
  function serializeCategory(cat) {
    const out = { id: cat.id, name: cat.name, icon: cat.icon, page: cat.page };
    if (cat.modes) out.modes = { forward: cat.modes.forward, reverse: cat.modes.reverse };
    out.questions = cat.questions.map(q => {
      const nq = { nr: q.nr };
      if (q.sign) {
        nq.sign = q.sign;
        if (q.height !== undefined && q.height !== null) nq.height = q.height;
      }
      nq.forward = blockJson(q.forward, !q.sign);
      if (q.reverse) nq.reverse = blockJson(q.reverse, true);
      return nq;
    });
    return JSON.stringify(out, null, 2);
  }

  function validateQuestion(q, i) {
    const label = (q.nr || '').trim() || `Frage ${i + 1}`;
    const errs = [];
    const check = (b, name, needText) => {
      if (!(b.prompt || '').trim()) errs.push(`${label}: ${name}.prompt fehlt`);
      if (needText && !(b.text || '').trim()) errs.push(`${label}: ${name}.text fehlt`);
      const opts = b.options || [];
      if (opts.length !== 4 || opts.some(o => !(o || '').trim())) {
        errs.push(`${label}: ${name}.options braucht genau 4 nicht-leere Werte`);
      }
      if (!(Number.isInteger(b.correctIndex) && b.correctIndex >= 0 && b.correctIndex < opts.length)) {
        errs.push(`${label}: ${name}.correctIndex ungueltig`);
      }
    };
    if (!q.forward) { errs.push(`${label}: kein forward-Block`); return errs; }
    check(q.forward, 'forward', !q.sign);
    if (q.sign && q.forward.text !== undefined) errs.push(`${label}: forward.text bei Zeichenfrage unzulaessig (das Zeichen ist die Frage)`);
    if (!q.sign && !(q.forward.text || '').trim()) errs.push(`${label}: forward.text fehlt bei Textfrage`);
    if (q.reverse) {
      check(q.reverse, 'reverse', true);
      if (q.sign) {
        if (q.reverse.text !== q.forward.options[q.forward.correctIndex]) {
          errs.push(`${label}: reverse.text muss der richtigen Vorwärtsoption entsprechen`);
        }
        if (q.reverse.options[q.reverse.correctIndex] !== q.sign) {
          errs.push(`${label}: richtige reverse-Option muss das Zeichen der Frage sein`);
        }
      }
    }
    return errs;
  }

  function validateCategoryMeta(cat) {
    const errs = [];
    if (!(cat.name || '').trim()) errs.push('Kategorie: name fehlt');
    const needsModes = (cat.questions || []).some(q => q.sign || q.reverse);
    if (needsModes) {
      const m = cat.modes || {};
      if (!(m.forward || '').trim() || !(m.reverse || '').trim()) {
        errs.push('Kategorie: modes.forward/modes.reverse fehlen (Pflicht bei Zeichen-/reverse-Fragen)');
      }
    }
    const seen = new Set();
    (cat.questions || []).forEach(q => {
      const key = (q.nr || '').trim();
      if (!key) return;
      if (seen.has(key)) errs.push(`${key}: doppelte nr`);
      seen.add(key);
    });
    return errs;
  }

  function validateCategory(cat) {
    return [...validateCategoryMeta(cat), ...(cat.questions || []).flatMap((q, i) => validateQuestion(q, i))];
  }

  globalThis.EDITOR_LIB = { serializeCategory, validateCategory, validateCategoryMeta, validateQuestion };

  if (typeof document === 'undefined') return; // Nur-Bibliothek (Test)

  // ---------- DOM ----------
  const DATA = (typeof CATEGORIES_DATA !== 'undefined') ? CATEGORIES_DATA : [];
  const cats = DATA.map(c => JSON.parse(JSON.stringify(c))); // Arbeitskopie; app.js laedt die Dateien unveraendert
  let cur = 0;
  let dirty = false;
  const headers = {}; // cat.id -> Header-Kommentar (null = nicht ladbar, file://)
  const handles = {}; // cat.id -> FileSystemFileHandle (nach erstem Speichern)

  const sel = document.getElementById('cat-select');
  const dirtyEl = document.getElementById('dirty');
  const metaEl = document.getElementById('cat-meta');
  const listEl = document.getElementById('questions');
  const catErrEl = document.getElementById('cat-errors');
  const fsHint = document.getElementById('fs-hint');

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'checked') n.checked = v;
        else if (k === 'disabled') n.disabled = v;
        else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v);
      }
    }
    kids.forEach(k => n.appendChild(typeof k === 'string' ? document.createTextNode(k) : k));
    return n;
  }

  function textInput(value, oninput, attrs) {
    const i = el('input', Object.assign({ type: 'text' }, attrs || {}));
    i.value = value === undefined || value === null ? '' : value;
    i.addEventListener('input', () => oninput(i.value));
    return i;
  }

  function cat() { return cats[cur]; }
  function markDirty() { dirty = true; dirtyEl.classList.remove('hidden'); }
  function markClean() { dirty = false; dirtyEl.classList.add('hidden'); }

  // Bei Zeichenfragen ist reverse.text (der angezeigte Begriff) abgeleitet:
  // Bedeutung = richtige Vorwärtsoption. Die reverse-Optionen sind Zeichen-Dateinamen
  // (unabhaengig von den Vorwärts-Optionen); die richtige davon ist das Zeichen der Frage.
  function syncSignReverse(q) {
    if (!q.sign || !q.reverse) return;
    q.reverse.text = q.forward.options[q.forward.correctIndex];
  }

  function refreshCatErrors() {
    catErrEl.innerHTML = '';
    validateCategoryMeta(cat()).forEach(e => catErrEl.appendChild(el('div', { class: 'q-errors', text: e })));
  }

  function renderSelect() {
    sel.innerHTML = '';
    cats.forEach((c, i) => {
      const o = el('option', { value: String(i) });
      o.textContent = c.name;
      sel.appendChild(o);
    });
  }

  function renderMeta() {
    const c = cat();
    metaEl.innerHTML = '';
    const grid = el('div', { class: 'cat-meta' });
    const metaField = (label, value, oninput) => {
      const box = el('div');
      box.appendChild(el('label', { text: label }));
      box.appendChild(textInput(value, oninput));
      return box;
    };
    grid.appendChild(metaField('Name', c.name, v => { c.name = v; markDirty(); refreshCatErrors(); }));
    grid.appendChild(metaField('Icon', c.icon, v => { c.icon = v; markDirty(); }));
    grid.appendChild(metaField('PDF-Seite', c.page, v => { c.page = v === '' ? undefined : Number(v); markDirty(); }));
    grid.appendChild(metaField('Modus vorwärts (modes.forward)', (c.modes || {}).forward, v => { (c.modes = c.modes || { forward: '', reverse: '' }).forward = v; markDirty(); refreshCatErrors(); }));
    grid.appendChild(metaField('Modus rückwärts (modes.reverse)', (c.modes || {}).reverse, v => { (c.modes = c.modes || { forward: '', reverse: '' }).reverse = v; markDirty(); refreshCatErrors(); }));
    metaEl.appendChild(grid);
  }

  function renderQuestions() {
    listEl.innerHTML = '';
    cat().questions.forEach((q, qi) => listEl.appendChild(questionCard(q, qi)));
    refreshCatErrors();
  }

  function questionCard(q, qi) {
    const card = el('div', { class: 'q-card' });
    const errs = el('div', { class: 'q-errors' });
    let derivedEl = null; // Anzeige des abgeleiteten reverse.text (Zeichenfragen)

    function refreshErrs() {
      errs.innerHTML = '';
      validateQuestion(q, cat().questions.indexOf(q)).forEach(e => errs.appendChild(el('div', { text: e })));
    }
    function refreshDerived() {
      if (derivedEl) derivedEl.textContent = (q.reverse && q.reverse.text) ? q.reverse.text : '(leer)';
    }
    const setDerived = p => { derivedEl = p; };
    const hooks = { refreshErrs, refreshDerived, setDerived };

    // Kopf: Nr, Zeichen (+Vorschau), Rückrichtungs-Umschalter, Buttons
    const head = el('div', { class: 'q-head' });
    head.appendChild(el('label', { text: 'Nr' }));
    head.appendChild(textInput(q.nr, v => { q.nr = v; markDirty(); refreshErrs(); refreshCatErrors(); }, { class: 'nr' }));
    // Anzeige des Zeichens der Vorwärtsfrage: zwischen Frage und Optionen (wie im Quiz)
    let signImgEl = null;
    if (q.sign) {
      head.appendChild(el('label', { text: 'Zeichen (signs/<name>.png)' }));
      const miss = el('span', { class: 'missing hidden', text: 'Bild fehlt!' });
      signImgEl = el('img', { alt: '' });
      function refreshPreview() {
        signImgEl.src = q.sign ? `signs/${q.sign}.png` : '';
        if (!q.sign) miss.classList.add('hidden');
      }
      signImgEl.addEventListener('error', () => { if (q.sign) miss.classList.remove('hidden'); });
      signImgEl.addEventListener('load', () => miss.classList.add('hidden'));
      head.appendChild(textInput(q.sign, v => { q.sign = v; markDirty(); refreshPreview(); refreshCatErrors(); }, { class: 'sign-name', list: 'sign-list' }));
      head.appendChild(el('label', { text: 'Höhe' }));
      head.appendChild(textInput(q.height, v => { q.height = v === '' ? undefined : Number(v); markDirty(); }, { class: 'height' }));
      head.appendChild(miss);
      refreshPreview();
    }
    const revCb = el('input', { type: 'checkbox' });
    revCb.checked = !!q.reverse;
    revCb.addEventListener('change', () => {
      if (revCb.checked) {
        q.reverse = q.sign
          ? { prompt: 'Welches Zeichen steht für diese Bedeutung?', text: '', options: [q.sign, '', '', ''], correctIndex: 0 }
          : { prompt: 'Welcher Begriff passt dazu?', text: '', options: ['', '', '', ''], correctIndex: 0 };
        syncSignReverse(q);
      } else {
        delete q.reverse;
      }
      markDirty();
      card.replaceWith(questionCard(q, qi));
    });
    head.appendChild(el('label', {}, revCb, ' Rückrichtung'));
    head.appendChild(el('button', { class: 'btn btn-secondary btn-mini', text: '↑', onclick: () => moveQuestion(qi, -1) }));
    head.appendChild(el('button', { class: 'btn btn-secondary btn-mini', text: '↓', onclick: () => moveQuestion(qi, 1) }));
    head.appendChild(el('button', { class: 'btn btn-secondary btn-mini', text: 'Löschen', onclick: () => { cat().questions.splice(qi, 1); markDirty(); renderQuestions(); } }));
    card.appendChild(head);

    // Vorwärts- und Rückwärts-Block nebeneinander (2 Spalten);
    // ohne reverse-Block bleibt die zweite Spalte leer
    const signDisplay = signImgEl ? el('div', { class: 'sign-question-display' }, signImgEl) : null;
    const blocks = el('div', { class: 'q-blocks' });
    blocks.appendChild(blockFieldset(q, qi, 'forward', hooks, signDisplay));
    if (q.reverse) blocks.appendChild(blockFieldset(q, qi, 'reverse', hooks, null));
    card.appendChild(blocks);
    card.appendChild(errs);
    refreshErrs();
    refreshDerived();
    return card;
  }

  function blockFieldset(q, qi, which, hooks, signDisplay) {
    const { refreshErrs, refreshDerived, setDerived } = hooks;
    const b = q[which];
    const fs = el('fieldset');
    fs.appendChild(el('legend', { text: which === 'forward' ? 'Vorwärts' : 'Rückrichtung' }));
    fs.appendChild(el('label', { text: 'Fragentitel (prompt)' }));
    fs.appendChild(textInput(b.prompt, v => { b.prompt = v; markDirty(); refreshErrs(); }));
    // Frage-Anzeige zwischen Titel und Optionen (wie im Quiz):
    // vorwärts das Zeichen, rückwärts der angezeigte Begriff
    if (which === 'forward' && signDisplay) fs.appendChild(signDisplay);
    if (which === 'forward' && !q.sign) {
      fs.appendChild(el('label', { text: 'Fragetext (text)' }));
      fs.appendChild(textInput(b.text, v => { b.text = v; markDirty(); refreshErrs(); }));
    }
    if (which === 'reverse' && !q.sign) {
      fs.appendChild(el('label', { text: 'Angezeigter Begriff (text)' }));
      fs.appendChild(el('div', { class: 'begriff-display' }, textInput(b.text, v => { b.text = v; markDirty(); refreshErrs(); })));
    }
    if (which === 'reverse' && q.sign) {
      syncSignReverse(q);
      const span = el('span', { class: 'begriff-text' });
      fs.appendChild(el('div', { class: 'begriff-display' }, span));
      setDerived(span);
    }
    fs.appendChild(el('label', { text: 'Optionen (Radio = richtige Antwort)' }));

    if (q.sign && which === 'reverse') {
      // Zeichenfrage, Rueckrichtung (Bedeutung -> Zeichen): Optionen sind
      // Zeichen-Dateinamen (ohne .png), Bild-Vorschau direkt aus signs/.
      // Keine Bedeutungsableitung: gespeichert wird der Dateiname.
      b.options.forEach((o, oi) => {
        const row = el('div', { class: 'opt-row' });
        const radio = el('input', { type: 'radio', name: `ci-${qi}-${which}` });
        radio.checked = b.correctIndex === oi;
        const optImg = el('img', { alt: '' });
        const optNone = el('span', { class: 'opt-noimg hidden', text: '–' });
        row.appendChild(radio);
        row.appendChild(el('div', { class: 'opt-sign-box' }, optImg, optNone));
        const inp = textInput(o, v => {
          b.options[oi] = v;
          markDirty(); refreshErrs(); refreshPreview();
        }, { list: 'sign-list' });
        row.appendChild(inp);
        function refreshPreview() {
          const s = inp.value.trim();
          if (s) {
            optImg.src = `signs/${s}.png`;
            optImg.classList.remove('hidden');
            optNone.classList.add('hidden');
          } else {
            optImg.src = '';
            optImg.classList.add('hidden');
            optNone.classList.remove('hidden');
          }
        }
        refreshPreview();
        radio.addEventListener('change', () => {
          b.correctIndex = oi;
          markDirty(); refreshErrs();
        });
        fs.appendChild(row);
      });
    } else {
      // Vorwärtsrichtung (Zeichen -> Bedeutung) und Textfragen: Optionen als reiner Text.
      // Unsichtbarer Platzhalter in Zeichenbild-Groesse, damit die Optionszeilen
      // vertikal gleich stehen wie die mit Mini-Bild in der Rückrichtung.
      b.options.forEach((o, oi) => {
        const row = el('div', { class: 'opt-row' });
        const radio = el('input', { type: 'radio', name: `ci-${qi}-${which}` });
        radio.checked = b.correctIndex === oi;
        row.appendChild(radio);
        row.appendChild(el('div', { class: 'opt-sign-box opt-spacer' }));
        row.appendChild(textInput(o, v => {
          b.options[oi] = v;
          if (q.sign) syncSignReverse(q);
          markDirty(); refreshErrs(); refreshDerived();
        }));
        radio.addEventListener('change', () => {
          b.correctIndex = oi;
          if (q.sign) syncSignReverse(q);
          markDirty(); refreshErrs(); refreshDerived();
        });
        fs.appendChild(row);
      });
    }
    return fs;
  }

  function moveQuestion(qi, d) {
    const qs = cat().questions;
    const j = qi + d;
    if (j < 0 || j >= qs.length) return;
    [qs[qi], qs[j]] = [qs[j], qs[qi]];
    markDirty();
    renderQuestions();
  }

  function nextNr(c) {
    const prefix = (/^(\d+(?:\.\d+)?)/.exec(c.name || '') || [null, c.id])[1];
    let max = 0;
    c.questions.forEach(q => {
      const m = /-(\d+)$/.exec(q.nr || '');
      if (m) max = Math.max(max, Number(m[1]));
    });
    return `${prefix}-${max + 1}`;
  }

  function addQuestion(kind) {
    const c = cat();
    const nr = nextNr(c);
    if (kind === 'sign') {
      c.questions.push({
        nr,
        sign: '',
        forward: { prompt: 'Was bedeutet dieses Zeichen?', options: ['', '', '', ''], correctIndex: 0 },
        reverse: { prompt: 'Welches Zeichen steht für diese Bedeutung?', text: '', options: ['', '', '', ''], correctIndex: 0 },
      });
    } else {
      c.questions.push({
        nr,
        forward: { prompt: 'Was ist hier richtig?', text: '', options: ['', '', '', ''], correctIndex: 0 },
      });
    }
    markDirty();
    renderQuestions();
  }

  // ---------- Speichern ----------

  async function fetchHeader(id) {
    if (id in headers) return headers[id];
    try {
      const r = await fetch(`kategorien/${id}.js`);
      const t = await r.text();
      const i = t.indexOf('CATEGORIES_DATA.push(');
      headers[id] = i >= 0 ? t.slice(0, i) : '';
    } catch (e) {
      headers[id] = null; // file:// blockiert fetch
      fsHint.textContent += (fsHint.textContent ? ' ' : '') + 'Hinweis: Der Datei-Kommentarkopf konnte nicht geladen werden (file://) – beim Speichern wird ein Standard-Kopf erzeugt. Empfohlen: python3 -m http.server im page/-Verzeichnis.';
    }
    return headers[id];
  }

  function fileContent(header, c) {
    const head = header !== null ? header : `// Kategorie: ${c.name}\n`;
    return head + 'CATEGORIES_DATA.push(' + serializeCategory(c) + ');\n';
  }

  function download(content, name) {
    const a = el('a', { href: URL.createObjectURL(new Blob([content], { type: 'text/javascript' })), download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function save(downloadOnly) {
    const c = cat();
    const errs = validateCategory(c);
    if (errs.length && !confirm(`Es gibt ${errs.length} Validierungsfehler (rot markiert). Trotzdem speichern?`)) return;
    const header = await fetchHeader(c.id);
    const content = fileContent(header, c);
    if (!downloadOnly && typeof showSaveFilePicker === 'function') {
      try {
        let h = handles[c.id];
        if (!h) {
          h = await showSaveFilePicker({
            suggestedName: `${c.id}.js`,
            types: [{ description: 'JavaScript', accept: { 'text/javascript': ['.js'] } }],
          });
          handles[c.id] = h;
        }
        const w = await h.createWritable();
        await w.write(content);
        await w.close();
        markClean();
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return; // Dialog abgebrochen
        // sonst: Download-Fallback
      }
    }
    download(content, `${c.id}.js`);
    markClean();
  }

  // ---------- Init ----------

  // Dataliste aller bekannten Zeichen (aus den geladenen Fragen)
  const dl = el('datalist', { id: 'sign-list' });
  const names = new Set();
  cats.forEach(c => c.questions.forEach(q => { if (q.sign) names.add(q.sign); }));
  names.forEach(n => dl.appendChild(el('option', { value: n })));
  document.body.appendChild(dl);

  if (typeof showSaveFilePicker !== 'function') {
    fsHint.textContent = 'Dieser Browser unterstuetzt direktes Speichern (File-System-Access-API) nicht – „Download" erzeugt die Datei; danach nach page/kategorien/ verschieben bzw. ersetzen.';
  }

  renderSelect();
  renderMeta();
  renderQuestions();

  sel.addEventListener('change', () => {
    if (dirty && !confirm('Ungespeicherte Änderungen an dieser Kategorie – trotzdem wechseln?')) {
      sel.value = String(cur);
      return;
    }
    cur = Number(sel.value);
    markClean();
    renderMeta();
    renderQuestions();
  });
  document.getElementById('btn-save').addEventListener('click', () => save(false));
  document.getElementById('btn-download').addEventListener('click', () => save(true));
  document.getElementById('btn-add-sign').addEventListener('click', () => addQuestion('sign'));
  document.getElementById('btn-add-text').addEventListener('click', () => addQuestion('text'));

  window.addEventListener('beforeunload', e => {
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });
})();
