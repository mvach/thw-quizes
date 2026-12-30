/* THW Taktische Zeichen Quiz – Korrektur-Modul
 * Nutzer koennen Fehler/Korrekturen melden, ohne einen GitHub-Account zu
 * brauchen: Die App erzeugt aus der aktuell angezeigten Frage eine
 * strukturierte Nachricht (lesbarer Kopf + maschinenlesbarer Block zwischen
 * ===KORREKTUR-NICHT-VERÄNDERN=== ... ---KORREKTUR-NICHT-VERÄNDERN---). Der Nutzer kopiert sie und schickt sie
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
  const EMPFAENGER_HERMINE = 'Matthias Vach';
  // Anrede im Nachrichten-Kopf der erzeugten Korrektur
  const ANREDE = 'Matthias';

  const overlay = document.getElementById('correction-overlay');
  if (!overlay) return; // ohne Dialog-Markup kein Korrektur-Modul
  const elClose = document.getElementById('corr-close');
  const elType = document.getElementById('corr-type');
  const elNewLabel = document.getElementById('corr-new-label');
  const elNew = document.getElementById('corr-new');
  const elNewWrap = document.getElementById('corr-new-wrap');
  const elWhich = document.getElementById('corr-which');
  const elWhichWrap = document.getElementById('corr-which-wrap');
  const elDesc = document.getElementById('corr-desc');
  const elDescLabel = document.getElementById('corr-desc-label');
  const elMessage = document.getElementById('corr-message');
  const elCopy = document.getElementById('corr-copy');
  const elIntro = document.getElementById('corr-intro');

  // Optional: Bestaetigungstext am Copy-Button nach dem Kopieren
  const COPY_LABEL = 'Nachricht kopieren';

  // --- Kontext der zuletzt gerenderten Frage (von app.js) ---
  // Der Footer-Link (data-correction="general") oeffnet den Dialog bewusst
  // OHNE Fragenkontext (allgemeine Meldung); der Link in der Fragekarte
  // liefert den Kontext der zuletzt gerenderten Frage.
  let forceGeneral = false;

  function context() {
    if (forceGeneral) return null;
    return (typeof window.thwQuizContext === 'function') ? window.thwQuizContext() : null;
  }

  // --- Korrekturarten: nur anbieten, was zur aktuellen Frage passt ---
  const TYPES = {
    meaning: {
      label: 'Die richtige Antwort ist falsch',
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
    option: {
      label: 'Tippfehler in einer Antwortoption',
      newLabel: 'Korrigierter Text dieser Option:',
      newPlaceholder: 'vollständiger korrigierter Optionstext',
      needsNew: true,
    },
    'example-text': {
      label: 'Erklärung korrigieren',
      newLabel: 'Korrigierte Erklärung:',
      newPlaceholder: 'vollständige korrigierte Erklärung',
      needsNew: true,
    },
    manual: {
      label: 'Sonstiges',
      newLabel: '',
      newPlaceholder: '',
      needsNew: false,
    },
    general: {
      label: 'Allgemeine Korrektur',
      newLabel: '',
      newPlaceholder: '',
      needsNew: false,
    },
  };

  function availableTypes(ctx) {
    if (!ctx) return ['general'];
    if (ctx.example) return ['example-text', 'manual'];
    const t = [];
    // Bedeutung nur bei Zeichenfragen (der Begriff ist die richtige Antwort)
    if (ctx.signName) t.push('meaning');
    t.push('prompt');
    // Options-Korrektur nur bei Text-Optionen: bei Zeichen-rueckwaerts sind
    // die Optionen Zeichen-Dateinamen (nicht Text - Autoren-Sache)
    if (ctx.options && !(ctx.reverse && ctx.signName)) t.push('option');
    t.push('manual');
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
    // Kopf: kurze Begruesung statt Meta-Liste – der maschinenlesbare Block
    // unten enthaelt alle Kontext-Informationen (cat, nr, sign, old, new)
    lines.push(`Hallo ${ANREDE},`);
    lines.push('hier eine Quiz-Korrektur für dich.');
    lines.push('');
    lines.push('===KORREKTUR-NICHT-VERÄNDERN===');
    lines.push('version: 1');
    lines.push(`type: ${type}`);
    if (ctx) {
      lines.push(`cat: ${ctx.catId}`);
      lines.push(`catName: ${oneLine(ctx.catName)}`);
      lines.push(`nr: ${ctx.nr}`);
      if (!ctx.example) lines.push(`dir: ${ctx.reverse ? 'reverse' : 'forward'}`);
      if (ctx.signName) lines.push(`sign: ${ctx.signName}`);
    }
    // Fragen-Kontext nur auswerten, wenn einer da ist (Footer-Link oeffnet
    // den Dialog ohne Kontext - dann ist 'general' der einzige Typ)
    if (type === 'meaning' && ctx) {
      // old = angezeigter Begriff (thwQuizContext liefert ihn richtungsunabhaengig)
      lines.push(`old: ${oneLine(ctx.text)}`);
      lines.push(`new: ${neu}`);
    }
    if (type === 'prompt' && ctx) {
      lines.push(`old: ${oneLine(ctx.prompt)}`);
      lines.push(`new: ${neu}`);
    }
    if (type === 'option' && ctx && ctx.options) {
      const idx = parseInt(elWhich.value, 10);
      lines.push(`index: ${idx}`);
      lines.push(`old: ${oneLine(ctx.options[idx])}`);
      lines.push(`new: ${neu}`);
    }
    if (type === 'example-text' && ctx) {
      lines.push(`old: ${oneLine(ctx.text)}`);
      lines.push(`new: ${neu}`);
    }
    if (desc) lines.push(`beschreibung: ${desc}`);
    lines.push('---KORREKTUR-NICHT-VERÄNDERN---');
    return lines.join('\n');
  }

  // Prozess-Erklaerung ueber dem Formular; der Empfänger steht als
  // hervorgehobener Name im Satz
  elIntro.innerHTML =
    'Sollte sich ein Fehler eingeschlichen haben, verbessere ihn bitte. ' +
    `Dann kopiere die Korrekturnachricht und sende sie per Hermine an: <strong>${EMPFAENGER_HERMINE}</strong>.`;

  function refresh() {
    const type = currentType();
    const t = TYPES[type];
    const neu = oneLine(elNew.value);
    const desc = oneLine(elDesc.value);
    elNewWrap.classList.toggle('hidden', !t.needsNew);
    elWhichWrap.classList.toggle('hidden', type !== 'option');
    // Pflichtfelder: der Korrekturwert bei Typen mit needsNew, sonst die
    // Beschreibung (Freitext-Meldungen); Pflicht-Labels stehen solange leer
    // rot daneben (mandatory-missing), Kopieren ist gesperrt
    const newFehlt = t.needsNew && !neu;
    const descFehlt = !t.needsNew && !desc;
    elNewLabel.textContent = t.newLabel;
    elNew.placeholder = t.newPlaceholder;
    elDescLabel.textContent = t.needsNew ? 'Kurze Beschreibung (optional)' : 'Beschreibung';
    elNewLabel.classList.toggle('mandatory-missing', newFehlt);
    elDescLabel.classList.toggle('mandatory-missing', descFehlt);
    elMessage.value = buildMessage();
    // Kopieren erst erlauben, wenn alle Pflichtwerte gefuellt sind
    elCopy.disabled = newFehlt || descFehlt;
    elCopy.title = elCopy.disabled ? 'Bitte fülle alle Pflichtfelder aus' : '';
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

  // Optionsauswahl fuer Options-Korrekturen: die 4 angezeigten Optionen
  // der aktuellen Frage (Index = Position im Block)
  function fillWhich() {
    const ctx = context();
    elWhich.innerHTML = '';
    if (!ctx || !ctx.options) return;
    ctx.options.forEach((o, i) => {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = o;
      elWhich.appendChild(opt);
    });
    elWhich.value = '0';
  }

  function openDialog(fromFooter) {
    forceGeneral = !!fromFooter;
    fillTypes();
    fillWhich();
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
  document.querySelectorAll('[data-correction]').forEach(b =>
    b.addEventListener('click', () => openDialog(b.dataset.correction === 'general')));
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
