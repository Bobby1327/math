(() => {
  "use strict";

  const STORAGE_KEY_BEST = "klyve_geo_recorde_v1";
  const STORAGE_KEY_SOUND = "conta_rapida_som_v1";
  const ROUND_DURATION_SECONDS = 60;

  // Educational dataset: country, capital, flag emoji, continent, difficulty tier
  const COUNTRIES = [
    // Easy: widely known countries
    { country: "Brasil", capital: "Brasília", flag: "🇧🇷", continent: "América do Sul", tier: "easy" },
    { country: "Argentina", capital: "Buenos Aires", flag: "🇦🇷", continent: "América do Sul", tier: "easy" },
    { country: "Estados Unidos", capital: "Washington, D.C.", flag: "🇺🇸", continent: "América do Norte", tier: "easy" },
    { country: "Canadá", capital: "Ottawa", flag: "🇨🇦", continent: "América do Norte", tier: "easy" },
    { country: "México", capital: "Cidade do México", flag: "🇲🇽", continent: "América do Norte", tier: "easy" },
    { country: "Portugal", capital: "Lisboa", flag: "🇵🇹", continent: "Europa", tier: "easy" },
    { country: "Espanha", capital: "Madri", flag: "🇪🇸", continent: "Europa", tier: "easy" },
    { country: "França", capital: "Paris", flag: "🇫🇷", continent: "Europa", tier: "easy" },
    { country: "Itália", capital: "Roma", flag: "🇮🇹", continent: "Europa", tier: "easy" },
    { country: "Alemanha", capital: "Berlim", flag: "🇩🇪", continent: "Europa", tier: "easy" },
    { country: "Reino Unido", capital: "Londres", flag: "🇬🇧", continent: "Europa", tier: "easy" },
    { country: "Japão", capital: "Tóquio", flag: "🇯🇵", continent: "Ásia", tier: "easy" },
    { country: "China", capital: "Pequim", flag: "🇨🇳", continent: "Ásia", tier: "easy" },
    { country: "Egito", capital: "Cairo", flag: "🇪🇬", continent: "África", tier: "easy" },
    { country: "Austrália", capital: "Camberra", flag: "🇦🇺", continent: "Oceania", tier: "easy" },
    { country: "Rússia", capital: "Moscou", flag: "🇷🇺", continent: "Europa/Ásia", tier: "easy" },

    // Medium: intermediate world geography
    { country: "Chile", capital: "Santiago", flag: "🇨🇱", continent: "América do Sul", tier: "medium" },
    { country: "Colômbia", capital: "Bogotá", flag: "🇨🇴", continent: "América do Sul", tier: "medium" },
    { country: "Peru", capital: "Lima", flag: "🇵🇪", continent: "América do Sul", tier: "medium" },
    { country: "Uruguai", capital: "Montevidéu", flag: "🇺🇾", continent: "América do Sul", tier: "medium" },
    { country: "Grécia", capital: "Atenas", flag: "🇬🇷", continent: "Europa", tier: "medium" },
    { country: "Países Baixos", capital: "Amsterdã", flag: "🇳🇱", continent: "Europa", tier: "medium" },
    { country: "Suíça", capital: "Berna", flag: "🇨🇭", continent: "Europa", tier: "medium" },
    { country: "Suécia", capital: "Estocolmo", flag: "🇸🇪", continent: "Europa", tier: "medium" },
    { country: "Noruega", capital: "Oslo", flag: "🇳🇴", continent: "Europa", tier: "medium" },
    { country: "Coreia do Sul", capital: "Seul", flag: "🇰🇷", continent: "Ásia", tier: "medium" },
    { country: "Índia", capital: "Nova Délhi", flag: "🇮🇳", continent: "Ásia", tier: "medium" },
    { country: "Turquia", capital: "Ancara", flag: "🇹🇷", continent: "Ásia/Europa", tier: "medium" },
    { country: "África do Sul", capital: "Pretória", flag: "🇿🇦", continent: "África", tier: "medium" },
    { country: "Marrocos", capital: "Rabat", flag: "🇲🇦", continent: "África", tier: "medium" },
    { country: "Nova Zelândia", capital: "Wellington", flag: "🇳🇿", continent: "Oceania", tier: "medium" },
    { country: "Irlanda", capital: "Dublin", flag: "🇮🇪", continent: "Europa", tier: "medium" },

    // Hard: trickier capitals & flags
    { country: "Islândia", capital: "Reykjavík", flag: "🇮🇸", continent: "Europa", tier: "hard" },
    { country: "Finlândia", capital: "Helsinque", flag: "🇫🇮", continent: "Europa", tier: "hard" },
    { country: "Hungria", capital: "Budapeste", flag: "🇭🇺", continent: "Europa", tier: "hard" },
    { country: "República Tcheca", capital: "Praga", flag: "🇨🇿", continent: "Europa", tier: "hard" },
    { country: "Tailândia", capital: "Bangkok", flag: "🇹🇭", continent: "Ásia", tier: "hard" },
    { country: "Vietnã", capital: "Hanói", flag: "🇻🇳", continent: "Ásia", tier: "hard" },
    { country: "Indonésia", capital: "Jacarta", flag: "🇮🇩", continent: "Ásia", tier: "hard" },
    { country: "Quênia", capital: "Nairóbi", flag: "🇰🇪", continent: "África", tier: "hard" },
    { country: "Nigéria", capital: "Abuja", flag: "🇳🇬", continent: "África", tier: "hard" },
    { country: "Etiópia", capital: "Adis Abeba", flag: "🇪🇹", continent: "África", tier: "hard" },
    { country: "Cazaquistão", capital: "Astana", flag: "🇰🇿", continent: "Ásia", tier: "hard" },
    { country: "Equador", capital: "Quito", flag: "🇪🇨", continent: "América do Sul", tier: "hard" },
    { country: "Bolívia", capital: "Sucre", flag: "🇧🇴", continent: "América do Sul", tier: "hard" },
    { country: "Croácia", capital: "Zagreb", flag: "🇭🇷", continent: "Europa", tier: "hard" },
    { country: "Filipinas", capital: "Manila", flag: "🇵🇭", continent: "Ásia", tier: "hard" },
    { country: "Polônia", capital: "Varsóvia", flag: "🇵🇱", continent: "Europa", tier: "hard" },
  ];

  const state = {
    topic: "mixed",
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
    lastCountryName: null,
  };

  // Elements
  const homeScreen = document.getElementById("screen-home");
  const geoShell = document.getElementById("geo-game-shell");
  const openGeoBtn = document.getElementById("open-geo-btn");
  const backHomeBtn = document.getElementById("geo-back-home-btn");
  const backHomeResultBtn = document.getElementById("geo-back-home-result-btn");

  const screens = {
    setup: document.getElementById("geo-screen-setup"),
    play: document.getElementById("geo-screen-play"),
    result: document.getElementById("geo-screen-result"),
  };

  const bestScoreBadge = document.getElementById("geo-best-score-badge");
  const soundToggleBtn = document.getElementById("geo-sound-toggle");
  const startBtn = document.getElementById("geo-start-btn");
  const quitBtn = document.getElementById("geo-quit-btn");
  const playAgainBtn = document.getElementById("geo-play-again-btn");
  const changeSettingsBtn = document.getElementById("geo-change-settings-btn");

  const hudScore = document.getElementById("geo-hud-score");
  const hudTimerBox = document.getElementById("geo-hud-timer-box");
  const hudTimerLabel = document.getElementById("geo-hud-timer-label");
  const hudTimer = document.getElementById("geo-hud-timer");
  const hudStreak = document.getElementById("geo-hud-streak");
  const timerBarWrap = document.getElementById("geo-timer-bar-wrap");
  const timerBar = document.getElementById("geo-timer-bar");

  const questionBox = document.getElementById("geo-question-box");
  const questionTag = document.getElementById("geo-question-tag");
  const flagDisplay = document.getElementById("geo-flag-display");
  const promptText = document.getElementById("geo-prompt-text");
  const feedbackLine = document.getElementById("geo-feedback-line");

  const optionsGrid = document.getElementById("geo-options-grid");
  const optionButtons = Array.from(optionsGrid.querySelectorAll(".option-btn"));

  const resultEmoji = document.getElementById("geo-result-emoji");
  const resultMessage = document.getElementById("geo-result-message");
  const newRecordBadge = document.getElementById("geo-new-record-badge");
  const resScore = document.getElementById("geo-res-score");
  const resCorrect = document.getElementById("geo-res-correct");
  const resAccuracy = document.getElementById("geo-res-accuracy");
  const resStreak = document.getElementById("geo-res-streak");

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
    soundToggleBtn.title = state.soundEnabled ? "Som ligado" : "Som desligado";
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("is-active", key === name);
    });
  }

  function showHome() {
    if (state.isPlaying) finishGame("quit");
    homeScreen.classList.add("is-active");
    geoShell.classList.add("is-hidden");
  }

  function openGeoGame() {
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
    geoShell.classList.remove("is-hidden");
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
      return COUNTRIES.filter((c) => c.tier === "easy");
    }
    if (state.difficulty === "medium") {
      return COUNTRIES.filter((c) => c.tier === "easy" || c.tier === "medium");
    }
    return COUNTRIES;
  }

  function generateQuestion() {
    const pool = getPool();
    const candidates = pool.filter((c) => c.country !== state.lastCountryName);
    const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    state.lastCountryName = target.country;

    const kind =
      state.topic === "mixed"
        ? Math.random() < 0.5
          ? "capitals"
          : "flags"
        : state.topic;

    const distractors = shuffle(pool.filter((c) => c.country !== target.country)).slice(0, 3);

    if (kind === "capitals") {
      const options = shuffle([target.capital, ...distractors.map((d) => d.capital)]);
      return {
        flag: target.flag,
        prompt: `Qual é a capital de ${target.country}?`,
        correctAnswer: target.capital,
        options,
        fact: `${target.capital} é a capital de ${target.country} (${target.continent}).`,
      };
    }

    const options = shuffle([target.country, ...distractors.map((d) => d.country)]);
    return {
      flag: target.flag,
      prompt: "De qual país é esta bandeira?",
      correctAnswer: target.country,
      options,
      fact: `Bandeira de ${target.country} — capital ${target.capital} (${target.continent}).`,
    };
  }

  function renderQuestion() {
    state.questionNumber += 1;
    state.currentQuestion = generateQuestion();
    state.isLocked = false;

    questionTag.textContent = `Questão ${state.questionNumber}`;
    flagDisplay.textContent = state.currentQuestion.flag;
    promptText.textContent = state.currentQuestion.prompt;
    feedbackLine.textContent = "";
    feedbackLine.className = "feedback-line geo-feedback-line";
    questionBox.classList.remove("is-correct", "is-wrong");

    optionButtons.forEach((btn, idx) => {
      const val = state.currentQuestion.options[idx];
      btn.dataset.value = val;
      btn.querySelector(".option-val").textContent = val;
      btn.disabled = false;
      btn.classList.remove("is-correct", "is-wrong");
    });
  }

  function updateHUD() {
    hudScore.textContent = String(state.score);
    hudStreak.textContent = `${state.streak} 🔥`;

    if (state.mode === "timed") {
      hudTimerLabel.textContent = "Tempo";
      hudTimer.textContent = `${state.timeLeft}s`;
      hudTimerBox.classList.toggle("is-low", state.timeLeft <= 10);
      timerBarWrap.classList.remove("is-hidden");
      const pct = Math.max(0, (state.timeLeft / ROUND_DURATION_SECONDS) * 100);
      timerBar.style.width = `${pct}%`;
    } else {
      hudTimerLabel.textContent = "Modo";
      hudTimer.textContent = "Livre";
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
    state.lastCountryName = null;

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

  function handleAnswer(selectedValue, clickedBtn) {
    if (!state.isPlaying || state.isLocked || !state.currentQuestion) return;
    state.isLocked = true;

    const isCorrect = selectedValue === state.currentQuestion.correctAnswer;

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      const diffBonus = state.difficulty === "hard" ? 15 : state.difficulty === "medium" ? 12 : 10;
      const streakBonus = Math.min(state.streak - 1, 5) * 2;
      state.score += diffBonus + streakBonus;

      playTone("correct");
      questionBox.classList.add("is-correct");
      feedbackLine.textContent = `✅ ${state.currentQuestion.fact}`;
      feedbackLine.classList.add("is-correct");
      if (clickedBtn) clickedBtn.classList.add("is-correct");
    } else {
      state.wrongCount += 1;
      state.streak = 0;
      playTone("wrong");
      questionBox.classList.add("is-wrong");
      feedbackLine.textContent = `❌ ${state.currentQuestion.fact}`;
      feedbackLine.classList.add("is-wrong");
      if (clickedBtn) clickedBtn.classList.add("is-wrong");
      optionButtons.forEach((btn) => {
        if (btn.dataset.value === state.currentQuestion.correctAnswer) {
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
    }, isCorrect ? 950 : 1450);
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
      resultEmoji.textContent = "🧭";
      resultMessage.textContent = "Continue explorando para conhecer novos países!";
    } else if (accuracy >= 85 && state.correctCount >= 6) {
      resultEmoji.textContent = "🌍";
      resultMessage.textContent = "Excelente! Você conhece o mundo muito bem!";
    } else if (accuracy >= 60) {
      resultEmoji.textContent = "✈️";
      resultMessage.textContent = "Boa viagem! Cada rodada ensina um pouco mais.";
    } else {
      resultEmoji.textContent = "🗺️";
      resultMessage.textContent = "Bom treino! Tente novamente para fixar as capitais.";
    }

    showScreen("result");
  }

  // Setup selectors
  document.querySelectorAll("[data-geo-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.geoGroup;
      const value = btn.dataset.value;
      state[group] = value;

      document.querySelectorAll(`[data-geo-group="${group}"]`).forEach((sibling) => {
        sibling.classList.toggle("is-selected", sibling === btn);
      });
    });
  });

  openGeoBtn.addEventListener("click", openGeoGame);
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

  loadPreferences();
})();
