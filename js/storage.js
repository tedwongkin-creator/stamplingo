(function () {
  const STORAGE_KEY = 'lingospark_unified_state_v1';
  const ALLOWED_SPEEDS = [0.5, 0.65, 0.8, 1.0];

  const VALID_UI_LANGS = ['zh-TW', 'en', 'es', 'nl'];

  const DAY_MS = 24 * 60 * 60 * 1000;

  function computeSm2Next(prev, quality, now = Date.now()) {
    const ef0 = typeof prev.ef === 'number' && prev.ef >= 1.3 ? prev.ef : 2.5;
    const reps0 = Number(prev.reps) || 0;
    const interval0 = Number(prev.interval) || 0;
    const lapses0 = Number(prev.lapses) || 0;

    let ef = ef0;
    let reps = reps0;
    let interval = interval0;
    let lapses = lapses0;

    if (quality < 3) {
      // Again: forgot — reset reps, due again in 10 minutes
      reps = 0;
      interval = 0;
      ef = Math.max(1.3, Number((ef0 - 0.2).toFixed(2)));
      lapses = lapses0 + 1;
    } else if (quality === 3) {
      // Hard
      interval = reps0 === 0 ? 1 : Math.max(1, Math.round(interval0 * 1.2));
      reps = reps0 + 1;
      ef = Math.max(1.3, Number((ef0 - 0.15).toFixed(2)));
    } else if (quality === 4) {
      // Good
      if (reps0 === 0) interval = 1;
      else if (reps0 === 1) interval = 6;
      else interval = Math.max(2, Math.round(interval0 * ef0));
      reps = reps0 + 1;
    } else {
      // Easy (5)
      if (reps0 === 0) interval = 4;
      else if (reps0 === 1) interval = 8;
      else interval = Math.max(4, Math.round(interval0 * ef0 * 1.3));
      reps = reps0 + 1;
      ef = Math.min(3.0, Number((ef0 + 0.15).toFixed(2)));
    }

    const nextReviewAt = interval === 0 ? now + 10 * 60 * 1000 : now + interval * DAY_MS;
    return { ef, reps, interval, lapses, nextReviewAt };
  }

  const VALID_THEMES = ['auto', 'folio', 'koto', 'vellum'];

  function createEmptyCourseState(courseId) {
    const cfg = window.CourseRegistry ? window.CourseRegistry.get(courseId) : null;
    return {
      accent: cfg ? cfg.defaultAccent : 'en-US',
      xp: 0,
      streak: { count: 0, lastDate: null },
      wordProgress: {},
      grammarProgress: {},
      grammarHistory: {},
      phonicsProgress: {},
      readingProgress: {},
      dailyReadingDates: {}, // { 'YYYY-MM-DD': { passageId, bonusClaimed: true } }
      dailyPick: null, // { date: 'YYYY-MM-DD', passageId: string }
      roleplayProgress: {}, // { [scenarioId]: { completed, bestScore, attempts } }
      examBadges: {},
      customWords: [],
    };
  }

  function getRegisteredCourseIds() {
    return (window.CourseRegistry && window.CourseRegistry.ORDER) || ['es', 'en', 'nl'];
  }

  function detectBrowserUiLang() {
    try {
      const candidates = [];
      if (typeof navigator !== 'undefined') {
        if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
        if (navigator.language) candidates.push(navigator.language);
      }
      for (const raw of candidates) {
        const code = String(raw || '').toLowerCase().trim();
        if (!code) continue;
        if (code.startsWith('zh')) return 'zh-TW';
        if (code.startsWith('es')) return 'es';
        if (code.startsWith('nl')) return 'nl';
        if (code.startsWith('en')) return 'en';
      }
    } catch (e) {}
    return 'en';
  }

  function cloneDefaults() {
    const courses = {};
    for (const cid of getRegisteredCourseIds()) {
      courses[cid] = createEmptyCourseState(cid);
    }
    return {
      activeCourse: getRegisteredCourseIds()[0] || 'es',
      uiLang: detectBrowserUiLang(),
      theme: 'auto',
      showPron: true,
      autoSpeak: true,
      showFurigana: true,
      onboardingDone: false,
      travelerName: '',
      dailyGoalMin: 5,
      speechRate: 0.8,
      muted: false,
      installTipDismissed: false,
      lastBackupAt: 0,
      globalXp: 0,
      streak: { count: 0, lastDate: null },
      stats: { totalReviewed: 0, totalCorrect: 0, sessionsCompleted: 0 },
      courses,
    };
  }

  function getDateKey(offsetDays = 0) {
    const dt = new Date();
    dt.setDate(dt.getDate() + offsetDays);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getTodayKey() {
    return getDateKey(0);
  }

  function getYesterdayKey() {
    return getDateKey(-1);
  }

  let state = loadState();

  function loadState() {
    const merged = cloneDefaults();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return merged;
      const parsed = JSON.parse(raw);
      if (parsed.activeCourse && window.CourseRegistry && window.CourseRegistry.COURSES[parsed.activeCourse]) {
        merged.activeCourse = parsed.activeCourse;
      }
      if (parsed.uiLang && VALID_UI_LANGS.includes(parsed.uiLang)) {
        merged.uiLang = parsed.uiLang;
      }
      if (parsed.theme && VALID_THEMES.includes(parsed.theme)) {
        merged.theme = parsed.theme;
      }
      if (typeof parsed.showPron === 'boolean') {
        merged.showPron = parsed.showPron;
      }
      if (typeof parsed.autoSpeak === 'boolean') {
        merged.autoSpeak = parsed.autoSpeak;
      }
      if (typeof parsed.showFurigana === 'boolean') {
        merged.showFurigana = parsed.showFurigana;
      }
      if (typeof parsed.onboardingDone === 'boolean') {
        merged.onboardingDone = parsed.onboardingDone;
      }
      if (typeof parsed.travelerName === 'string') {
        merged.travelerName = parsed.travelerName.slice(0, 28);
      }
      if (typeof parsed.dailyGoalMin === 'number' && [5, 10, 15].includes(parsed.dailyGoalMin)) {
        merged.dailyGoalMin = parsed.dailyGoalMin;
      }
      if (typeof parsed.speechRate === 'number' && ALLOWED_SPEEDS.includes(parsed.speechRate)) {
        merged.speechRate = parsed.speechRate;
      }
      merged.muted = Boolean(parsed.muted);
      merged.installTipDismissed = Boolean(parsed.installTipDismissed);
      merged.lastBackupAt = Number(parsed.lastBackupAt) || 0;
      merged.globalXp = Number(parsed.globalXp) || 0;
      if (parsed.streak && typeof parsed.streak === 'object') {
        merged.streak.count = Number(parsed.streak.count) || 0;
        merged.streak.lastDate = parsed.streak.lastDate || null;
      }
      if (parsed.stats && typeof parsed.stats === 'object') {
        merged.stats.totalReviewed = Number(parsed.stats.totalReviewed) || 0;
        merged.stats.totalCorrect = Number(parsed.stats.totalCorrect) || 0;
        merged.stats.sessionsCompleted = Number(parsed.stats.sessionsCompleted) || 0;
      }
      if (parsed.courses && typeof parsed.courses === 'object') {
        for (const cid of getRegisteredCourseIds()) {
          const src = parsed.courses[cid];
          if (!src || typeof src !== 'object') continue;
          const dst = createEmptyCourseState(cid);
          const cfg = window.CourseRegistry.get(cid);
          const validLangs = cfg.uiLangs.map((l) => l.code);
          const validAccents = cfg.accents.map((a) => a.code);
          if (validLangs.includes(src.lang)) dst.lang = src.lang;
          if (validAccents.includes(src.accent)) dst.accent = src.accent;
          dst.xp = Number(src.xp) || 0;
          if (src.streak && typeof src.streak === 'object') {
            dst.streak = {
              count: Number(src.streak.count) || 0,
              lastDate: src.streak.lastDate || null,
            };
          } else if (dst.xp > 0 && parsed.streak && parsed.streak.lastDate) {
            // Migrate legacy global streak only to courses that already have XP
            dst.streak = {
              count: Math.max(1, Number(parsed.streak.count) || 1),
              lastDate: parsed.streak.lastDate,
            };
          }
          if (src.wordProgress && typeof src.wordProgress === 'object') dst.wordProgress = src.wordProgress;
          if (src.grammarProgress && typeof src.grammarProgress === 'object') dst.grammarProgress = src.grammarProgress;
          if (src.grammarHistory && typeof src.grammarHistory === 'object') dst.grammarHistory = src.grammarHistory;
          if (src.phonicsProgress && typeof src.phonicsProgress === 'object') dst.phonicsProgress = src.phonicsProgress;
          if (src.readingProgress && typeof src.readingProgress === 'object') dst.readingProgress = src.readingProgress;
          if (src.dailyReadingDates && typeof src.dailyReadingDates === 'object') dst.dailyReadingDates = src.dailyReadingDates;
          if (src.dailyPick && typeof src.dailyPick === 'object') dst.dailyPick = src.dailyPick;
          if (src.roleplayProgress && typeof src.roleplayProgress === 'object') dst.roleplayProgress = src.roleplayProgress;
          if (src.examBadges && typeof src.examBadges === 'object') dst.examBadges = src.examBadges;
          if (Array.isArray(src.customWords)) dst.customWords = src.customWords;
          merged.courses[cid] = dst;
        }
      }
    } catch (e) {
      return cloneDefaults();
    }
    return merged;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function ensureCourseBucket(cid) {
    const id = cid || state.activeCourse || 'es';
    if (!state.courses[id]) {
      state.courses[id] = createEmptyCourseState(id);
    }
    return state.courses[id];
  }

  function touchStreak(cid) {
    const b = ensureCourseBucket(cid);
    if (!b.streak) b.streak = { count: 0, lastDate: null };
    const today = getTodayKey();
    if (b.streak.lastDate === today) return;
    if (b.streak.lastDate === getYesterdayKey()) {
      b.streak.count += 1;
    } else {
      b.streak.count = 1;
    }
    b.streak.lastDate = today;
  }

  function getActiveStreak(cid) {
    const b = ensureCourseBucket(cid);
    if (!b.streak) return 0;
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    if (b.streak.lastDate === today || b.streak.lastDate === yesterday) {
      return b.streak.count;
    }
    return 0;
  }

  function awardXp(amount) {
    if (!amount || amount <= 0) return;
    touchStreak();
    state.globalXp += amount;
    ensureCourseBucket().xp += amount;
  }

  const Storage = {
    getState() {
      return state;
    },

    getTodayKey,
    getDateKey,

    getActiveCourseId() {
      return state.activeCourse || 'es';
    },

    getActiveCourse() {
      return window.CourseRegistry.get(this.getActiveCourseId());
    },

    getActivePack() {
      return window.CourseRegistry.getPack(this.getActiveCourseId());
    },

    setActiveCourse(courseId) {
      if (!window.CourseRegistry.COURSES[courseId]) return state.activeCourse;
      state.activeCourse = courseId;
      ensureCourseBucket(courseId);
      saveState();
      return state.activeCourse;
    },

    getGlobalXp() {
      return state.globalXp || 0;
    },

    getCourseXp(cid) {
      return ensureCourseBucket(cid).xp || 0;
    },

    getCourseQuickSummary(cid) {
      const b = ensureCourseBucket(cid);
      const now = Date.now();
      let dueNow = 0;
      for (const p of Object.values(b.wordProgress || {})) {
        if (!p || !p.lastSeen) continue;
        if (p.needsReview || !p.nextReviewAt || p.nextReviewAt <= now) dueNow += 1;
      }
      return {
        xp: b.xp || 0,
        streak: getActiveStreak(cid),
        dueNow,
      };
    },

    getLang() {
      return VALID_UI_LANGS.includes(state.uiLang) ? state.uiLang : 'zh-TW';
    },

    setLang(lang) {
      state.uiLang = VALID_UI_LANGS.includes(lang) ? lang : 'zh-TW';
      saveState();
      return state.uiLang;
    },

    getAccent() {
      return ensureCourseBucket().accent;
    },

    setAccent(accent) {
      const cfg = this.getActiveCourse();
      const valid = cfg.accents.map((a) => a.code);
      const bucket = ensureCourseBucket();
      bucket.accent = valid.includes(accent) ? accent : cfg.defaultAccent;
      saveState();
      return bucket.accent;
    },

    getAllowedSpeeds() {
      return ALLOWED_SPEEDS.slice();
    },

    getSpeechRate() {
      return state.speechRate;
    },

    setSpeechRate(val) {
      const num = Number(val);
      state.speechRate = ALLOWED_SPEEDS.includes(num) ? num : 0.8;
      saveState();
      return state.speechRate;
    },

    isMuted() {
      return state.muted;
    },

    setMuted(val) {
      state.muted = Boolean(val);
      saveState();
    },

    getTheme() {
      return VALID_THEMES.includes(state.theme) ? state.theme : 'auto';
    },

    setTheme(themeId) {
      state.theme = VALID_THEMES.includes(themeId) ? themeId : 'auto';
      saveState();
      return state.theme;
    },

    isShowPron() {
      return state.showPron !== false;
    },

    setShowPron(val) {
      state.showPron = Boolean(val);
      saveState();
      return state.showPron;
    },

    isAutoSpeak() {
      return state.autoSpeak !== false;
    },

    setAutoSpeak(val) {
      state.autoSpeak = Boolean(val);
      saveState();
      return state.autoSpeak;
    },

    getPhonicsLessons() {
      const cid = this.getActiveCourseId();
      return (window.CoursePhonics && window.CoursePhonics[cid]) || [];
    },

    getPhonicsProgress(lessonId) {
      const b = ensureCourseBucket();
      return (
        (b.phonicsProgress && b.phonicsProgress[lessonId]) || {
          completed: false,
          bestScore: 0,
          attempts: 0,
        }
      );
    },

    recordPhonicsQuiz(lessonId, scorePct, xpEarned = 0) {
      touchStreak();
      const b = ensureCourseBucket();
      if (!b.phonicsProgress) b.phonicsProgress = {};
      const prev = this.getPhonicsProgress(lessonId);
      b.phonicsProgress[lessonId] = {
        completed: prev.completed || scorePct >= 75,
        bestScore: Math.max(prev.bestScore || 0, scorePct),
        attempts: (prev.attempts || 0) + 1,
      };
      awardXp(xpEarned);
      state.stats.sessionsCompleted += 1;
      saveState();
      return b.phonicsProgress[lessonId];
    },

    getCompletedPhonicsCount() {
      const b = ensureCourseBucket();
      return Object.values(b.phonicsProgress || {}).filter((p) => p && p.completed).length;
    },

    getAllWords() {
      const builtIn = this.getActivePack().words || [];
      return [...ensureCourseBucket().customWords, ...builtIn];
    },

    getCustomWords() {
      return ensureCourseBucket().customWords;
    },

    addCustomWord(wordObj) {
      const cfg = this.getActiveCourse();
      const langA = this.getLang();
      const langB = langA === 'en' ? 'zh-TW' : 'en';
      const id = 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      const mA = (wordObj.meaningA || '').trim();
      const mB = (wordObj.meaningB || '').trim();
      const eA = (wordObj.exampleTransA || '').trim();
      const eB = (wordObj.exampleTransB || '').trim();
      const fallbackMeaning = mA || mB;
      const fallbackEx = eA || eB;
      const entry = {
        id,
        target: (wordObj.target || '').trim(),
        pron: (wordObj.pron || '').trim(),
        meaning: {
          'zh-TW': langA === 'zh-TW' ? fallbackMeaning : langB === 'zh-TW' ? (mB || mA) : fallbackMeaning,
          en: langA === 'en' ? fallbackMeaning : (mB || mA),
          es: langA === 'es' ? fallbackMeaning : (mB || mA),
          nl: langA === 'nl' ? fallbackMeaning : (mB || mA),
        },
        pos: wordObj.pos || cfg.defaultPos,
        category: 'custom',
        level: wordObj.level || cfg.levels[0],
        exampleTarget: (wordObj.exampleTarget || '').trim(),
        exampleTrans: {
          'zh-TW': langA === 'zh-TW' ? fallbackEx : langB === 'zh-TW' ? (eB || eA) : fallbackEx,
          en: langA === 'en' ? fallbackEx : (eB || eA),
          es: langA === 'es' ? fallbackEx : (eB || eA),
          nl: langA === 'nl' ? fallbackEx : (eB || eA),
        },
        isCustom: true,
      };
      ensureCourseBucket().customWords.unshift(entry);
      saveState();
      return entry;
    },

    deleteCustomWord(id) {
      const b = ensureCourseBucket();
      b.customWords = b.customWords.filter((w) => w.id !== id);
      delete b.wordProgress[id];
      saveState();
    },

    getWordProgress(id) {
      const b = ensureCourseBucket();
      return (
        b.wordProgress[id] || {
          correct: 0,
          wrong: 0,
          mastered: false,
          needsReview: false,
          lastSeen: 0,
          ef: 2.5,
          interval: 0,
          reps: 0,
          lapses: 0,
          nextReviewAt: 0,
        }
      );
    },

    recordAnswer(wordId, isCorrect, xpEarned = 0) {
      touchStreak();
      const now = Date.now();
      const b = ensureCourseBucket();
      const prev = this.getWordProgress(wordId);
      const sm2 = computeSm2Next(prev, isCorrect ? 4 : 1, now);
      b.wordProgress[wordId] = {
        ...prev,
        ...sm2,
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
        mastered: isCorrect ? prev.mastered || sm2.interval >= 6 || prev.correct + 1 >= 3 : false,
        needsReview: !isCorrect,
        lastSeen: now,
      };
      state.stats.totalReviewed += 1;
      if (isCorrect) state.stats.totalCorrect += 1;
      awardXp(xpEarned);
      saveState();
    },

    previewSrsIntervals(wordId) {
      const prev = this.getWordProgress(wordId);
      const now = Date.now();
      return {
        1: computeSm2Next(prev, 1, now).interval,
        3: computeSm2Next(prev, 3, now).interval,
        4: computeSm2Next(prev, 4, now).interval,
        5: computeSm2Next(prev, 5, now).interval,
      };
    },

    reviewWordSrs(wordId, quality) {
      touchStreak();
      const now = Date.now();
      const b = ensureCourseBucket();
      const prev = this.getWordProgress(wordId);
      const sm2 = computeSm2Next(prev, quality, now);
      const isSuccess = quality >= 3;
      const xpEarned = quality >= 4 ? 8 : quality === 3 ? 5 : 2;
      b.wordProgress[wordId] = {
        ...prev,
        ...sm2,
        correct: prev.correct + (isSuccess ? 1 : 0),
        wrong: prev.wrong + (isSuccess ? 0 : 1),
        mastered: isSuccess ? prev.mastered || sm2.interval >= 6 || sm2.reps >= 3 : false,
        needsReview: !isSuccess,
        lastSeen: now,
      };
      state.stats.totalReviewed += 1;
      if (isSuccess) state.stats.totalCorrect += 1;
      awardXp(xpEarned);
      saveState();
      return { progress: b.wordProgress[wordId], xpEarned };
    },

    getSrsStats() {
      const now = Date.now();
      const b = ensureCourseBucket();
      const all = this.getAllWords();
      let dueNow = 0;
      let learning = 0;
      let mature = 0;
      let unseen = 0;
      for (const w of all) {
        const p = b.wordProgress[w.id];
        if (!p || !p.lastSeen) {
          unseen += 1;
          continue;
        }
        const isDue = p.needsReview || !p.nextReviewAt || p.nextReviewAt <= now;
        if (isDue) dueNow += 1;
        if ((p.interval || 0) >= 21) mature += 1;
        else learning += 1;
      }
      return { dueNow, learning, mature, unseen, total: all.length };
    },

    getDueSrsWords(maxCount = 12, newPadCount = 8) {
      const now = Date.now();
      const b = ensureCourseBucket();
      const all = this.getAllWords();
      const due = [];
      const unseen = [];
      for (const w of all) {
        const p = b.wordProgress[w.id];
        if (!p || !p.lastSeen) {
          unseen.push(w);
        } else if (p.needsReview || !p.nextReviewAt || p.nextReviewAt <= now) {
          due.push({ word: w, dueAt: p.nextReviewAt || 0, wrong: p.wrong || 0 });
        }
      }
      due.sort((a, bItem) => a.dueAt - bItem.dueAt || bItem.wrong - a.wrong);
      const result = due.slice(0, maxCount).map((d) => d.word);
      if (result.length < maxCount && newPadCount > 0) {
        const padLimit = Math.min(maxCount - result.length, newPadCount);
        for (let i = 0; i < Math.min(padLimit, unseen.length); i++) {
          result.push(unseen[i]);
        }
      }
      return { words: result, dueCount: due.length };
    },

    getSrsForecast7Days() {
      const now = Date.now();
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      const todayMs = startOfToday.getTime();
      const b = ensureCourseBucket();
      const all = this.getAllWords();
      const buckets = [];
      for (let i = 0; i < 7; i++) {
        buckets.push({ offset: i, label: getDateKey(i).slice(5), count: 0 });
      }
      for (const w of all) {
        const p = b.wordProgress[w.id];
        if (!p || !p.lastSeen) continue;
        const dueAt = p.needsReview || !p.nextReviewAt ? now : p.nextReviewAt;
        if (dueAt <= todayMs + DAY_MS) {
          buckets[0].count += 1;
        } else {
          const diffDays = Math.floor((dueAt - todayMs) / DAY_MS);
          if (diffDays >= 1 && diffDays < 7) buckets[diffDays].count += 1;
        }
      }
      return buckets;
    },

    addRoleplayPhrasesToSrs(phrases, level) {
      const b = ensureCourseBucket();
      const cfg = this.getActiveCourse();
      const existing = new Set(this.getAllWords().map((w) => w.target.trim().toLowerCase()));
      const now = Date.now();
      let added = 0;
      for (const ph of phrases || []) {
        const key = String(ph.target || '').trim().toLowerCase();
        if (!key || existing.has(key)) continue;
        existing.add(key);
        const id = 'rp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        b.customWords.unshift({
          id,
          target: ph.target.trim(),
          pron: ph.pron || '',
          meaning: { ...ph.meaning },
          pos: 'phrase',
          category: 'custom',
          level: level || cfg.levels[0],
          exampleTarget: ph.exampleTarget || '',
          exampleTrans: { ...(ph.exampleTrans || {}) },
          isCustom: true,
        });
        // Schedule immediately due in SRS!
        b.wordProgress[id] = {
          correct: 0,
          wrong: 0,
          mastered: false,
          needsReview: true,
          lastSeen: now,
          ef: 2.5,
          interval: 0,
          reps: 0,
          lapses: 0,
          nextReviewAt: now,
        };
        added += 1;
      }
      if (added > 0) saveState();
      return added;
    },

    getRoleplays() {
      const cid = this.getActiveCourseId();
      return (window.CourseRoleplays && window.CourseRoleplays[cid]) || [];
    },

    getRoleplayProgress(scenarioId) {
      const b = ensureCourseBucket();
      return (
        (b.roleplayProgress && b.roleplayProgress[scenarioId]) || {
          completed: false,
          bestScore: 0,
          attempts: 0,
        }
      );
    },

    recordRoleplayCompletion(scenarioId, scorePct, xpEarned = 0) {
      touchStreak();
      const b = ensureCourseBucket();
      if (!b.roleplayProgress) b.roleplayProgress = {};
      const prev = this.getRoleplayProgress(scenarioId);
      b.roleplayProgress[scenarioId] = {
        completed: true,
        bestScore: Math.max(prev.bestScore || 0, scorePct),
        attempts: (prev.attempts || 0) + 1,
      };
      awardXp(xpEarned);
      state.stats.sessionsCompleted += 1;
      saveState();
      return b.roleplayProgress[scenarioId];
    },

    getCompletedRoleplayCount() {
      const b = ensureCourseBucket();
      return Object.values(b.roleplayProgress || {}).filter((p) => p && p.completed).length;
    },

    setWordMastered(wordId, mastered) {
      touchStreak();
      const b = ensureCourseBucket();
      const prev = this.getWordProgress(wordId);
      b.wordProgress[wordId] = {
        ...prev,
        mastered: Boolean(mastered),
        needsReview: mastered ? false : prev.needsReview,
        lastSeen: Date.now(),
      };
      saveState();
    },

    markNeedsReview(wordId) {
      touchStreak();
      const b = ensureCourseBucket();
      const prev = this.getWordProgress(wordId);
      b.wordProgress[wordId] = {
        ...prev,
        mastered: false,
        needsReview: true,
        lastSeen: Date.now(),
      };
      saveState();
    },

    addXp(amount) {
      awardXp(amount);
      saveState();
    },

    completeSession(bonusXp = 0) {
      touchStreak();
      state.stats.sessionsCompleted += 1;
      awardXp(bonusXp);
      saveState();
    },

    getMasteredCount() {
      const b = ensureCourseBucket();
      const allIds = new Set(this.getAllWords().map((w) => w.id));
      let count = 0;
      for (const [id, p] of Object.entries(b.wordProgress)) {
        if (allIds.has(id) && p.mastered) count += 1;
      }
      return count;
    },

    getMistakeWords() {
      const b = ensureCourseBucket();
      return this.getAllWords().filter((w) => {
        const p = b.wordProgress[w.id];
        return p && p.needsReview;
      });
    },

    getGrammarProgress(unitId) {
      const b = ensureCourseBucket();
      return (
        (b.grammarProgress && b.grammarProgress[unitId]) || {
          completed: false,
          bestScore: 0,
          attempts: 0,
        }
      );
    },

    recordGrammarQuiz(unitId, scorePct, xpEarned = 0) {
      touchStreak();
      const b = ensureCourseBucket();
      const prev = this.getGrammarProgress(unitId);
      b.grammarProgress[unitId] = {
        completed: prev.completed || scorePct >= 60,
        bestScore: Math.max(prev.bestScore || 0, scorePct),
        attempts: (prev.attempts || 0) + 1,
      };
      awardXp(xpEarned);
      state.stats.sessionsCompleted += 1;
      saveState();
    },

    getCompletedGrammarCount() {
      const b = ensureCourseBucket();
      return Object.values(b.grammarProgress || {}).filter((p) => p && p.completed).length;
    },

    getGrammarQuestionStat(qKey) {
      const b = ensureCourseBucket();
      return (
        (b.grammarHistory && b.grammarHistory[qKey]) || {
          seen: 0,
          correct: 0,
          wrong: 0,
          lastSeen: 0,
        }
      );
    },

    recordGrammarQuestion(qKey, isCorrect) {
      if (!qKey) return;
      const b = ensureCourseBucket();
      const prev = this.getGrammarQuestionStat(qKey);
      b.grammarHistory[qKey] = {
        seen: (prev.seen || 0) + 1,
        correct: (prev.correct || 0) + (isCorrect ? 1 : 0),
        wrong: (prev.wrong || 0) + (isCorrect ? 0 : 1),
        lastSeen: Date.now(),
      };
      saveState();
    },

    getReadingProgress(passageId) {
      const b = ensureCourseBucket();
      return (
        (b.readingProgress && b.readingProgress[passageId]) || {
          clozeBest: 0,
          clozeDone: false,
          quizBest: 0,
          quizDone: false,
        }
      );
    },

    getDailyReadingPassage() {
      const passages = this.getActivePack().readingPassages || [];
      if (!passages.length) return null;
      const b = ensureCourseBucket();
      const today = getTodayKey();
      if (b.dailyPick && b.dailyPick.date === today && b.dailyPick.passageId) {
        const pinned = passages.find((p) => p.id === b.dailyPick.passageId);
        if (pinned) return pinned;
      }
      const unread = passages.filter((p) => {
        const rp = b.readingProgress && b.readingProgress[p.id];
        return !(rp && (rp.clozeDone || rp.quizDone));
      });
      const pool = unread.length ? unread : passages;
      const seed = Number(today.replace(/-/g, '')) + this.getActiveCourseId().charCodeAt(0) * 13;
      const chosen = pool[seed % pool.length];
      b.dailyPick = { date: today, passageId: chosen.id };
      saveState();
      return chosen;
    },

    swapDailyReadingPassage() {
      const passages = this.getActivePack().readingPassages || [];
      if (passages.length <= 1) return passages[0] || null;
      const b = ensureCourseBucket();
      const current = this.getDailyReadingPassage();
      const unread = passages.filter((p) => {
        const rp = b.readingProgress && b.readingProgress[p.id];
        return !(rp && (rp.clozeDone || rp.quizDone));
      });
      const pool = unread.length > 1 ? unread : passages;
      const curIdx = current ? pool.findIndex((p) => p.id === current.id) : -1;
      const next = pool[(curIdx + 1) % pool.length];
      b.dailyPick = { date: getTodayKey(), passageId: next.id };
      saveState();
      return next;
    },

    isDailyReadingDoneToday() {
      const b = ensureCourseBucket();
      return Boolean(b.dailyReadingDates && b.dailyReadingDates[getTodayKey()]);
    },

    getRecentReadingCheckins(days = 7) {
      const b = ensureCourseBucket();
      const map = b.dailyReadingDates || {};
      const list = [];
      for (let i = days - 1; i >= 0; i--) {
        const key = getDateKey(-i);
        list.push({ dateKey: key, label: key.slice(5), done: Boolean(map[key]), isToday: i === 0 });
      }
      return list;
    },

    recordReadingProgress(passageId, mode, scorePct, xpEarned = 0) {
      touchStreak();
      const b = ensureCourseBucket();
      const prev = this.getReadingProgress(passageId);
      const next = { ...prev };
      if (mode === 'cloze') {
        next.clozeBest = Math.max(prev.clozeBest || 0, scorePct);
        next.clozeDone = prev.clozeDone || scorePct >= 60;
      } else if (mode === 'quiz') {
        next.quizBest = Math.max(prev.quizBest || 0, scorePct);
        next.quizDone = prev.quizDone || scorePct >= 60;
      }
      b.readingProgress[passageId] = next;

      // Daily Reading Check-in + +30 XP bonus on first qualifying completion today
      let dailyBonus = 0;
      const dailyP = this.getDailyReadingPassage();
      const today = getTodayKey();
      if (dailyP && dailyP.id === passageId && scorePct >= 60 && !b.dailyReadingDates[today]) {
        b.dailyReadingDates[today] = { passageId, bonusClaimed: true };
        dailyBonus = 30;
      }

      awardXp(xpEarned + dailyBonus);
      state.stats.sessionsCompleted += 1;
      saveState();
      return { ...next, dailyBonus };
    },

    getCompletedReadingCount() {
      const b = ensureCourseBucket();
      return Object.values(b.readingProgress || {}).filter((p) => p && (p.clozeDone || p.quizDone)).length;
    },

    getExamProgress(level) {
      const b = ensureCourseBucket();
      return (
        (b.examBadges && b.examBadges[level]) || {
          passed: false,
          bestScore: 0,
          attempts: 0,
        }
      );
    },

    recordLevelExam(level, scorePct, xpEarned = 0) {
      touchStreak();
      const b = ensureCourseBucket();
      const prev = this.getExamProgress(level);
      const passedNow = scorePct >= 80;
      b.examBadges[level] = {
        passed: prev.passed || passedNow,
        bestScore: Math.max(prev.bestScore || 0, scorePct),
        attempts: (prev.attempts || 0) + 1,
      };
      awardXp(xpEarned);
      state.stats.sessionsCompleted += 1;
      saveState();
      return b.examBadges[level];
    },

    getLevelMilestones(level) {
      const b = ensureCourseBucket();
      const allWords = this.getAllWords().filter((w) => w.level === level);
      let masteredWords = 0;
      for (const w of allWords) {
        const p = b.wordProgress[w.id];
        if (p && p.mastered) masteredWords += 1;
      }
      const wordGoal = Math.min(20, Math.max(10, Math.round(allWords.length * 0.5)));

      const levelUnits = (this.getActivePack().grammarUnits || []).filter((u) => u.level === level);
      let completedGrammar = 0;
      for (const u of levelUnits) {
        const gp = b.grammarProgress && b.grammarProgress[u.id];
        if (gp && gp.completed) completedGrammar += 1;
      }
      const grammarGoal = Math.min(levelUnits.length, 3);
      const exam = this.getExamProgress(level);

      return {
        level,
        masteredWords,
        totalLevelWords: allWords.length,
        wordGoal,
        completedGrammar,
        totalLevelGrammar: levelUnits.length,
        grammarGoal,
        examPassed: exam.passed,
        examBest: exam.bestScore,
        examAttempts: exam.attempts,
        tasksReady: masteredWords >= wordGoal && completedGrammar >= grammarGoal,
      };
    },

    getHighestCertifiedLevel() {
      const levels = this.getActiveCourse().levels.slice().reverse();
      for (const lv of levels) {
        if (this.getExamProgress(lv).passed) return lv;
      }
      return null;
    },

    isInstallTipDismissed() {
      return Boolean(state.installTipDismissed);
    },

    dismissInstallTip() {
      state.installTipDismissed = true;
      saveState();
    },

    getShowFurigana() {
      return state.showFurigana !== false;
    },

    setShowFurigana(val) {
      state.showFurigana = Boolean(val);
      saveState();
      return state.showFurigana;
    },

    isOnboardingDone() {
      if (state.onboardingDone) return true;
      // Existing returning users who already earned XP should never be interrupted
      if ((state.globalXp || 0) > 0) return true;
      for (const b of Object.values(state.courses || {})) {
        if (b && (b.xp > 0 || Object.keys(b.wordProgress || {}).length > 0)) return true;
      }
      return false;
    },

    setOnboardingDone(val = true) {
      state.onboardingDone = Boolean(val);
      saveState();
    },

    getTravelerName() {
      return (state.travelerName || '').trim();
    },

    setTravelerName(name) {
      state.travelerName = String(name || '').trim().slice(0, 28);
      saveState();
      return state.travelerName;
    },

    getDailyGoalMin() {
      return [5, 10, 15].includes(state.dailyGoalMin) ? state.dailyGoalMin : 5;
    },

    setDailyGoalMin(mins) {
      const n = Number(mins);
      state.dailyGoalMin = [5, 10, 15].includes(n) ? n : 5;
      saveState();
      return state.dailyGoalMin;
    },

    getPassportOverview() {
      const courses = window.CourseRegistry ? window.CourseRegistry.getAll() : [];
      let totalMastered = 0;
      let totalLevelStamps = 0;
      let totalRoleplayStamps = 0;
      let bestStreak = 0;
      let totalXp = 0;

      const items = courses.map((cfg) => {
        const b = ensureCourseBucket(cfg.id);
        const xp = b.xp || 0;
        totalXp += xp;
        const streak = getActiveStreak(cfg.id);
        if (streak > bestStreak) bestStreak = streak;

        let mastered = 0;
        for (const p of Object.values(b.wordProgress || {})) {
          if (p && p.mastered) mastered += 1;
        }
        totalMastered += mastered;

        const levelStamps = cfg.levels.map((lv) => {
          const ex = (b.examBadges && b.examBadges[lv]) || {};
          const passed = Boolean(ex.passed);
          if (passed) totalLevelStamps += 1;
          const displayLv =
            cfg.levelDisplay && cfg.levelDisplay[lv]
              ? typeof cfg.levelDisplay[lv] === 'string'
                ? cfg.levelDisplay[lv]
                : cfg.levelDisplay[lv]['zh-TW'] || lv
              : lv;
          return {
            level: lv,
            displayLevel: displayLv,
            passed,
            bestScore: ex.bestScore || 0,
          };
        });

        const rpEntries = Object.entries(b.roleplayProgress || {}).filter(
          ([, v]) => v && v.completed
        );
        totalRoleplayStamps += rpEntries.length;

        const phonicsDone = Object.values(b.phonicsProgress || {}).filter(
          (v) => v && v.completed
        ).length;

        return {
          id: cfg.id,
          flag: cfg.flag,
          shortCode: cfg.shortCode,
          stampCode: cfg.stampCode || cfg.shortCode,
          destCode: cfg.destCode || cfg.shortCode,
          levelRange: cfg.levelRange,
          targetName: cfg.targetName,
          themeColor: cfg.themeColor,
          xp,
          streak,
          mastered,
          levelStamps,
          roleplayCleared: rpEntries.length,
          phonicsCleared: phonicsDone,
        };
      });

      return {
        travelerName: this.getTravelerName() || 'TRAVELER',
        dailyGoalMin: this.getDailyGoalMin(),
        totalXp: Math.max(state.globalXp || 0, totalXp),
        totalMastered,
        totalLevelStamps,
        totalRoleplayStamps,
        totalStamps: totalLevelStamps + totalRoleplayStamps,
        bestStreak,
        courses: items,
      };
    },

    exportBackupJson() {
      state.lastBackupAt = Date.now();
      saveState();
      return JSON.stringify(
        {
          app: 'StampLingo',
          version: 1,
          exportedAt: new Date().toISOString(),
          state,
        },
        null,
        2
      );
    },

    needsBackupReminder() {
      const xp = state.globalXp || 0;
      if (xp < 300) return false;
      const last = Number(state.lastBackupAt) || 0;
      return !last || Date.now() - last > 14 * DAY_MS;
    },

    importBackupJson(rawText) {
      try {
        const parsed = JSON.parse(rawText);
        const candidate = parsed && parsed.state ? parsed.state : parsed;
        if (!candidate || typeof candidate !== 'object' || !candidate.courses) {
          return false;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate));
        state = loadState();
        saveState();
        return true;
      } catch (e) {
        return false;
      }
    },

    getActiveStreak,
  };

  window.Storage = Storage;
})();
