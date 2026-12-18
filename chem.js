(() => {
  "use strict";

  const STORAGE_KEY_BEST = "klyve_chem_recorde_v1";
  const STORAGE_KEY_SOUND = "conta_rapida_som_v1";
  const ROUND_DURATION_SECONDS = 60;

  function t(key, ...args) {
    return window.KlyveI18n ? window.KlyveI18n.t(key, ...args) : key;
  }

  function lang() {
    return window.KlyveI18n ? window.KlyveI18n.getLang() : "pt-BR";
  }

  const ELEMENTS = [
    // Easy: common everyday elements
    { num: 1, symbol: "H", tier: "easy", "pt-BR": { name: "Hidrogênio", fact: "O elemento mais leve e abundante do universo." }, en: { name: "Hydrogen", fact: "The lightest and most abundant element in the universe." } },
    { num: 2, symbol: "He", tier: "easy", "pt-BR": { name: "Hélio", fact: "Gás nobre usado em balões e resfriamento." }, en: { name: "Helium", fact: "A noble gas used in balloons and cooling." } },
    { num: 6, symbol: "C", tier: "easy", "pt-BR": { name: "Carbono", fact: "Base da química orgânica e da vida na Terra." }, en: { name: "Carbon", fact: "The backbone of organic chemistry and life on Earth." } },
    { num: 7, symbol: "N", tier: "easy", "pt-BR": { name: "Nitrogênio", fact: "Compõe cerca de 78% do ar que respiramos." }, en: { name: "Nitrogen", fact: "Makes up about 78% of the air we breathe." } },
    { num: 8, symbol: "O", tier: "easy", "pt-BR": { name: "Oxigênio", fact: "Essencial para a respiração e para a água (H₂O)." }, en: { name: "Oxygen", fact: "Essential for breathing and water (H₂O)." } },
    { num: 10, symbol: "Ne", tier: "easy", "pt-BR": { name: "Neônio", fact: "Gás nobre famoso por brilhar em letreiros luminosos." }, en: { name: "Neon", fact: "A noble gas famous for glowing in bright signs." } },
    { num: 12, symbol: "Mg", tier: "easy", "pt-BR": { name: "Magnésio", fact: "Metal leve importante para músculos e clorofila." }, en: { name: "Magnesium", fact: "A light metal important for muscles and chlorophyll." } },
    { num: 13, symbol: "Al", tier: "easy", "pt-BR": { name: "Alumínio", fact: "Metal leve e reciclável muito usado em latinhas." }, en: { name: "Aluminum", fact: "A light, recyclable metal used in cans and aircraft." } },
    { num: 14, symbol: "Si", tier: "easy", "pt-BR": { name: "Silício", fact: "Base dos chips eletrônicos e da areia (quartzo)." }, en: { name: "Silicon", fact: "The base of computer chips and quartz sand." } },
    { num: 17, symbol: "Cl", tier: "easy", "pt-BR": { name: "Cloro", fact: "Usado na purificação de água e no sal de cozinha." }, en: { name: "Chlorine", fact: "Used to purify water and found in table salt." } },
    { num: 20, symbol: "Ca", tier: "easy", "pt-BR": { name: "Cálcio", fact: "Mineral fundamental para ossos e dentes." }, en: { name: "Calcium", fact: "A key mineral for strong bones and teeth." } },
    { num: 22, symbol: "Ti", tier: "easy", "pt-BR": { name: "Titânio", fact: "Metal super-resistente e leve usado na aviação." }, en: { name: "Titanium", fact: "A super-strong, lightweight metal used in aerospace." } },
    { num: 30, symbol: "Zn", tier: "easy", "pt-BR": { name: "Zinco", fact: "Protege o aço contra ferrugem (galvanização)." }, en: { name: "Zinc", fact: "Protects steel from rusting (galvanization)." } },
    { num: 78, symbol: "Pt", tier: "easy", "pt-BR": { name: "Platina", fact: "Metal nobre raro usado em joias e catalisadores." }, en: { name: "Platinum", fact: "A rare noble metal used in jewelry and converters." } },

    // Hard: Latin-derived & less obvious symbols
    { num: 11, symbol: "Na", tier: "hard", "pt-BR": { name: "Sódio", fact: "Do latim 'natrium'. Forma o sal de cozinha (NaCl)." }, en: { name: "Sodium", fact: "From Latin 'natrium'. Forms table salt (NaCl)." } },
    { num: 15, symbol: "P", tier: "hard", "pt-BR": { name: "Fósforo", fact: "Essencial no DNA e nas caixinhas de fósforo." }, en: { name: "Phosphorus", fact: "Essential in DNA and matchboxes." } },
    { num: 16, symbol: "S", tier: "hard", "pt-BR": { name: "Enxofre", fact: "Mineral amarelo encontrado perto de vulcões." }, en: { name: "Sulfur", fact: "A yellow mineral often found near volcanoes." } },
    { num: 19, symbol: "K", tier: "hard", "pt-BR": { name: "Potássio", fact: "Do latim 'kalium'. Presente em bananas." }, en: { name: "Potassium", fact: "From Latin 'kalium'. Found in bananas." } },
    { num: 26, symbol: "Fe", tier: "hard", "pt-BR": { name: "Ferro", fact: "Do latim 'ferrum'. Transporta oxigênio no sangue." }, en: { name: "Iron", fact: "From Latin 'ferrum'. Carries oxygen in blood." } },
    { num: 29, symbol: "Cu", tier: "hard", "pt-BR": { name: "Cobre", fact: "Do latim 'cuprum'. Ótimo condutor de eletricidade." }, en: { name: "Copper", fact: "From Latin 'cuprum'. Great electrical conductor." } },
    { num: 47, symbol: "Ag", tier: "hard", "pt-BR": { name: "Prata", fact: "Do latim 'argentum'. Melhor condutor elétrico." }, en: { name: "Silver", fact: "From Latin 'argentum'. Best electrical conductor." } },
    { num: 50, symbol: "Sn", tier: "hard", "pt-BR": { name: "Estanho", fact: "Do latim 'stannum'. Usado em ligas de bronze e solda." }, en: { name: "Tin", fact: "From Latin 'stannum'. Used in bronze and solder." } },
    { num: 74, symbol: "W", tier: "hard", "pt-BR": { name: "Tungstênio", fact: "Do alemão 'Wolfram'. Tem o maior ponto de fusão dos metais." }, en: { name: "Tungsten", fact: "From 'Wolfram'. Has the highest melting point of metals." } },
    { num: 79, symbol: "Au", tier: "hard", "pt-BR": { name: "Ouro", fact: "Do latim 'aurum'. Metal precioso que não enferruja." }, en: { name: "Gold", fact: "From Latin 'aurum'. Precious metal that never rusts." } },
    { num: 80, symbol: "Hg", tier: "hard", "pt-BR": { name: "Mercúrio", fact: "Único metal líquido à temperatura ambiente." }, en: { name: "Mercury", fact: "The only metal that is liquid at room temperature." } },
    { num: 82, symbol: "Pb", tier: "hard", "pt-BR": { name: "Chumbo", fact: "Do latim 'plumbum'. Metal denso usado em blindagens." }, en: { name: "Lead", fact: "From Latin 'plumbum'. Dense metal used for shielding." } },
    { num: 92, symbol: "U", tier: "hard", "pt-BR": { name: "Urânio", fact: "Elemento pesado usado como combustível nuclear." }, en: { name: "Uranium", fact: "A heavy element used as nuclear fuel." } },
  ];

  const state = {
    difficulty: "easy",
    mode: "timed",
    soundEnabled: true,
    bestScore: 0,

    score: 0,
    correctCount: 0,
    wrongCount: 0,
    streak: 0,
    bestStreak: 0,
    questionNumber: 0,
    timeLeft: ROUND_DURATION_SECONDS,
    timerId: null,
    advanceTimeoutId: null,
    isLocked: false,
    isPlaying: false,
    currentQuestion: null,
    lastSymbol: null,
  };

  // Elements
  const homeScreen = document.getElementById("screen-home");
  const chemShell = document.getElementById("chem-game-shell");
  const openChemBtn = document.getElementById("open-chem-btn");
  const backHomeBtn = document.getElementById("chem-back-home-btn");
  const backHomeResultBtn = document.getElementById("chem-back-home-result-btn");

  const screens = {
    setup: document.getElementById("chem-screen-setup"),
    play: document.getElementById("chem-screen-play"),
    result: document.getElementById("chem-screen-result"),
  };

  const bestScoreBadge = document.getElementById("chem-best-score-badge");
  const soundToggleBtn = document.getElementById("chem-sound-toggle");
  const startBtn = document.getElementById("chem-start-btn");
  const quitBtn = document.getElementById("chem-quit-btn");
  const playAgainBtn = document.getElementById("chem-play-again-btn");
  const changeSettingsBtn = document.getElementById("chem-change-settings-btn");

  const hudScore = document.getElementById("chem-hud-score");
  const hudTimerBox = document.getElementById("chem-hud-timer-box");
  const hudTimerLabel = document.getElementById("chem-hud-timer-label");
  const hudTimer = document.getElementById("chem-hud-timer");
  const hudStreak = document.getElementById("chem-hud-streak");
  const timerBarWrap = document.getElementById("chem-timer-bar-wrap");
  const timerBar = document.getElementById("chem-timer-bar");

  const questionBox = document.getElementById("chem-question-box");
  const questionTag = document.getElementById("chem-question-tag");
  const atomicNumDisplay = document.getElementById("chem-atomic-num");
  const symbolDisplay = document.getElementById("chem-symbol-display");
  const promptText = document.getElementById("chem-prompt-text");
  const feedbackLine = document.getElementById("chem-feedback-line");

  const optionsGrid = document.getElementById("chem-options-grid");
  const optionButtons = Array.from(optionsGrid.querySelectorAll(".option-btn"));

  const resultEmoji = document.getElementById("chem-result-emoji");
  const resultMessage = document.getElementById("chem-result-message");
  const newRecordBadge = document.getElementById("chem-new-record-badge");
  const resScore = document.getElementById("chem-res-score");
  const resCorrect = document.getElementById("chem-res-correct");
  const resAccuracy = document.getElementById("chem-res-accuracy");
  const resStreak = document.getElementById("chem-res-streak");

  let audioCtx = null;

  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "correct") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.11);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === "wrong") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === "finish") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.09);
        osc.frequency.setValueAtTime(659.25, now + 0.18);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    } catch {
      // Ignore audio errors
    }
  }

  function loadPreferences() {
    try {
      const savedBest = Number(localStorage.getItem(STORAGE_KEY_BEST));
      if (!Number.isNaN(savedBest) && savedBest > 0) {
        state.bestScore = savedBest;
      }
      const savedSound = localStorage.getItem(STORAGE_KEY_SOUND);
      if (savedSound !== null) {
        state.soundEnabled = savedSound === "true";
      }
    } catch {
      // Ignore storage errors
    }
    updateBestScoreUI();
    updateSoundUI();
  }

  function saveBestScore(value) {
    state.bestScore = value;
    updateBestScoreUI();
    try {
      localStorage.setItem(STORAGE_KEY_BEST, String(value));
    } catch {
      // Ignore storage errors
    }
  }

  function updateBestScoreUI() {
    bestScoreBadge.textContent = String(state.bestScore);
  }

  function updateSoundUI() {
    soundToggleBtn.textContent = state.soundEnabled ? "🔊" : "🔇";
    soundToggleBtn.title = state.soundEnabled ? t("soundOn") : t("soundOff");
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("is-active", key === name);
    });
  }

  function showHome() {
    if (state.isPlaying) finishGame("quit");
    homeScreen.classList.add("is-active");
    chemShell.classList.add("is-hidden");
  }

  function openChemGame() {
    try {
      const savedSound = localStorage.getItem(STORAGE_KEY_SOUND);
      if (savedSound !== null) {
        state.soundEnabled = savedSound === "true";
        updateSoundUI();
      }
    } catch {
      // Ignore
    }
    homeScreen.classList.remove("is-active");
    chemShell.classList.remove("is-hidden");
    showScreen("setup");
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getPool() {
    if (state.difficulty === "easy") {
      return ELEMENTS.filter((e) => e.tier === "easy");
    }
    return ELEMENTS;
  }

  function generateQuestion() {
    const pool = getPool();
    const candidates = pool.filter((e) => e.symbol !== state.lastSymbol);
    const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    state.lastSymbol = target.symbol;

    const distractors = shuffle(ELEMENTS.filter((e) => e.symbol !== target.symbol)).slice(0, 3);
    const optionEntries = shuffle([target, ...distractors]);

    return {
      target,
      optionEntries,
    };
  }

  function renderCurrentQuestionText() {
    const q = state.currentQuestion;
    if (!q) return;
    const l = lang();

    questionTag.textContent = t("questionN", state.questionNumber);
    atomicNumDisplay.textContent = String(q.target.num);
    symbolDisplay.textContent = q.target.symbol;
    promptText.textContent = t("chemPrompt", q.target.symbol);

    optionButtons.forEach((btn, idx) => {
      const entry = q.optionEntries[idx];
      btn.dataset.value = entry.symbol;
      btn.querySelector(".option-val").textContent = entry[l].name;
    });
  }

  function renderQuestion() {
    state.questionNumber += 1;
    state.currentQuestion = generateQuestion();
    state.isLocked = false;

    feedbackLine.textContent = "";
    feedbackLine.className = "feedback-line geo-feedback-line";
    questionBox.classList.remove("is-correct", "is-wrong");

    optionButtons.forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("is-correct", "is-wrong");
    });

    renderCurrentQuestionText();
  }

  function updateHUD() {
    hudScore.textContent = String(state.score);
    hudStreak.textContent = `${state.streak} 🔥`;

    if (state.mode === "timed") {
      hudTimerLabel.textContent = t("time");
      hudTimer.textContent = `${state.timeLeft}s`;
      hudTimerBox.classList.toggle("is-low", state.timeLeft <= 10);
      timerBarWrap.classList.remove("is-hidden");
      const pct = Math.max(0, (state.timeLeft / ROUND_DURATION_SECONDS) * 100);
      timerBar.style.width = `${pct}%`;
    } else {
      hudTimerLabel.textContent = t("modeLabel");
      hudTimer.textContent = t("freeModeName");
      hudTimerBox.classList.remove("is-low");
      timerBarWrap.classList.add("is-hidden");
    }
  }

  function stopTimers() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    if (state.advanceTimeoutId !== null) {
      clearTimeout(state.advanceTimeoutId);
      state.advanceTimeoutId = null;
    }
  }

  function startGame() {
    stopTimers();
    state.score = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.questionNumber = 0;
    state.timeLeft = ROUND_DURATION_SECONDS;
    state.isPlaying = true;
    state.isLocked = false;
    state.lastSymbol = null;

    showScreen("play");
    updateHUD();
    renderQuestion();

    if (state.mode === "timed") {
      state.timerId = setInterval(() => {
        state.timeLeft -= 1;
        updateHUD();
        if (state.timeLeft <= 0) {
          finishGame("time");
        }
      }, 1000);
    }
  }

  function handleAnswer(selectedSymbol, clickedBtn) {
    if (!state.isPlaying || state.isLocked || !state.currentQuestion) return;
    state.isLocked = true;

    const q = state.currentQuestion;
    const isCorrect = selectedSymbol === q.target.symbol;
    const l = lang();
    const info = q.target[l];
    const fact = `${q.target.symbol} = ${info.name} (${t("chemAtomicLabel", q.target.num)}). ${info.fact}`;

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      const basePts = state.difficulty === "hard" ? 15 : 10;
      const streakBonus = Math.min(state.streak - 1, 5) * 2;
      state.score += basePts + streakBonus;

      playTone("correct");
      questionBox.classList.add("is-correct");
      feedbackLine.textContent = `✅ ${fact}`;
      feedbackLine.classList.add("is-correct");
      if (clickedBtn) clickedBtn.classList.add("is-correct");
    } else {
      state.wrongCount += 1;
      state.streak = 0;
      playTone("wrong");
      questionBox.classList.add("is-wrong");
      feedbackLine.textContent = `❌ ${fact}`;
      feedbackLine.classList.add("is-wrong");
      if (clickedBtn) clickedBtn.classList.add("is-wrong");
      optionButtons.forEach((btn) => {
        if (btn.dataset.value === q.target.symbol) {
          btn.classList.add("is-correct");
        }
      });
    }

    optionButtons.forEach((btn) => {
      btn.disabled = true;
    });

    updateHUD();

    state.advanceTimeoutId = setTimeout(() => {
      if (state.isPlaying) {
        renderQuestion();
      }
    }, isCorrect ? 1050 : 1600);
  }

  function finishGame(reason) {
    if (!state.isPlaying) return;
    state.isPlaying = false;
    state.isLocked = true;
    stopTimers();

    if (reason !== "quit") {
      playTone("finish");
    }

    const total = state.correctCount + state.wrongCount;
    const accuracy = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;

    let isNewRecord = false;
    if (state.score > state.bestScore) {
      isNewRecord = true;
      saveBestScore(state.score);
    }

    resScore.textContent = String(state.score);
    resCorrect.textContent = String(state.correctCount);
    resAccuracy.textContent = `${accuracy}%`;
    resStreak.textContent = String(state.bestStreak);
    newRecordBadge.classList.toggle("is-hidden", !isNewRecord);

    if (state.correctCount === 0) {
      resultEmoji.textContent = "🔬";
      resultMessage.textContent = t("chemResZero");
    } else if (accuracy >= 85 && state.correctCount >= 6) {
      resultEmoji.textContent = "⚗️";
      resultMessage.textContent = t("chemResGreat");
    } else if (accuracy >= 60) {
      resultEmoji.textContent = "🧪";
      resultMessage.textContent = t("chemResGood");
    } else {
      resultEmoji.textContent = "⚛️";
      resultMessage.textContent = t("chemResOk");
    }

    showScreen("result");
  }

  document.querySelectorAll("[data-chem-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.chemGroup;
      const value = btn.dataset.value;
      state[group] = value;

      document.querySelectorAll(`[data-chem-group="${group}"]`).forEach((sibling) => {
        sibling.classList.toggle("is-selected", sibling === btn);
      });
    });
  });

  openChemBtn.addEventListener("click", openChemGame);
  backHomeBtn.addEventListener("click", showHome);
  backHomeResultBtn.addEventListener("click", showHome);

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    updateSoundUI();
    try {
      localStorage.setItem(STORAGE_KEY_SOUND, String(state.soundEnabled));
    } catch {
      // Ignore storage errors
    }
  });

  startBtn.addEventListener("click", startGame);
  quitBtn.addEventListener("click", () => finishGame("quit"));
  playAgainBtn.addEventListener("click", startGame);
  changeSettingsBtn.addEventListener("click", () => showScreen("setup"));

  optionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      handleAnswer(btn.dataset.value, btn);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (!state.isPlaying || state.isLocked) return;
    const idx = ["1", "2", "3", "4"].indexOf(event.key);
    if (idx !== -1 && optionButtons[idx]) {
      event.preventDefault();
      handleAnswer(optionButtons[idx].dataset.value, optionButtons[idx]);
    }
  });

  if (window.KlyveI18n) {
    window.KlyveI18n.onChange(() => {
      updateSoundUI();
      if (state.isPlaying) {
        updateHUD();
        renderCurrentQuestionText();
      }
    });
  }

  loadPreferences();
})();
