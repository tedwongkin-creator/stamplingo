(function () {
  const ALL_UI_LANGS = [
    { code: 'zh-TW', label: '🇭🇰 繁體中文', shortLabel: '繁中' },
    { code: 'en', label: '🇬🇧 English', shortLabel: 'EN' },
    { code: 'es', label: '🇪🇸 Español', shortLabel: 'ES' },
    { code: 'nl', label: '🇳🇱 Nederlands', shortLabel: 'NL' },
  ];

  const DEFAULT_MODULES = ['vocab.js', 'grammar.js', 'reading.js', 'roleplay.js', 'phonics.js', 'glossary.js'];

  const COLOR_THEMES = {
    auto: {
      id: 'auto',
      icon: '🛂',
      swatches: ['#1b456b', '#c94a32'],
      isDark: false,
      label: { 'zh-TW': '護照原色', en: 'Passport Auto', es: 'Pasaporte', nl: 'Paspoort' },
      vars: null, // Uses active course's themeVars
    },
    folio: {
      id: 'folio',
      icon: '🌿',
      swatches: ['#1e4a3b', '#c17f34'],
      isDark: false,
      themeColor: '#1e4a3b',
      label: { 'zh-TW': 'Folio 墨綠', en: 'Folio Forest', es: 'Folio Bosque', nl: 'Folio Bos' },
      vars: {
        '--bg': '#f5f4ee',
        '--bg-accent': '#e9e7dc',
        '--surface': '#ffffff',
        '--surface-soft': '#faf9f5',
        '--border': '#dad7c7',
        '--border-strong': '#c1bda8',
        '--text': '#1b2620',
        '--text-muted': '#516158',
        '--text-light': '#75857c',
        '--primary': '#225947',
        '--primary-hover': '#184235',
        '--primary-soft': '#e7f2ed',
        '--blue': '#1e4a3b',
        '--blue-soft': '#e5f0eb',
        '--amber': '#c17f34',
        '--amber-hover': '#a36723',
        '--amber-soft': '#fdf4e6',
        '--hero-from': '#193d31',
        '--hero-to': '#285c4a',
        '--topbar-bg': 'rgba(245, 244, 238, 0.94)',
        '--body-glow':
          'radial-gradient(circle at 8% 10%, rgba(34, 89, 71, 0.06) 0%, transparent 42%), radial-gradient(circle at 92% 16%, rgba(193, 127, 52, 0.07) 0%, transparent 44%)',
        '--ribbon-bg':
          'repeating-linear-gradient(90deg, #1e4a3b 0px, #1e4a3b 32px, #c17f34 32px, #c17f34 64px, #3b7a62 64px, #3b7a62 96px, #e3d8c3 96px, #e3d8c3 128px)',
      },
    },
    koto: {
      id: 'koto',
      icon: '☕',
      swatches: ['#8a4826', '#3a251b'],
      isDark: false,
      themeColor: '#5c3420',
      label: { 'zh-TW': 'Koto 焦糖', en: 'Koto Caramel', es: 'Koto Caramelo', nl: 'Koto Karamel' },
      vars: {
        '--bg': '#f8f2e8',
        '--bg-accent': '#efe5d6',
        '--surface': '#fffdf9',
        '--surface-soft': '#fbf7ef',
        '--border': '#e2d4c0',
        '--border-strong': '#cbb89d',
        '--text': '#2b1d14',
        '--text-muted': '#6d5444',
        '--text-light': '#917766',
        '--primary': '#a85228',
        '--primary-hover': '#8a401d',
        '--primary-soft': '#fbede4',
        '--blue': '#5c3420',
        '--blue-soft': '#f3e8df',
        '--amber': '#cc8a29',
        '--amber-hover': '#ad711a',
        '--amber-soft': '#fdf4e1',
        '--hero-from': '#3a2419',
        '--hero-to': '#663c26',
        '--topbar-bg': 'rgba(248, 242, 232, 0.94)',
        '--body-glow':
          'radial-gradient(circle at 8% 10%, rgba(168, 82, 40, 0.07) 0%, transparent 42%), radial-gradient(circle at 92% 16%, rgba(92, 52, 32, 0.07) 0%, transparent 44%)',
        '--ribbon-bg':
          'repeating-linear-gradient(90deg, #3a2419 0px, #3a2419 32px, #a85228 32px, #a85228 64px, #cc8a29 64px, #cc8a29 96px, #d9c2a3 96px, #d9c2a3 128px)',
      },
    },
    vellum: {
      id: 'vellum',
      icon: '🌙',
      swatches: ['#181614', '#e2a447'],
      isDark: true,
      themeColor: '#181614',
      label: { 'zh-TW': 'Vellum 夜讀', en: 'Vellum Night', es: 'Vellum Noche', nl: 'Vellum Nacht' },
      vars: {
        '--bg': '#151412',
        '--bg-accent': '#23201c',
        '--surface': '#1e1c19',
        '--surface-soft': '#26231f',
        '--border': '#353029',
        '--border-strong': '#4a4339',
        '--text': '#efe9de',
        '--text-muted': '#b5aa99',
        '--text-light': '#8a8072',
        '--primary': '#e2a447',
        '--primary-hover': '#f0b65b',
        '--primary-soft': 'rgba(226, 164, 71, 0.16)',
        '--blue': '#8ab4d8',
        '--blue-soft': 'rgba(138, 180, 216, 0.14)',
        '--amber': '#e2a447',
        '--amber-hover': '#f0b65b',
        '--amber-soft': 'rgba(226, 164, 71, 0.16)',
        '--success': '#57b887',
        '--success-soft': 'rgba(87, 184, 135, 0.16)',
        '--danger': '#e56b6b',
        '--danger-soft': 'rgba(229, 107, 107, 0.16)',
        '--hero-from': '#211d18',
        '--hero-to': '#312a21',
        '--topbar-bg': 'rgba(21, 20, 18, 0.92)',
        '--body-glow':
          'radial-gradient(circle at 12% 10%, rgba(226, 164, 71, 0.08) 0%, transparent 44%), radial-gradient(circle at 88% 16%, rgba(138, 180, 216, 0.07) 0%, transparent 44%)',
        '--ribbon-bg':
          'repeating-linear-gradient(90deg, #e2a447 0px, #e2a447 32px, #353029 32px, #353029 64px, #8ab4d8 64px, #8ab4d8 96px, #23201c 96px, #23201c 128px)',
      },
    },
  };

  window.StampLingoThemes = {
    ORDER: ['auto', 'folio', 'koto', 'vellum'],
    THEMES: COLOR_THEMES,
    get(id) {
      return COLOR_THEMES[id] || COLOR_THEMES.auto;
    },
    getAll() {
      return this.ORDER.map((id) => COLOR_THEMES[id]);
    },
  };

  const COURSES = {
    es: {
      id: 'es',
      flag: '🇪🇸',
      shortCode: 'ES',
      stampCode: 'ESP',
      destCode: 'MAD · BCN · VLC',
      name: 'Spain Field Guide',
      targetName: { 'zh-TW': '西班牙文', en: 'Spanish', es: 'Español', nl: 'Spaans' },
      levelRange: 'A1–B2',
      levels: ['A1', 'A2', 'B1', 'B2'],
      modules: DEFAULT_MODULES,
      themeColor: '#1e4e79',
      themeVars: {
        '--bg': '#f7f2e8',
        '--bg-accent': '#efe7d8',
        '--surface-soft': '#fbf8f2',
        '--border': '#e4d8c3',
        '--border-strong': '#cebfa4',
        '--text': '#221c16',
        '--text-muted': '#675a4e',
        '--text-light': '#8c7e70',
        '--primary': '#c94a32',
        '--primary-hover': '#ad3a24',
        '--primary-soft': '#fceee9',
        '--blue': '#1b456b',
        '--blue-soft': '#e8f0f8',
        '--amber': '#d9911e',
        '--amber-hover': '#bc7a12',
        '--amber-soft': '#fef6e4',
        '--hero-from': '#193b5c',
        '--hero-to': '#26537d',
        '--topbar-bg': 'rgba(247, 242, 232, 0.94)',
        '--body-glow':
          'radial-gradient(circle at 8% 10%, rgba(201, 74, 50, 0.06) 0%, transparent 42%), radial-gradient(circle at 92% 16%, rgba(27, 69, 107, 0.07) 0%, transparent 44%)',
        '--ribbon-bg':
          'repeating-linear-gradient(90deg, #c94a32 0px, #c94a32 28px, #e0a02b 28px, #e0a02b 56px, #1b456b 56px, #1b456b 84px, #2c7a54 84px, #2c7a54 112px)',
      },
      uiLangs: ALL_UI_LANGS,
      defaultUiLang: 'zh-TW',
      accents: [
        { code: 'es-ES', label: '🇪🇸 ES' },
        { code: 'es-MX', label: '🇲🇽 MX' },
      ],
      defaultAccent: 'es-ES',
      langPrefix: 'es',
      greetingSample: '¡Hola!',
      accentKeys: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
      articleRegex: /^(el|la|los|las|un|una)\s+/i,
      articlesSet: ['el', 'la', 'los', 'las', 'un', 'una'],
      tokenRegexStr: '[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+',
      posKeys: ['noun-m', 'noun-f', 'verb', 'adj', 'adv', 'phrase', 'num'],
      defaultPos: 'noun-m',
      matchLeftHeader: {
        'zh-TW': 'Español 西班牙文',
        en: 'Español (Spanish)',
        es: 'Español',
        nl: 'Español (Spaans)',
      },
      quizDirLabels: {
        'zh-TW': { forward: '西 → 中', reverse: '中 → 西' },
        en: { forward: 'ES → EN', reverse: 'EN → ES' },
        es: { forward: 'ES → Def', reverse: 'Def → ES' },
        nl: { forward: 'ES → NL', reverse: 'NL → ES' },
      },
      heroCopy: {
        'zh-TW': {
          eyebrow: '西班牙海外生活 · 打工度假生存護照',
          title: '從落地第一日，講出地道西班牙文',
          subtitle: '專為旅居與 Working Holiday 設計：Tapas 點餐、租屋談判、搵工面試、206 核心詞與 SM-2 記憶曲線。',
        },
        en: {
          eyebrow: 'Spain Working Holiday · Field Passport',
          title: 'Live & Speak Like a Local in Spain',
          subtitle: 'Built for life abroad: tapas bars, flat rentals, job interviews, 206 key words & SM-2 smart review.',
        },
        es: {
          eyebrow: 'Pasaporte de Vida en España · A1–B2',
          title: 'Domina el español para vivir en el extranjero',
          subtitle: 'Bares de tapas, contratos de alquiler, entrevistas de trabajo, 206 palabras clave y repaso SM-2.',
        },
        nl: {
          eyebrow: 'Spanje Working Holiday · Taalpaspoort',
          title: 'Leef en spreek lokaal in Spanje',
          subtitle: 'Gemaakt voor het leven in het buitenland: tapas, huurcontracten, sollicitaties, 206 woorden & SM-2.',
        },
      },
    },

    en: {
      id: 'en',
      flag: '🇬🇧',
      shortCode: 'EN',
      stampCode: 'GBR',
      destCode: 'LON · SYD · YVR',
      name: 'UK & Global Field Guide',
      targetName: { 'zh-TW': '英文', en: 'English', es: 'Inglés', nl: 'Engels' },
      levelRange: 'B1–B2',
      levels: ['B1', 'B2'],
      modules: DEFAULT_MODULES,
      themeColor: '#162a45',
      themeVars: {
        '--bg': '#f4f6f9',
        '--bg-accent': '#e7edf4',
        '--surface-soft': '#f8fafc',
        '--border': '#d4dee9',
        '--border-strong': '#b7c7d9',
        '--text': '#10243a',
        '--text-muted': '#46607a',
        '--text-light': '#647d96',
        '--primary': '#be3747',
        '--primary-hover': '#9e2937',
        '--primary-soft': '#fceff1',
        '--blue': '#162a45',
        '--blue-soft': '#e5edf7',
        '--amber': '#d18024',
        '--amber-hover': '#b36916',
        '--amber-soft': '#fef4e6',
        '--hero-from': '#12233a',
        '--hero-to': '#223e63',
        '--topbar-bg': 'rgba(244, 246, 249, 0.94)',
        '--body-glow':
          'radial-gradient(circle at 8% 10%, rgba(190, 55, 71, 0.06) 0%, transparent 42%), radial-gradient(circle at 92% 16%, rgba(22, 42, 69, 0.07) 0%, transparent 44%)',
        '--ribbon-bg':
          'repeating-linear-gradient(90deg, #162a45 0px, #162a45 30px, #be3747 30px, #be3747 60px, #0e7c7b 60px, #0e7c7b 90px, #d18024 90px, #d18024 120px)',
      },
      uiLangs: ALL_UI_LANGS,
      defaultUiLang: 'zh-TW',
      accents: [
        { code: 'en-US', label: '🇺🇸 US' },
        { code: 'en-GB', label: '🇬🇧 UK' },
      ],
      defaultAccent: 'en-US',
      langPrefix: 'en',
      greetingSample: 'Hello!',
      accentKeys: [],
      articleRegex: /^(a|an|the|to)\s+/i,
      articlesSet: ['a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'and', 'or'],
      tokenRegexStr: '[A-Za-zÁÉÍÓÚáéíóú]+',
      posKeys: ['phrasal', 'false-friend', 'idiom', 'connector', 'noun', 'verb', 'adj', 'adv'],
      defaultPos: 'noun',
      matchLeftHeader: {
        'zh-TW': 'English 英文',
        en: 'English',
        es: 'English (Inglés)',
        nl: 'English (Engels)',
      },
      quizDirLabels: {
        'zh-TW': { forward: '英 → 中', reverse: '中 → 英' },
        en: { forward: 'EN → Def', reverse: 'Def → EN' },
        es: { forward: 'EN → ES', reverse: 'ES → EN' },
        nl: { forward: 'EN → NL', reverse: 'NL → EN' },
      },
      heroCopy: {
        'zh-TW': {
          eyebrow: '英澳加海外生活 · 職場實戰英文護照',
          title: '喺海外職場與日常自然應對',
          subtitle: '專為 Working Holiday 職場與生活打造：咖啡閒聊、延期協商、帳單退款、120 地道高頻詞與假朋友避坑。',
        },
        en: {
          eyebrow: 'UK · AU · CA Working Holiday Passport',
          title: 'Thrive at Work & Everyday Life Abroad',
          subtitle: 'Real-world English for expats & WHers: small talk, office deadlines, billing disputes & 120 key expressions.',
        },
        es: {
          eyebrow: 'Pasaporte Working Holiday · Inglés B1–B2',
          title: 'Domina el inglés real en el extranjero',
          subtitle: 'Charlas de café, reuniones de trabajo, reclamaciones, 120 expresiones clave y falsos amigos.',
        },
        nl: {
          eyebrow: 'UK · AU · CA Working Holiday Paspoort',
          title: 'Zelfverzekerd werken en wonen in het Engels',
          subtitle: 'Praktisch B1–B2 Engels: small talk, werkvergaderingen, klachten oplossen & 120 kernuitdrukkingen.',
        },
      },
    },

    nl: {
      id: 'nl',
      flag: '🇳🇱',
      shortCode: 'NL',
      stampCode: 'NLD',
      destCode: 'AMS · UTR · RTM',
      name: 'Netherlands Field Guide',
      targetName: { 'zh-TW': '荷蘭文', en: 'Dutch', es: 'Neerlandés', nl: 'Nederlands' },
      levelRange: 'A1–B2',
      levels: ['A1', 'A2', 'B1', 'B2'],
      modules: DEFAULT_MODULES,
      themeColor: '#1a4373',
      themeVars: {
        '--bg': '#f8f5ee',
        '--bg-accent': '#eee8dc',
        '--surface-soft': '#fcfaf5',
        '--border': '#dfd6c5',
        '--border-strong': '#c8bba4',
        '--text': '#192533',
        '--text-muted': '#4f5e70',
        '--text-light': '#738294',
        '--primary': '#d85f1a',
        '--primary-hover': '#ba4e11',
        '--primary-soft': '#fff1e8',
        '--blue': '#19406e',
        '--blue-soft': '#e6f0fa',
        '--amber': '#d48a1a',
        '--amber-hover': '#b67310',
        '--amber-soft': '#fef5e2',
        '--hero-from': '#153760',
        '--hero-to': '#235187',
        '--topbar-bg': 'rgba(248, 245, 238, 0.94)',
        '--body-glow':
          'radial-gradient(circle at 8% 10%, rgba(216, 95, 26, 0.07) 0%, transparent 42%), radial-gradient(circle at 92% 16%, rgba(25, 64, 110, 0.07) 0%, transparent 44%)',
        '--ribbon-bg':
          'repeating-linear-gradient(90deg, #ae1c28 0px, #ae1c28 32px, #ffffff 32px, #ffffff 48px, #21468b 48px, #21468b 80px, #d85f1a 80px, #d85f1a 112px)',
      },
      uiLangs: ALL_UI_LANGS,
      defaultUiLang: 'zh-TW',
      accents: [
        { code: 'nl-NL', label: '🇳🇱 NL' },
        { code: 'nl-BE', label: '🇧🇪 BE' },
      ],
      defaultAccent: 'nl-NL',
      langPrefix: 'nl',
      greetingSample: 'Goedendag!',
      accentKeys: ['é', 'ë', 'ï', 'ö', 'ü', 'á', 'ó'],
      articleRegex: /^(de|het|een)\s+/i,
      articlesSet: ['de', 'het', 'een'],
      tokenRegexStr: '[A-Za-zÁÉÍÓÚÀÈÌÒÙÄËÏÖÜáéíóúàèìòùäëïöü]+',
      posKeys: ['noun-de', 'noun-het', 'verb', 'sep-verb', 'adj', 'adv', 'phrase', 'false-friend'],
      defaultPos: 'noun-de',
      matchLeftHeader: {
        'zh-TW': 'Nederlands 荷蘭文',
        en: 'Nederlands (Dutch)',
        es: 'Nederlands (Neerlandés)',
        nl: 'Nederlands',
      },
      quizDirLabels: {
        'zh-TW': { forward: '荷 → 中', reverse: '中 → 荷' },
        en: { forward: 'NL → EN', reverse: 'EN → NL' },
        es: { forward: 'NL → ES', reverse: 'ES → NL' },
        nl: { forward: 'NL → Uitleg', reverse: 'Uitleg → NL' },
      },
      heroCopy: {
        'zh-TW': {
          eyebrow: '荷蘭打工度假 · 在地生存護照',
          title: '玩轉荷蘭日常：由咖啡館到家庭醫生',
          subtitle: '為旅荷生活度身訂造：Terras 點餐、NS 火車轉乘、睇 Huisarts、職場直率溝通、128 核心詞與 de/het 攻略。',
        },
        en: {
          eyebrow: 'Netherlands Working Holiday · Field Passport',
          title: 'Navigate Dutch Life Like a Local',
          subtitle: 'Made for life in NL: terras cafés, NS trains & OV-chipkaart, GP visits, direct office culture & 128 de/het words.',
        },
        es: {
          eyebrow: 'Pasaporte Working Holiday · Países Bajos',
          title: 'Sobrevive y disfruta tu vida en Países Bajos',
          subtitle: 'Terrazas en Ámsterdam, trenes NS, médico de cabecera (huisarts), cultura laboral directa y 128 palabras.',
        },
        nl: {
          eyebrow: 'Nederland Working Holiday · Taalpaspoort',
          title: 'Voel je snel thuis in het Nederlands',
          subtitle: 'Voor nieuwkomers en werkende reizigers: terrasjes, NS-treinen, huisarts, directe werkcultuur & 128 woorden.',
        },
      },
    },
  };

  const ORDER = Object.keys(COURSES);

  window.CourseRegistry = {
    ORDER,
    ALL_UI_LANGS,
    COURSES,
    get(id) {
      return COURSES[id] || COURSES[ORDER[0]];
    },
    getAll() {
      return ORDER.map((id) => COURSES[id]);
    },
    getPack(id) {
      return (
        (window.CoursePacks && window.CoursePacks[id]) || {
          categories: [],
          words: [],
          grammarUnits: [],
          readingPassages: [],
          glossary: {},
        }
      );
    },
    register(courseConfig) {
      if (!courseConfig || !courseConfig.id) return;
      COURSES[courseConfig.id] = {
        modules: DEFAULT_MODULES,
        uiLangs: ALL_UI_LANGS,
        ...courseConfig,
      };
      if (!ORDER.includes(courseConfig.id)) ORDER.push(courseConfig.id);
    },
  };
})();
