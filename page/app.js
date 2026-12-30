/* THW Taktische Zeichen Quiz – App Logic
 * Fragen liegen als JS-Dateien in chapter/*.js (pro Kategorie eine Datei, per <script> geladen –
 * funktioniert damit auch ueber file:// ohne Server). Jede Datei pusht ein Objekt auf CATEGORIES_DATA:
 *   CATEGORIES_DATA.push({
 *     id: "chap2", nr: "2.1", name: "...",
 *     questions: [
 *       { nr: "2.1-1", sign: "groesse_trupp", height: 100,          // sign = Dateiname in signs/
 *         forward: { prompt: "Was bedeutet dieses Zeichen?", options: ["...","...","...","..."], correctIndex: 1 },
 *         reverse: { prompt: "Welches Zeichen steht für diese Bedeutung?", text: "Trupp",   // text = Bedeutung = richtige Vorwärtsoption
 *                    options: ["groesse_zug","groesse_trupp","...","..."], correctIndex: 1 } },  // Optionen = Zeichen-Dateinamen
 *       { nr: "2-1",                                                // Textfrage mit Rueckrichtung
 *         forward: { prompt: "...", text: "Frage?", options: [...], correctIndex: 3 },
 *         reverse: { prompt: "...", text: "...", options: [...], correctIndex: 0 } },
 *       { nr: "2-6",                                                // ohne reverse-Block: Frage nur vorwaerts ("ohne Rueckfrage")
 *         forward: { prompt: "...", text: "...", options: [...], correctIndex: 1 } },
 *       { nr: "2-7", sign: "groesse_trupp",                          // ohne forward-Block: nur Rueckfrage –
 *         reverse: { prompt: "Welches Zeichen steht für diese Bedeutung?",   // Fragetext (reverse.text) mit Zeichen-Optionen
 *                    text: "Trupp", options: ["groesse_zug","groesse_trupp","...","..."], correctIndex: 1 } }
 *     ]
 *   });
 * forward und reverse sind symmetrische Bloecke: jeder enthaelt prompt, text
 * (bei forward von Zeichenfragen entfaellt text – das Zeichen ist die Frage),
 * options und correctIndex. Die Quiz-Richtung wird pro Frage zufaellig gewaehlt
 * (Fragen ohne reverse-Block immer vorwaerts, Fragen ohne forward-Block –
 * "nur Rueckfrage" – immer rueckwaerts; mindestens einer der Bloecke ist Pflicht).
 * Beispiel-Fragen ({ nr, sign, example: true, text }) sind keine Fragen im
 * engeren Sinn: sie zeigen nur ein Zeichen plus Erklärung an, ohne Antwort-
 * Optionen und ohne Rückfrage; im Quiz laeuft der "Weiter"-Button
 * sofort. Sie zaehlen nicht in die Punktwertung.
 * Bei Zeichenfragen sind die reverse-Optionen Zeichen-Dateinamen (ohne .png);
 * fehlt das Bild (Legacy-Begriff ohne Zeichen), rendert die App einen Text-Button.
 * Quiz-Ablauf: Startseite = Kategorien per Checkbox anwaehlen + Anzahl Fragen
 * angeben; gestellt werden zufaellig gezogene Fragen aus den gewaehlten
 * Kategorien, Richtung vorwaerts/rueckwaerts zufaellig.
 */
(function () {
  'use strict';

  // Standard-Anzahl Fragen eines Quiz (leeres Feld = alle verfuegbaren)
  const DEFAULT_QUESTION_COUNT = 30;
  // Anteil der Beispiele im Quiz: hoechstens 16% aller Fragen (Beispiele
  // muessen nicht vorkommen)
  const MAX_EXAMPLE_SHARE = 0.16;

  function img(name, height = 100) {
    return `<img src="signs/${name}.png" alt="" style="height:${height}px;width:auto;">`;
  }

  // ---- Kategorien aus den geladenen JS-Dateien uebernehmen ----
  let CATEGORIES = (typeof CATEGORIES_DATA !== 'undefined') ? CATEGORIES_DATA : [];
  // Release-Modus: ohne den Query-Parameter "?dev" werden nur die fuer die
  // Veroeffentlichung freigegebenen Kategorien angezeigt, mit "?dev" alle.
  const IS_DEV = new URLSearchParams(window.location.search).has('dev');
  const RELEASED_CATEGORIES = ['chap1', 'chap2', 'chap3', 'chap4', 'chap5', 'chap6', 'chap7', 'chap8'];
  if (!IS_DEV) CATEGORIES = CATEGORIES.filter(c => RELEASED_CATEGORIES.includes(c.id));
  // Nur-Beispiel-Modus: der Query-Parameter "eg" (exempli gratia) beschraenkt
  // den Fragen-Pool auf die Beispiel-Fragen (example: true) – reine Anzeige.
  const EXAMPLES_ONLY = new URLSearchParams(window.location.search).has('eg');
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
    const seen = new Set();
    (cat.questions || []).forEach((qq, i) => {
      const label = qq.nr || `Frage ${i + 1}`;
      if (qq.nr) {
        if (seen.has(qq.nr)) errs.push(`${label}: doppelte nr`);
        seen.add(qq.nr);
      }
      // Beispiel: nur Zeichen + Erklärung, weder forward- noch reverse-Block
      if (qq.example) {
        if (typeof qq.text !== 'string' || !qq.text.trim()) errs.push(`${label}: text (Erklärung) fehlt beim Beispiel`);
        if (qq.forward) errs.push(`${label}: forward-Block unzulaessig bei Beispiel`);
        if (qq.reverse) errs.push(`${label}: Beispiel hat nie eine Rueckfrage`);
        return;
      }
      if (!qq.forward && !qq.reverse) { errs.push(`${label}: weder forward- noch reverse-Block`); return; }
      if (qq.forward) {
        validateBlock(qq.forward, 'forward', label, errs);
        if (!qq.sign && !qq.forward.text) errs.push(`${label}: forward.text fehlt bei Textfrage`);
        if (qq.sign && qq.forward.text !== undefined) errs.push(`${label}: forward.text bei Zeichenfrage unzulaessig (das Zeichen ist die Frage)`);
      }
      if (qq.reverse) {
        validateBlock(qq.reverse, 'reverse', label, errs);
        if (!qq.reverse.text) errs.push(`${label}: reverse.text fehlt`);
        // Bei Zeichenfragen sind die reverse-Optionen Zeichen-Dateinamen:
        // die richtige Option ist das Zeichen der Frage, der angezeigte Begriff
        // die richtige Vorwärtsoption. Ohne forward-Block ("nur Rückfrage")
        // ist reverse.text frei (dort gibt es keine Vorwärtsoption).
        if (qq.sign) {
          if (qq.forward && qq.reverse.text !== qq.forward.options[qq.forward.correctIndex]) {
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
        if (qq.example) {
          if (!qq.nr) qq.nr = `${cat.prefix}-${i + 1}`;
          return; // Beispiele haben keine forward-/reverse-Bloecke
        }
        if (qq.forward) normalizeBlock(qq.forward);
        if (qq.reverse) normalizeBlock(qq.reverse);
        if (!qq.nr) qq.nr = `${cat.prefix}-${i + 1}`;
      });
      // Validierung vor der img-Normalisierung: die reverse-Invariante vergleicht
      // Zeichen-Dateinamen (reverse-Option) mit dem rohen sign-Namen
      loadErrors.push(...validateCategory(cat, `chapter/${cat.id}.js`));
      (cat.questions || []).forEach(qq => {
        if (qq.sign && !qq.sign.startsWith('<')) {
          qq.signName = qq.sign; // roher Dateiname, fuer das Preloading der Bilder
          qq.sign = img(qq.sign, qq.height || 100);
        }
      });
    });
    sortedCategories = [...CATEGORIES].sort(compareChapterNr);
  }

  let currentQuiz = null;   // { categories: [...], count: n } – Konfiguration des laufenden Quiz
  let currentQuestions = [];
  let currentIndex = 0;
  let lastRenderedIndex = -1; // fuer den Korrektur-Kontext (window.thwQuizContext)
  let score = 0;
  let answered = false;

  // DOM elements
  const screens = {
    home: document.getElementById('screen-home'),
    quiz: document.getElementById('screen-quiz'),
    results: document.getElementById('screen-results'),
  };

  const quizSetup = document.getElementById('quiz-setup');
  const categoryList = document.getElementById('category-list');
  const questionCountInput = document.getElementById('question-count');
  const countHint = document.getElementById('count-hint');
  const btnStart = document.getElementById('btn-start');
  const btnToggleAll = document.getElementById('btn-toggle-all');
  const quizCounter = document.getElementById('quiz-counter');
  const questionPrompt = document.getElementById('question-prompt');
  const questionDisplay = document.getElementById('question-display');
  const answerOptions = document.getElementById('answer-options');
  const feedback = document.getElementById('feedback');
  const exampleText = document.getElementById('example-text');
  const btnNext = document.getElementById('btn-next');
  const btnBack = document.getElementById('btn-back');
  const btnRetry = document.getElementById('btn-retry');
  const subtitle = document.getElementById('subtitle');
  const btnHome = document.getElementById('btn-home');
  const loadingState = document.getElementById('quiz-loading');
  const loadingCount = document.getElementById('loading-count');
  const loadingFill = document.getElementById('loading-fill');

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
    // Untertitel nur auf der Startseite (Kategorieauswahl) anzeigen;
    // visibility statt hidden, damit die Header-Hoehe konstant bleibt
    subtitle.classList.toggle('ghosted', name !== 'home');
    // Abbrechen-X im Header nur waehrend des Quiz anzeigen
    btnBack.classList.toggle('hidden', name !== 'quiz');
  }

  // ---- Home: Quiz-Setup – Kategorien per Checkbox, Anzahl Fragen ----
  function selectedCategories() {
    return sortedCategories.filter(cat => {
      const cb = categoryList.querySelector(`input[data-cat="${cat.id}"]`);
      return cb && cb.checked;
    });
  }

  function availableQuestionCount() {
    // Verfuegbare Fragen = echte Fragen (Beispiele kommen im Quiz zusaetzlich
    // dazu); im Nur-Beispiel-Modus (?eg) zaehlen nur die Beispiele.
    return selectedCategories().reduce((n, cat) =>
      n + (cat.questions || [])
        .filter(q => EXAMPLES_ONLY ? q.example : !q.example).length, 0);
  }

  function refreshSetupState() {
    const available = availableQuestionCount();
    countHint.textContent = `${available} ${EXAMPLES_ONLY ? 'Beispiele' : 'Fragen'} verfügbar`;
    btnStart.disabled = available === 0;
    // Link-Text haengt am Zustand: sind alle abgewaehlt, bietet er
    // "Alle auswählen" an, sonst "Alle abwählen" (Element bleibt sichtbar)
    const noneChecked = ![...categoryList.querySelectorAll('input[data-cat]')].some(cb => cb.checked);
    btnToggleAll.textContent = noneChecked ? 'Alle auswählen' : 'Alle abwählen';
  }

  function renderCategories() {
    categoryList.innerHTML = '';
    sortedCategories.forEach(cat => {
      const label = document.createElement('label');
      label.className = 'cat-check';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = true;
      cb.dataset.cat = cat.id;
      cb.addEventListener('change', refreshSetupState);
      label.appendChild(cb);
      label.appendChild(document.createTextNode(` ${cat.name}`));
      categoryList.appendChild(label);
    });
    questionCountInput.value = Math.min(DEFAULT_QUESTION_COUNT, availableQuestionCount()) || '';
    refreshSetupState();
    quizSetup.classList.remove('hidden');
  }

  // ---- Quiz flow ----
  // Fragen ziehen (noch ohne Anzeige): fuellt das Fragen-Array, damit startQuiz
  // vor dem Rendern die Zeichenbilder vorab laden kann.
  function drawQuestions(quiz) {
    // Pool: alle Fragen der gewaehlten Kategorien, gemischt, auf die gewuenschte
    // Anzahl begrenzt. Richtung (vorwaerts/rueckwaerts) wird pro Frage zufaellig
    // bestimmt; Fragen ohne reverse-Block sind immer vorwaerts, Fragen ohne
    // forward-Block ("nur Rueckfrage") immer rueckwaerts.
    const pool = [];
    quiz.categories.forEach(cat => (cat.questions || []).forEach(q => {
      if (!EXAMPLES_ONLY || q.example) pool.push({ cat, q });
    }));
    const shuffled = pool.sort(() => Math.random() - 0.5);
    // Im Beispiel-Modus (?eg) gibt es nur Beispiele – alle Regeln zur
    // Beimischung entfallen dort.
    if (EXAMPLES_ONLY) {
      return shuffled.slice(0, Math.min(quiz.count, shuffled.length)).map(({ cat, q }) => ({
        cat,
        q,
        reverse: false,
      }));
    }
    const real = shuffled.filter(e => !e.q.example);
    const examples = shuffled.filter(e => e.q.example);
    // Gewuenschte Fragenzahl gilt fuer ECHTE Fragen; die Beispiele kommen
    // zusaetzlich dazu ("on top"), begrenzt auf MAX_EXAMPLE_SHARE der
    // gewaehlten echten Fragen (floor – kleine Quiz behalten bewusst kein
    // Beispiel). Kleine Quiz mit < 10 Fragen sind erlaubt.
    const realCount = Math.min(quiz.count, real.length);
    const numExamples = Math.min(examples.length,
      Math.floor(realCount * MAX_EXAMPLE_SHARE));
    const total = realCount + numExamples;
    // Extremfall: Pool besteht nur aus Beispielen – dann diese anzeigen
    // statt eines leeren, nicht renderbaren Quiz.
    if (total === 0 && shuffled.length > 0) {
      return shuffled.map(({ cat, q }) => ({ cat, q, reverse: false }));
    }
    // Positionen der Beispiele ziehen: nie unter den ersten beiden Fragen,
    // nie an letzter Stelle (das Quiz endet immer auf einer echten Frage),
    // zwischen zwei Beispielen liegen mindestens 2 echte Fragen. Zufaellige
    // Auswahl kann sich selbst blockieren – deshalb Neustarts und als
    // garantierten Fallback gleichmaessigen Abstand.
    let positions = null;
    for (let attempt = 0; attempt < 10 && !positions; attempt++) {
      const pos = [];
      while (pos.length < numExamples) {
        const valid = [];
        for (let p = 2; p < total - 1; p++) {
          if (pos.every(t => Math.abs(p - t) >= 3)) valid.push(p);
        }
        if (!valid.length) break;
        pos.push(valid[Math.floor(Math.random() * valid.length)]);
      }
      if (pos.length === numExamples) positions = pos;
    }
    if (!positions && numExamples > 0) {
      // Fallback: Block ab Frage 3 mit festem Abstand 3, zufaellig verschoben
      const maxOffset = Math.max(0, total - 4 - (numExamples - 1) * 3);
      const offset = Math.floor(Math.random() * (maxOffset + 1));
      positions = Array.from({ length: numExamples }, (_, i) => 2 + offset + i * 3);
    }
    // Echte Fragen auffuellen, Beispiele an den gezogenen Positionen einsetzen
    const sequence = real.slice(0, realCount);
    positions.sort((a, b) => a - b)
      .forEach((p, i) => sequence.splice(p, 0, examples[i]));
    return sequence.map(({ cat, q }) => ({
      cat,
      q,
      // ohne reverse-Block immer vorwaerts, ohne forward-Block ("nur
      // Rueckfrage") immer rueckwaerts, sonst zufaellig
      reverse: q.forward ? (!!q.reverse && Math.random() < 0.5) : true,
    }));
  }

  // ---- Zeichen vorab laden (Preload) ----
  // Alle Zeichenbilder der gezogenen Fragen vor dem Quiz in den Browser-Cache
  // laden, damit sie auf schlechtem Netz nicht mitten im Quiz nachladen oder
  // fehlschlagen. Fragen selbst sind als JS-Dateien bereits beim Seitenaufruf
  // vollstaendig geladen.
  function collectSignNames(questions) {
    const names = new Set();
    questions.forEach(({ q }) => {
      if (!q.signName) return;
      names.add(q.signName);
      // Bei Zeichenfragen sind die reverse-Optionen Zeichen-Dateinamen
      if (q.reverse) (q.reverse.options || []).forEach(o => names.add(o));
    });
    return [...names];
  }

  function prefetchSigns(names, onProgress) {
    let done = 0;
    const total = names.length;
    // Einzelnes Bild darf das Quiz nicht ewig blockieren (schlechtes Netz);
    // fehlschlagende Bilder fallen beim Rendern auf den Text-Button zurueck.
    const TIMEOUT_MS = 20000;
    return Promise.all(names.map(name => new Promise(resolve => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        done++;
        if (onProgress) onProgress(done, total);
        resolve();
      };
      const im = new Image();
      const timer = setTimeout(finish, TIMEOUT_MS);
      im.onload = im.onerror = () => { clearTimeout(timer); finish(); };
      im.src = `signs/${name}.png`;
    })));
  }

  let starting = false;
  async function startQuiz(quiz) {
    if (starting) return;
    starting = true;
    try {
      currentQuiz = quiz;
      currentQuestions = drawQuestions(quiz);
      currentIndex = 0;
      score = 0;
      // Zaehler steht schon waehrend des Vorladens in der Kopfzeile
      updateQuizCounter();
      // Quiz-Screen sofort zeigen: waehrend des Vorladens steht die
      // Ladeanzeige anstelle von Frage und Optionen, danach werden sie
      // direkt ersetzt – ruhiger als ein Overlay ueber dem alten Screen
      showScreen('quiz');
      const names = collectSignNames(currentQuestions);
      if (names.length) {
        loadingCount.textContent = `0/${names.length}`;
        loadingFill.style.width = '0%';
        showQuizLoading(true);
        await prefetchSigns(names, (done, total) => {
          loadingCount.textContent = `${done}/${total}`;
          loadingFill.style.width = `${(done / total) * 100}%`;
        });
      }
      showQuizLoading(false);
      renderQuestion();
    } finally {
      starting = false;
    }
  }

  // Ladezustand im Fragenbereich: Spinner und Fortschritt anstelle von
  // Frage und Optionen (bei Retry auch den alten "Weiter"-Button weg)
  function showQuizLoading(show) {
    loadingState.classList.toggle('hidden', !show);
    questionPrompt.classList.toggle('hidden', show);
    questionDisplay.classList.toggle('hidden', show);
    exampleText.classList.toggle('hidden', show);
    answerOptions.classList.toggle('hidden', show);
    if (show) {
      feedback.className = 'feedback hidden';
      btnNext.classList.add('hidden');
    }
  }

  function startQuizFromSetup() {
    const categories = selectedCategories();
    const available = availableQuestionCount();
    if (!categories.length || available === 0) return;
    const raw = parseInt(questionCountInput.value, 10);
    const count = (Number.isInteger(raw) && raw > 0) ? Math.min(raw, available) : available;
    startQuiz({ categories, count });
  }

  // Positionszaehler (Kopfzeile der Fragekarte, links neben "Fehler melden"):
  // zaehlt NUR echte Fragen – Nenner = Anzahl der echten Fragen (= gewaehlte
  // Anzahl, z. B. 30/30 am Ende). Auf einem Beispiel ist der Zaehler
  // ausgeblendet (Beispiele zaehlen nicht mit); im Nur-Beispiel-Modus (?eg)
  // bleibt er deshalb durchgehend weg.
  function updateQuizCounter() {
    const entry = currentQuestions[currentIndex];
    if (!entry || entry.q.example) {
      // unsichtbar statt weg: der Platz bleibt erhalten, 'Fehler melden'
      // rutscht nicht von seiner Position
      quizCounter.classList.add('ghosted');
      return;
    }
    quizCounter.classList.remove('ghosted');
    const total = currentQuestions.filter(cq => !cq.q.example).length;
    const real = currentQuestions.slice(0, currentIndex + 1)
      .filter(cq => !cq.q.example).length;
    quizCounter.textContent = `${real}/${total}`;
  }

  function renderQuestion() {
    answered = false;
    lastRenderedIndex = currentIndex;
    const { q, reverse } = currentQuestions[currentIndex];

    updateQuizCounter();

    // Beispiel: nur anzeigen, nicht beantworten – direkt "Weiter".
    if (q.example) {
      questionPrompt.textContent = 'Beispiel';
      // Zeichen allein im question-display (wie bei Zeichenfragen), die
      // Erklaerung steht darunter in einer eigenen Textbox. Hat ein Beispiel
      // kein Zeichen, faellt die Erklaerung ins question-display zurueck.
      if (q.sign) {
        questionDisplay.innerHTML = q.sign;
        exampleText.textContent = q.text;
        exampleText.classList.remove('hidden');
      } else {
        questionDisplay.innerHTML = `<div class="text-question">${escapeHtml(q.text)}</div>`;
        exampleText.classList.add('hidden');
      }
      answerOptions.innerHTML = '';
      feedback.className = 'feedback hidden';
      btnNext.classList.remove('hidden');
      return;
    }
    exampleText.classList.add('hidden');

    const eff = reverse ? q.reverse : q.forward;

    // Fragentitel steht im Block
    questionPrompt.textContent = eff.prompt;

    // Display: vorwaerts zeigt bei Zeichenfragen das Zeichen, sonst den
    // Fragetext; reverse zeigt immer den text des reverse-Blocks.
    if (!reverse && q.sign) {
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
      if (reverse && q.sign) {
        const im = document.createElement('img');
        im.src = `signs/${opt}.png`;
        im.alt = '';
        // Groesse steht in style.css (.answer-btn.answer-sign img) –
        // Inline-Hoehen wuerden die Mobile-Media-Query uebertreffen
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
      feedback.textContent = 'Richtig!';
      feedback.className = 'feedback correct';
    } else {
      btn.classList.add('wrong');
      feedback.textContent = `Falsch. Richtig wäre: ${question.answer}`;
      feedback.className = 'feedback wrong';
    }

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
    // Beispiele sind nicht beantwortbar und zaehlen nicht in die Wertung
    const total = currentQuestions.filter(cq => !cq.q.example).length;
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
    if (total === 0) msg = 'Nur Beispiele betrachtet – hier gibt es nichts zu werten.';
    else if (pct === 100) msg = 'Perfekt! Du kennst die taktischen Zeichen im Schlaf.';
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
  btnRetry.addEventListener('click', () => { if (currentQuiz) startQuiz(currentQuiz); });
  btnHome.addEventListener('click', () => { showScreen('home'); });
  btnStart.addEventListener('click', startQuizFromSetup);

  // Kontext-Hook fuer das Korrektur-Modul (correction.js): die zuletzt
  // gerenderte Frage mit Anzeige-Kontext (nr, Kategorie, Richtung, Begriff)
  // oder null, wenn kein Quiz laeuft (Startseite) bzw. der Quiz-Screen nicht
  // mehr aktiv ist (Ergebnis-Screen – dort ist keine Frage sichtbar, eine
  // Frage-Meldung waere irrefuehrend). Beispiel-Fragen melden
  // nur den Kontext (eff = null). Schreibzugriffe ausgeschlossen.
  window.thwQuizContext = function () {
    if (!screens.quiz.classList.contains('active')) return null;
    const entry = currentQuestions[lastRenderedIndex];
    if (!entry) return null;
    const q = entry.q;
    const reverse = !!entry.reverse && !q.example;
    const eff = q.example ? null : (reverse ? q.reverse : q.forward);
    return {
      catId: entry.cat.id,
      catNr: entry.cat.nr,
      catName: entry.cat.name,
      nr: q.nr,
      signName: q.signName || null,
      example: !!q.example,
      reverse,
      prompt: eff ? eff.prompt : 'Beispiel',
      // angezeigter Begriff: vorwaerts die richtige Option, rueckwaerts der
      // reverse.text (rueckwaerts waere eff.answer der Zeichen-Dateiname)
      text: eff ? (reverse ? eff.text : eff.answer) : q.text,
      answer: eff ? eff.answer : null,
      // Optionen der angezeigten Richtung (bei Zeichen-rueckwaerts
      // Zeichen-Dateinamen, sonst Text) – fuer Options-Korrekturen
      options: eff ? (eff.options || null) : null,
    };
  };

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

  // Kapitel-Checkboxen gesamt umschalten: alle abwählen – sind bereits alle
  // abgewählt, alle auswählen. Der Link-Text wechselt in refreshSetupState mit;
  // der Start-Button aktiviert/deaktiviert sich dort ebenfalls automatisch.
  btnToggleAll.addEventListener('click', () => {
    const boxes = [...categoryList.querySelectorAll('input[data-cat]')];
    const noneChecked = !boxes.some(cb => cb.checked);
    boxes.forEach(cb => { cb.checked = noneChecked; });
    refreshSetupState();
  });
})();
