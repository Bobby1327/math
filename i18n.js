(() => {
  "use strict";

  const STORAGE_KEY_LANG = "klyve_lang_v1";

  const TRANSLATIONS = {
    "pt-BR": {
      // Home
      homeSubtitle: "Escolha um jogo para começar",
      playCta: "Jogar →",
      mathCardTitle: "Contas",
      mathCardDesc: "Soma, subtração, multiplicação e divisão contra o tempo.",
      geoCardTitle: "Geografia",
      geoCardDesc: "Aprenda capitais, bandeiras e continentes do mundo.",
      chemCardTitle: "Elementos",
      chemCardDesc: "Descubra os símbolos químicos da tabela periódica.",
      creditsLabel: "Integrantes:",

      // Shared UI
      backHome: "← KlyveGames",
      backHomeShort: "← Início",
      record: "Recorde",
      soundOn: "Som ligado",
      soundOff: "Som desligado",
      points: "Pontos",
      time: "Tempo",
      modeLabel: "Modo",
      freeModeName: "Livre",
      streak: "Sequência",
      quit: "Encerrar",
      playAgain: "Jogar Novamente",
      changeSettings: "Mudar Opções",
      newRecord: "Novo Recorde! 🎉",
      statScore: "Pontuação",
      statCorrect: "Acertos",
      statAccuracy: "Precisão",
      statStreak: "Melhor sequência",
      keysHint: "Dica: você pode usar as teclas <strong>1</strong>, <strong>2</strong>, <strong>3</strong> e <strong>4</strong> no teclado.",
      questionN: (n) => `Questão ${n}`,

      // Math game
      mathTitle: "Contas",
      mathSubtitle: "Jogo de matemática",
      mathSetupTitle: "Escolha como quer jogar",
      mathSetupSub: "Configure o desafio e clique em começar.",
      mathOps: "Operações",
      opAll: "Misturado",
      opAdd: "Soma",
      opSub: "Subtração",
      opMul: "Multiplicação",
      opDiv: "Divisão",
      difficulty: "Dificuldade",
      easy: "Fácil",
      medium: "Médio",
      hard: "Difícil",
      impossibleBtn: "💀 Impossível",
      brunoNote: "💀 <strong>Modo Impossível:</strong> 30s por questão, pontuação extra (+30 pts) e <strong>errou, acabou!</strong>",
      gameMode: "Modo de jogo",
      timed60: "⏱️ 60s",
      freeMode: "♾️ Livre",
      howToAnswer: "Como responder",
      fourOptions: "🎯 4 Opções",
      typeAnswer: "⌨️ Digitar",
      startGame: "Começar Jogo",
      typePlaceholder: "Digite a resposta...",
      submitAnswer: "Responder",
      typeHint: "Dica: digite o número e aperte <strong>Enter</strong>.",
      mathCorrect: (pts) => `Boa! +${pts} pontos`,
      mathWrongBruno: (ans) => `💀 Errou! A resposta era ${ans}. Fim de jogo!`,
      mathWrong: (ans) => `Ops! A resposta era ${ans}`,
      mathTimeBruno: "⏱️ Tempo esgotado no Modo Impossível!",
      mathResultHeading: "Fim de Jogo!",
      mathResZero: "Não desanime! Pratique mais uma rodada.",
      mathResBruno: "Você sobreviveu ao Modo Impossível!",
      mathResGreat: "Incrível! Você mandou muito bem!",
      mathResGood: "Bom trabalho! Continue treinando para bater seu recorde.",
      mathResOk: "Boa tentativa! Que tal tentar mais uma vez?",

      // Geography game
      geoTitle: "Geografia",
      geoSubtitle: "Capitais e bandeiras",
      geoSetupTitle: "Explore o mundo jogando",
      geoSetupSub: "Escolha o tema e aprenda capitais, bandeiras e continentes.",
      geoTopic: "Tema",
      geoTopicMixed: "Misturado",
      geoTopicCapitals: "Capitais",
      geoTopicFlags: "Bandeiras",
      geoTopicContinents: "Continentes",
      geoStart: "Começar Viagem",
      geoPromptCapital: (country) => `Qual é a capital de ${country}?`,
      geoPromptFlag: "De qual país é esta bandeira?",
      geoPromptContinent: (country) => `Em qual continente fica ${country}?`,
      geoFactCapital: (capital, country, continent) => `${capital} é a capital de ${country} (${continent}).`,
      geoFactFlag: (country, capital, continent) => `Bandeira de ${country} — capital ${capital} (${continent}).`,
      geoFactContinent: (country, continent, capital) => `${country} fica na ${continent} (capital: ${capital}).`,
      geoResultHeading: "Fim da Viagem!",
      geoResZero: "Continue explorando para conhecer novos países!",
      geoResGreat: "Excelente! Você conhece o mundo muito bem!",
      geoResGood: "Boa viagem! Cada rodada ensina um pouco mais.",
      geoResOk: "Bom treino! Tente novamente para fixar as capitais.",
      geoTimed45: "⏱️ 45s",
      geoTimed50: "⏱️ 50s",
      geoTimed60: "⏱️ 60s",

      // Chemistry / Elements game
      chemTitle: "Elementos",
      chemSubtitle: "Tabela periódica",
      chemSetupTitle: "Aprenda os elementos químicos",
      chemSetupSub: "Identifique símbolos, nomes e números atômicos.",
      chemTopic: "Tipo de pergunta",
      chemTopicMixed: "Misturado",
      chemTopicToName: "Símbolo → Nome",
      chemTopicToSymbol: "Nome → Símbolo",
      chemTopicAtomic: "Nº Atômico",
      chemStart: "Começar Experimento",
      chemPrompt: (symbol) => `Qual elemento tem o símbolo "${symbol}"?`,
      chemPromptSymbol: (name) => `Qual é o símbolo de ${name}?`,
      chemPromptAtomic: (num) => `Qual elemento tem número atômico ${num}?`,
      chemAtomicLabel: (num) => `Nº atômico ${num}`,
      chemResultHeading: "Fim do Experimento!",
      chemResZero: "Continue explorando a tabela periódica!",
      chemResGreat: "Brilhante! Você domina os elementos químicos!",
      chemResGood: "Muito bom! Cada rodada fixa novos símbolos.",
      chemResOk: "Bom começo! Tente mais uma vez para memorizar.",
    },

    en: {
      // Home
      homeSubtitle: "Choose a game to start",
      playCta: "Play →",
      mathCardTitle: "Math",
      mathCardDesc: "Addition, subtraction, multiplication, and division against the clock.",
      geoCardTitle: "Geography",
      geoCardDesc: "Learn world capitals, flags, and continents.",
      chemCardTitle: "Elements",
      chemCardDesc: "Learn chemical symbols from the periodic table.",
      creditsLabel: "Team:",

      // Shared UI
      backHome: "← KlyveGames",
      backHomeShort: "← Home",
      record: "Best",
      soundOn: "Sound on",
      soundOff: "Sound off",
      points: "Score",
      time: "Time",
      modeLabel: "Mode",
      freeModeName: "Free",
      streak: "Streak",
      quit: "Quit",
      playAgain: "Play Again",
      changeSettings: "Change Options",
      newRecord: "New Record! 🎉",
      statScore: "Score",
      statCorrect: "Correct",
      statAccuracy: "Accuracy",
      statStreak: "Best streak",
      keysHint: "Tip: you can use keys <strong>1</strong>, <strong>2</strong>, <strong>3</strong>, and <strong>4</strong> on your keyboard.",
      questionN: (n) => `Question ${n}`,

      // Math game
      mathTitle: "Math",
      mathSubtitle: "Math challenge",
      mathSetupTitle: "Choose how to play",
      mathSetupSub: "Set up your challenge and click start.",
      mathOps: "Operations",
      opAll: "Mixed",
      opAdd: "Add",
      opSub: "Subtract",
      opMul: "Multiply",
      opDiv: "Divide",
      difficulty: "Difficulty",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      impossibleBtn: "💀 Impossible",
      brunoNote: "💀 <strong>Impossible Mode:</strong> 30s per question, bonus points (+30 pts), and <strong>one mistake ends it!</strong>",
      gameMode: "Game mode",
      timed60: "⏱️ 60s",
      freeMode: "♾️ Free",
      howToAnswer: "Answer style",
      fourOptions: "🎯 4 Options",
      typeAnswer: "⌨️ Type",
      startGame: "Start Game",
      typePlaceholder: "Type your answer...",
      submitAnswer: "Submit",
      typeHint: "Tip: type the number and press <strong>Enter</strong>.",
      mathCorrect: (pts) => `Nice! +${pts} points`,
      mathWrongBruno: (ans) => `💀 Wrong! The answer was ${ans}. Game over!`,
      mathWrong: (ans) => `Oops! The answer was ${ans}`,
      mathTimeBruno: "⏱️ Time's up in Impossible Mode!",
      mathResultHeading: "Game Over!",
      mathResZero: "Don't give up! Practice one more round.",
      mathResBruno: "You survived Impossible Mode!",
      mathResGreat: "Awesome! You crushed it!",
      mathResGood: "Great job! Keep practicing to beat your best.",
      mathResOk: "Nice try! Ready for another round?",

      // Geography game
      geoTitle: "Geography",
      geoSubtitle: "Capitals & flags",
      geoSetupTitle: "Explore the world by playing",
      geoSetupSub: "Pick a topic and learn capitals, flags, and continents.",
      geoTopic: "Topic",
      geoTopicMixed: "Mixed",
      geoTopicCapitals: "Capitals",
      geoTopicFlags: "Flags",
      geoTopicContinents: "Continents",
      geoStart: "Start Journey",
      geoPromptCapital: (country) => `What is the capital of ${country}?`,
      geoPromptFlag: "Which country does this flag belong to?",
      geoPromptContinent: (country) => `Which continent is ${country} in?`,
      geoFactCapital: (capital, country, continent) => `${capital} is the capital of ${country} (${continent}).`,
      geoFactFlag: (country, capital, continent) => `Flag of ${country} — capital ${capital} (${continent}).`,
      geoFactContinent: (country, continent, capital) => `${country} is in ${continent} (capital: ${capital}).`,
      geoResultHeading: "Journey Complete!",
      geoResZero: "Keep exploring to learn new countries!",
      geoResGreat: "Excellent! You know the world very well!",
      geoResGood: "Good trip! Every round teaches a bit more.",
      geoResOk: "Good practice! Try again to master the capitals.",
      geoTimed45: "⏱️ 45s",
      geoTimed50: "⏱️ 50s",
      geoTimed60: "⏱️ 60s",

      // Chemistry / Elements game
      chemTitle: "Elements",
      chemSubtitle: "Periodic table",
      chemSetupTitle: "Learn the chemical elements",
      chemSetupSub: "Identify symbols, names, and atomic numbers.",
      chemTopic: "Question type",
      chemTopicMixed: "Mixed",
      chemTopicToName: "Symbol → Name",
      chemTopicToSymbol: "Name → Symbol",
      chemTopicAtomic: "Atomic #",
      chemStart: "Start Experiment",
      chemPrompt: (symbol) => `Which element has the symbol "${symbol}"?`,
      chemPromptSymbol: (name) => `What is the symbol for ${name}?`,
      chemPromptAtomic: (num) => `Which element has atomic number ${num}?`,
      chemAtomicLabel: (num) => `Atomic #${num}`,
      chemResultHeading: "Experiment Complete!",
      chemResZero: "Keep exploring the periodic table!",
      chemResGreat: "Brilliant! You know your elements!",
      chemResGood: "Nice work! Every round reinforces new symbols.",
      chemResOk: "Good start! Play again to lock them in.",
    },
  };

  let currentLang = "pt-BR";
  try {
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    if (saved === "en" || saved === "pt-BR") {
      currentLang = saved;
    }
  } catch {
    // Ignore storage errors
  }

  const listeners = new Set();

  function getLang() {
    return currentLang;
  }

  function t(key, ...args) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS["pt-BR"];
    const val = dict[key];
    if (typeof val === "function") return val(...args);
    return val !== undefined ? val : key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val !== undefined) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      const val = t(key);
      if (val !== undefined) el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const val = t(key);
      if (val !== undefined) el.placeholder = val;
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.langBtn === currentLang);
    });
  }

  function setLang(lang) {
    if (lang !== "pt-BR" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // Ignore storage errors
    }
    applyStaticTranslations();
    listeners.forEach((fn) => fn(currentLang));
  }

  function onChange(fn) {
    listeners.add(fn);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.dataset.langBtn);
      });
    });
    applyStaticTranslations();
  });

  window.KlyveI18n = {
    getLang,
    setLang,
    t,
    onChange,
    applyStaticTranslations,
  };
})();
