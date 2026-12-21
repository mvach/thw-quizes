/* THW Taktische Zeichen Quiz – App Logic
 * Fragen liegen als JS-Dateien in kategorien/*.js (pro Kategorie eine Datei, per <script> geladen –
 * funktioniert damit auch ueber file:// ohne Server). Jede Datei pusht ein Objekt auf CATEGORIES_DATA:
 *   CATEGORIES_DATA.push({
 *     id: "kap2", name: "2. ...", icon: "...", page: 14,
 *     modes:   { forward: "Zeichen → Bedeutung", reverse: "Bedeutung → Zeichen" },   // Radio-Labels; Pflicht bei Zeichen-/reverse-Fragen
 *     questions: [
 *       { nr: "2.1-1", sign: "groesse_trupp", height: 100,          // sign = Dateiname in signs/
 *         forward: { prompt: "Was bedeutet dieses Zeichen?", options: ["...","...","...","..."], correctIndex: 1 },
 *         reverse: { prompt: "Welches Zeichen steht für diese Bedeutung?", text: "Trupp",   // text = Bedeutung = richtige Vorwärtsoption
 *                    options: ["groesse_zug","groesse_trupp","...","..."], correctIndex: 1 } },  // Optionen = Zeichen-Dateinamen
 *       { nr: "2-1",                                                // Textfrage mit Rueckrichtung
 *         forward: { prompt: "...", text: "Frage?", options: [...], correctIndex: 3 },
 *         reverse: { prompt: "...", text: "...", options: [...], correctIndex: 0 } },
 *       { nr: "2-6",                                                // ohne reverse-Block: Frage nur vorwaerts
 *         forward: { prompt: "...", text: "...", options: [...], correctIndex: 1 } }
 *     ]
 *   });
 * forward und reverse sind symmetrische Bloecke: jeder enthaelt prompt, text
 * (bei forward von Zeichenfragen entfaellt text – das Zeichen ist die Frage),
 * options und correctIndex. Der Modus waehlt nur noch den Block aus.
 * Bei Zeichenfragen sind die reverse-Optionen Zeichen-Dateinamen (ohne .png);
 * fehlt das Bild (Legacy-Begriff ohne Zeichen), rendert die App einen Text-Button.
 */
(function () {
  'use strict';

  // All questions of the selected category are used, in random order
  const QUESTIONS_PER_QUIZ = Infinity;

  function img(name, height = 100) {
    return `<img src="signs/${name}.png" alt="" style="height:${height}px;width:auto;">`;
  }

  // ---- Kategorien aus den geladenen JS-Dateien uebernehmen ----
  let CATEGORIES = (typeof CATEGORIES_DATA !== 'undefined') ? CATEGORIES_DATA : [];
  // Release-Modus: ohne den Query-Parameter "?dev" werden nur die fuer die
  // Veroeffentlichung freigegebenen Kategorien angezeigt, mit "?dev" alle.
  const IS_DEV = new URLSearchParams(window.location.search).has('dev');
  const RELEASED_CATEGORIES = ['kap1', 'kap2', 'kap21'];
  if (!IS_DEV) CATEGORIES = CATEGORIES.filter(c => RELEASED_CATEGORIES.includes(c.id));
  let sortedCategories = [];
  let loadErrors = [];

  // Block (forward/reverse) normalisieren: options alles Strings; answer = options[correctIndex]
  function normalizeBlock(b) {
    const opts = (b.options || []).map(o => typeof o === 'string' ? o : o.text);
    const ci = b.correctIndex;
    b.options = opts;
    b._correctCount = (typeof ci === 'number' && Number.isInteger(ci) && ci >= 0 && ci < opts.length) ? 1 : 0;
    b.answer = b._correctCount === 1 ? opts[ci] : undefined;
    return b;
  }

  function validateBlock(b, name, label, errs) {
    if (typeof b.prompt !== 'string' || !b.prompt.trim()) errs.push(`${label}: ${name}.prompt fehlt`);
    if (!b.options || b.options.length !== 4) errs.push(`${label}: ${name}.options braucht genau 4 Werte`);
    else if (b._correctCount !== 1) errs.push(`${label}: ${name}.correctIndex muss auf genau eine der 4 Optionen zeigen (0–3, gefunden: ${b.correctIndex})`);
  }

  function validateCategory(cat, fileName) {
    const errs = [];
    if (!cat.name) errs.push('fehlender name');
    // Modus-Labels muessen die Kategorien selbst mitbringen
    const hasSign = (cat.questions || []).some(q => q.sign);
    const hasReverse = (cat.questions || []).some(q => q.reverse);
    if ((hasSign || hasReverse) && !cat.modes) errs.push('fehlender modes (noetig bei Zeichen- oder reverse-Fragen)');
    const seen = new Set();
    (cat.questions || []).forEach((qq, i) => {
      const label = qq.nr || `Frage ${i + 1}`;
      if (qq.nr) {
        if (seen.has(qq.nr)) errs.push(`${label}: doppelte nr`);
        seen.add(qq.nr);
      }
      if (!qq.forward) { errs.push(`${label}: kein forward-Block`); return; }
      validateBlock(qq.forward, 'forward', label, errs);
      if (!qq.sign && !qq.forward.text) errs.push(`${label}: forward.text fehlt bei Textfrage`);
      if (qq.sign && qq.forward.text !== undefined) errs.push(`${label}: forward.text bei Zeichenfrage unzulaessig (das Zeichen ist die Frage)`);
      if (qq.reverse) {
        validateBlock(qq.reverse, 'reverse', label, errs);
        if (!qq.reverse.text) errs.push(`${label}: reverse.text fehlt`);
        // Bei Zeichenfragen sind die reverse-Optionen Zeichen-Dateinamen:
        // die richtige Option ist das Zeichen der Frage, der angezeigte Begriff
        // die richtige Vorwärtsoption.
        if (qq.sign) {
          if (qq.reverse.text !== qq.forward.options[qq.forward.correctIndex]) {
            errs.push(`${label}: reverse.text muss der richtigen Vorwärtsoption entsprechen`);
          }
          if (qq.reverse.options[qq.reverse.correctIndex] !== qq.sign) {
            errs.push(`${label}: richtige reverse-Option muss das Zeichen der Frage sein (${qq.sign})`);
          }
        }
      }
    });
    return errs.map(e => `${fileName}: ${e}`);
  }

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
  function catTitle(cat) {
    return cat.nr ? `${cat.nr} ${cat.name}` : cat.name;
  }

  function prepareCategories() {
    CATEGORIES.forEach(cat => {
      cat.prefix = cat.nr || cat.id;
      (cat.questions || []).forEach((qq, i) => {
        normalizeBlock(qq.forward);
        if (qq.reverse) normalizeBlock(qq.reverse);
        if (!qq.nr) qq.nr = `${cat.prefix}-${i + 1}`;
      });
      // Validierung vor der img-Normalisierung: die reverse-Invariante vergleicht
      // Zeichen-Dateinamen (reverse-Option) mit dem rohen sign-Namen
      loadErrors.push(...validateCategory(cat, `kategorien/${cat.id}.js`));
      (cat.questions || []).forEach(qq => {
        if (qq.sign && !qq.sign.startsWith('<')) qq.sign = img(qq.sign, qq.height || 100);
      });
    });
    sortedCategories = [...CATEGORIES].sort((a, b) => compareChapterNr(a, b) || (a.page || 999) - (b.page || 999));
  }

  let currentCategory = null;
  let currentQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let answered = false;

  // DOM elements
  const screens = {
    home: document.getElementById('screen-home'),
    quiz: document.getElementById('screen-quiz'),
    results: document.getElementById('screen-results'),
    debug: document.getElementById('screen-debug'),
  };

  const categoryList = document.getElementById('category-list');
  const quizCounter = document.getElementById('quiz-counter');
  const progressFill = document.getElementById('progress-fill');
  const scoreEl = document.getElementById('score');
  const questionPrompt = document.getElementById('question-prompt');
  const questionDisplay = document.getElementById('question-display');
  const answerOptions = document.getElementById('answer-options');
  const feedback = document.getElementById('feedback');
  const btnNext = document.getElementById('btn-next');
  const btnBack = document.getElementById('btn-back');
  const btnRetry = document.getElementById('btn-retry');
  const btnHome = document.getElementById('btn-home');

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
  }

  // ---- Home: render categories sorted by PDF page ----
  function renderCategories() {
    categoryList.innerHTML = '';
    sortedCategories.forEach((cat, i) => {
      const card = document.createElement('div');
      card.className = 'category-card';
      card.innerHTML = `
        <h3>${catTitle(cat)}</h3>
        <p class="count">${cat.questions.length} Fragen</p>
      `;
      card.addEventListener('click', () => startQuiz(cat));
      // Debug-Button pro Kategorie: Karte oeffnet weiterhin das Quiz, Button den Debug-Modus
      const dbgBtn = document.createElement('button');
      dbgBtn.className = 'btn btn-debug';
      dbgBtn.textContent = 'Debug';
      dbgBtn.addEventListener('click', (e) => { e.stopPropagation(); startDebug(i); });
      card.appendChild(dbgBtn);
      categoryList.appendChild(card);
    });
  }

  // ---- Quiz flow ----
  // Modus-Umschalter: Labels aus der Kategorie (oder Defaults), ausgeblendet,
  // wenn keine Frage den Modus beeinflusst (weder Zeichen noch reverse).
  function updateModeToggle(category) {
    const modes = category.modes || {};
    document.getElementById('mode-label-forward').textContent = modes.forward || '';
    document.getElementById('mode-label-reverse').textContent = modes.reverse || '';
    const relevant = (category.questions || []).some(q => q.sign || q.reverse);
    document.querySelector('.quiz-mode-toggle').classList.toggle('hidden', !relevant);
  }

  function startQuiz(category) {
    currentCategory = category;
    updateModeToggle(category);
    // Shuffle and pick questions
    const shuffled = [...category.questions].sort(() => Math.random() - 0.5);
    currentQuestions = shuffled.slice(0, Math.min(QUESTIONS_PER_QUIZ, shuffled.length));
    currentIndex = 0;
    score = 0;
    scoreEl.textContent = '0';
    showScreen('quiz');
    renderQuestion();
  }

  function getMode() {
    const checked = document.querySelector('input[name="mode"]:checked');
    return checked ? checked.value : 'sign2meaning';
  }

  // Effektiver Block: Im Modus "Bedeutung -> Zeichen" stellt der reverse-Block
  // die Rueckrichtung; Fragen ohne reverse-Block gelten in beiden Modi vorwaerts.
  function effectiveBlock(q, mode) {
    return (mode === 'meaning2sign' && q.reverse) ? q.reverse : q.forward;
  }

  function renderQuestion() {
    answered = false;
    const q = currentQuestions[currentIndex];
    const mode = getMode();
    const eff = effectiveBlock(q, mode);
    // reverse nur, wenn die Frage einen reverse-Block hat; Fragen ohne
    // Block werden auch im Modus "Bedeutung -> Zeichen" vorwaerts gestellt.
    const rev = eff !== q.forward;

    // Progress (mit eindeutiger Fragenummer, z. B. 2.1-3)
    quizCounter.textContent = `Frage ${q.nr} · ${currentIndex + 1}/${currentQuestions.length}`;
    progressFill.style.width = `${(currentIndex / currentQuestions.length) * 100}%`;

    // Fragentitel steht im Block
    questionPrompt.textContent = eff.prompt;

    // Display: vorwaerts zeigt bei Zeichenfragen das Zeichen, sonst den
    // Fragetext; reverse zeigt immer den text des reverse-Blocks.
    if (!rev && q.sign) {
      questionDisplay.innerHTML = q.sign;
    } else {
      questionDisplay.innerHTML = `<div class="text-question">${escapeHtml(eff.text)}</div>`;
    }

    // Shuffle answer options (der effektiven Frage)
    const allOptions = [...eff.options];
    const shuffledOptions = allOptions.sort(() => Math.random() - 0.5);

    answerOptions.innerHTML = '';
    feedback.className = 'feedback hidden';
    btnNext.classList.add('hidden');

    shuffledOptions.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-btn';
      btn.dataset.answer = opt;
      // Modus "Bedeutung -> Zeichen": Optionswert = Zeichen-Dateiname in signs/,
      // Button zeigt das Bild direkt. Fehlt das Bild (Legacy-Begriff ohne Zeichen),
      // faellt der Button auf Text zurueck.
      if (rev && q.sign) {
        const im = document.createElement('img');
        im.src = `signs/${opt}.png`;
        im.alt = '';
        im.style.height = '90px';
        im.style.width = 'auto';
        im.addEventListener('error', () => { btn.textContent = opt; btn.classList.remove('answer-sign'); });
        btn.classList.add('answer-sign');
        btn.appendChild(im);
      } else {
        btn.textContent = opt;
      }

      btn.addEventListener('click', () => handleAnswer(btn, opt, eff));
      answerOptions.appendChild(btn);
    });
  }

  function handleAnswer(btn, selected, question) {
    if (answered) return;
    answered = true;

    const isCorrect = selected === question.answer;
    const buttons = answerOptions.querySelectorAll('.answer-btn');

    buttons.forEach(b => {
      b.disabled = true;
      if (b.dataset.answer === question.answer) {
        b.classList.add('correct');
      }
    });

    if (isCorrect) {
      btn.classList.add('correct');
      score++;
      scoreEl.textContent = score;
      feedback.textContent = 'Richtig!';
      feedback.className = 'feedback correct';
    } else {
      btn.classList.add('wrong');
      feedback.textContent = `Falsch. Richtig wäre: ${question.answer}`;
      feedback.className = 'feedback wrong';
    }

    progressFill.style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;
    btnNext.classList.remove('hidden');
  }

  function nextQuestion() {
    currentIndex++;
    if (currentIndex >= currentQuestions.length) {
      showResults();
    } else {
      renderQuestion();
    }
  }

  function showResults() {
    showScreen('results');
    const total = currentQuestions.length;
    const pct = total > 0 ? (score / total) * 100 : 0;

    document.getElementById('results-score').textContent = score;
    document.getElementById('results-total').textContent = total;

    // Animate the circle
    const arc = document.getElementById('results-arc');
    const circumference = 339.3;
    const offset = circumference - (pct / 100) * circumference;
    arc.style.strokeDashoffset = offset;
    arc.style.stroke = pct >= 70 ? '#4CAF50' : pct >= 40 ? '#ff9800' : '#f44336';

    let msg;
    if (pct === 100) msg = 'Perfekt! Du kennst die taktischen Zeichen im Schlaf.';
    else if (pct >= 80) msg = 'Sehr gut! Fast alle Zeichen sitzen.';
    else if (pct >= 60) msg = 'Gut! Noch ein bisschen üben und es klappt.';
    else if (pct >= 40) msg = 'Ausbaufähig – weiterlernen lohnt sich!';
    else msg = 'Keine Sorge – Übung macht den Meister. Nochmal versuchen!';
    document.getElementById('results-message').textContent = msg;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ---- Event listeners ----
  btnNext.addEventListener('click', nextQuestion);
  btnBack.addEventListener('click', () => { showScreen('home'); });
  btnRetry.addEventListener('click', () => { if (currentCategory) startQuiz(currentCategory); });
  btnHome.addEventListener('click', () => { showScreen('home'); });

  // Re-render question when mode changes
  document.querySelectorAll('input[name="mode"]').forEach(radio => {
    radio.addEventListener('change', () => {
      if (screens.quiz.classList.contains('active') && currentQuestions.length > 0 && !answered) {
        renderQuestion();
      }
    });
  });

  // ---- Debug-Modus: einzelne Kategorie in fester PDF-Reihenfolge durchgehen ----
  // Pro Frage: Kategorie, PDF-Seite, Bild-Datei, richtige Antwort, Optionen.
  // Umschalter forward/reverse: zeigt die Frage so, wie sie im jeweiligen
  // Modus gestellt wuerde (Zeichen/Text, Antworttext, Optionsbilder).
  let debugCatIndex = 0;
  let debugIndex = 0;
  let debugMode = 'forward';

  const debugCounter = document.getElementById('debug-counter');
  const debugContent = document.getElementById('debug-content');
  const btnDebugPrev = document.getElementById('btn-debug-prev');
  const btnDebugNext = document.getElementById('btn-debug-next');
  const btnDebugExit = document.getElementById('btn-debug-exit');
  const btnDebugCatPrev = document.getElementById('btn-debug-cat-prev');
  const btnDebugCatNext = document.getElementById('btn-debug-cat-next');
  const btnDebugFwd = document.getElementById('btn-debug-fwd');
  const btnDebugRev = document.getElementById('btn-debug-rev');

  function setDebugMode(mode) {
    debugMode = mode;
    renderDebug();
  }

  function signFileName(q) {
    const m = /src="signs\/([^"]+)"/.exec(q.sign || '');
    return m ? m[1] : null;
  }

  function startDebug(catIndex) {
    debugCatIndex = catIndex;
    debugIndex = 0;
    renderDebug();
    showScreen('debug');
  }

  // Fragentitel fuer die Debug-Ansicht: Titel der aktiven Richtung; weicht
  // die andere Richtung ab, steht sie in einer zweiten Zeile. Fragen ohne
  // reverse-Block haben keine Rueckrichtung.
  function debugPromptLines(q, rev) {
    const fwd = q.forward ? q.forward.prompt : '';
    const revTitle = q.reverse ? q.reverse.prompt : null;
    if (rev) {
      const primary = revTitle || fwd;
      const other = (revTitle && fwd !== revTitle) ? fwd : null;
      let html = `<p class="debug-answer">Fragentitel: <strong>${escapeHtml(primary)}</strong></p>`;
      if (other) html += `<p class="debug-answer">Fragentitel (Vorwärtsrichtung): <strong>${escapeHtml(other)}</strong></p>`;
      return html;
    }
    let html = `<p class="debug-answer">Fragentitel: <strong>${escapeHtml(fwd)}</strong></p>`;
    if (revTitle && revTitle !== fwd) html += `<p class="debug-answer">Fragentitel (Rückrichtung): <strong>${escapeHtml(revTitle)}</strong></p>`;
    return html;
  }

  function renderDebug() {
    const cat = sortedCategories[debugCatIndex];
    const q = cat.questions[debugIndex];
    const nr = debugIndex + 1;
    debugCounter.textContent = `Frage ${q.nr || nr} / ${cat.questions.length} · Kategorie ${debugCatIndex + 1} / ${sortedCategories.length}`;

    // Richtung: reverse nur, wenn die Frage einen reverse-Block hat
    const canReverse = !!q.reverse;
    const rev = debugMode === 'reverse' && canReverse;
    const eff = rev ? q.reverse : q.forward;

    btnDebugFwd.textContent = (cat.modes && cat.modes.forward) || 'Vorwärts';
    btnDebugRev.textContent = (cat.modes && cat.modes.reverse) || 'Rückrichtung';
    btnDebugFwd.classList.toggle('active', !rev);
    btnDebugRev.classList.toggle('active', rev);
    btnDebugRev.disabled = !canReverse;

    const file = signFileName(q);

    // Darstellung wie im Quiz: vorwaerts zeigt bei Zeichenfragen das Zeichen,
    // sonst den Fragetext; reverse zeigt den text des reverse-Blocks.
    const displayHtml = (!rev && q.sign) ? q.sign
      : `<div class="text-question">${escapeHtml(eff.text || '(kein Text)')}</div>`;
    const answerText = eff.answer;
    const options = eff.options;

    // Options wie im Quiz: vorwaerts reiner Text (das Zeichen steht nur als
    // Frage darueber), reverse das Zeichenbild direkt aus dem Optionswert
    // (Dateiname); fehlt das Bild, zeigt der Browser den Alternativtext.
    const optionsHtml = options.map(o => {
      const isCorrect = o === answerText;
      if (rev && q.sign) {
        return `<li class="${isCorrect ? 'correct' : ''}"><img src="signs/${o}.png" alt="${escapeHtml(o)}" style="height:90px;width:auto;object-fit:contain;"></li>`;
      }
      return `<li class="${isCorrect ? 'correct' : ''}">${escapeHtml(o)}</li>`;
    }).join('');

    debugContent.innerHTML = `
      <div class="debug-meta">
        <span class="debug-cat">${escapeHtml(catTitle(cat))}</span>
        <span class="debug-page">PDF S. ${cat.page}</span>
        <span class="debug-nr">Nr. ${q.nr || nr} in dieser Kategorie</span>
      </div>
      ${debugPromptLines(q, rev)}
      <div class="debug-sign">
        ${displayHtml}
      </div>
      <p class="debug-file">${file ? `Datei: <code>signs/${file}</code>` : '(Textfrage – kein Bild aus dem PDF)'}</p>
      <p class="debug-answer">Richtige Antwort: <strong>${escapeHtml(answerText)}</strong></p>
      ${(!rev && q.reverse) ? `<p class="debug-answer">Rückrichtung: <strong>${escapeHtml(q.reverse.text)}</strong> – richtig: <strong>${escapeHtml(q.reverse.answer)}</strong></p>` : ''}
      <ul class="debug-options">${optionsHtml}</ul>
    `;

    btnDebugPrev.disabled = debugIndex === 0;
    btnDebugNext.disabled = debugIndex === cat.questions.length - 1;
    btnDebugCatPrev.disabled = debugCatIndex === 0;
    btnDebugCatNext.disabled = debugCatIndex === sortedCategories.length - 1;
  }

  function debugStep(delta) {
    const cat = sortedCategories[debugCatIndex];
    const next = debugIndex + delta;
    if (next >= 0 && next < cat.questions.length) {
      debugIndex = next;
      renderDebug();
    }
  }

  function debugCatStep(delta) {
    const next = debugCatIndex + delta;
    if (next >= 0 && next < sortedCategories.length) startDebug(next);
  }

  btnDebugPrev.addEventListener('click', () => debugStep(-1));
  btnDebugNext.addEventListener('click', () => debugStep(1));
  btnDebugCatPrev.addEventListener('click', () => debugCatStep(-1));
  btnDebugCatNext.addEventListener('click', () => debugCatStep(1));
  btnDebugFwd.addEventListener('click', () => setDebugMode('forward'));
  btnDebugRev.addEventListener('click', () => setDebugMode('reverse'));
  btnDebugExit.addEventListener('click', () => showScreen('home'));
  document.addEventListener('keydown', e => {
    if (!screens.debug.classList.contains('active')) return;
    if (e.key === 'ArrowRight') debugStep(1);
    if (e.key === 'ArrowLeft') debugStep(-1);
    if (e.key === 'm' || e.key === 'M') setDebugMode(debugMode === 'forward' ? 'reverse' : 'forward');
  });

  // Init: Kategorien vorbereiten und Startseite rendern
  const loadingEl = document.getElementById('loading');
  if (loadingEl) loadingEl.classList.add('hidden');
  prepareCategories();
  if (loadErrors.length) {
    console.error('Validierungsfehler:\n' + loadErrors.join('\n'));
    const errBox = document.getElementById('load-errors');
    if (errBox) {
      errBox.textContent = 'Hinweis: Einige Kategoriedateien konnten nicht geladen/validiert werden:\n' + loadErrors.join('\n');
      errBox.classList.remove('hidden');
    }
  }
  renderCategories();
})();
