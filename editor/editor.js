/* Fragen-Editor (editor/editor.html)
 * Laedt die Kategoriedateien (../page/chapter/*.js) per Script-Tag und zeigt jede
 * Frage als Formular – mit Live-Vorschau des Zeichenbilds. "Speichern" schreibt
 * die chap<NR>.js im kanonischen Format zurueck:
 *   <Header-Kommentar der Datei> + CATEGORIES_DATA.push(<JSON, 2-Space-Indent>);\n
 * Der Header-Kommentar wird per fetch() erhalten (ueber file:// blockiert ->
 * Standard-Kopf "// Kategorie: <name>"). Speichern nutzt die File-System-Access-
 * API (showSaveFilePicker); ohne sie gibt es den Download-Fallback.
 * Validierung wie in app.js, je Block. Reine Funktionen hängen an
 * globalThis.EDITOR_LIB (fuer den Test).
 *
 * Rechte Spalte ("Sidebar"): Zeichen-Vorschau aus dem Verzeichnislisting von
 * ../page/signs/ (python3 -m http.server; alle Zeichen, Bedeutungen aus den
 * Fragen). Klick-Workflow: Option/Feld im Editor
 * anklicken (wird als Ziel markiert), dann Zeichen in der Sidebar anklicken ->
 * bei Zeichen-Feldern der Dateiname, sonst die bekannte Bedeutung wird ins
 * Ziel-Feld eingesetzt (per input-Event, damit Modell/Vorschau mitziehen);
 * Freitext-Eingabe bleibt daneben voll moeglich.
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

  // Kanonische Datei-Repraesentation: Schluesselreihenfolge wie in den chap-Dateien.
  function serializeCategory(cat) {
    const out = { id: cat.id, nr: cat.nr, name: cat.name };
    out.questions = cat.questions.map(q => {
      const nq = { nr: q.nr };
      if (q.sign) {
        nq.sign = q.sign;
        if (q.height !== undefined && q.height !== null) nq.height = q.height;
      }
      if (q.example) {
        // Beispiel: nur Zeichen + Erklärung, keine Bloecke
        nq.example = true;
        nq.text = q.text;
        return nq;
      }
      // "ohne Rückfrage": kein reverse-Block; "nur Rückfrage": kein
      // forward-Block (mindestens einer der Bloecke ist Pflicht)
      if (q.forward) nq.forward = blockJson(q.forward, !q.sign);
      if (q.reverse) nq.reverse = blockJson(q.reverse, true);
      return nq;
    });
    return JSON.stringify(out, null, 2);
  }

  function validateQuestion(q, i) {
    const label = (q.nr || '').trim() || `Frage ${i + 1}`;
    const errs = [];
    // Beispiel: nur Zeichen + Erklärung, weder forward- noch reverse-Block
    if (q.example) {
      if (!(q.text || '').trim()) errs.push(`${label}: text (Erklärung) fehlt beim Beispiel`);
      if (q.forward) errs.push(`${label}: forward-Block unzulaessig bei Beispiel`);
      if (q.reverse) errs.push(`${label}: Beispiel hat nie eine Rückfrage`);
      return errs;
    }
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
    if (!q.forward && !q.reverse) { errs.push(`${label}: weder forward- noch reverse-Block`); return errs; }
    if (q.forward) {
      check(q.forward, 'forward', !q.sign);
      if (q.sign && q.forward.text !== undefined) errs.push(`${label}: forward.text bei Zeichenfrage unzulaessig (das Zeichen ist die Frage)`);
      if (!q.sign && !(q.forward.text || '').trim()) errs.push(`${label}: forward.text fehlt bei Textfrage`);
    }
    if (q.reverse) {
      check(q.reverse, 'reverse', true);
      if (q.sign) {
        // reverse.text ist abgeleitet aus der richtigen Vorwärtsoption –
        // ausser bei "nur Rückfrage" (kein forward-Block): dort frei.
        if (q.forward && q.reverse.text !== q.forward.options[q.forward.correctIndex]) {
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
    if (/^\d+(\.\d+)?\.?\s/.test((cat.name || '').trim())) errs.push('Kategorie: name beginnt mit einer Kapitelnummer – diese gehört ins Feld "nr"');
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

  // ---------- Zeichen-Sidebar + Klick-Workflow ----------

  // Kapitelnummer ("nr", z. B. "2.1") numerisch vergleichen: "2" < "2.1" < "2.2" < "10".
  // Kategorien ohne nr sortieren ans Ende.
  function compareChapterNr(a, b) {
    const na = a.nr, nb = b.nr;
    if (!na && !nb) return 0;
    if (!na) return 1;
    if (!nb) return -1;
    const sa = na.split('.');
    const sb = nb.split('.');
    for (let i = 0; i < Math.max(sa.length, sb.length); i++) {
      const d = (Number(sa[i]) || 0) - (Number(sb[i]) || 0);
      if (d) return d;
    }
    return 0;
  }

  // Anzeigetitel: Kapitelnummer + Name
  function catTitle(c) {
    return c.nr ? `${c.nr} ${c.name}` : c.name;
  }

  const previewList = document.getElementById('preview-list');
  const previewFilter = document.getElementById('preview-filter');
  const pickStatus = document.getElementById('pick-status');
  const PICK_HINT = 'Feld im Editor anklicken, dann hier ein Zeichen anklicken – der Dateiname (bzw. die Bedeutung) wird eingesetzt. Freitext bleibt möglich.';
  let pickTarget = null; // { input, kind: 'sign'|'text', label }

  function registerPick(input, kind, label) {
    input.addEventListener('focus', () => {
      if (pickTarget && pickTarget.input !== input) pickTarget.input.classList.remove('pick-target');
      pickTarget = { input, kind, label };
      input.classList.add('pick-target');
      pickStatus.textContent = `Ziel: ${label} – jetzt Zeichen anklicken (fügt ${kind === 'sign' ? 'Dateinamen' : 'Bedeutung'} ein).`;
    });
  }

  function clearPickTarget() {
    if (pickTarget) pickTarget.input.classList.remove('pick-target');
    pickTarget = null;
    pickStatus.textContent = PICK_HINT;
  }

  // Bedeutung eines Zeichens = richtige Vorwärtsoption der Frage, die es nutzt;
  // bei "nur Rückfrage" (kein forward-Block) steht die Bedeutung in reverse.text
  function meaningOf(sign) {
    for (const c of cats) {
      for (const q of c.questions) {
        if (q.sign !== sign) continue;
        if (q.forward && Array.isArray(q.forward.options)) {
          const a = q.forward.options[q.forward.correctIndex];
          if (a) return a;
        } else if (q.reverse && q.reverse.text) {
          return q.reverse.text;
        }
      }
    }
    return null;
  }

  function insertFromSign(sign, card) {
    if (!pickTarget || !pickTarget.input.isConnected) { clearPickTarget(); return; }
    const value = pickTarget.kind === 'sign' ? sign : (meaningOf(sign) || sign);
    const inp = pickTarget.input;
    inp.value = value;
    inp.dispatchEvent(new Event('input', { bubbles: true })); // Modell + Vorschau aktualisieren
    inp.focus();
    card.classList.add('just-picked');
    setTimeout(() => card.classList.remove('just-picked'), 400);
  }

  // Zeichenkarte fuer die Sidebar: Bild, Bedeutung (wenn bekannt), Dateiname;
  // Klick fuegt den Wert ins Ziel-Feld ein (siehe insertFromSign).
  function makeSignCard(name) {
    const meaning = meaningOf(name);
    const card = el('div', { class: 'sign-pick-card', title: name });
    card.appendChild(el('img', { alt: name, src: `../page/signs/${name}.png`, loading: 'lazy' }));
    if (meaning) card.appendChild(el('div', { class: 'ans', text: meaning }));
    card.appendChild(el('div', { class: 'file', text: name }));
    card.dataset.q = `${name} ${meaning || ''}`.toLowerCase();
    card.addEventListener('click', () => insertFromSign(name, card));
    return card;
  }

  // Zeichenliste fuer die Sidebar aus dem Verzeichnislisting von
  // ../page/signs/ (python3 -m http.server erzeugt das Listing; ueber
  // file:// ist es nicht verfuegbar). Liefert Dateinamen ohne .png,
  // sortiert – oder null, wenn das Listing nicht ladbar ist.
  async function fetchSignNames() {
    try {
      const r = await fetch('../page/signs/', { cache: 'no-store' });
      if (!r.ok) return null;
      const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
      const names = [...doc.querySelectorAll('a[href]')].map(a => {
        const href = decodeURIComponent(a.getAttribute('href') || '');
        const base = href.slice(href.lastIndexOf('/') + 1);
        return base.endsWith('.png') ? base.slice(0, -'.png'.length) : null;
      }).filter(n => n !== null);
      return [...new Set(names)].sort();
    } catch (e) {
      return null;
    }
  }

  // Sidebar: nach Kategorien gruppiert (Sortierung nach
  // PDF-Seite), darin die in den Fragen genutzten Zeichen; uebrige Zeichen
  // aus dem Verzeichnislisting landen in einer eigenen Gruppe am Ende.
  // signNames = null: nur die in Fragen genutzten Zeichen (Listing fehlgeschlagen).
  function buildPreview(signNames) {
    previewList.innerHTML = '';
    const groups = [];
    const used = new Set();
    cats.slice().sort(compareChapterNr).forEach(c => {
      const names = [];
      const seen = new Set();
      (c.questions || []).forEach(q => {
        if (q.sign && !seen.has(q.sign)) { seen.add(q.sign); names.push(q.sign); }
      });
      if (names.length) {
        groups.push({ name: catTitle(c), names });
        names.forEach(n => used.add(n));
      }
    });
    const rest = (signNames || [...used]).filter(n => !used.has(n));
    if (rest.length) groups.push({ name: 'Nicht in Fragen verwendet', names: rest });
    groups.forEach(g => {
      const sec = el('div', { class: 'preview-group' });
      sec.appendChild(el('h3', {}, g.name + ' ', el('span', { class: 'count', text: `(${g.names.length})` })));
      const grid = el('div', { class: 'preview-cards' });
      g.names.forEach(n => grid.appendChild(makeSignCard(n)));
      sec.appendChild(grid);
      previewList.appendChild(sec);
    });
  }

  previewFilter.addEventListener('input', () => {
    const f = previewFilter.value.trim().toLowerCase();
    let visible = 0;
    previewList.querySelectorAll('.sign-pick-card').forEach(card => {
      const show = !f || (card.dataset.q || '').includes(f);
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    previewList.querySelectorAll('.preview-group').forEach(g => {
      g.classList.toggle('hidden', !g.querySelector('.sign-pick-card:not(.hidden)'));
    });
    let empty = previewList.querySelector('.preview-empty');
    if (!visible && !empty) {
      previewList.appendChild(el('div', { class: 'preview-empty', text: 'Kein Zeichen gefunden.' }));
    } else if (visible && empty) {
      empty.remove();
    }
  });

  // Bei Zeichenfragen ist reverse.text (der angezeigte Begriff) abgeleitet:
  // Bedeutung = richtige Vorwärtsoption. Die reverse-Optionen sind Zeichen-Dateinamen
  // (unabhaengig von den Vorwärts-Optionen); die richtige davon ist das Zeichen der Frage.
  // Bei "nur Rückfrage" (kein forward-Block) gibt es nichts abzuleiten – text bleibt frei.
  function syncSignReverse(q) {
    if (!q.sign || !q.reverse || !q.forward) return;
    q.reverse.text = q.forward.options[q.forward.correctIndex];
  }

  // Default-Bloecke beim Umschalten der Richtungs-Checkboxen; meaning (Bedeutung
  // des Zeichens bzw. Begriff) wird uebernommen, wenn es schon bekannt ist.
  function defaultForward(q, meaning) {
    q.forward = q.sign
      ? { prompt: 'Was bedeutet dieses Zeichen?', options: [meaning || '', '', '', ''], correctIndex: 0 }
      : { prompt: 'Was ist hier richtig?', text: '', options: ['', '', '', ''], correctIndex: 0 };
  }

  function defaultReverse(q, meaning) {
    q.reverse = q.sign
      ? { prompt: 'Welches Zeichen steht für diese Bedeutung?', text: meaning || '', options: [q.sign, '', '', ''], correctIndex: 0 }
      : { prompt: 'Welcher Begriff passt dazu?', text: meaning || '', options: ['', '', '', ''], correctIndex: 0 };
  }

  function refreshCatErrors() {
    catErrEl.innerHTML = '';
    validateCategoryMeta(cat()).forEach(e => catErrEl.appendChild(el('div', { class: 'q-errors', text: e })));
  }

  function renderSelect() {
    sel.innerHTML = '';
    cats.forEach((c, i) => {
      const o = el('option', { value: String(i) });
      o.textContent = catTitle(c);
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
    grid.appendChild(metaField('Nr (Kapitel)', c.nr, v => { c.nr = v; markDirty(); }));
    grid.appendChild(metaField('Name', c.name, v => { c.name = v; markDirty(); refreshCatErrors(); }));
    metaEl.appendChild(grid);
  }

  function renderQuestions() {
    clearPickTarget(); // Ziel-Felder werden mit neu gerendert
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
    // Anzeige des Zeichens: zwischen Frage und Optionen (wie im Quiz).
    // Bei Beispielen steht das Zeichen-Feld immer bereit (auch leer).
    let signImgEl = null;
    if (q.sign || q.example) {
      head.appendChild(el('label', { text: 'Zeichen' }));
      const miss = el('span', { class: 'missing hidden', text: 'Bild fehlt!' });
      signImgEl = el('img', { alt: '' });
      function refreshPreview() {
        signImgEl.src = q.sign ? `../page/signs/${q.sign}.png` : '';
        if (!q.sign) miss.classList.add('hidden');
      }
      signImgEl.addEventListener('error', () => { if (q.sign) miss.classList.remove('hidden'); });
      signImgEl.addEventListener('load', () => miss.classList.add('hidden'));
      const signInp = textInput(q.sign, v => { q.sign = v; markDirty(); refreshPreview(); refreshCatErrors(); }, { class: 'sign-name' });
      registerPick(signInp, 'sign', `${q.nr || 'Frage'} · Zeichen`);
      head.appendChild(signInp);
      head.appendChild(miss);
      refreshPreview();
    }
    // Checkbox "Beispiel": markiert die Frage als nur-anzuzeigendes Beispiel
    // (kein forward-/reverse-Block, nur Zeichen + Erklärung)
    const exCb = el('input', { type: 'checkbox' });
    exCb.checked = !!q.example;
    exCb.addEventListener('change', () => {
      if (exCb.checked) {
        delete q.forward;
        delete q.reverse;
        q.example = true;
        if (q.text === undefined) q.text = '';
      } else {
        delete q.example;
        delete q.text; // war die Beispiel-Erklärung, nicht der Fragetext
        q.forward = q.sign
          ? { prompt: 'Was bedeutet dieses Zeichen?', options: ['', '', '', ''], correctIndex: 0 }
          : { prompt: 'Was ist hier richtig?', text: '', options: ['', '', '', ''], correctIndex: 0 };
      }
      markDirty();
      card.replaceWith(questionCard(q, qi));
    });
    head.appendChild(el('label', {}, exCb, ' Beispiel'));
    // Richtungs-Checkboxen: "ohne Rückfrage" = nur vorwärts (kein reverse-Block),
    // "nur Rückfrage" = nur rückwärts (kein forward-Block – Fragetext mit
    // Zeichen-Optionen). Mindestens einer der beiden Blöcke bleibt immer erhalten.
    // (bei Beispielen bedeutungslos – Beispiele haben nie Blöcke)
    if (!q.example) {
      const revCb = el('input', { type: 'checkbox' });
      revCb.checked = !q.reverse;
      revCb.addEventListener('change', () => {
        if (revCb.checked) {
          const meaning = (q.sign && q.reverse && q.reverse.text) ? q.reverse.text : '';
          delete q.reverse;
          if (!q.forward) defaultForward(q, meaning); // war "nur Rückfrage": Vorwärtsblock fehlt jetzt
        } else if (!q.reverse) {
          const meaning = (q.sign && q.forward) ? q.forward.options[q.forward.correctIndex] : '';
          defaultReverse(q, meaning);
          syncSignReverse(q);
        }
        markDirty();
        card.replaceWith(questionCard(q, qi));
      });
      head.appendChild(el('label', {}, revCb, ' ohne Rückfrage'));
      const fwdCb = el('input', { type: 'checkbox' });
      fwdCb.checked = !q.forward && !!q.reverse;
      fwdCb.addEventListener('change', () => {
        if (fwdCb.checked) {
          // Bedeutung uebernehmen (nur Zeichenfragen haben eine ableitbare
          // Bedeutung; der Fragetext einer Textfrage ist kein Begriff)
          const meaning = (q.sign && q.forward)
            ? q.forward.options[q.forward.correctIndex]
            : ((q.reverse && q.reverse.text) || '');
          delete q.forward;
          if (!q.reverse) defaultReverse(q, meaning); // war "ohne Rückfrage": Rückblock fehlt jetzt
        } else if (!q.forward) {
          const meaning = (q.sign && q.reverse && q.reverse.text) ? q.reverse.text : '';
          defaultForward(q, meaning); // Bedeutung als erste Vorwärtsoption übernehmen
          syncSignReverse(q);
        }
        markDirty();
        card.replaceWith(questionCard(q, qi));
      });
      head.appendChild(el('label', {}, fwdCb, ' nur Rückfrage'));
    }
    head.appendChild(el('button', { class: 'btn btn-secondary btn-mini', text: '↑', onclick: () => moveQuestion(qi, -1) }));
    head.appendChild(el('button', { class: 'btn btn-secondary btn-mini', text: '↓', onclick: () => moveQuestion(qi, 1) }));
    head.appendChild(el('button', { class: 'btn btn-secondary btn-mini', text: 'Löschen', onclick: () => { cat().questions.splice(qi, 1); markDirty(); renderQuestions(); } }));
    card.appendChild(head);

    // Vorwärts- und Rückwärts-Block nebeneinander (2 Spalten);
    // ohne reverse-Block bleibt die zweite Spalte leer.
    // Beispiel: ein Feldset mit Zeichen-Vorschau und einem Textfeld
    // (Erklärung), ohne Optionen und ohne Radiobuttons.
    const signDisplay = signImgEl ? el('div', { class: 'sign-question-display' }, signImgEl) : null;
    const blocks = el('div', { class: 'q-blocks' });
    if (q.example) {
      const fs = el('fieldset');
      fs.appendChild(el('legend', { text: 'Beispiel' }));
      if (signDisplay) fs.appendChild(signDisplay);
      fs.appendChild(el('label', { text: 'Erklärung (text) – was ist das? (wird im Quiz angezeigt)' }));
      fs.appendChild(el('div', { class: 'begriff-display' }, textInput(q.text, v => { q.text = v; markDirty(); refreshErrs(); })));
      blocks.appendChild(fs);
    } else {
      if (q.forward) blocks.appendChild(blockFieldset(q, qi, 'forward', hooks, signDisplay));
      if (q.reverse) blocks.appendChild(blockFieldset(q, qi, 'reverse', hooks, q.forward ? null : signDisplay));
    }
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
    // vorwärts das Zeichen, rückwärts der angezeigte Begriff; bei "nur
    // Rückfrage" (kein forward-Block) zeigt der Rückblock das Zeichen an
    if (signDisplay && (which === 'forward' || !q.forward)) fs.appendChild(signDisplay);
    if (which === 'forward' && !q.sign) {
      fs.appendChild(el('label', { text: 'Fragetext (text)' }));
      fs.appendChild(el('div', { class: 'begriff-display' }, textInput(b.text, v => { b.text = v; markDirty(); refreshErrs(); })));
    }
    if (which === 'reverse' && !q.sign) {
      fs.appendChild(el('label', { text: 'Angezeigter Begriff (text)' }));
      fs.appendChild(el('div', { class: 'begriff-display' }, textInput(b.text, v => { b.text = v; markDirty(); refreshErrs(); })));
    }
    if (which === 'reverse' && q.sign) {
      if (q.forward) {
        syncSignReverse(q);
        const span = el('span', { class: 'begriff-text' });
        fs.appendChild(el('div', { class: 'begriff-display' }, span));
        setDerived(span);
      } else {
        // "nur Rückfrage": keine Vorwärtsoption, aus der sich der Begriff
        // ableiten liesse – reverse.text ist frei editierbar
        fs.appendChild(el('label', { text: 'Angezeigter Begriff (text)' }));
        fs.appendChild(el('div', { class: 'begriff-display' }, textInput(b.text, v => { b.text = v; markDirty(); refreshErrs(); })));
      }
    }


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
        });
        registerPick(inp, 'sign', `${q.nr || 'Frage'} · Rückrichtung · Option ${oi + 1}`);
        row.appendChild(inp);
        function refreshPreview() {
          const s = inp.value.trim();
          if (s) {
            optImg.src = `../page/signs/${s}.png`;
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
        const inp = textInput(o, v => {
          b.options[oi] = v;
          if (q.sign) syncSignReverse(q);
          markDirty(); refreshErrs(); refreshDerived();
        });
        registerPick(inp, 'text', `${q.nr || 'Frage'} · ${which === 'forward' ? 'Vorwärts' : 'Rückrichtung'} · Option ${oi + 1}`);
        row.appendChild(inp);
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
    const prefix = c.nr || c.id;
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
      const r = await fetch(`../page/chapter/${id}.js`);
      const t = await r.text();
      const i = t.indexOf('CATEGORIES_DATA.push(');
      headers[id] = i >= 0 ? t.slice(0, i) : '';
    } catch (e) {
      headers[id] = null; // file:// blockiert fetch
      fsHint.textContent += (fsHint.textContent ? ' ' : '') + 'Hinweis: Der Datei-Kommentarkopf konnte nicht geladen werden (file://) – beim Speichern wird ein Standard-Kopf erzeugt. Empfohlen: python3 -m http.server im Repo-Root (Editor: /editor/editor.html).';
    }
    return headers[id];
  }

  function fileContent(header, c) {
    const head = header !== null ? header : `// Kategorie: ${catTitle(c)}\n`;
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

  fetchSignNames().then(names => {
    buildPreview(names);
    if (!names) {
      previewList.appendChild(el('div', { class: 'preview-empty',
        text: 'Zeichenliste nicht ladbar – das Verzeichnislisting von ../page/signs/ fehlt (Editor ueber python3 -m http.server oeffnen, nicht per file://).' }));
    }
  });
  clearPickTarget();

  if (typeof showSaveFilePicker !== 'function') {
    // Firefox u. a.: ohne File-System-Access-API ist kein direktes Speichern
    // moeglich (der Download-Fallback entfiel mit dem Download-Button)
    document.getElementById('btn-save').style.display = 'none';
    fsHint.textContent = 'Dieser Browser unterstuetzt direktes Speichern (File-System-Access-API) nicht – bitte Chrome oder Edge verwenden.';
  }

  renderSelect();

  // Kategorie aus Query-Parameter wiederherstellen (?cat=<id>, z. B. editor.html?cat=chap2-1;
  // auch numerischer Index moeglich). Nach Reload landet man so in der letzten Kategorie.
  if (typeof location !== 'undefined' && location.search) {
    const p = new URLSearchParams(location.search).get('cat');
    if (p !== null && p !== '') {
      const byId = cats.findIndex(c => c.id === p);
      const byIdx = /^\d+$/.test(p) ? Number(p) : -1;
      if (byId >= 0) cur = byId;
      else if (byIdx >= 0 && byIdx < cats.length) cur = byIdx;
      sel.value = String(cur);
    }
  }

  renderMeta();
  renderQuestions();

  sel.addEventListener('change', () => {
    if (dirty && !confirm('Ungespeicherte Änderungen an dieser Kategorie – trotzdem wechseln?')) {
      sel.value = String(cur);
      return;
    }
    cur = Number(sel.value);
    // URL aktuell halten, damit ein Reload in derselben Kategorie landet
    if (typeof history !== 'undefined' && history.replaceState) {
      try { history.replaceState(null, '', '?cat=' + cats[cur].id); } catch (e) { /* file://-Protokoll o. a.. */ }
    }
    markClean();
    renderMeta();
    renderQuestions();
  });
  document.getElementById('btn-save').addEventListener('click', () => save(false));
  document.getElementById('btn-add-sign').addEventListener('click', () => addQuestion('sign'));
  document.getElementById('btn-add-text').addEventListener('click', () => addQuestion('text'));

  window.addEventListener('beforeunload', e => {
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });
})();
