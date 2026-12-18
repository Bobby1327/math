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
    // Period 1
    { num: 1, symbol: "H", tier: "easy", "pt-BR": { name: "Hidrogênio", fact: "O elemento mais leve e abundante do universo." }, en: { name: "Hydrogen", fact: "The lightest and most abundant element in the universe." } },
    { num: 2, symbol: "He", tier: "easy", "pt-BR": { name: "Hélio", fact: "Gás nobre usado em balões e resfriamento." }, en: { name: "Helium", fact: "A noble gas used in balloons and cooling." } },

    // Period 2
    { num: 3, symbol: "Li", tier: "easy", "pt-BR": { name: "Lítio", fact: "Metal mais leve da tabela, usado em baterias recarregáveis." }, en: { name: "Lithium", fact: "The lightest metal, used in rechargeable batteries." } },
    { num: 4, symbol: "Be", tier: "hard", "pt-BR": { name: "Berílio", fact: "Presente em esmeraldas e usado em espelhos espaciais." }, en: { name: "Beryllium", fact: "Found in emeralds and used in space telescope mirrors." } },
    { num: 5, symbol: "B", tier: "easy", "pt-BR": { name: "Boro", fact: "Usado em vidros resistentes ao calor (borossilicato)." }, en: { name: "Boron", fact: "Used in heat-resistant borosilicate glass." } },
    { num: 6, symbol: "C", tier: "easy", "pt-BR": { name: "Carbono", fact: "Base da química orgânica e da vida na Terra." }, en: { name: "Carbon", fact: "The backbone of organic chemistry and life on Earth." } },
    { num: 7, symbol: "N", tier: "easy", "pt-BR": { name: "Nitrogênio", fact: "Compõe cerca de 78% do ar que respiramos." }, en: { name: "Nitrogen", fact: "Makes up about 78% of the air we breathe." } },
    { num: 8, symbol: "O", tier: "easy", "pt-BR": { name: "Oxigênio", fact: "Essencial para a respiração e para a água (H₂O)." }, en: { name: "Oxygen", fact: "Essential for breathing and water (H₂O)." } },
    { num: 9, symbol: "F", tier: "easy", "pt-BR": { name: "Flúor", fact: "Elemento mais reativo, usado em pastas de dente." }, en: { name: "Fluorine", fact: "The most reactive element, used in toothpaste." } },
    { num: 10, symbol: "Ne", tier: "easy", "pt-BR": { name: "Neônio", fact: "Gás nobre famoso por brilhar em letreiros luminosos." }, en: { name: "Neon", fact: "A noble gas famous for glowing in bright signs." } },

    // Period 3
    { num: 11, symbol: "Na", tier: "hard", "pt-BR": { name: "Sódio", fact: "Do latim 'natrium'. Forma o sal de cozinha (NaCl)." }, en: { name: "Sodium", fact: "From Latin 'natrium'. Forms table salt (NaCl)." } },
    { num: 12, symbol: "Mg", tier: "easy", "pt-BR": { name: "Magnésio", fact: "Metal leve importante para músculos e clorofila." }, en: { name: "Magnesium", fact: "A light metal important for muscles and chlorophyll." } },
    { num: 13, symbol: "Al", tier: "easy", "pt-BR": { name: "Alumínio", fact: "Metal leve e reciclável muito usado em latinhas." }, en: { name: "Aluminum", fact: "A light, recyclable metal used in cans and aircraft." } },
    { num: 14, symbol: "Si", tier: "easy", "pt-BR": { name: "Silício", fact: "Base dos chips eletrônicos e da areia (quartzo)." }, en: { name: "Silicon", fact: "The base of computer chips and quartz sand." } },
    { num: 15, symbol: "P", tier: "hard", "pt-BR": { name: "Fósforo", fact: "Essencial no DNA e nas caixinhas de fósforo." }, en: { name: "Phosphorus", fact: "Essential in DNA and matchboxes." } },
    { num: 16, symbol: "S", tier: "hard", "pt-BR": { name: "Enxofre", fact: "Mineral amarelo encontrado perto de vulcões." }, en: { name: "Sulfur", fact: "A yellow mineral often found near volcanoes." } },
    { num: 17, symbol: "Cl", tier: "easy", "pt-BR": { name: "Cloro", fact: "Usado na purificação de água e no sal de cozinha." }, en: { name: "Chlorine", fact: "Used to purify water and found in table salt." } },
    { num: 18, symbol: "Ar", tier: "easy", "pt-BR": { name: "Argônio", fact: "Terceiro gás mais abundante da atmosfera terrestre." }, en: { name: "Argon", fact: "The third most abundant gas in Earth's atmosphere." } },

    // Period 4
    { num: 19, symbol: "K", tier: "hard", "pt-BR": { name: "Potássio", fact: "Do latim 'kalium'. Presente em bananas." }, en: { name: "Potassium", fact: "From Latin 'kalium'. Found in bananas." } },
    { num: 20, symbol: "Ca", tier: "easy", "pt-BR": { name: "Cálcio", fact: "Mineral fundamental para ossos e dentes." }, en: { name: "Calcium", fact: "A key mineral for strong bones and teeth." } },
    { num: 21, symbol: "Sc", tier: "hard", "pt-BR": { name: "Escândio", fact: "Metal leve usado em ligas aeroespaciais e bicicletas." }, en: { name: "Scandium", fact: "A light metal used in aerospace alloys and bikes." } },
    { num: 22, symbol: "Ti", tier: "easy", "pt-BR": { name: "Titânio", fact: "Metal super-resistente e leve usado na aviação." }, en: { name: "Titanium", fact: "A super-strong, lightweight metal used in aerospace." } },
    { num: 23, symbol: "V", tier: "hard", "pt-BR": { name: "Vanádio", fact: "Fortalece ligas de aço usadas em ferramentas." }, en: { name: "Vanadium", fact: "Strengthens steel alloys used in heavy tools." } },
    { num: 24, symbol: "Cr", tier: "easy", "pt-BR": { name: "Cromo", fact: "Dá brilho ao aço inoxidável e vem do grego 'cor'." }, en: { name: "Chromium", fact: "Gives stainless steel its shine; named for 'color'." } },
    { num: 25, symbol: "Mn", tier: "hard", "pt-BR": { name: "Manganês", fact: "Essencial na fabricação de aço e baterias." }, en: { name: "Manganese", fact: "Essential in steelmaking and dry-cell batteries." } },
    { num: 26, symbol: "Fe", tier: "hard", "pt-BR": { name: "Ferro", fact: "Do latim 'ferrum'. Transporta oxigênio no sangue." }, en: { name: "Iron", fact: "From Latin 'ferrum'. Carries oxygen in blood." } },
    { num: 27, symbol: "Co", tier: "easy", "pt-BR": { name: "Cobalto", fact: "Usado para produzir pigmentos azuis intensos e ímãs." }, en: { name: "Cobalt", fact: "Used to make deep blue pigments and strong magnets." } },
    { num: 28, symbol: "Ni", tier: "easy", "pt-BR": { name: "Níquel", fact: "Metal prateado muito usado em moedas e ligas metálicas." }, en: { name: "Nickel", fact: "A silvery metal widely used in coins and alloys." } },
    { num: 29, symbol: "Cu", tier: "hard", "pt-BR": { name: "Cobre", fact: "Do latim 'cuprum'. Ótimo condutor de eletricidade." }, en: { name: "Copper", fact: "From Latin 'cuprum'. Great electrical conductor." } },
    { num: 30, symbol: "Zn", tier: "easy", "pt-BR": { name: "Zinco", fact: "Protege o aço contra ferrugem (galvanização)." }, en: { name: "Zinc", fact: "Protects steel from rusting (galvanization)." } },
    { num: 31, symbol: "Ga", tier: "hard", "pt-BR": { name: "Gálio", fact: "Metal que derrete na palma da mão (29,7 °C)." }, en: { name: "Gallium", fact: "A metal that melts in your hand (29.7 °C)." } },
    { num: 32, symbol: "Ge", tier: "hard", "pt-BR": { name: "Germânio", fact: "Semimetal importante nos primeiros transistores e fibras ópticas." }, en: { name: "Germanium", fact: "A metalloid key to early transistors and fiber optics." } },
    { num: 33, symbol: "As", tier: "hard", "pt-BR": { name: "Arsênio", fact: "Semimetal usado em semicondutores especiais." }, en: { name: "Arsenic", fact: "A metalloid used in specialized semiconductors." } },
    { num: 34, symbol: "Se", tier: "hard", "pt-BR": { name: "Selênio", fact: "Importante antioxidante encontrado na castanha-do-pará." }, en: { name: "Selenium", fact: "An antioxidant mineral found in Brazil nuts." } },
    { num: 35, symbol: "Br", tier: "easy", "pt-BR": { name: "Bromo", fact: "Único não-metal líquido à temperatura ambiente." }, en: { name: "Bromine", fact: "The only nonmetal that is liquid at room temperature." } },
    { num: 36, symbol: "Kr", tier: "hard", "pt-BR": { name: "Criptônio", fact: "Gás nobre usado em flashes fotográficos de alta velocidade." }, en: { name: "Krypton", fact: "A noble gas used in high-speed camera flashes." } },

    // Period 5
    { num: 37, symbol: "Rb", tier: "hard", "pt-BR": { name: "Rubídio", fact: "Metal alcalino reativo usado em relógios atômicos." }, en: { name: "Rubidium", fact: "A reactive alkali metal used in atomic clocks." } },
    { num: 38, symbol: "Sr", tier: "hard", "pt-BR": { name: "Estrôncio", fact: "Produz a cor vermelha brilhante em fogos de artifício." }, en: { name: "Strontium", fact: "Produces bright red colors in fireworks." } },
    { num: 39, symbol: "Y", tier: "hard", "pt-BR": { name: "Ítrio", fact: "Usado em LEDs brancos e lasers de alta potência." }, en: { name: "Yttrium", fact: "Used in white LEDs and high-power lasers." } },
    { num: 40, symbol: "Zr", tier: "hard", "pt-BR": { name: "Zircônio", fact: "Muito resistente à corrosão; usado em reatores nucleares." }, en: { name: "Zirconium", fact: "Highly corrosion-resistant; used in nuclear reactors." } },
    { num: 41, symbol: "Nb", tier: "hard", "pt-BR": { name: "Nióbio", fact: "O Brasil detém a maior reserva mundial; fortalece aços." }, en: { name: "Niobium", fact: "Strengthens steel and is used in superconducting magnets." } },
    { num: 42, symbol: "Mo", tier: "hard", "pt-BR": { name: "Molibdênio", fact: "Aumenta a resistência de aços em altas temperaturas." }, en: { name: "Molybdenum", fact: "Boosts steel strength at extreme temperatures." } },
    { num: 43, symbol: "Tc", tier: "hard", "pt-BR": { name: "Tecnécio", fact: "Primeiro elemento produzido artificialmente; usado na medicina." }, en: { name: "Technetium", fact: "The first artificially produced element; used in medical imaging." } },
    { num: 44, symbol: "Ru", tier: "hard", "pt-BR": { name: "Rutênio", fact: "Metal raro do grupo da platina usado em contatos elétricos." }, en: { name: "Ruthenium", fact: "A rare platinum-group metal used in electrical contacts." } },
    { num: 45, symbol: "Rh", tier: "hard", "pt-BR": { name: "Ródio", fact: "Um dos metais mais caros e brilhantes, usado em catalisadores." }, en: { name: "Rhodium", fact: "One of the rarest, shiniest metals; used in converters." } },
    { num: 46, symbol: "Pd", tier: "hard", "pt-BR": { name: "Paládio", fact: "Metal precioso usado em catalisadores automotivos." }, en: { name: "Palladium", fact: "A precious metal used in catalytic converters." } },
    { num: 47, symbol: "Ag", tier: "hard", "pt-BR": { name: "Prata", fact: "Do latim 'argentum'. Melhor condutor elétrico." }, en: { name: "Silver", fact: "From Latin 'argentum'. Best electrical conductor." } },
    { num: 48, symbol: "Cd", tier: "hard", "pt-BR": { name: "Cádmio", fact: "Usado em baterias recarregáveis antigas e pigmentos." }, en: { name: "Cadmium", fact: "Used in NiCd batteries and bright yellow pigments." } },
    { num: 49, symbol: "In", tier: "hard", "pt-BR": { name: "Índio", fact: "Essencial nas telas sensíveis ao toque (ITO)." }, en: { name: "Indium", fact: "Essential for smartphone touchscreens (ITO)." } },
    { num: 50, symbol: "Sn", tier: "hard", "pt-BR": { name: "Estanho", fact: "Do latim 'stannum'. Usado em ligas de bronze e solda." }, en: { name: "Tin", fact: "From Latin 'stannum'. Used in bronze and solder." } },
    { num: 51, symbol: "Sb", tier: "hard", "pt-BR": { name: "Antimônio", fact: "Do latim 'stibium'. Usado em retardantes de chama." }, en: { name: "Antimony", fact: "From Latin 'stibium'. Used in flame retardants." } },
    { num: 52, symbol: "Te", tier: "hard", "pt-BR": { name: "Telúrio", fact: "Usado em painéis solares e discos regraváveis." }, en: { name: "Tellurium", fact: "Used in solar panels and rewritable optical discs." } },
    { num: 53, symbol: "I", tier: "easy", "pt-BR": { name: "Iodo", fact: "Essencial para a tireoide e adicionado ao sal de cozinha." }, en: { name: "Iodine", fact: "Essential for the thyroid and added to table salt." } },
    { num: 54, symbol: "Xe", tier: "hard", "pt-BR": { name: "Xenônio", fact: "Gás nobre usado em faróis e propulsores iônicos." }, en: { name: "Xenon", fact: "A noble gas used in bright headlights and ion thrusters." } },

    // Period 6 + Lanthanides
    { num: 55, symbol: "Cs", tier: "hard", "pt-BR": { name: "Césio", fact: "Usado nos relógios atômicos mais precisos do mundo." }, en: { name: "Cesium", fact: "Used in the world's most accurate atomic clocks." } },
    { num: 56, symbol: "Ba", tier: "easy", "pt-BR": { name: "Bário", fact: "Usado em exames de raio-X e fogos de artifício verdes." }, en: { name: "Barium", fact: "Used in X-ray imaging and green fireworks." } },
    { num: 57, symbol: "La", tier: "hard", "pt-BR": { name: "Lantânio", fact: "Inicia os lantanídeos; usado em lentes de câmeras." }, en: { name: "Lanthanum", fact: "Starts the lanthanide series; used in camera lenses." } },
    { num: 58, symbol: "Ce", tier: "hard", "pt-BR": { name: "Cério", fact: "Terra-rara usada em pedras de isqueiro e polimento de vidro." }, en: { name: "Cerium", fact: "A rare-earth metal used in lighter flints and glass polish." } },
    { num: 59, symbol: "Pr", tier: "hard", "pt-BR": { name: "Praseodímio", fact: "Usado em óculos de soldador e ímãs de alta potência." }, en: { name: "Praseodymium", fact: "Used in welder's goggles and high-strength magnets." } },
    { num: 60, symbol: "Nd", tier: "hard", "pt-BR": { name: "Neodímio", fact: "Forma os ímãs permanentes mais fortes conhecidos." }, en: { name: "Neodymium", fact: "Makes the strongest permanent magnets known." } },
    { num: 61, symbol: "Pm", tier: "hard", "pt-BR": { name: "Promécio", fact: "Elemento radioativo usado em baterias nucleares em miniatura." }, en: { name: "Promethium", fact: "Radioactive element used in miniature nuclear batteries." } },
    { num: 62, symbol: "Sm", tier: "hard", "pt-BR": { name: "Samário", fact: "Usado em ímãs resistentes a altas temperaturas e fones." }, en: { name: "Samarium", fact: "Used in heat-resistant magnets and headphones." } },
    { num: 63, symbol: "Eu", tier: "hard", "pt-BR": { name: "Európio", fact: "Produz fluorescência vermelha e azul em notas de euro e LEDs." }, en: { name: "Europium", fact: "Creates red and blue glow in anti-counterfeit euro notes." } },
    { num: 64, symbol: "Gd", tier: "hard", "pt-BR": { name: "Gadolínio", fact: "Usado como contraste em exames de ressonância magnética." }, en: { name: "Gadolinium", fact: "Used as a contrast agent in MRI scans." } },
    { num: 65, symbol: "Tb", tier: "hard", "pt-BR": { name: "Térbio", fact: "Produz luz verde brilhante em lâmpadas e telas." }, en: { name: "Terbium", fact: "Produces bright green light in phosphors and displays." } },
    { num: 66, symbol: "Dy", tier: "hard", "pt-BR": { name: "Disprósio", fact: "Melhora ímãs de motores de veículos elétricos." }, en: { name: "Dysprosium", fact: "Improves magnets in electric vehicle motors." } },
    { num: 67, symbol: "Ho", tier: "hard", "pt-BR": { name: "Hólmio", fact: "Tem o maior momento magnético de qualquer elemento natural." }, en: { name: "Holmium", fact: "Has the highest magnetic strength of any natural element." } },
    { num: 68, symbol: "Er", tier: "hard", "pt-BR": { name: "Érbio", fact: "Amplifica sinais de luz em cabos de fibra óptica." }, en: { name: "Erbium", fact: "Amplifies light signals in fiber-optic cables." } },
    { num: 69, symbol: "Tm", tier: "hard", "pt-BR": { name: "Túlio", fact: "Usado em aparelhos portáteis de raio-X e lasers." }, en: { name: "Thulium", fact: "Used in portable X-ray devices and lasers." } },
    { num: 70, symbol: "Yb", tier: "hard", "pt-BR": { name: "Itérbio", fact: "Usado em relógios atômicos ópticos ultraprecisos." }, en: { name: "Ytterbium", fact: "Used in ultra-precise optical atomic clocks." } },
    { num: 71, symbol: "Lu", tier: "hard", "pt-BR": { name: "Lutécio", fact: "Último e mais denso dos lantanídeos; usado em tomografia PET." }, en: { name: "Lutetium", fact: "Densest lanthanide; used in PET scan detectors." } },
    { num: 72, symbol: "Hf", tier: "hard", "pt-BR": { name: "Háfnio", fact: "Usado em hastes de controle nuclear e microprocessadores." }, en: { name: "Hafnium", fact: "Used in nuclear control rods and microchips." } },
    { num: 73, symbol: "Ta", tier: "hard", "pt-BR": { name: "Tântalo", fact: "Extremamente resistente à corrosão; usado em capacitores." }, en: { name: "Tantalum", fact: "Highly corrosion-resistant; used in electronics." } },
    { num: 74, symbol: "W", tier: "hard", "pt-BR": { name: "Tungstênio", fact: "Do alemão 'Wolfram'. Tem o maior ponto de fusão dos metais." }, en: { name: "Tungsten", fact: "From 'Wolfram'. Has the highest melting point of metals." } },
    { num: 75, symbol: "Re", tier: "hard", "pt-BR": { name: "Rênio", fact: "Usado em turbinas a jato por resistir a calor extremo." }, en: { name: "Rhenium", fact: "Used in jet engine turbines for extreme heat resistance." } },
    { num: 76, symbol: "Os", tier: "hard", "pt-BR": { name: "Ósmio", fact: "O elemento natural mais denso da Terra." }, en: { name: "Osmium", fact: "The densest naturally occurring element on Earth." } },
    { num: 77, symbol: "Ir", tier: "hard", "pt-BR": { name: "Irídio", fact: "Raro na crosta terrestre, mas abundante em meteoritos." }, en: { name: "Iridium", fact: "Rare on Earth's surface, but common in meteorites." } },
    { num: 78, symbol: "Pt", tier: "easy", "pt-BR": { name: "Platina", fact: "Metal nobre raro usado em joias e catalisadores." }, en: { name: "Platinum", fact: "A rare noble metal used in jewelry and converters." } },
    { num: 79, symbol: "Au", tier: "hard", "pt-BR": { name: "Ouro", fact: "Do latim 'aurum'. Metal precioso que não enferruja." }, en: { name: "Gold", fact: "From Latin 'aurum'. Precious metal that never rusts." } },
    { num: 80, symbol: "Hg", tier: "hard", "pt-BR": { name: "Mercúrio", fact: "Único metal líquido à temperatura ambiente." }, en: { name: "Mercury", fact: "The only metal that is liquid at room temperature." } },
    { num: 81, symbol: "Tl", tier: "hard", "pt-BR": { name: "Tálio", fact: "Metal macio usado em detectores infravermelhos." }, en: { name: "Thallium", fact: "A soft metal used in infrared detectors." } },
    { num: 82, symbol: "Pb", tier: "hard", "pt-BR": { name: "Chumbo", fact: "Do latim 'plumbum'. Metal denso usado em blindagens." }, en: { name: "Lead", fact: "From Latin 'plumbum'. Dense metal used for shielding." } },
    { num: 83, symbol: "Bi", tier: "hard", "pt-BR": { name: "Bismuto", fact: "Forma cristais coloridos em formato de escada." }, en: { name: "Bismuth", fact: "Forms iridescent, staircase-shaped crystals." } },
    { num: 84, symbol: "Po", tier: "hard", "pt-BR": { name: "Polônio", fact: "Elemento radioativo nomeado por Marie Curie em homenagem à Polônia." }, en: { name: "Polonium", fact: "Radioactive element named by Marie Curie after Poland." } },
    { num: 85, symbol: "At", tier: "hard", "pt-BR": { name: "Astato", fact: "O elemento natural mais raro da crosta terrestre." }, en: { name: "Astatine", fact: "The rarest naturally occurring element in Earth's crust." } },
    { num: 86, symbol: "Rn", tier: "hard", "pt-BR": { name: "Radônio", fact: "Gás nobre radioativo pesado formado no decaimento do urânio." }, en: { name: "Radon", fact: "A heavy radioactive noble gas from uranium decay." } },

    // Period 7 + Actinides
    { num: 87, symbol: "Fr", tier: "hard", "pt-BR": { name: "Frâncio", fact: "Metal alcalino extremamente radioativo e instável." }, en: { name: "Francium", fact: "An extremely radioactive, unstable alkali metal." } },
    { num: 88, symbol: "Ra", tier: "hard", "pt-BR": { name: "Rádio", fact: "Elemento radioativo descoberto por Marie e Pierre Curie." }, en: { name: "Radium", fact: "Radioactive element discovered by Marie and Pierre Curie." } },
    { num: 89, symbol: "Ac", tier: "hard", "pt-BR": { name: "Actínio", fact: "Inicia os actinídeos; brilha em azul fraco no escuro." }, en: { name: "Actinium", fact: "Starts the actinide series; glows faintly blue in the dark." } },
    { num: 90, symbol: "Th", tier: "hard", "pt-BR": { name: "Tório", fact: "Nomeado em homenagem a Thor, deus nórdico do trovão." }, en: { name: "Thorium", fact: "Named after Thor, the Norse god of thunder." } },
    { num: 91, symbol: "Pa", tier: "hard", "pt-BR": { name: "Protactínio", fact: "Elemento radioativo raro entre o tório e o urânio." }, en: { name: "Protactinium", fact: "A rare radioactive element between thorium and uranium." } },
    { num: 92, symbol: "U", tier: "hard", "pt-BR": { name: "Urânio", fact: "Elemento pesado usado como combustível nuclear." }, en: { name: "Uranium", fact: "A heavy element used as nuclear fuel." } },
    { num: 93, symbol: "Np", tier: "hard", "pt-BR": { name: "Netúnio", fact: "Primeiro elemento transurânico, nomeado após Netuno." }, en: { name: "Neptunium", fact: "First transuranic element, named after Neptune." } },
    { num: 94, symbol: "Pu", tier: "hard", "pt-BR": { name: "Plutônio", fact: "Nomeado em homenagem a Plutão; alimenta sondas espaciais." }, en: { name: "Plutonium", fact: "Named after Pluto; powers deep-space probes." } },
    { num: 95, symbol: "Am", tier: "hard", "pt-BR": { name: "Amerício", fact: "Usado em pequenas quantidades em detectores de fumaça." }, en: { name: "Americium", fact: "Used in tiny amounts inside household smoke detectors." } },
    { num: 96, symbol: "Cm", tier: "hard", "pt-BR": { name: "Cúrio", fact: "Nomeado em homenagem a Marie e Pierre Curie." }, en: { name: "Curium", fact: "Named in honor of Marie and Pierre Curie." } },
    { num: 97, symbol: "Bk", tier: "hard", "pt-BR": { name: "Berquélio", fact: "Sintetizado em Berkeley, Califórnia, em 1949." }, en: { name: "Berkelium", fact: "First synthesized in Berkeley, California in 1949." } },
    { num: 98, symbol: "Cf", tier: "hard", "pt-BR": { name: "Califórnio", fact: "Emissor de nêutrons usado para iniciar reatores." }, en: { name: "Californium", fact: "A strong neutron emitter used to start nuclear reactors." } },
    { num: 99, symbol: "Es", tier: "hard", "pt-BR": { name: "Einstênio", fact: "Nomeado em homenagem a Albert Einstein." }, en: { name: "Einsteinium", fact: "Named in honor of Albert Einstein." } },
    { num: 100, symbol: "Fm", tier: "hard", "pt-BR": { name: "Férmio", fact: "Nomeado em homenagem ao físico Enrico Fermi." }, en: { name: "Fermium", fact: "Named after physicist Enrico Fermi." } },
    { num: 101, symbol: "Md", tier: "hard", "pt-BR": { name: "Mendelévio", fact: "Homenageia Dmitri Mendeleiev, criador da tabela periódica." }, en: { name: "Mendelevium", fact: "Honors Dmitri Mendeleev, creator of the periodic table." } },
    { num: 102, symbol: "No", tier: "hard", "pt-BR": { name: "Nobélio", fact: "Nomeado em homenagem a Alfred Nobel." }, en: { name: "Nobelium", fact: "Named in honor of Alfred Nobel." } },
    { num: 103, symbol: "Lr", tier: "hard", "pt-BR": { name: "Laurêncio", fact: "Último dos actinídeos; homenageia Ernest Lawrence." }, en: { name: "Lawrencium", fact: "Final actinide; named after Ernest Lawrence." } },
    { num: 104, symbol: "Rf", tier: "hard", "pt-BR": { name: "Rutherfórdio", fact: "Homenageia Ernest Rutherford, pioneiro da física nuclear." }, en: { name: "Rutherfordium", fact: "Named after nuclear physics pioneer Ernest Rutherford." } },
    { num: 105, symbol: "Db", tier: "hard", "pt-BR": { name: "Dúbnio", fact: "Nomeado em homenagem ao centro de pesquisa de Dubna." }, en: { name: "Dubnium", fact: "Named after the research center in Dubna, Russia." } },
    { num: 106, symbol: "Sg", tier: "hard", "pt-BR": { name: "Seabórgio", fact: "Homenageia o químico Glenn Seaborg." }, en: { name: "Seaborgium", fact: "Named after Nobel laureate chemist Glenn Seaborg." } },
    { num: 107, symbol: "Bh", tier: "hard", "pt-BR": { name: "Bóhrio", fact: "Homenageia Niels Bohr, pioneiro da mecânica quântica." }, en: { name: "Bohrium", fact: "Named after quantum pioneer Niels Bohr." } },
    { num: 108, symbol: "Hs", tier: "hard", "pt-BR": { name: "Hássio", fact: "Nomeado em homenagem ao estado alemão de Hesse." }, en: { name: "Hassium", fact: "Named after the German state of Hesse." } },
    { num: 109, symbol: "Mt", tier: "hard", "pt-BR": { name: "Meitnério", fact: "Homenageia a física Lise Meitner." }, en: { name: "Meitnerium", fact: "Named in honor of physicist Lise Meitner." } },
    { num: 110, symbol: "Ds", tier: "hard", "pt-BR": { name: "Darmstácio", fact: "Descoberto e nomeado em Darmstadt, Alemanha." }, en: { name: "Darmstadtium", fact: "Discovered and named in Darmstadt, Germany." } },
    { num: 111, symbol: "Rg", tier: "hard", "pt-BR": { name: "Roentgênio", fact: "Homenageia Wilhelm Röntgen, descobridor dos raios X." }, en: { name: "Roentgenium", fact: "Named after Wilhelm Röntgen, discoverer of X-rays." } },
    { num: 112, symbol: "Cn", tier: "hard", "pt-BR": { name: "Copernício", fact: "Homenageia o astrônomo Nicolau Copérnico." }, en: { name: "Copernicium", fact: "Named after astronomer Nicolaus Copernicus." } },
    { num: 113, symbol: "Nh", tier: "hard", "pt-BR": { name: "Nihônio", fact: "Primeiro elemento descoberto na Ásia ('Nihon' = Japão)." }, en: { name: "Nihonium", fact: "First element discovered in Asia ('Nihon' = Japan)." } },
    { num: 114, symbol: "Fl", tier: "hard", "pt-BR": { name: "Fleróvio", fact: "Elemento superpesado nomeado após Georgy Flyorov." }, en: { name: "Flerovium", fact: "Superheavy element named after Georgy Flyorov." } },
    { num: 115, symbol: "Mc", tier: "hard", "pt-BR": { name: "Moscóvio", fact: "Nomeado em homenagem à região de Moscou." }, en: { name: "Moscovium", fact: "Named after the Moscow region." } },
    { num: 116, symbol: "Lv", tier: "hard", "pt-BR": { name: "Livermório", fact: "Nomeado em homenagem ao laboratório de Livermore." }, en: { name: "Livermorium", fact: "Named after Lawrence Livermore National Laboratory." } },
    { num: 117, symbol: "Ts", tier: "hard", "pt-BR": { name: "Tenesso", fact: "Nomeado em homenagem ao estado do Tennessee." }, en: { name: "Tennessine", fact: "Named in honor of the state of Tennessee." } },
    { num: 118, symbol: "Og", tier: "hard", "pt-BR": { name: "Oganessônio", fact: "Elemento 118, o mais pesado da tabela periódica." }, en: { name: "Oganesson", fact: "Element 118, the heaviest known element on the table." } },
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

  function getPeriodicCoords(num) {
    if (num === 1) return { row: 1, col: 1 };
    if (num === 2) return { row: 1, col: 18 };
    if (num <= 4) return { row: 2, col: num - 2 };
    if (num <= 10) return { row: 2, col: num + 8 };
    if (num <= 12) return { row: 3, col: num - 10 };
    if (num <= 18) return { row: 3, col: num };
    if (num <= 36) return { row: 4, col: num - 18 };
    if (num <= 54) return { row: 5, col: num - 36 };
    if (num <= 57) return { row: 6, col: num - 54 };
    if (num <= 71) return { row: 8, col: num - 54 }; // Lanthanides
    if (num <= 86) return { row: 6, col: num - 68 };
    if (num <= 89) return { row: 7, col: num - 86 };
    if (num <= 103) return { row: 9, col: num - 86 }; // Actinides
    return { row: 7, col: num - 100 }; // Rf(104)..Og(118) -> cols 4..18
  }

  const PERIODIC_GRID = {};
  ELEMENTS.forEach((el) => {
    const { row, col } = getPeriodicCoords(el.num);
    PERIODIC_GRID[`${row},${col}`] = { num: el.num, symbol: el.symbol };
  });

  const questionBox = document.getElementById("chem-question-box");
  const questionTag = document.getElementById("chem-question-tag");
  const singleRow = document.getElementById("chem-single-row");
  const miniTable = document.getElementById("chem-mini-table");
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

    const mixedKinds = ["toName", "toSymbol", "atomic"];
    const kind =
      state.topic === "mixed"
        ? mixedKinds[Math.floor(Math.random() * mixedKinds.length)]
        : state.topic;

    const distractors = shuffle(ELEMENTS.filter((e) => e.symbol !== target.symbol)).slice(0, 3);
    const optionEntries = shuffle([target, ...distractors]);

    return {
      target,
      kind,
      optionEntries,
    };
  }

  function renderCurrentQuestionText() {
    const q = state.currentQuestion;
    if (!q) return;
    const l = lang();

    questionTag.textContent = t("questionN", state.questionNumber);
    atomicNumDisplay.textContent = String(q.target.num);

    if (q.kind === "atomic") {
      singleRow.classList.add("is-hidden");
      miniTable.classList.remove("is-hidden");
      miniTable.innerHTML = "";

      const center = getPeriodicCoords(q.target.num);
      for (let dr = -1; dr <= 1; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const r = center.row + dr;
          const c = center.col + dc;
          const cellData = PERIODIC_GRID[`${r},${c}`];
          const cell = document.createElement("div");

          if (dr === 0 && dc === 0) {
            cell.className = "chem-mini-cell is-target";
            cell.innerHTML = `<span class="chem-mini-num">${q.target.num}</span><span class="chem-mini-sym">?</span>`;
          } else if (cellData && r >= 1 && r <= 9 && c >= 1 && c <= 18) {
            cell.className = "chem-mini-cell";
            cell.innerHTML = `<span class="chem-mini-num">${cellData.num}</span><span class="chem-mini-sym">${cellData.symbol}</span>`;
          } else {
            cell.className = "chem-mini-cell is-empty";
          }
          miniTable.appendChild(cell);
        }
      }
    } else {
      singleRow.classList.remove("is-hidden");
      miniTable.classList.add("is-hidden");
    }

    if (q.kind === "toSymbol") {
      symbolDisplay.textContent = "?";
      promptText.textContent = t("chemPromptSymbol", q.target[l].name);
      optionButtons.forEach((btn, idx) => {
        const entry = q.optionEntries[idx];
        btn.dataset.value = entry.symbol;
        btn.querySelector(".option-val").textContent = entry.symbol;
      });
    } else if (q.kind === "atomic") {
      symbolDisplay.textContent = "?";
      promptText.textContent = t("chemPromptAtomic", q.target.num);
      optionButtons.forEach((btn, idx) => {
        const entry = q.optionEntries[idx];
        btn.dataset.value = entry.symbol;
        btn.querySelector(".option-val").textContent = entry[l].name;
      });
    } else {
      symbolDisplay.textContent = q.target.symbol;
      promptText.textContent = t("chemPrompt", q.target.symbol);
      optionButtons.forEach((btn, idx) => {
        const entry = q.optionEntries[idx];
        btn.dataset.value = entry.symbol;
        btn.querySelector(".option-val").textContent = entry[l].name;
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
