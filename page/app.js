/* THW Taktische Zeichen Quiz – App Logic
 * Fragen liegen als JS-Dateien in kategorien/*.js (pro Kategorie eine Datei, per <script> geladen –
 * funktioniert damit auch ueber file:// ohne Server). Jede Datei pusht ein Objekt auf CATEGORIES_DATA:
 *   CATEGORIES_DATA.push({
 *     id: "kap2", name: "2. ...", icon: "...", page: 14, description: "...",
 *     questions: [
 *       { nr: "2-1", text: "...", answer: "...", options: ["...", "...", "...", "..."] },
 *       { nr: "1-1", sign: "formation", height: 100, answer: "...", options: [...] }  // sign = Dateiname in signs/
 *     ]
 *   });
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
  let sortedCategories = [];
  let loadErrors = [];

  // options normalisieren: alles Strings; answer = options[correctIndex]
  function normalizeOptions(qq) {
    const opts = (qq.options || []).map(o => typeof o === 'string' ? o : o.text);
    const ci = qq.correctIndex;
    qq.options = opts;
    qq._correctCount = (typeof ci === 'number' && Number.isInteger(ci) && ci >= 0 && ci < opts.length) ? 1 : 0;
    qq.answer = qq._correctCount === 1 ? opts[ci] : undefined;
    return qq;
  }

  function validateCategory(cat, fileName) {
    const errs = [];
    if (!cat.name) errs.push('fehlender name');
    const seen = new Set();
    (cat.questions || []).forEach((qq, i) => {
      const label = qq.nr || `Frage ${i + 1}`;
      if (qq.nr) {
        if (seen.has(qq.nr)) errs.push(`${label}: doppelte nr`);
        seen.add(qq.nr);
      }
      if (!qq.sign && !qq.text) errs.push(`${label}: weder sign noch text`);
      if (!qq.options || qq.options.length !== 4) errs.push(`${label}: options braucht genau 4 Werte`);
      else if (qq._correctCount !== 1) errs.push(`${label}: correctIndex muss auf genau eine der 4 Optionen zeigen (0–3, gefunden: ${qq.correctIndex})`);
    });
    return errs.map(e => `${fileName}: ${e}`);
  }

  function prepareCategories() {
    CATEGORIES.forEach(cat => {
      const pm = /^(\d+(?:\.\d+)?)/.exec(cat.name || '');
      cat.prefix = pm ? pm[1] : cat.id;
      (cat.questions || []).forEach((qq, i) => {
        normalizeOptions(qq);
        if (qq.sign && !qq.sign.startsWith('<')) qq.sign = img(qq.sign, qq.height || 100);
        if (!qq.nr) qq.nr = `${cat.prefix}-${i + 1}`;
      });
      loadErrors.push(...validateCategory(cat, `kategorien/${cat.id}.js`));
    });
    sortedCategories = [...CATEGORIES].sort((a, b) => (a.page || 999) - (b.page || 999));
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
        <h3>${cat.name}</h3>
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
  function startQuiz(category) {
    currentCategory = category;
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

  function renderQuestion() {
    answered = false;
    const q = currentQuestions[currentIndex];
    const mode = getMode();

    // Progress (mit eindeutiger Fragenummer, z. B. 2.1-3)
    quizCounter.textContent = `Frage ${q.nr} · ${currentIndex + 1}/${currentQuestions.length}`;
    progressFill.style.width = `${(currentIndex / currentQuestions.length) * 100}%`;

    // Prompt
    if (mode === 'sign2meaning') {
      questionPrompt.textContent = 'Was bedeutet dieses Zeichen?';
    } else {
      questionPrompt.textContent = 'Welches Zeichen steht für diese Bedeutung?';
    }

    // Display: show sign (sign2meaning) or text (meaning2sign)
    if (mode === 'sign2meaning') {
      questionDisplay.innerHTML = q.sign || `<div class="text-question">${escapeHtml(q.text)}</div>`;
    } else {
      questionDisplay.innerHTML = `<div class="text-question">${escapeHtml(q.answer)}</div>`;
    }

    // Shuffle answer options
    const allOptions = [...q.options];
    const shuffledOptions = allOptions.sort(() => Math.random() - 0.5);

    // Lookup Antworttext -> Zeichenbild (fuer Modus "Bedeutung -> Zeichen")
    const signByAnswer = {};
    if (mode === 'meaning2sign' && q.sign) {
      currentCategory.questions.forEach(qq => { if (qq.sign) signByAnswer[qq.answer] = qq.sign; });
    }

    answerOptions.innerHTML = '';
    feedback.className = 'feedback hidden';
    btnNext.classList.add('hidden');

    shuffledOptions.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-btn';
      btn.dataset.answer = opt;
      if (mode === 'meaning2sign' && q.sign && signByAnswer[opt]) {
        btn.innerHTML = signByAnswer[opt].replace('height:100px', 'height:90px');
        btn.classList.add('answer-sign');
      } else {
        btn.textContent = opt;
      }

      btn.addEventListener('click', () => handleAnswer(btn, opt, q));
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
  let debugCatIndex = 0;
  let debugIndex = 0;

  const debugCounter = document.getElementById('debug-counter');
  const debugContent = document.getElementById('debug-content');
  const btnDebugPrev = document.getElementById('btn-debug-prev');
  const btnDebugNext = document.getElementById('btn-debug-next');
  const btnDebugExit = document.getElementById('btn-debug-exit');
  const btnDebugCatPrev = document.getElementById('btn-debug-cat-prev');
  const btnDebugCatNext = document.getElementById('btn-debug-cat-next');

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

  function renderDebug() {
    const cat = sortedCategories[debugCatIndex];
    const q = cat.questions[debugIndex];
    const nr = debugIndex + 1;
    debugCounter.textContent = `Frage ${q.nr || nr} / ${cat.questions.length} · Kategorie ${debugCatIndex + 1} / ${sortedCategories.length}`;

    const file = signFileName(q);
    const optionsHtml = q.options.map(o =>
      `<li class="${o === q.answer ? 'correct' : ''}">${escapeHtml(o)}</li>`
    ).join('');

    debugContent.innerHTML = `
      <div class="debug-meta">
        <span class="debug-cat">${escapeHtml(cat.name)}</span>
        <span class="debug-page">PDF S. ${cat.page}</span>
        <span class="debug-nr">Nr. ${q.nr || nr} in dieser Kategorie</span>
      </div>
      <div class="debug-sign">
        ${q.sign ? q.sign : `<div class="text-question">${escapeHtml(q.text || '(kein Text)')}</div>`}
      </div>
      <p class="debug-file">${file ? `Datei: <code>signs/${file}</code>` : '(Textfrage – kein Bild aus dem PDF)'}</p>
      <p class="debug-answer">Richtige Antwort: <strong>${escapeHtml(q.answer)}</strong></p>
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
  btnDebugExit.addEventListener('click', () => showScreen('home'));
  document.addEventListener('keydown', e => {
    if (!screens.debug.classList.contains('active')) return;
    if (e.key === 'ArrowRight') debugStep(1);
    if (e.key === 'ArrowLeft') debugStep(-1);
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
