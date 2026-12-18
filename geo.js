(() => {
  "use strict";

  const STORAGE_KEY_BEST = "klyve_geo_recorde_v1";
  const STORAGE_KEY_SOUND = "conta_rapida_som_v1";
  const DURATION_BY_DIFFICULTY = {
    easy: 60,
    medium: 50,
    hard: 45,
  };

  function t(key, ...args) {
    return window.KlyveI18n ? window.KlyveI18n.t(key, ...args) : key;
  }

  function lang() {
    return window.KlyveI18n ? window.KlyveI18n.getLang() : "pt-BR";
  }

  // Bilingual educational dataset
  const COUNTRIES = [
    // Easy
    { flag: "🇧🇷", tier: "easy", "pt-BR": { country: "Brasil", capital: "Brasília", continent: "América do Sul" }, en: { country: "Brazil", capital: "Brasília", continent: "South America" } },
    { flag: "🇦🇷", tier: "easy", "pt-BR": { country: "Argentina", capital: "Buenos Aires", continent: "América do Sul" }, en: { country: "Argentina", capital: "Buenos Aires", continent: "South America" } },
    { flag: "🇺🇸", tier: "easy", "pt-BR": { country: "Estados Unidos", capital: "Washington, D.C.", continent: "América do Norte" }, en: { country: "United States", capital: "Washington, D.C.", continent: "North America" } },
    { flag: "🇨🇦", tier: "easy", "pt-BR": { country: "Canadá", capital: "Ottawa", continent: "América do Norte" }, en: { country: "Canada", capital: "Ottawa", continent: "North America" } },
    { flag: "🇲🇽", tier: "easy", "pt-BR": { country: "México", capital: "Cidade do México", continent: "América do Norte" }, en: { country: "Mexico", capital: "Mexico City", continent: "North America" } },
    { flag: "🇵🇹", tier: "easy", "pt-BR": { country: "Portugal", capital: "Lisboa", continent: "Europa" }, en: { country: "Portugal", capital: "Lisbon", continent: "Europe" } },
    { flag: "🇪🇸", tier: "easy", "pt-BR": { country: "Espanha", capital: "Madri", continent: "Europa" }, en: { country: "Spain", capital: "Madrid", continent: "Europe" } },
    { flag: "🇫🇷", tier: "easy", "pt-BR": { country: "França", capital: "Paris", continent: "Europa" }, en: { country: "France", capital: "Paris", continent: "Europe" } },
    { flag: "🇮🇹", tier: "easy", "pt-BR": { country: "Itália", capital: "Roma", continent: "Europa" }, en: { country: "Italy", capital: "Rome", continent: "Europe" } },
    { flag: "🇩🇪", tier: "easy", "pt-BR": { country: "Alemanha", capital: "Berlim", continent: "Europa" }, en: { country: "Germany", capital: "Berlin", continent: "Europe" } },
    { flag: "🇬🇧", tier: "easy", "pt-BR": { country: "Reino Unido", capital: "Londres", continent: "Europa" }, en: { country: "United Kingdom", capital: "London", continent: "Europe" } },
    { flag: "🇯🇵", tier: "easy", "pt-BR": { country: "Japão", capital: "Tóquio", continent: "Ásia" }, en: { country: "Japan", capital: "Tokyo", continent: "Asia" } },
    { flag: "🇨🇳", tier: "easy", "pt-BR": { country: "China", capital: "Pequim", continent: "Ásia" }, en: { country: "China", capital: "Beijing", continent: "Asia" } },
    { flag: "🇪🇬", tier: "easy", "pt-BR": { country: "Egito", capital: "Cairo", continent: "África" }, en: { country: "Egypt", capital: "Cairo", continent: "Africa" } },
    { flag: "🇦🇺", tier: "easy", "pt-BR": { country: "Austrália", capital: "Camberra", continent: "Oceania" }, en: { country: "Australia", capital: "Canberra", continent: "Oceania" } },
    { flag: "🇷🇺", tier: "easy", "pt-BR": { country: "Rússia", capital: "Moscou", continent: "Europa" }, en: { country: "Russia", capital: "Moscow", continent: "Europe" } },
    { flag: "🇨🇺", tier: "easy", "pt-BR": { country: "Cuba", capital: "Havana", continent: "América do Norte" }, en: { country: "Cuba", capital: "Havana", continent: "North America" } },
    { flag: "🇻🇪", tier: "easy", "pt-BR": { country: "Venezuela", capital: "Caracas", continent: "América do Sul" }, en: { country: "Venezuela", capital: "Caracas", continent: "South America" } },
    { flag: "🇯🇲", tier: "easy", "pt-BR": { country: "Jamaica", capital: "Kingston", continent: "América do Norte" }, en: { country: "Jamaica", capital: "Kingston", continent: "North America" } },
    { flag: "🇸🇦", tier: "easy", "pt-BR": { country: "Arábia Saudita", capital: "Riade", continent: "Ásia" }, en: { country: "Saudi Arabia", capital: "Riyadh", continent: "Asia" } },

    // Medium
    { flag: "🇨🇱", tier: "medium", "pt-BR": { country: "Chile", capital: "Santiago", continent: "América do Sul" }, en: { country: "Chile", capital: "Santiago", continent: "South America" } },
    { flag: "🇨🇴", tier: "medium", "pt-BR": { country: "Colômbia", capital: "Bogotá", continent: "América do Sul" }, en: { country: "Colombia", capital: "Bogotá", continent: "South America" } },
    { flag: "🇵🇪", tier: "medium", "pt-BR": { country: "Peru", capital: "Lima", continent: "América do Sul" }, en: { country: "Peru", capital: "Lima", continent: "South America" } },
    { flag: "🇺🇾", tier: "medium", "pt-BR": { country: "Uruguai", capital: "Montevidéu", continent: "América do Sul" }, en: { country: "Uruguay", capital: "Montevideo", continent: "South America" } },
    { flag: "🇵🇾", tier: "medium", "pt-BR": { country: "Paraguai", capital: "Assunção", continent: "América do Sul" }, en: { country: "Paraguay", capital: "Asunción", continent: "South America" } },
    { flag: "🇬🇷", tier: "medium", "pt-BR": { country: "Grécia", capital: "Atenas", continent: "Europa" }, en: { country: "Greece", capital: "Athens", continent: "Europe" } },
    { flag: "🇳🇱", tier: "medium", "pt-BR": { country: "Países Baixos", capital: "Amsterdã", continent: "Europa" }, en: { country: "Netherlands", capital: "Amsterdam", continent: "Europe" } },
    { flag: "🇨🇭", tier: "medium", "pt-BR": { country: "Suíça", capital: "Berna", continent: "Europa" }, en: { country: "Switzerland", capital: "Bern", continent: "Europe" } },
    { flag: "🇸🇪", tier: "medium", "pt-BR": { country: "Suécia", capital: "Estocolmo", continent: "Europa" }, en: { country: "Sweden", capital: "Stockholm", continent: "Europe" } },
    { flag: "🇳🇴", tier: "medium", "pt-BR": { country: "Noruega", capital: "Oslo", continent: "Europa" }, en: { country: "Norway", capital: "Oslo", continent: "Europe" } },
    { flag: "🇩🇰", tier: "medium", "pt-BR": { country: "Dinamarca", capital: "Copenhague", continent: "Europa" }, en: { country: "Denmark", capital: "Copenhagen", continent: "Europe" } },
    { flag: "🇦🇹", tier: "medium", "pt-BR": { country: "Áustria", capital: "Viena", continent: "Europa" }, en: { country: "Austria", capital: "Vienna", continent: "Europe" } },
    { flag: "🇧🇪", tier: "medium", "pt-BR": { country: "Bélgica", capital: "Bruxelas", continent: "Europa" }, en: { country: "Belgium", capital: "Brussels", continent: "Europe" } },
    { flag: "🇮🇪", tier: "medium", "pt-BR": { country: "Irlanda", capital: "Dublin", continent: "Europa" }, en: { country: "Ireland", capital: "Dublin", continent: "Europe" } },
    { flag: "🇰🇷", tier: "medium", "pt-BR": { country: "Coreia do Sul", capital: "Seul", continent: "Ásia" }, en: { country: "South Korea", capital: "Seoul", continent: "Asia" } },
    { flag: "🇮🇳", tier: "medium", "pt-BR": { country: "Índia", capital: "Nova Délhi", continent: "Ásia" }, en: { country: "India", capital: "New Delhi", continent: "Asia" } },
    { flag: "🇹🇷", tier: "medium", "pt-BR": { country: "Turquia", capital: "Ancara", continent: "Ásia" }, en: { country: "Turkey", capital: "Ankara", continent: "Asia" } },
    { flag: "🇿🇦", tier: "medium", "pt-BR": { country: "África do Sul", capital: "Pretória", continent: "África" }, en: { country: "South Africa", capital: "Pretoria", continent: "Africa" } },
    { flag: "🇲🇦", tier: "medium", "pt-BR": { country: "Marrocos", capital: "Rabat", continent: "África" }, en: { country: "Morocco", capital: "Rabat", continent: "Africa" } },
    { flag: "🇳🇿", tier: "medium", "pt-BR": { country: "Nova Zelândia", capital: "Wellington", continent: "Oceania" }, en: { country: "New Zealand", capital: "Wellington", continent: "Oceania" } },
    { flag: "🇨🇷", tier: "medium", "pt-BR": { country: "Costa Rica", capital: "San José", continent: "América do Norte" }, en: { country: "Costa Rica", capital: "San José", continent: "North America" } },
    { flag: "🇵🇦", tier: "medium", "pt-BR": { country: "Panamá", capital: "Cidade do Panamá", continent: "América do Norte" }, en: { country: "Panama", capital: "Panama City", continent: "North America" } },
    { flag: "🇩🇴", tier: "medium", "pt-BR": { country: "República Dominicana", capital: "Santo Domingo", continent: "América do Norte" }, en: { country: "Dominican Republic", capital: "Santo Domingo", continent: "North America" } },
    { flag: "🇺🇦", tier: "medium", "pt-BR": { country: "Ucrânia", capital: "Kiev", continent: "Europa" }, en: { country: "Ukraine", capital: "Kyiv", continent: "Europe" } },
    { flag: "🇷🇴", tier: "medium", "pt-BR": { country: "Romênia", capital: "Bucareste", continent: "Europa" }, en: { country: "Romania", capital: "Bucharest", continent: "Europe" } },
    { flag: "🇧🇬", tier: "medium", "pt-BR": { country: "Bulgária", capital: "Sófia", continent: "Europa" }, en: { country: "Bulgaria", capital: "Sofia", continent: "Europe" } },
    { flag: "🇷🇸", tier: "medium", "pt-BR": { country: "Sérvia", capital: "Belgrado", continent: "Europa" }, en: { country: "Serbia", capital: "Belgrade", continent: "Europe" } },
    { flag: "🇲🇾", tier: "medium", "pt-BR": { country: "Malásia", capital: "Kuala Lumpur", continent: "Ásia" }, en: { country: "Malaysia", capital: "Kuala Lumpur", continent: "Asia" } },
    { flag: "🇸🇬", tier: "medium", "pt-BR": { country: "Singapura", capital: "Singapura", continent: "Ásia" }, en: { country: "Singapore", capital: "Singapore", continent: "Asia" } },
    { flag: "🇦🇪", tier: "medium", "pt-BR": { country: "Emirados Árabes Unidos", capital: "Abu Dhabi", continent: "Ásia" }, en: { country: "United Arab Emirates", capital: "Abu Dhabi", continent: "Asia" } },
    { flag: "🇶🇦", tier: "medium", "pt-BR": { country: "Catar", capital: "Doha", continent: "Ásia" }, en: { country: "Qatar", capital: "Doha", continent: "Asia" } },
    { flag: "🇩🇿", tier: "medium", "pt-BR": { country: "Argélia", capital: "Argel", continent: "África" }, en: { country: "Algeria", capital: "Algiers", continent: "Africa" } },
    { flag: "🇹🇳", tier: "medium", "pt-BR": { country: "Tunísia", capital: "Túnis", continent: "África" }, en: { country: "Tunisia", capital: "Tunis", continent: "Africa" } },
    { flag: "🇦🇴", tier: "medium", "pt-BR": { country: "Angola", capital: "Luanda", continent: "África" }, en: { country: "Angola", capital: "Luanda", continent: "Africa" } },
    { flag: "🇲🇿", tier: "medium", "pt-BR": { country: "Moçambique", capital: "Maputo", continent: "África" }, en: { country: "Mozambique", capital: "Maputo", continent: "Africa" } },

    // Hard: trickier capitals, similar flags, and less obvious countries
    { flag: "🇮🇸", tier: "hard", "pt-BR": { country: "Islândia", capital: "Reykjavík", continent: "Europa" }, en: { country: "Iceland", capital: "Reykjavík", continent: "Europe" } },
    { flag: "🇫🇮", tier: "hard", "pt-BR": { country: "Finlândia", capital: "Helsinque", continent: "Europa" }, en: { country: "Finland", capital: "Helsinki", continent: "Europe" } },
    { flag: "🇭🇺", tier: "hard", "pt-BR": { country: "Hungria", capital: "Budapeste", continent: "Europa" }, en: { country: "Hungary", capital: "Budapest", continent: "Europe" } },
    { flag: "🇨🇿", tier: "hard", "pt-BR": { country: "República Tcheca", capital: "Praga", continent: "Europa" }, en: { country: "Czechia", capital: "Prague", continent: "Europe" } },
    { flag: "🇵🇱", tier: "hard", "pt-BR": { country: "Polônia", capital: "Varsóvia", continent: "Europa" }, en: { country: "Poland", capital: "Warsaw", continent: "Europe" } },
    { flag: "🇭🇷", tier: "hard", "pt-BR": { country: "Croácia", capital: "Zagreb", continent: "Europa" }, en: { country: "Croatia", capital: "Zagreb", continent: "Europe" } },
    { flag: "🇪🇪", tier: "hard", "pt-BR": { country: "Estônia", capital: "Tallinn", continent: "Europa" }, en: { country: "Estonia", capital: "Tallinn", continent: "Europe" } },
    { flag: "🇱🇻", tier: "hard", "pt-BR": { country: "Letônia", capital: "Riga", continent: "Europa" }, en: { country: "Latvia", capital: "Riga", continent: "Europe" } },
    { flag: "🇱🇹", tier: "hard", "pt-BR": { country: "Lituânia", capital: "Vilnius", continent: "Europa" }, en: { country: "Lithuania", capital: "Vilnius", continent: "Europe" } },
    { flag: "🇸🇮", tier: "hard", "pt-BR": { country: "Eslovênia", capital: "Liubliana", continent: "Europa" }, en: { country: "Slovenia", capital: "Ljubljana", continent: "Europe" } },
    { flag: "🇸🇰", tier: "hard", "pt-BR": { country: "Eslováquia", capital: "Bratislava", continent: "Europa" }, en: { country: "Slovakia", capital: "Bratislava", continent: "Europe" } },
    { flag: "🇹🇭", tier: "hard", "pt-BR": { country: "Tailândia", capital: "Bangkok", continent: "Ásia" }, en: { country: "Thailand", capital: "Bangkok", continent: "Asia" } },
    { flag: "🇻🇳", tier: "hard", "pt-BR": { country: "Vietnã", capital: "Hanói", continent: "Ásia" }, en: { country: "Vietnam", capital: "Hanoi", continent: "Asia" } },
    { flag: "🇮🇩", tier: "hard", "pt-BR": { country: "Indonésia", capital: "Jacarta", continent: "Ásia" }, en: { country: "Indonesia", capital: "Jakarta", continent: "Asia" } },
    { flag: "🇵🇭", tier: "hard", "pt-BR": { country: "Filipinas", capital: "Manila", continent: "Ásia" }, en: { country: "Philippines", capital: "Manila", continent: "Asia" } },
    { flag: "🇰🇿", tier: "hard", "pt-BR": { country: "Cazaquistão", capital: "Astana", continent: "Ásia" }, en: { country: "Kazakhstan", capital: "Astana", continent: "Asia" } },
    { flag: "🇺🇿", tier: "hard", "pt-BR": { country: "Uzbequistão", capital: "Tashkent", continent: "Ásia" }, en: { country: "Uzbekistan", capital: "Tashkent", continent: "Asia" } },
    { flag: "🇱🇦", tier: "hard", "pt-BR": { country: "Laos", capital: "Vientiane", continent: "Ásia" }, en: { country: "Laos", capital: "Vientiane", continent: "Asia" } },
    { flag: "🇧🇹", tier: "hard", "pt-BR": { country: "Butão", capital: "Thimphu", continent: "Ásia" }, en: { country: "Bhutan", capital: "Thimphu", continent: "Asia" } },
    { flag: "🇬🇪", tier: "hard", "pt-BR": { country: "Geórgia", capital: "Tbilisi", continent: "Ásia" }, en: { country: "Georgia", capital: "Tbilisi", continent: "Asia" } },
    { flag: "🇦🇲", tier: "hard", "pt-BR": { country: "Armênia", capital: "Yerevan", continent: "Ásia" }, en: { country: "Armenia", capital: "Yerevan", continent: "Asia" } },
    { flag: "🇰🇪", tier: "hard", "pt-BR": { country: "Quênia", capital: "Nairóbi", continent: "África" }, en: { country: "Kenya", capital: "Nairobi", continent: "Africa" } },
    { flag: "🇳🇬", tier: "hard", "pt-BR": { country: "Nigéria", capital: "Abuja", continent: "África" }, en: { country: "Nigeria", capital: "Abuja", continent: "Africa" } },
    { flag: "🇪🇹", tier: "hard", "pt-BR": { country: "Etiópia", capital: "Adis Abeba", continent: "África" }, en: { country: "Ethiopia", capital: "Addis Ababa", continent: "Africa" } },
    { flag: "🇸🇳", tier: "hard", "pt-BR": { country: "Senegal", capital: "Dacar", continent: "África" }, en: { country: "Senegal", capital: "Dakar", continent: "Africa" } },
    { flag: "🇬🇭", tier: "hard", "pt-BR": { country: "Gana", capital: "Acra", continent: "África" }, en: { country: "Ghana", capital: "Accra", continent: "Africa" } },
    { flag: "🇹🇿", tier: "hard", "pt-BR": { country: "Tanzânia", capital: "Dodoma", continent: "África" }, en: { country: "Tanzania", capital: "Dodoma", continent: "Africa" } },
    { flag: "🇳🇦", tier: "hard", "pt-BR": { country: "Namíbia", capital: "Windhoek", continent: "África" }, en: { country: "Namibia", capital: "Windhoek", continent: "Africa" } },
    { flag: "🇪🇨", tier: "hard", "pt-BR": { country: "Equador", capital: "Quito", continent: "América do Sul" }, en: { country: "Ecuador", capital: "Quito", continent: "South America" } },
    { flag: "🇧🇴", tier: "hard", "pt-BR": { country: "Bolívia", capital: "Sucre", continent: "América do Sul" }, en: { country: "Bolivia", capital: "Sucre", continent: "South America" } },
    { flag: "🇸🇷", tier: "hard", "pt-BR": { country: "Suriname", capital: "Paramaribo", continent: "América do Sul" }, en: { country: "Suriname", capital: "Paramaribo", continent: "South America" } },
    { flag: "🇬🇾", tier: "hard", "pt-BR": { country: "Guiana", capital: "Georgetown", continent: "América do Sul" }, en: { country: "Guyana", capital: "Georgetown", continent: "South America" } },
    { flag: "🇧🇾", tier: "hard", "pt-BR": { country: "Bielorrússia", capital: "Minsk", continent: "Europa" }, en: { country: "Belarus", capital: "Minsk", continent: "Europe" } },
    { flag: "🇲🇩", tier: "hard", "pt-BR": { country: "Moldávia", capital: "Chisinau", continent: "Europa" }, en: { country: "Moldova", capital: "Chișinău", continent: "Europe" } },
    { flag: "🇦🇱", tier: "hard", "pt-BR": { country: "Albânia", capital: "Tirana", continent: "Europa" }, en: { country: "Albania", capital: "Tirana", continent: "Europe" } },
    { flag: "🇲🇰", tier: "hard", "pt-BR": { country: "Macedônia do Norte", capital: "Escópia", continent: "Europa" }, en: { country: "North Macedonia", capital: "Skopje", continent: "Europe" } },
    { flag: "🇲🇪", tier: "hard", "pt-BR": { country: "Montenegro", capital: "Podgorica", continent: "Europa" }, en: { country: "Montenegro", capital: "Podgorica", continent: "Europe" } },
    { flag: "🇧🇦", tier: "hard", "pt-BR": { country: "Bósnia e Herzegovina", capital: "Sarajevo", continent: "Europa" }, en: { country: "Bosnia and Herzegovina", capital: "Sarajevo", continent: "Europe" } },
    { flag: "🇱🇺", tier: "hard", "pt-BR": { country: "Luxemburgo", capital: "Luxemburgo", continent: "Europa" }, en: { country: "Luxembourg", capital: "Luxembourg", continent: "Europe" } },
    { flag: "🇲🇹", tier: "hard", "pt-BR": { country: "Malta", capital: "Valeta", continent: "Europa" }, en: { country: "Malta", capital: "Valletta", continent: "Europe" } },
    { flag: "🇨🇾", tier: "hard", "pt-BR": { country: "Chipre", capital: "Nicósia", continent: "Europa" }, en: { country: "Cyprus", capital: "Nicosia", continent: "Europe" } },
    { flag: "🇦🇿", tier: "hard", "pt-BR": { country: "Azerbaijão", capital: "Baku", continent: "Ásia" }, en: { country: "Azerbaijan", capital: "Baku", continent: "Asia" } },
    { flag: "🇳🇵", tier: "hard", "pt-BR": { country: "Nepal", capital: "Catmandu", continent: "Ásia" }, en: { country: "Nepal", capital: "Kathmandu", continent: "Asia" } },
    { flag: "🇲🇲", tier: "hard", "pt-BR": { country: "Mianmar", capital: "Naypyidaw", continent: "Ásia" }, en: { country: "Myanmar", capital: "Naypyidaw", continent: "Asia" } },
    { flag: "🇰🇭", tier: "hard", "pt-BR": { country: "Camboja", capital: "Phnom Penh", continent: "Ásia" }, en: { country: "Cambodia", capital: "Phnom Penh", continent: "Asia" } },
    { flag: "🇲🇳", tier: "hard", "pt-BR": { country: "Mongólia", capital: "Ulaanbaatar", continent: "Ásia" }, en: { country: "Mongolia", capital: "Ulaanbaatar", continent: "Asia" } },
    { flag: "🇯🇴", tier: "hard", "pt-BR": { country: "Jordânia", capital: "Amã", continent: "Ásia" }, en: { country: "Jordan", capital: "Amman", continent: "Asia" } },
    { flag: "🇴🇲", tier: "hard", "pt-BR": { country: "Omã", capital: "Mascate", continent: "Ásia" }, en: { country: "Oman", capital: "Muscat", continent: "Asia" } },
    { flag: "🇵🇰", tier: "hard", "pt-BR": { country: "Paquistão", capital: "Islamabad", continent: "Ásia" }, en: { country: "Pakistan", capital: "Islamabad", continent: "Asia" } },
    { flag: "🇧🇩", tier: "hard", "pt-BR": { country: "Bangladesh", capital: "Daca", continent: "Ásia" }, en: { country: "Bangladesh", capital: "Dhaka", continent: "Asia" } },
    { flag: "🇺🇬", tier: "hard", "pt-BR": { country: "Uganda", capital: "Campala", continent: "África" }, en: { country: "Uganda", capital: "Kampala", continent: "Africa" } },
    { flag: "🇷🇼", tier: "hard", "pt-BR": { country: "Ruanda", capital: "Kigali", continent: "África" }, en: { country: "Rwanda", capital: "Kigali", continent: "Africa" } },
    { flag: "🇲🇬", tier: "hard", "pt-BR": { country: "Madagascar", capital: "Antananarivo", continent: "África" }, en: { country: "Madagascar", capital: "Antananarivo", continent: "Africa" } },
    { flag: "🇧🇼", tier: "hard", "pt-BR": { country: "Botsuana", capital: "Gaborone", continent: "África" }, en: { country: "Botswana", capital: "Gaborone", continent: "Africa" } },
    { flag: "🇿🇼", tier: "hard", "pt-BR": { country: "Zimbábue", capital: "Harare", continent: "África" }, en: { country: "Zimbabwe", capital: "Harare", continent: "Africa" } },
    { flag: "🇫🇯", tier: "hard", "pt-BR": { country: "Fiji", capital: "Suva", continent: "Oceania" }, en: { country: "Fiji", capital: "Suva", continent: "Oceania" } },
    { flag: "🇵🇬", tier: "hard", "pt-BR": { country: "Papua-Nova Guiné", capital: "Port Moresby", continent: "Oceania" }, en: { country: "Papua New Guinea", capital: "Port Moresby", continent: "Oceania" } },
    { flag: "🇼🇸", tier: "hard", "pt-BR": { country: "Samoa", capital: "Apia", continent: "Oceania" }, en: { country: "Samoa", capital: "Apia", continent: "Oceania" } },
  ];

  const CONTINENTS = [
    { id: "sa", "pt-BR": "América do Sul", en: "South America" },
    { id: "na", "pt-BR": "América do Norte", en: "North America" },
    { id: "eu", "pt-BR": "Europa", en: "Europe" },
    { id: "as", "pt-BR": "Ásia", en: "Asia" },
    { id: "af", "pt-BR": "África", en: "Africa" },
    { id: "oc", "pt-BR": "Oceania", en: "Oceania" },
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
    timeLeft: 60,
    roundDuration: 60,
    timerId: null,
    advanceTimeoutId: null,
    isLocked: false,
    isPlaying: false,
    currentQuestion: null,
    lastFlag: null,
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
  const timedBtn = document.getElementById("geo-timed-btn");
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
    updateTimedButtonLabel();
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

  function updateTimedButtonLabel() {
    const secs = DURATION_BY_DIFFICULTY[state.difficulty] || 60;
    const key = secs === 45 ? "geoTimed45" : secs === 50 ? "geoTimed50" : "geoTimed60";
    timedBtn.textContent = t(key);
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
      return COUNTRIES.filter((c) => c.tier === "medium");
    }
    return COUNTRIES.filter((c) => c.tier === "hard");
  }

  function pickDistractors(target, pool) {
    // Prefer same-continent distractors on medium/hard so options are trickier
    const sameContinent = shuffle(
      COUNTRIES.filter(
        (c) =>
          c.flag !== target.flag &&
          c["pt-BR"].continent === target["pt-BR"].continent &&
          (state.difficulty === "easy" ? c.tier === "easy" : c.tier !== "easy")
      )
    );
    const fallbackPool = shuffle(pool.filter((c) => c.flag !== target.flag));
    const combined = [...sameContinent];
    for (const item of fallbackPool) {
      if (combined.length >= 3) break;
      if (!combined.some((x) => x.flag === item.flag)) {
        combined.push(item);
      }
    }
    return combined.slice(0, 3);
  }

  function generateQuestion() {
    const pool = getPool();
    const candidates = pool.filter((c) => c.flag !== state.lastFlag);
    const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    state.lastFlag = target.flag;

    const mixedKinds = ["capitals", "flags", "continents"];
    const kind =
      state.topic === "mixed"
        ? mixedKinds[Math.floor(Math.random() * mixedKinds.length)]
        : state.topic;

    if (kind === "continents") {
      const targetContPt = target["pt-BR"].continent;
      const targetContObj = CONTINENTS.find((c) => c["pt-BR"] === targetContPt) || CONTINENTS[0];
      const otherConts = shuffle(CONTINENTS.filter((c) => c.id !== targetContObj.id)).slice(0, 3);
      const optionContinents = shuffle([targetContObj, ...otherConts]);

      return {
        target,
        kind,
        correctValue: targetContObj.id,
        optionContinents,
      };
    }

    const distractors = pickDistractors(target, pool);
    const optionEntries = shuffle([target, ...distractors]);

    return {
      target,
      kind,
      correctValue: target.flag,
      optionEntries,
    };
  }

  function renderCurrentQuestionText() {
    const q = state.currentQuestion;
    if (!q) return;
    const l = lang();
    const targetData = q.target[l];

    questionTag.textContent = t("questionN", state.questionNumber);
    flagDisplay.textContent = q.target.flag;

    if (q.kind === "capitals") {
      promptText.textContent = t("geoPromptCapital", targetData.country);
      optionButtons.forEach((btn, idx) => {
        const entry = q.optionEntries[idx];
        btn.dataset.value = entry.flag;
        btn.querySelector(".option-val").textContent = entry[l].capital;
      });
    } else if (q.kind === "continents") {
      promptText.textContent = t("geoPromptContinent", targetData.country);
      optionButtons.forEach((btn, idx) => {
        const cont = q.optionContinents[idx];
        btn.dataset.value = cont.id;
        btn.querySelector(".option-val").textContent = cont[l];
      });
    } else {
      promptText.textContent = t("geoPromptFlag");
      optionButtons.forEach((btn, idx) => {
        const entry = q.optionEntries[idx];
        btn.dataset.value = entry.flag;
        btn.querySelector(".option-val").textContent = entry[l].country;
      });
    }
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
      const pct = Math.max(0, (state.timeLeft / state.roundDuration) * 100);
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
    state.roundDuration = DURATION_BY_DIFFICULTY[state.difficulty] || 60;
    state.score = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.questionNumber = 0;
    state.timeLeft = state.roundDuration;
    state.isPlaying = true;
    state.isLocked = false;
    state.lastFlag = null;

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

    const q = state.currentQuestion;
    const isCorrect = selectedValue === q.correctValue;
    const l = lang();
    const d = q.target[l];
    const fact =
      q.kind === "capitals"
        ? t("geoFactCapital", d.capital, d.country, d.continent)
        : q.kind === "continents"
        ? t("geoFactContinent", d.country, d.continent, d.capital)
        : t("geoFactFlag", d.country, d.capital, d.continent);

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      const diffBonus = state.difficulty === "hard" ? 18 : state.difficulty === "medium" ? 14 : 10;
      const streakBonus = Math.min(state.streak - 1, 5) * 2;
      state.score += diffBonus + streakBonus;

      playTone("correct");
      questionBox.classList.add("is-correct");
      feedbackLine.textContent = `✅ ${fact}`;
      feedbackLine.classList.add("is-correct");
      if (clickedBtn) clickedBtn.classList.add("is-correct");
    } else {
      state.wrongCount += 1;
      state.streak = 0;
      if (state.difficulty === "hard") {
        state.score = Math.max(0, state.score - 5);
      }
      playTone("wrong");
      questionBox.classList.add("is-wrong");
      feedbackLine.textContent = `❌ ${fact}`;
      feedbackLine.classList.add("is-wrong");
      if (clickedBtn) clickedBtn.classList.add("is-wrong");
      optionButtons.forEach((btn) => {
        if (btn.dataset.value === q.correctValue) {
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
    }, isCorrect ? 950 : 1500);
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
      resultMessage.textContent = t("geoResZero");
    } else if (accuracy >= 85 && state.correctCount >= 6) {
      resultEmoji.textContent = "🌍";
      resultMessage.textContent = t("geoResGreat");
    } else if (accuracy >= 60) {
      resultEmoji.textContent = "✈️";
      resultMessage.textContent = t("geoResGood");
    } else {
      resultEmoji.textContent = "🗺️";
      resultMessage.textContent = t("geoResOk");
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

      if (group === "difficulty") {
        updateTimedButtonLabel();
      }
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

  if (window.KlyveI18n) {
    window.KlyveI18n.onChange(() => {
      updateSoundUI();
      updateTimedButtonLabel();
      if (state.isPlaying) {
        updateHUD();
        renderCurrentQuestionText();
      }
    });
  }

  loadPreferences();
})();
