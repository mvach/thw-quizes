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
    sortedCategories.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'category-card';
      card.innerHTML = `
        <h3>${cat.name}</h3>
        <p class="count">${cat.questions.length} Fragen</p>
      `;
      card.addEventListener('click', () => startQuiz(cat));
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
