/* THW Taktische Zeichen Quiz – Korrektur-Modul
 * Nutzer koennen Fehler/Korrekturen melden, ohne einen GitHub-Account zu
 * brauchen: Die App erzeugt aus der aktuell angezeigten Frage eine
 * strukturierte Nachricht (lesbarer Kopf + maschinenlesbarer Block zwischen
 * ===THW-KORREKTUR=== ... ===ENDE===). Der Nutzer kopiert sie und schickt sie
 * per THW-Messenger Hermine an den Betreiber, der sie mit
 * tools/apply_correction.py einspielt (Bedeutungs- und Fragetext-Korrekturen
 * automatisch, alles andere als formatierte Zusammenfassung zum manuellen
 * Einbau).
 *
 * Kontext: app.js exponiert window.thwQuizContext() mit der zuletzt
 * gerenderten Frage (nr, Kategorie, Richtung, richtige Antwort). Ohne
 * laufendes Quiz ist nur eine allgemeine Meldung moeglich.
 * Das Modul ist script-agnostisch: es braucht nur den Footer-Button und das
 * Dialog-Markup aus index.html und funktioniert mit jedem Kategorien-Script.
 */
(function () {
  'use strict';

  // Empfaenger-Hinweis im Dialog (Hermine-Kontakt des Betreibers, bei Bedarf anpassen)
  const EMPFAENGER_HERMINE = 'den Betreiber des Quiz';

  const overlay = document.getElementById('correction-overlay');
  if (!overlay) return; // ohne Dialog-Markup kein Korrektur-Modul
  const elClose = document.getElementById('corr-close');
  const elType = document.getElementById('corr-type');
  const elNewLabel = document.getElementById('corr-new-label');
  const elNew = document.getElementById('corr-new');
  const elNewWrap = document.getElementById('corr-new-wrap');
  const elDesc = document.getElementById('corr-desc');
  const elMessage = document.getElementById('corr-message');
  const elCopy = document.getElementById('corr-copy');
  const elHint = document.getElementById('corr-hint');

  // Optional: Bestaetigungstext am Copy-Button nach dem Kopieren
  const COPY_LABEL = 'Nachricht kopieren';

  // --- Kontext der zuletzt gerenderten Frage (von app.js) ---
  function context() {
    return (typeof window.thwQuizContext === 'function') ? window.thwQuizContext() : null;
  }

  // --- Korrekturarten: nur anbieten, was zur aktuellen Frage passt ---
  const TYPES = {
    meaning: {
      label: 'Die richtige Antwort / Bedeutung ist falsch',
      newLabel: 'So sollte die Antwort korrekt heißen:',
      newPlaceholder: 'z. B. korrekter Begriff aus dem Handbuch',
      needsNew: true,
    },
    prompt: {
      label: 'Der Fragetext ist falsch',
      newLabel: 'Korrigierter Fragetext:',
      newPlaceholder: 'vollständiger korrigierter Fragetext',
      needsNew: true,
    },
    manual: {
      label: 'Sonstiges zu dieser Frage (z. B. Zeichen/Bild falsch, Tippfehler in einer Option)',
      newLabel: '',
      newPlaceholder: '',
      needsNew: false,
    },
    general: {
      label: 'Allgemeine Korrektur / Feedback (ohne konkrete Frage)',
      newLabel: '',
      newPlaceholder: '',
      needsNew: false,
    },
  };

  function availableTypes(ctx) {
    const t = [];
    if (ctx && !ctx.example && ctx.signName) t.push('meaning');
    if (ctx && !ctx.example) t.push('prompt', 'manual');
    else t.push('general');
    return t;
  }

  function currentType() {
    return TYPES[elType.value] ? elType.value : 'general';
  }

  // Zeilen des maschinenlesbaren Blocks: alles einzeilig, damit die Nachricht
  // beim Kopieren/Durchschicken nicht zerbricht. Werte ohne Zeilenumbrueche.
  function oneLine(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  function buildMessage() {
    const ctx = context();
    const type = currentType();
    const desc = oneLine(elDesc.value);
    const neu = oneLine(elNew.value);

    const lines = [];
    lines.push('THW-Quiz Korrektur');
    lines.push('');
    if (ctx) {
      lines.push(`Kategorie: ${ctx.catNr} ${ctx.catName}`);
      lines.push(`Frage: ${ctx.nr}`);
      if (ctx.signName) lines.push(`Zeichen: ${ctx.signName}`);
      lines.push(`Richtung: ${ctx.reverse ? 'rueckwaerts' : 'vorwaerts'}`);
      lines.push(`Angezeigter Fragetext: ${oneLine(ctx.prompt)}`);
      if (ctx.answer) lines.push(`Laut App richtige Antwort: ${oneLine(ctx.text)}`);
      lines.push('');
    }
    if (desc) lines.push(`Beschreibung: ${desc}`);
    if (TYPES[type].needsNew && neu) lines.push(`Vorschlag: ${neu}`);
    lines.push('');
    lines.push('-- Ab hier bitte nicht veraendern --');
    lines.push('===THW-KORREKTUR===');
    lines.push('version: 1');
    lines.push(`type: ${type}`);
    if (ctx) {
      lines.push(`cat: ${ctx.catId}`);
      lines.push(`catName: ${oneLine(ctx.catName)}`);
      lines.push(`nr: ${ctx.nr}`);
      if (!ctx.example) lines.push(`dir: ${ctx.reverse ? 'reverse' : 'forward'}`);
      if (ctx.signName) lines.push(`sign: ${ctx.signName}`);
    }
    if (type === 'meaning') {
      // old = angezeigter Begriff (thwQuizContext liefert ihn richtungsunabhaengig)
      lines.push(`old: ${oneLine(ctx.text)}`);
      lines.push(`new: ${neu}`);
    }
    if (type === 'prompt') {
      lines.push(`old: ${oneLine(ctx.prompt)}`);
      lines.push(`new: ${neu}`);
    }
    if (desc) lines.push(`beschreibung: ${desc}`);
    lines.push('===ENDE===');
    return lines.join('\n');
  }

  function refresh() {
    const type = currentType();
    const t = TYPES[type];
    elNewWrap.classList.toggle('hidden', !t.needsNew);
    elNewLabel.textContent = t.newLabel;
    elNew.placeholder = t.newPlaceholder;
    elMessage.value = buildMessage();
    elHint.textContent =
      `Nachricht kopieren und per Hermine an ${EMPFAENGER_HERMINE} schicken. ` +
      'Danke für die Mithilfe!';
  }

  function fillTypes() {
    const ctx = context();
    elType.innerHTML = '';
    availableTypes(ctx).forEach(key => {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = TYPES[key].label;
      elType.appendChild(opt);
    });
  }

  function openDialog() {
    fillTypes();
    elNew.value = '';
    elDesc.value = '';
    elCopy.textContent = COPY_LABEL;
    refresh();
    overlay.classList.remove('hidden');
    elType.focus();
  }

  function closeDialog() {
    overlay.classList.add('hidden');
  }

  function copyMessage() {
    elMessage.select();
    const done = () => { elCopy.textContent = 'Kopiert!'; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(elMessage.value).then(done, () => {
        try { document.execCommand('copy'); done(); } catch { /* Auswahl bleibt markiert */ }
      });
    } else {
      try { document.execCommand('copy'); done(); } catch { /* Auswahl bleibt markiert */ }
    }
  }

  // --- Events --- (alle Buttons mit data-correction: Quiz-Kopfzeile und Footer)
  document.querySelectorAll('[data-correction]').forEach(b => b.addEventListener('click', openDialog));
  elClose.addEventListener('click', closeDialog);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeDialog(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !overlay.classList.contains('hidden')) closeDialog();
  });
  elType.addEventListener('change', refresh);
  elNew.addEventListener('input', refresh);
  elDesc.addEventListener('input', refresh);
  elCopy.addEventListener('click', copyMessage);
})();
