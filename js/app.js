(function () {
  const appState = {
    view: 'home', // 'home' | 'play' | 'grammar' | 'reading' | 'roleplay' | 'vocab'
    homeSubTab: 'today', // 'today' | 'freeplay' | 'cefr'
    grammarSubTab: 'phonics', // 'phonics' | 'grammar' (A0 Pronunciation Lab first for beginners!)
    selectedCategory: 'all',
    selectedLevel: 'all',
    quizDirection: 'forward', // 'forward' | 'reverse' | 'listening'
    lastSessionConfig: null,
    lastSummary: null,
    resultsOpen: false,
    addModalOpen: false,
    backupModalOpen: false,
    settingsModalOpen: false,
    courseMenuOpen: false,
    vocabFilter: 'all', // 'all' | 'due' | 'learning' | 'mature' | 'mistakes' | 'custom'
    vocabCategory: 'all',
    vocabLevel: 'all',
    vocabSearch: '',
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function applyCourseTheme(course) {
    if (!course) return;
    document.body.dataset.course = course.id;
    const themeId = window.Storage ? window.Storage.getTheme() : 'auto';
    const themeObj =
      window.StampLingoThemes && window.StampLingoThemes.get
        ? window.StampLingoThemes.get(themeId)
        : null;
    document.body.dataset.theme = themeId;
    document.body.classList.toggle('is-dark', Boolean(themeObj && themeObj.isDark));

    const varsToApply =
      themeObj && themeObj.vars
        ? themeObj.vars
        : {
            '--surface': '#ffffff',
            '--success': '#2c7a54',
            '--success-soft': '#e9f6ef',
            '--danger': '#c73838',
            '--danger-soft': '#fdeeee',
            ...(course.themeVars || {}),
          };

    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', (themeObj && themeObj.themeColor) || course.themeColor);
    }
    if (document.documentElement && document.documentElement.style) {
      for (const [k, v] of Object.entries(varsToApply)) {
        document.documentElement.style.setProperty(k, v);
      }
    }
  }

  function syncUrlCourseParam(courseId) {
    try {
      if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
      const url = new URL(window.location.href);
      url.searchParams.set('course', courseId);
      window.history.replaceState({}, '', url.toString());
    } catch (e) {}
  }

  function readInitialCourseParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      const cid = (params.get('course') || '').toLowerCase().trim();
      if (cid && window.CourseRegistry.COURSES[cid]) {
        window.Storage.setActiveCourse(cid);
      }
      const rawLang = (params.get('lang') || '').toLowerCase().trim();
      if (rawLang) {
        const langMap = {
          'zh-tw': 'zh-TW',
          'zh-hk': 'zh-TW',
          'zh-hant': 'zh-TW',
          zh: 'zh-TW',
          en: 'en',
          es: 'es',
          nl: 'nl',
        };
        const mapped = langMap[rawLang];
        if (mapped) window.Storage.setLang(mapped);
      }
    } catch (e) {}
  }

  function getFilteredPool() {
    const all = window.Storage.getAllWords();
    let list = all;

    if (appState.selectedCategory === 'mistakes') {
      list = window.Storage.getMistakeWords();
    } else if (appState.selectedCategory === 'custom') {
      list = window.Storage.getCustomWords();
    } else if (appState.selectedCategory !== 'all') {
      list = all.filter((w) => w.category === appState.selectedCategory);
    }

    if (appState.selectedLevel !== 'all') {
      list = list.filter((w) => w.level === appState.selectedLevel);
    }
    return list;
  }

  function copyTextToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
        return;
      }
    } catch (e) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function copyDirectCourseLink() {
    const course = window.Storage.getActiveCourse();
    let shareUrl = `?course=${course.id}`;
    try {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        const u = new URL(window.location.href);
        u.searchParams.set('course', course.id);
        shareUrl = u.toString();
      } else {
        shareUrl = `${window.location.href.split('?')[0]}?course=${course.id}`;
      }
    } catch (e) {}
    copyTextToClipboard(shareUrl);
    showToast(window.I18n.t('shareCourseCopied'));
  }

  // ==================== COURSE DROPDOWN & LAZY SWITCHING ====================
  function closeCourseMenu() {
    appState.courseMenuOpen = false;
    const panel = document.getElementById('course-menu-panel');
    const btn = document.getElementById('btn-course-menu');
    if (panel) panel.classList.add('is-hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function renderCourseMenu() {
    const panel = document.getElementById('course-menu-panel');
    if (!panel) return;
    const t = window.I18n.t.bind(window.I18n);
    const activeId = window.Storage.getActiveCourseId();
    const courses = window.CourseRegistry.getAll();

    const rowsHtml = courses
      .map((c) => {
        const isActive = c.id === activeId;
        const summary = window.Storage.getCourseQuickSummary(c.id);
        const label = window.I18n.pick(c.targetName) || c.name;
        return `
          <button
            type="button"
            class="course-menu-item ${isActive ? 'is-active' : ''}"
            data-pick-course="${escapeHtml(c.id)}"
            role="menuitem"
          >
            <span class="course-menu-flag">${c.flag}</span>
            <span class="course-menu-info">
              <span class="course-menu-name">
                <strong>${escapeHtml(label)}</strong>
                <span class="course-menu-lvl">${escapeHtml(c.levelRange)}</span>
              </span>
              <span class="course-menu-meta">
                ⭐ ${summary.xp} XP · 🔥 ${summary.streak}d${
          summary.dueNow > 0 ? ` · ⏰ ${summary.dueNow}` : ''
        }
              </span>
            </span>
            <span class="course-menu-check">${isActive ? '✓' : ''}</span>
          </button>
        `;
      })
      .join('');

    panel.innerHTML = `
      <div class="course-menu-head">${escapeHtml(t('courseMenuTitle'))}</div>
      <div class="course-menu-list">${rowsHtml}</div>
      <div class="course-menu-foot">${escapeHtml(t('courseMenuAddHint'))}</div>
    `;

    panel.querySelectorAll('[data-pick-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeCourseMenu();
        switchCourse(btn.dataset.pickCourse);
      });
    });
  }

  function toggleCourseMenu() {
    appState.courseMenuOpen = !appState.courseMenuOpen;
    const panel = document.getElementById('course-menu-panel');
    const btn = document.getElementById('btn-course-menu');
    if (appState.courseMenuOpen) {
      renderCourseMenu();
      if (panel) panel.classList.remove('is-hidden');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    } else {
      closeCourseMenu();
    }
  }

  async function switchCourse(courseId) {
    if (!window.CourseRegistry.COURSES[courseId]) return;
    if (courseId === window.Storage.getActiveCourseId()) return;

    if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
    if (window.GameEngine) window.GameEngine.stop();
    if (window.ReadingModule && window.ReadingModule.resetToList) window.ReadingModule.resetToList();
    if (window.GrammarModule && window.GrammarModule.resetToList) window.GrammarModule.resetToList();
    if (window.PhonicsModule && window.PhonicsModule.resetToList) window.PhonicsModule.resetToList();
    if (window.RoleplayModule && window.RoleplayModule.resetToList) window.RoleplayModule.resetToList();

    if (window.CourseLoader && !window.CourseLoader.isLoaded(courseId)) {
      showToast(window.I18n.t('loadingCourse'));
      await window.CourseLoader.ensureLoaded(courseId);
    }

    window.Storage.setActiveCourse(courseId);
    const course = window.Storage.getActiveCourse();
    applyCourseTheme(course);
    window.I18n.setLang(window.Storage.getLang());
    syncUrlCourseParam(courseId);

    appState.selectedCategory = 'all';
    appState.selectedLevel = 'all';
    appState.vocabFilter = 'all';
    appState.vocabCategory = 'all';
    appState.vocabLevel = 'all';
    appState.vocabSearch = '';
    appState.resultsOpen = false;
    const resModal = document.getElementById('results-modal');
    if (resModal) resModal.classList.remove('is-open');

    if (appState.view === 'play') {
      setView('home');
    } else {
      rerenderEverythingForLanguage();
    }
    const label = window.I18n.pick(course.targetName) || course.name;
    if (window.Analytics) window.Analytics.track('course_switch', { course: course.id });
    showToast(window.I18n.t('switchCourseToast', { name: `${course.flag} ${label}` }));
  }

  // ==================== HEADER & GLOBAL UI ====================
  function renderHeader() {
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const accent = window.Storage.getAccent();

    document.getElementById('brand-tagline').textContent = `${course.shortCode} · ${course.levelRange}`;

    const triggerLbl = document.getElementById('course-trigger-label');
    if (triggerLbl) {
      const cname = window.I18n.pick(course.targetName) || course.shortCode;
      triggerLbl.textContent = `${course.flag} ${cname}`;
    }

    const navHome = document.getElementById('nav-home');
    const navGrammar = document.getElementById('nav-grammar');
    const navReading = document.getElementById('nav-reading');
    const navRoleplay = document.getElementById('nav-roleplay');
    const navVocab = document.getElementById('nav-vocab');
    navHome.textContent = t('navPractice');
    navGrammar.textContent = t('navGrammar');
    navReading.textContent = t('navReading');
    if (navRoleplay) navRoleplay.textContent = t('navRoleplay');
    navVocab.textContent = t('navVocab');
    const homeActive = appState.view === 'home' || appState.view === 'play';
    navHome.classList.toggle('is-active', homeActive);
    navGrammar.classList.toggle('is-active', appState.view === 'grammar');
    navReading.classList.toggle('is-active', appState.view === 'reading');
    if (navRoleplay) navRoleplay.classList.toggle('is-active', appState.view === 'roleplay');
    navVocab.classList.toggle('is-active', appState.view === 'vocab');

    // Sync mobile bottom tab bar
    const mobileTabs = [
      ['mnav-home', 'navPracticeShort', homeActive],
      ['mnav-grammar', 'navGrammarShort', appState.view === 'grammar'],
      ['mnav-reading', 'navReadingShort', appState.view === 'reading'],
      ['mnav-roleplay', 'navRoleplayShort', appState.view === 'roleplay'],
      ['mnav-vocab', 'navVocabShort', appState.view === 'vocab'],
    ];
    for (const [id, key, active] of mobileTabs) {
      const btn = document.getElementById(id);
      if (!btn) continue;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
      const lbl = btn.querySelector('.mobile-tab-lbl');
      if (lbl) lbl.textContent = t(key);
    }

    // Minimal Right Controls: Emergency + Accent + Settings Gear
    const emLbl = document.getElementById('btn-emergency-label');
    if (emLbl) emLbl.textContent = t('emergencyNavBtn');
    const accentObj = course.accents.find((a) => a.code === accent) || course.accents[0];
    const accentBtn = document.getElementById('btn-accent');
    accentBtn.textContent = accentObj.label;
    accentBtn.title = t('accentTooltip');

    const settingsBtn = document.getElementById('btn-open-settings');
    if (settingsBtn) {
      settingsBtn.title = t('settingsTitle');
      settingsBtn.setAttribute('aria-label', t('settingsTitle'));
      settingsBtn.classList.toggle('has-alert-dot', window.Storage.needsBackupReminder());
    }

    const footerEl = document.getElementById('passport-footer');
    if (footerEl) {
      const cfg = window.StampLingoConfig;
      const coffeeLink =
        cfg && cfg.canShowCoffee()
          ? ` · <a class="coffee-inline-link" href="${escapeHtml(
              cfg.buyMeACoffeeUrl
            )}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('coffeeBtnLabel'))}</a>`
          : '';
      footerEl.innerHTML = `<span>${escapeHtml(t('footerTagline'))}${coffeeLink}</span>`;
    }

    if (appState.courseMenuOpen) renderCourseMenu();
  }

  // ==================== SETTINGS MODAL ====================
  function renderSettingsModal() {
    const body = document.getElementById('settings-modal-body');
    if (!body) return;
    const t = window.I18n.t.bind(window.I18n);
    const curLang = window.I18n.getLang();
    const curTheme = window.Storage.getTheme();
    const curRate = window.Storage.getSpeechRate();
    const showPron = window.Storage.isShowPron();
    const autoSpeak = window.Storage.isAutoSpeak();
    const muted = window.Storage.isMuted();

    document.getElementById('modal-settings-title').textContent = t('settingsTitle');

    const themeBtns = (window.StampLingoThemes ? window.StampLingoThemes.getAll() : [])
      .map(
        (th) => `
        <button type="button" class="setting-pill setting-theme-pill ${
          curTheme === th.id ? 'is-active' : ''
        }" data-set-theme="${th.id}">
          <span class="theme-swatch-dots" aria-hidden="true">
            <span class="theme-swatch-dot" style="background:${th.swatches[0]}"></span>
            <span class="theme-swatch-dot" style="background:${th.swatches[1]}"></span>
          </span>
          <span>${th.icon} ${escapeHtml(window.I18n.pick(th.label))}</span>
        </button>
      `
      )
      .join('');

    const langBtns = window.CourseRegistry.ALL_UI_LANGS.map(
      (l) => `
        <button type="button" class="setting-pill ${curLang === l.code ? 'is-active' : ''}" data-set-lang="${
        l.code
      }">${escapeHtml(l.label)}</button>
      `
    ).join('');

    const speeds = [
      { val: 0.5, label: '🐢 0.5x' },
      { val: 0.65, label: '🐢 0.65x' },
      { val: 0.8, label: '🔊 0.8x' },
      { val: 1.0, label: '⚡ 1.0x' },
    ];
    const speedBtns = speeds
      .map(
        (s) => `
        <button type="button" class="setting-pill ${Number(curRate) === s.val ? 'is-active' : ''}" data-set-speed="${
          s.val
        }">${escapeHtml(s.label)}</button>
      `
      )
      .join('');

    body.innerHTML = `
      <div class="settings-section">
        <div class="settings-label">🎨 ${escapeHtml(t('settingsThemeLabel'))}</div>
        <div class="settings-pill-grid">${themeBtns}</div>
      </div>

      <div class="settings-section">
        <div class="settings-label">🌐 ${escapeHtml(t('settingsUiLangLabel'))}</div>
        <div class="settings-pill-grid">${langBtns}</div>
      </div>

      <div class="settings-section">
        <div class="settings-label">🗣️ ${escapeHtml(t('settingsSpeedLabel'))}</div>
        <div class="settings-pill-grid">${speedBtns}</div>
      </div>

      <div class="settings-section settings-toggles-stack">
        <div class="settings-row-inline">
          <div class="settings-label" style="margin:0;">🔤 ${escapeHtml(t('settingsShowPronLabel'))}</div>
          <button type="button" class="btn btn-sm ${showPron ? 'btn-primary' : 'btn-ghost'}" id="btn-settings-pron">
            ${showPron ? `✓ ${escapeHtml(t('toggleOn'))}` : escapeHtml(t('toggleOff'))}
          </button>
        </div>

        <div class="settings-row-inline">
          <div class="settings-label" style="margin:0;">🔊 ${escapeHtml(t('settingsAutoSpeakLabel'))}</div>
          <button type="button" class="btn btn-sm ${autoSpeak ? 'btn-primary' : 'btn-ghost'}" id="btn-settings-autospeak">
            ${autoSpeak ? `✓ ${escapeHtml(t('toggleOn'))}` : escapeHtml(t('toggleOff'))}
          </button>
        </div>

        <div class="settings-row-inline">
          <div class="settings-label" style="margin:0;">🔔 ${escapeHtml(t('settingsSoundLabel'))}</div>
          <button type="button" class="btn btn-sm ${muted ? 'btn-ghost' : 'btn-primary'}" id="btn-settings-mute">
            ${muted ? `🔇 ${escapeHtml(t('soundOff'))}` : `🔊 ${escapeHtml(t('soundOn'))}`}
          </button>
        </div>
      </div>

      ${
        window.Storage.needsBackupReminder()
          ? `<div class="backup-reminder-box">
               <span>${escapeHtml(
                 t('backupReminderBanner', { xp: window.Storage.getGlobalXp() })
               )}</span>
               <button type="button" class="btn btn-amber btn-xs" id="btn-settings-quick-backup">💾 ${escapeHtml(
                 t('backupDownloadBtn')
               )}</button>
             </div>`
          : ''
      }

      <div class="settings-section">
        <div class="settings-label">💾 ${escapeHtml(t('settingsToolsLabel'))}</div>
        <div class="settings-tools-row">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-settings-onboarding">
            ${escapeHtml(t('settingsReopenOnboarding'))}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-settings-backup">
            💾 ${escapeHtml(t('backupTitle'))}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-settings-share">
            🔗 ${escapeHtml(t('shareCourseBtn'))}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-settings-update">
            ${escapeHtml(t('settingsCheckUpdate'))}
          </button>
          <a class="btn btn-ghost btn-sm" id="btn-settings-feedback" href="${escapeHtml(
            `${
              (window.StampLingoConfig && window.StampLingoConfig.feedbackUrl) ||
              'https://github.com/tedwongkin-creator/stamplingo/issues/new'
            }?title=${encodeURIComponent(
              `[Feedback ${window.Storage.getActiveCourseId().toUpperCase()} ${(window.StampLingoConfig && window.StampLingoConfig.appVersion) || 'v2.6'}] `
            )}`
          )}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(t('settingsReportIssue'))}
          </a>
        </div>
      </div>

      ${(() => {
        const cfg = window.StampLingoConfig;
        if (!cfg || !cfg.canShowCoffee()) return '';
        return `
          <div class="coffee-maker-card">
            <p class="coffee-maker-note">${escapeHtml(t('coffeeMakerNote'))}</p>
            <a class="btn-coffee" href="${escapeHtml(
              cfg.buyMeACoffeeUrl
            )}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('coffeeBtnLabel'))}</a>
          </div>
        `;
      })()}

      <div class="settings-version-foot">
        ${escapeHtml(
          t('settingsVersionFooter', {
            ver: (window.StampLingoConfig && window.StampLingoConfig.appVersion) || 'v2.6',
          })
        )}
      </div>
    `;

    body.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Storage.setTheme(btn.dataset.setTheme);
        applyCourseTheme(window.Storage.getActiveCourse());
        renderSettingsModal();
      });
    });

    body.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchLanguage(btn.dataset.setLang);
      });
    });

    body.querySelectorAll('[data-set-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = window.Storage.setSpeechRate(Number(btn.dataset.setSpeed));
        renderSettingsModal();
        if (appState.view === 'play') window.GameEngine.rerender();
        showToast(window.I18n.t('toastSpeedChanged', { rate }));
      });
    });

    document.getElementById('btn-settings-pron').addEventListener('click', () => {
      window.Storage.setShowPron(!window.Storage.isShowPron());
      renderSettingsModal();
      if (appState.view === 'play') window.GameEngine.rerender();
      if (appState.view === 'vocab') renderVocab();
    });

    document.getElementById('btn-settings-autospeak').addEventListener('click', () => {
      window.Storage.setAutoSpeak(!window.Storage.isAutoSpeak());
      renderSettingsModal();
    });

    document.getElementById('btn-settings-mute').addEventListener('click', () => {
      window.Storage.setMuted(!window.Storage.isMuted());
      renderSettingsModal();
    });

    const obBtn = document.getElementById('btn-settings-onboarding');
    if (obBtn) {
      obBtn.addEventListener('click', () => {
        closeSettingsModal();
        launchPassportOnboarding();
      });
    }

    document.getElementById('btn-settings-backup').addEventListener('click', () => {
      closeSettingsModal();
      openBackupModal();
    });

    document.getElementById('btn-settings-share').addEventListener('click', () => {
      copyDirectCourseLink();
    });

    const quickBk = document.getElementById('btn-settings-quick-backup');
    if (quickBk) {
      quickBk.addEventListener('click', () => {
        const json = window.Storage.exportBackupJson();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `stamplingo-backup-${window.Storage.getTodayKey()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        renderHeader();
        renderSettingsModal();
        showToast(t('backupCopiedToast'));
      });
    }

    const updBtn = document.getElementById('btn-settings-update');
    if (updBtn) {
      updBtn.addEventListener('click', async () => {
        const ver = (window.StampLingoConfig && window.StampLingoConfig.appVersion) || 'v2.6';
        showToast(t('toastCheckingUpdate'));
        try {
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg) {
              await reg.update();
              if (reg.waiting) {
                reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                return;
              }
            }
          }
        } catch (e) {}
        setTimeout(() => showToast(t('toastUpToDate', { ver })), 700);
      });
    }
  }

  function openSettingsModal() {
    closeCourseMenu();
    appState.settingsModalOpen = true;
    renderSettingsModal();
    document.getElementById('settings-modal').classList.add('is-open');
  }

  function closeSettingsModal() {
    appState.settingsModalOpen = false;
    document.getElementById('settings-modal').classList.remove('is-open');
  }

  // ==================== DASHBOARD VIEW (3 CLEAN SUB-TABS) ====================
  function setHomeSubTab(tabName) {
    appState.homeSubTab = tabName;
    renderHome();
  }

  function renderHome() {
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const lang = window.I18n.getLang();
    const heroCopy = course.heroCopy[lang] || course.heroCopy[course.defaultUiLang];
    const streak = window.Storage.getActiveStreak();
    const courseXp = window.Storage.getCourseXp();
    const allWords = window.Storage.getAllWords();
    const masteredCount = window.Storage.getMasteredCount();
    const mistakes = window.Storage.getMistakeWords();

    // Boarding-Pass Hero with Course-Independent Passport Scoreboard
    const destCode = course.destCode || `${course.shortCode} · ${course.levelRange}`;
    const stampCode = course.stampCode || course.shortCode;
    const heroEl = document.getElementById('home-hero');
    heroEl.innerHTML = `
      <div class="boarding-strip">
        <span class="boarding-tag">🛂 ${escapeHtml(t('passportBoardingTag'))}</span>
        <span class="boarding-dest">✈️ ${escapeHtml(destCode)} · ${escapeHtml(course.levelRange)}</span>
      </div>
      <div class="boarding-body">
        <div class="hero-copy">
          <span class="hero-eyebrow">${course.flag} ${escapeHtml(heroCopy.eyebrow)}</span>
          <h1 class="hero-title">${escapeHtml(heroCopy.title)}</h1>
          <p class="hero-subtitle">${escapeHtml(heroCopy.subtitle)}</p>
          <div class="hero-cta-row">
            <button class="btn btn-hero-glass btn-sm" id="btn-open-passport-book" type="button">
              ${escapeHtml(t('passportBookBtn'))}
            </button>
            <button class="btn btn-hero-glass btn-sm" id="btn-open-commute-hero" type="button">
              ${escapeHtml(t('commuteBtnLabel'))}
            </button>
            ${
              mistakes.length > 0
                ? `<button class="btn btn-amber btn-sm hero-cta" id="btn-quick-mistakes" type="button">
                    🎯 ${escapeHtml(t('reviewMistakesNow', { count: mistakes.length }))}
                  </button>`
                : ''
            }
          </div>
        </div>
        <div class="boarding-divider" aria-hidden="true"></div>
        <div class="hero-stats">
          <div class="stat-tile">
            <div class="stat-icon">🔥</div>
            <div class="stat-val">${streak} <span class="stat-unit">${escapeHtml(
      t('statStreakUnit')
    )}</span></div>
            <div class="stat-label">${escapeHtml(t('statStreak'))}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-icon">⭐</div>
            <div class="stat-val">${courseXp}</div>
            <div class="stat-label">${escapeHtml(t('statCourseXp'))}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-icon">🎓</div>
            <div class="stat-val">${masteredCount}<span class="stat-unit">/${allWords.length}</span></div>
            <div class="stat-label">${escapeHtml(t('statMastered'))}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-icon">📌</div>
            <div class="stat-val">${mistakes.length}</div>
            <div class="stat-label">${escapeHtml(t('statMistakes'))}</div>
          </div>
        </div>
      </div>
      <div class="passport-watermark" aria-hidden="true">${escapeHtml(stampCode)}</div>
    `;

    const pbBtn = document.getElementById('btn-open-passport-book');
    if (pbBtn) {
      pbBtn.addEventListener('click', () => {
        const pt = document.getElementById('modal-passport-title');
        if (pt) pt.textContent = t('passportBookTitle');
        if (window.PassportBook) window.PassportBook.openPassportBook();
      });
    }
    const cmHeroBtn = document.getElementById('btn-open-commute-hero');
    if (cmHeroBtn) {
      cmHeroBtn.addEventListener('click', () => {
        if (window.CommutePlayer) window.CommutePlayer.open({ source: 'all' });
      });
    }

    const quickMistakeBtn = document.getElementById('btn-quick-mistakes');
    if (quickMistakeBtn) {
      quickMistakeBtn.addEventListener('click', () => {
        startGame('quiz', mistakes, appState.quizDirection);
      });
    }

    // Sync 3 Home Sub-Tabs
    const tabLabels = [
      ['htab-today', 'today', 'homeTabToday'],
      ['htab-freeplay', 'freeplay', 'homeTabFreeplay'],
      ['htab-cefr', 'cefr', 'homeTabCefr'],
    ];
    for (const [id, key, msgKey] of tabLabels) {
      const btn = document.getElementById(id);
      if (!btn) continue;
      btn.textContent = t(msgKey);
      btn.classList.toggle('is-active', appState.homeSubTab === key);
      btn.setAttribute('aria-selected', String(appState.homeSubTab === key));
    }

    document.getElementById('home-pane-today').classList.toggle('is-hidden', appState.homeSubTab !== 'today');
    document.getElementById('home-pane-freeplay').classList.toggle('is-hidden', appState.homeSubTab !== 'freeplay');
    document.getElementById('home-pane-cefr').classList.toggle('is-hidden', appState.homeSubTab !== 'cefr');

    if (appState.homeSubTab === 'today') {
      renderTodayHub();
    } else if (appState.homeSubTab === 'freeplay') {
      renderFreePlayPane();
    } else if (appState.homeSubTab === 'cefr') {
      renderCefrRoadmap();
    }
  }

  function renderTodayHub() {
    const t = window.I18n.t.bind(window.I18n);
    const grid = document.getElementById('today-missions-grid');
    if (!grid) return;

    // 1. SM-2 SRS card data
    const srsStats = window.Storage.getSrsStats();
    const duePack = window.Storage.getDueSrsWords(12, 8);

    // 2. Daily Reading card data
    const daily = window.Storage.getDailyReadingPassage();
    const dailyDone = window.Storage.isDailyReadingDoneToday();
    const checkins = window.Storage.getRecentReadingCheckins(7);
    const checkinDotsHtml = checkins
      .map(
        (d) =>
          `<span class="mission-dot ${d.done ? 'is-done' : ''} ${d.isToday ? 'is-today' : ''}" title="${
            d.dateKey
          }">${d.done ? '✓' : '·'}</span>`
      )
      .join('');

    // 3. Recommended Roleplay card data
    const roleplays = window.Storage.getRoleplays();
    const nextRp =
      roleplays.find((sc) => !window.Storage.getRoleplayProgress(sc.id).completed) || roleplays[0] || null;
    const allRpDone = roleplays.length > 0 && window.Storage.getCompletedRoleplayCount() >= roleplays.length;

    grid.innerHTML = `
      <!-- Mission 1: SM-2 Smart Review -->
      <article class="mission-card mission-srs">
        <div class="mission-top">
          <span class="mission-kicker">🧠 ${escapeHtml(t('srsSessionTitle'))}</span>
          <span class="badge ${srsStats.dueNow > 0 ? 'badge-review' : 'badge-mastered'}">
            ${escapeHtml(
              srsStats.dueNow > 0 ? t('srsDueBadge', { count: srsStats.dueNow }) : t('srsAllCaughtUp')
            )}
          </span>
        </div>
        <h3 class="mission-title">${escapeHtml(t('srsPanelTitle').replace(/^🧠\s*/, ''))}</h3>
        <div class="mission-mini-row">
          <span>⏰ <strong>${srsStats.dueNow}</strong> ${escapeHtml(t('srsStatDue'))}</span>
          <span>🌱 <strong>${srsStats.learning}</strong> ${escapeHtml(t('srsStatLearning'))}</span>
          <span>💎 <strong>${srsStats.mature}</strong> ${escapeHtml(t('srsStatMature'))}</span>
        </div>
        <div class="mission-footer">
          <button type="button" class="btn btn-primary btn-block" id="btn-today-srs" ${
            duePack.words.length === 0 ? 'disabled' : ''
          }>${escapeHtml(t('srsStartBtn', { count: duePack.words.length }))}</button>
        </div>
      </article>

      <!-- Mission 2: Daily Reading Challenge -->
      <article class="mission-card mission-reading ${dailyDone ? 'is-done' : ''}">
        <div class="mission-top">
          <span class="mission-kicker">${escapeHtml(t('dailyReadingEyebrow'))}</span>
          <span class="badge ${dailyDone ? 'badge-mastered' : 'badge-qtype'}">
            ${escapeHtml(dailyDone ? t('dailyReadingDone') : t('dailyReadingBonus'))}
          </span>
        </div>
        ${
          daily
            ? `<h3 class="mission-title">${daily.icon} ${escapeHtml(daily.nativeTitle)}</h3>
               <p class="mission-sub">${escapeHtml(window.I18n.pick(daily.title))} · <span class="badge badge-level">${escapeHtml(
                 window.I18n.getLevelShort(daily.level)
               )}</span> · <span class="mission-rd-prog">${escapeHtml(
                 t('dailyReadingProgress', {
                   done: window.Storage.getCompletedReadingCount(),
                   total: (window.Storage.getActivePack().readingPassages || []).length,
                 })
               )}</span></p>`
            : ''
        }
        <div class="mission-dots-row" aria-label="7-day check-in">${checkinDotsHtml}</div>
        <div class="mission-footer mission-footer-row">
          <button type="button" class="btn btn-primary btn-block" id="btn-today-reading" ${
            !daily ? 'disabled' : ''
          }>${escapeHtml(t('dailyReadingCta'))}</button>
          ${
            (window.Storage.getActivePack().readingPassages || []).length > 1
              ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-today-swap-reading" title="${escapeHtml(
                  t('dailyReadingSwapBtn')
                )}">🔀</button>`
              : ''
          }
        </div>
      </article>

      <!-- Mission 3: Recommended Real-Life Roleplay -->
      <article class="mission-card mission-rp">
        <div class="mission-top">
          <span class="mission-kicker">${escapeHtml(t('todayRpEyebrow'))}</span>
          ${
            allRpDone
              ? `<span class="badge badge-mastered">${escapeHtml(t('todayRpAllDone'))}</span>`
              : nextRp
              ? `<span class="badge badge-level">${escapeHtml(window.I18n.getLevelShort(nextRp.level))}</span>`
              : ''
          }
        </div>
        ${
          nextRp
            ? `<h3 class="mission-title">${nextRp.icon} ${escapeHtml(nextRp.nativeTitle)}</h3>
               <p class="mission-sub">${nextRp.npcAvatar} ${escapeHtml(nextRp.npcName)} — ${escapeHtml(
                 window.I18n.pick(nextRp.title)
               )}</p>`
            : ''
        }
        <div class="mission-footer">
          <button type="button" class="btn btn-primary btn-block" id="btn-today-rp" ${
            !nextRp ? 'disabled' : ''
          }>${escapeHtml(t('todayRpCta'))}</button>
        </div>
      </article>
    `;

    const srsBtn = document.getElementById('btn-today-srs');
    if (srsBtn) srsBtn.addEventListener('click', () => startGame('srs', duePack.words));

    const rdBtn = document.getElementById('btn-today-reading');
    if (rdBtn && daily) {
      rdBtn.addEventListener('click', () => {
        if (window.Analytics) {
          window.Analytics.track('study_mode_start', { course: window.Storage.getActiveCourseId(), mode: 'daily_reading' });
        }
        setView('reading');
        if (window.ReadingModule && window.ReadingModule.openPassage) {
          window.ReadingModule.openPassage(daily.id, 'read');
        }
      });
    }
    const swapTodayBtn = document.getElementById('btn-today-swap-reading');
    if (swapTodayBtn) {
      swapTodayBtn.addEventListener('click', () => {
        window.Storage.swapDailyReadingPassage();
        if (window.Analytics) {
          window.Analytics.track('daily_reading_swap', { course: window.Storage.getActiveCourseId() });
        }
        renderTodayHub();
        showToast(t('dailyReadingSwappedToast'));
      });
    }

    const rpBtn = document.getElementById('btn-today-rp');
    if (rpBtn && nextRp) {
      rpBtn.addEventListener('click', () => {
        setView('roleplay');
        if (window.RoleplayModule && window.RoleplayModule.startScenario) {
          window.RoleplayModule.startScenario(nextRp.id);
        }
      });
    }

    // Compact 7-day SM-2 Forecast Strip
    const strip = document.getElementById('srs-forecast-strip');
    if (strip) {
      const forecast = window.Storage.getSrsForecast7Days();
      const maxCount = Math.max(1, ...forecast.map((d) => d.count));
      const barsHtml = forecast
        .map((d) => {
          const hPct = d.count > 0 ? Math.max(16, Math.round((d.count / maxCount) * 100)) : 8;
          return `
            <div class="srs-bar-col ${d.offset === 0 ? 'is-today' : ''}" title="${d.label}: ${d.count}">
              <span class="srs-bar-num">${d.count || ''}</span>
              <div class="srs-bar-track">
                <div class="srs-bar-fill ${d.count === 0 ? 'is-empty' : ''}" style="height:${hPct}%"></div>
              </div>
              <span class="srs-bar-lbl">${escapeHtml(d.label)}</span>
            </div>
          `;
        })
        .join('');
      strip.innerHTML = `
        <div class="srs-strip-inner">
          <div class="srs-strip-copy">
            <strong>📈 ${escapeHtml(t('srsForecastTitle'))}</strong>
            <span>${escapeHtml(t('srsPanelDesc'))}</span>
          </div>
          <div class="srs-bars-row srs-bars-compact">${barsHtml}</div>
        </div>
      `;
    }

    renderInstallTip();
  }

  function renderFreePlayPane() {
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const pack = window.Storage.getActivePack();
    const lang = window.I18n.getLang();
    const mistakes = window.Storage.getMistakeWords();
    const customWords = window.Storage.getCustomWords();
    const pool = getFilteredPool();

    document.getElementById('step1-title').textContent = t('step1Title');
    document.getElementById('pool-count-badge').textContent = t('poolCount', { count: pool.length });

    const cats = pack.categories || [];
    const catChipsHtml = [
      `<button class="filter-chip ${appState.selectedCategory === 'all' ? 'is-active' : ''}" data-cat="all" type="button">🌍 ${escapeHtml(
        t('catAll')
      )}</button>`,
      ...cats.map(
        (c) => `
        <button class="filter-chip ${appState.selectedCategory === c.id ? 'is-active' : ''}" data-cat="${
          c.id
        }" type="button">
          ${c.icon} ${escapeHtml(window.I18n.getCategoryName(c.id))}
        </button>`
      ),
      `<button class="filter-chip filter-chip-special ${
        appState.selectedCategory === 'mistakes' ? 'is-active' : ''
      }" data-cat="mistakes" type="button">📌 ${escapeHtml(t('catMistakes'))} (${
        mistakes.length
      })</button>`,
      `<button class="filter-chip filter-chip-special ${
        appState.selectedCategory === 'custom' ? 'is-active' : ''
      }" data-cat="custom" type="button">✏️ ${escapeHtml(t('catCustom'))} (${
        customWords.length
      })</button>`,
    ].join('');

    const catWrap = document.getElementById('category-chips');
    catWrap.innerHTML = catChipsHtml;
    catWrap.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.selectedCategory = btn.dataset.cat;
        renderFreePlayPane();
      });
    });

    const validLevels = ['all', ...course.levels];
    if (!validLevels.includes(appState.selectedLevel)) appState.selectedLevel = 'all';

    const levelWrap = document.getElementById('level-chips');
    levelWrap.innerHTML = validLevels
      .map((lv) => {
        const key = lv === 'all' ? 'levelAll' : `level${lv}`;
        return `<button class="level-pill ${
          appState.selectedLevel === lv ? 'is-active' : ''
        }" data-level="${lv}" type="button">${escapeHtml(t(key))}</button>`;
      })
      .join('');
    levelWrap.querySelectorAll('.level-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.selectedLevel = btn.dataset.level;
        renderFreePlayPane();
      });
    });

    // 4 Game Mode cards
    document.getElementById('step2-title').textContent = t('step2Title');
    const dirLabels =
      course.quizDirLabels[lang] ||
      course.quizDirLabels[course.defaultUiLang] || { forward: 'A → B', reverse: 'B → A' };
    const modesEl = document.getElementById('mode-grid');
    modesEl.innerHTML = `
      <article class="mode-card mode-flash">
        <div class="mode-top">
          <span class="mode-emoji">🃏</span>
          <span class="mode-es-sub">${escapeHtml(t('modeFlashSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeFlashTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeFlashDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="flashcards" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-quiz">
        <div class="mode-top">
          <span class="mode-emoji">⚡</span>
          <span class="mode-es-sub">${escapeHtml(t('modeQuizSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeQuizTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeQuizDesc'))}</p>
        <div class="quiz-dir-pills" role="group">
          <button class="dir-pill ${
            appState.quizDirection === 'forward' ? 'is-active' : ''
          }" data-dir="forward" type="button">${escapeHtml(dirLabels.forward)}</button>
          <button class="dir-pill ${
            appState.quizDirection === 'reverse' ? 'is-active' : ''
          }" data-dir="reverse" type="button">${escapeHtml(dirLabels.reverse)}</button>
          <button class="dir-pill ${
            appState.quizDirection === 'listening' ? 'is-active' : ''
          }" data-dir="listening" type="button">🎧 ${escapeHtml(t('quizDirListen'))}</button>
        </div>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="quiz" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-match">
        <div class="mode-top">
          <span class="mode-emoji">🧩</span>
          <span class="mode-es-sub">${escapeHtml(t('modeMatchSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeMatchTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeMatchDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="match" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-type">
        <div class="mode-top">
          <span class="mode-emoji">⌨️</span>
          <span class="mode-es-sub">${escapeHtml(t('modeTypeSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeTypeTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeTypeDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="type" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-commute">
        <div class="mode-top">
          <span class="mode-emoji">🎧</span>
          <span class="mode-es-sub">${escapeHtml(t('commuteSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('commuteTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('commuteDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-amber btn-block" id="btn-mode-commute" type="button">
            ${escapeHtml(t('commutePlayBtn'))}
          </button>
        </div>
      </article>
    `;

    modesEl.querySelectorAll('.dir-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.quizDirection = btn.dataset.dir;
        modesEl.querySelectorAll('.dir-pill').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.dir === appState.quizDirection)
        );
      });
    });

    modesEl.querySelectorAll('[data-start-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startGame(btn.dataset.startMode, getFilteredPool(), appState.quizDirection);
      });
    });

    const modeCommuteBtn = document.getElementById('btn-mode-commute');
    if (modeCommuteBtn) {
      modeCommuteBtn.addEventListener('click', () => {
        if (window.CommutePlayer) {
          window.CommutePlayer.open({ filterPool: getFilteredPool() });
        }
      });
    }
  }

  function isStandalonePwa() {
    try {
      return (
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true
      );
    } catch (e) {
      return false;
    }
  }

  function renderInstallTip() {
    const banner = document.getElementById('install-tip-banner');
    if (!banner) return;
    if (isStandalonePwa() || window.Storage.isInstallTipDismissed()) {
      banner.classList.add('is-hidden');
      banner.innerHTML = '';
      return;
    }
    const t = window.I18n.t.bind(window.I18n);
    banner.classList.remove('is-hidden');
    banner.innerHTML = `
      <div class="install-tip-body">
        <div class="install-tip-title">${escapeHtml(t('installTipTitle'))}</div>
        <p class="install-tip-text">${escapeHtml(t('installTipText'))}</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm install-tip-close" id="btn-dismiss-install-tip">
        ✕ ${escapeHtml(t('installTipClose'))}
      </button>
    `;
    const closeBtn = document.getElementById('btn-dismiss-install-tip');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        window.Storage.dismissInstallTip();
        banner.classList.add('is-hidden');
      });
    }
  }

  function renderCefrRoadmap() {
    const panel = document.getElementById('cefr-roadmap-panel');
    if (!panel) return;
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const highest = window.Storage.getHighestCertifiedLevel();
    const badgeIcons = { A1: '🥉', A2: '🥈', B1: '🥇', B2: '👑' };
    const levels = course.levels;

    const certChip = highest
      ? `<span class="pool-badge">${badgeIcons[highest]} ${escapeHtml(
          t('rutaCurrentCert', { level: highest })
        )}</span>`
      : `<span class="pool-badge">${escapeHtml(t('rutaNoCertYet'))}</span>`;

    const cardsHtml = levels
      .map((lv) => {
        const m = window.Storage.getLevelMilestones(lv);
        const wPct = Math.min(100, Math.round((m.masteredWords / Math.max(1, m.wordGoal)) * 100));
        const gPct = Math.min(
          100,
          Math.round((m.completedGrammar / Math.max(1, m.grammarGoal)) * 100)
        );
        const ePct = Math.min(100, m.examBest || 0);
        const wDone = m.masteredWords >= m.wordGoal;
        const gDone = m.completedGrammar >= m.grammarGoal;

        const stampCode = course.stampCode || course.shortCode;
        const statusBadge = m.examPassed
          ? `<span class="visa-stamp-seal" aria-label="${escapeHtml(t('rutaPassedBadge'))}">
              <span class="visa-stamp-top">${escapeHtml(stampCode)} · ${escapeHtml(
              window.I18n.getLevelShort(lv)
            )}</span>
              <span class="visa-stamp-main">${escapeHtml(t('rutaStampCleared'))}</span>
            </span>`
          : m.tasksReady
          ? `<span class="badge badge-level">${escapeHtml(t('rutaReadyTag'))}</span>`
          : m.examAttempts > 0
          ? `<span class="badge badge-pos">${escapeHtml(
              t('rutaBestScore', { score: m.examBest })
            )}</span>`
          : `<span class="visa-stamp-slot">${escapeHtml(t('rutaStampSlot', { level: lv }))}</span>`;

        return `
          <article class="ruta-card ${m.examPassed ? 'is-certified' : ''}">
            <div class="ruta-card-top">
              <span class="ruta-level-title">${badgeIcons[lv] || '🏅'} ${escapeHtml(t(`level${lv}`))}</span>
              ${statusBadge}
            </div>

            <div class="ruta-tasks">
              <div class="ruta-task-item">
                <div class="ruta-task-row ${wDone ? 'is-done' : ''}">
                  <span>${wDone ? '✓' : '•'} ${escapeHtml(t('rutaTaskWords', { level: lv }))}</span>
                  <span>${m.masteredWords}/${m.wordGoal}</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${wPct}%"></div></div>
              </div>

              <div class="ruta-task-item">
                <div class="ruta-task-row ${gDone ? 'is-done' : ''}">
                  <span>${gDone ? '✓' : '•'} ${escapeHtml(t('rutaTaskGrammar', { level: lv }))}</span>
                  <span>${m.completedGrammar}/${m.grammarGoal}</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${gPct}%"></div></div>
              </div>

              <div class="ruta-task-item">
                <div class="ruta-task-row ${m.examPassed ? 'is-done' : ''}">
                  <span>${m.examPassed ? '✓' : '•'} ${escapeHtml(t('rutaTaskExam'))}</span>
                  <span>${m.examBest > 0 ? `${m.examBest}%` : '—'}</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${ePct}%"></div></div>
              </div>
            </div>

            <div class="ruta-card-actions">
              <button class="btn ${
                m.examPassed ? 'btn-ghost' : 'btn-primary'
              } btn-sm btn-block" data-start-exam="${lv}" type="button">
                ${escapeHtml(
                  m.examPassed ? t('rutaRetakeExam', { level: lv }) : t('rutaTakeExam', { level: lv })
                )}
              </button>
              <button class="btn btn-ghost btn-sm btn-block" data-filter-level="${lv}" type="button">
                📚 ${escapeHtml(t('rutaPracticeLevel', { level: lv }))}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    panel.innerHTML = `
      <div class="ruta-header">
        <div>
          <h2 class="panel-title">${escapeHtml(t('rutaTitle'))}</h2>
          <p class="ruta-sub">${escapeHtml(t('rutaSubtitle'))}</p>
        </div>
        <div class="ruta-head-actions">
          ${certChip}
          <button type="button" class="btn btn-primary btn-sm" id="btn-ruta-passport-book">${escapeHtml(
            t('passportBookBtn')
          )}</button>
        </div>
      </div>
      <div class="ruta-grid ${levels.length === 2 ? 'ruta-grid-2' : ''}">${cardsHtml}</div>
    `;

    const rutaPbBtn = document.getElementById('btn-ruta-passport-book');
    if (rutaPbBtn) {
      rutaPbBtn.addEventListener('click', () => {
        const pt = document.getElementById('modal-passport-title');
        if (pt) pt.textContent = t('passportBookTitle');
        if (window.PassportBook) window.PassportBook.openPassportBook();
      });
    }

    panel.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => startLevelExam(btn.dataset.startExam));
    });

    panel.querySelectorAll('[data-filter-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.selectedCategory = 'all';
        appState.selectedLevel = btn.dataset.filterLevel;
        appState.homeSubTab = 'freeplay';
        renderHome();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function startLevelExam(level) {
    const t = window.I18n.t.bind(window.I18n);
    appState.lastSessionConfig = { mode: 'level-exam', level };
    appState.resultsOpen = false;
    document.getElementById('results-modal').classList.remove('is-open');

    setView('play');
    document.getElementById('btn-back-home').textContent = `← ${t('backHome')}`;

    window.GameEngine.start({
      mode: 'level-exam',
      level,
      allWords: window.Storage.getAllWords(),
      onComplete: (summary) => {
        appState.lastSummary = summary;
        appState.resultsOpen = true;
        renderResultsModal();
      },
    });
  }

  // ==================== START / PLAY VIEW ====================
  function startGame(mode, pool, direction = 'forward') {
    const t = window.I18n.t.bind(window.I18n);
    const minRequired = mode === 'match' ? 2 : 1;

    if (!pool || pool.length < minRequired) {
      showToast(t('poolTooSmall', { min: minRequired }));
      return;
    }

    appState.lastSessionConfig = {
      mode,
      poolIds: pool.map((w) => w.id),
      direction,
    };
    if (window.Analytics) {
      window.Analytics.track('study_mode_start', { course: window.Storage.getActiveCourseId(), mode });
    }
    appState.resultsOpen = false;
    document.getElementById('results-modal').classList.remove('is-open');

    setView('play');
    document.getElementById('btn-back-home').textContent = `← ${t('backHome')}`;

    window.GameEngine.start({
      mode,
      pool,
      allWords: window.Storage.getAllWords(),
      direction,
      onComplete: (summary) => {
        appState.lastSummary = summary;
        appState.resultsOpen = true;
        renderResultsModal();
      },
    });
  }

  // ==================== RESULTS MODAL ====================
  function renderResultsModal() {
    const modal = document.getElementById('results-modal');
    const body = document.getElementById('results-modal-body');
    if (!appState.resultsOpen || !appState.lastSummary) {
      modal.classList.remove('is-open');
      return;
    }

    const s = appState.lastSummary;
    const t = window.I18n.t.bind(window.I18n);

    let title = t('resultTitleKeepGoing');
    let trophy = '💪';
    let examBannerHtml = '';

    if (s.mode === 'level-exam') {
      const badgeIcons = { A1: '🥉', A2: '🥈', B1: '🥇', B2: '👑' };
      if (s.examPassed) {
        trophy = badgeIcons[s.examLevel] || '🏆';
        title = t('examPassHeadline', { level: s.examLevel });
        examBannerHtml = `<div class="exam-result-banner is-pass">${escapeHtml(
          t('examPassNote', { level: s.examLevel })
        )}</div>`;
      } else {
        trophy = '💪';
        title = t('examFailHeadline', { level: s.examLevel });
        examBannerHtml = `<div class="exam-result-banner is-fail">${escapeHtml(
          t('examFailNote', { level: s.examLevel })
        )}</div>`;
      }
    } else if (s.accuracy >= 90) {
      title = t('resultTitleGreat');
      trophy = '🏆';
    } else if (s.accuracy >= 70) {
      title = t('resultTitleGood');
      trophy = '🌟';
    }

    let metricsHtml = '';
    if (s.mode === 'match') {
      metricsHtml = `
        <div class="result-metric">
          <div class="metric-val">${formatDuration(s.elapsedSeconds)}</div>
          <div class="metric-label">${escapeHtml(t('resultTimeUsed'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">${s.mistakes}</div>
          <div class="metric-label">${escapeHtml(t('resultMistakesCount'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">+${s.xpEarned}</div>
          <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
        </div>
      `;
    } else if (s.mode === 'flashcards' || s.mode === 'srs') {
      metricsHtml = `
        <div class="result-metric">
          <div class="metric-val">${s.reviewedCount}</div>
          <div class="metric-label">${escapeHtml(t('resultReviewedCount'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">${s.mode === 'srs' ? `${s.accuracy}%` : s.masteredCount}</div>
          <div class="metric-label">${escapeHtml(
            s.mode === 'srs' ? t('resultAccuracy') : t('resultMasteredNow')
          )}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">+${s.xpEarned}</div>
          <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
        </div>
      `;
    } else {
      metricsHtml = `
        <div class="result-metric">
          <div class="metric-val">${s.accuracy}%</div>
          <div class="metric-label">${escapeHtml(t('resultAccuracy'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">x${s.bestCombo}</div>
          <div class="metric-label">${escapeHtml(t('resultBestCombo'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">+${s.xpEarned}</div>
          <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
        </div>
      `;
    }

    const missedGrammar = s.missedGrammar || [];
    const totalMissedCount = (s.wrongWords ? s.wrongWords.length : 0) + missedGrammar.length;

    const wrongHtml =
      totalMissedCount > 0
        ? `
        <div class="result-wrong-box">
          <h4>${escapeHtml(t('resultWrongListTitle'))} (${totalMissedCount})</h4>
          <ul class="result-wrong-list">
            ${(s.wrongWords || [])
              .map(
                (w) => `
              <li>
                <div>
                  <strong>${escapeHtml(w.target)}</strong>
                  <span class="wrong-meaning">${escapeHtml(window.I18n.getWordMeaning(w))}</span>
                </div>
                <button class="btn-mini-audio" data-speak-res="${escapeHtml(w.target)}" type="button">🔊</button>
              </li>
            `
              )
              .join('')}
            ${missedGrammar
              .map(
                (q) => `
              <li>
                <div>
                  <strong>${escapeHtml(q.full)}</strong>
                  <span class="wrong-meaning">${escapeHtml(window.I18n.pick(q.explain))}</span>
                </div>
                <button class="btn-mini-audio" data-speak-res="${escapeHtml(q.full)}" type="button">🔊</button>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `
        : `<p class="result-perfect-note">✨ ${escapeHtml(t('resultAllPerfect'))}</p>`;

    body.innerHTML = `
      <div class="result-trophy">${trophy}</div>
      <h2 class="result-title">${escapeHtml(title)}</h2>
      ${examBannerHtml}
      <div class="result-metrics">${metricsHtml}</div>
      ${wrongHtml}
      <div class="result-actions">
        ${
          s.wrongWords && s.wrongWords.length > 0 && s.mode !== 'level-exam'
            ? `<button class="btn btn-amber" id="res-review-wrong" type="button">📌 ${escapeHtml(
                t('resultReviewWrong')
              )}</button>`
            : ''
        }
        <button class="btn btn-primary" id="res-play-again" type="button">↻ ${escapeHtml(
          s.mode === 'level-exam'
            ? t('rutaRetakeExam', { level: s.examLevel })
            : t('resultPlayAgain')
        )}</button>
        <button class="btn btn-ghost" id="res-back-home" type="button">${escapeHtml(
          t('resultBackHome')
        )}</button>
      </div>
      ${(() => {
        const cfg = window.StampLingoConfig;
        if (!cfg || !cfg.canShowCoffee()) return '';
        return `<div class="result-coffee-row"><a class="coffee-inline-link" href="${escapeHtml(
          cfg.buyMeACoffeeUrl
        )}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('coffeeShortLabel'))}</a></div>`;
      })()}
    `;

    modal.classList.add('is-open');

    body.querySelectorAll('[data-speak-res]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.speakRes));
    });

    const reviewWrongBtn = document.getElementById('res-review-wrong');
    if (reviewWrongBtn) {
      reviewWrongBtn.addEventListener('click', () => {
        const nextMode = s.wrongWords.length < 2 && s.mode === 'match' ? 'quiz' : s.mode;
        startGame(nextMode, s.wrongWords, s.direction || appState.quizDirection);
      });
    }

    document.getElementById('res-play-again').addEventListener('click', () => {
      const cfg = appState.lastSessionConfig;
      if (cfg && cfg.mode === 'level-exam') {
        startLevelExam(cfg.level);
      } else if (cfg && cfg.mode === 'srs') {
        const nextDue = window.Storage.getDueSrsWords(12, 8);
        startGame('srs', nextDue.words);
      } else if (cfg) {
        const allMap = new Map(window.Storage.getAllWords().map((w) => [w.id, w]));
        const pool = cfg.poolIds.map((id) => allMap.get(id)).filter(Boolean);
        startGame(cfg.mode, pool.length ? pool : getFilteredPool(), cfg.direction);
      }
    });

    document.getElementById('res-back-home').addEventListener('click', () => {
      appState.resultsOpen = false;
      modal.classList.remove('is-open');
      window.GameEngine.stop();
      setView('home');
    });
  }

  // ==================== VOCABULARY LIBRARY VIEW ====================
  function getFilteredVocabList() {
    const all = window.Storage.getAllWords();
    const q = appState.vocabSearch.trim().toLowerCase();
    const now = Date.now();

    return all.filter((w) => {
      const p = window.Storage.getWordProgress(w.id);
      const isSeen = Boolean(p && p.lastSeen);
      const isDue = isSeen && (p.needsReview || !p.nextReviewAt || p.nextReviewAt <= now);
      const isMature = isSeen && (p.interval || 0) >= 21;
      const isLearning = isSeen && !isMature;

      if (appState.vocabFilter === 'due' && !isDue) return false;
      if (appState.vocabFilter === 'learning' && !isLearning) return false;
      if (appState.vocabFilter === 'mature' && !isMature) return false;
      if (appState.vocabFilter === 'mistakes' && !p.needsReview) return false;
      if (appState.vocabFilter === 'custom' && !w.isCustom) return false;
      if (appState.vocabCategory !== 'all' && w.category !== appState.vocabCategory) return false;
      if (appState.vocabLevel !== 'all' && w.level !== appState.vocabLevel) return false;

      if (q) {
        const hay = [
          w.target,
          w.pron,
          ...Object.values(w.meaning || {}),
          w.exampleTarget,
          ...Object.values(w.exampleTrans || {}),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderVocab() {
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const pack = window.Storage.getActivePack();
    document.getElementById('vocab-title').textContent = `${course.flag} ${t('vocabTitle')}`;
    document.getElementById('vocab-subtitle').textContent = t('vocabSubtitle');
    document.getElementById('btn-open-add-word').textContent = t('vocabAddBtn');

    const searchInput = document.getElementById('vocab-search');
    searchInput.placeholder = t('vocabSearchPlaceholder');
    if (searchInput.value !== appState.vocabSearch) {
      searchInput.value = appState.vocabSearch;
    }

    const catSelect = document.getElementById('vocab-cat-select');
    const cats = pack.categories || [];
    catSelect.innerHTML = [
      `<option value="all">${escapeHtml(t('vocabCategoryAll'))}</option>`,
      ...cats.map(
        (c) =>
          `<option value="${c.id}" ${appState.vocabCategory === c.id ? 'selected' : ''}>${
            c.icon
          } ${escapeHtml(window.I18n.getCategoryName(c.id))}</option>`
      ),
      `<option value="custom" ${appState.vocabCategory === 'custom' ? 'selected' : ''}>✏️ ${escapeHtml(
        t('catCustom')
      )}</option>`,
    ].join('');

    const lvlSelect = document.getElementById('vocab-level-select');
    if (lvlSelect) {
      if (appState.vocabLevel !== 'all' && !course.levels.includes(appState.vocabLevel)) {
        appState.vocabLevel = 'all';
      }
      lvlSelect.innerHTML = [
        `<option value="all">${escapeHtml(t('vocabLevelAll'))}</option>`,
        ...course.levels.map(
          (lv) =>
            `<option value="${lv}" ${appState.vocabLevel === lv ? 'selected' : ''}>${escapeHtml(
              t(`level${lv}`)
            )}</option>`
        ),
      ].join('');
    }

    const tabsEl = document.getElementById('vocab-filter-tabs');
    const tabs = [
      { id: 'all', label: t('vocabFilterAll') },
      { id: 'due', label: t('vocabFilterDue') },
      { id: 'learning', label: t('vocabFilterLearning') },
      { id: 'mature', label: t('vocabFilterMature') },
      { id: 'mistakes', label: t('vocabFilterMistakes') },
      { id: 'custom', label: t('vocabFilterCustom') },
    ];
    tabsEl.innerHTML = tabs
      .map(
        (tb) =>
          `<button class="level-pill ${
            appState.vocabFilter === tb.id ? 'is-active' : ''
          }" data-vfilter="${tb.id}" type="button">${escapeHtml(tb.label)}</button>`
      )
      .join('');
    tabsEl.querySelectorAll('[data-vfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.vocabFilter = btn.dataset.vfilter;
        renderVocab();
      });
    });

    const filtered = getFilteredVocabList();
    document.getElementById('vocab-count-label').textContent = t('vocabCountShown', {
      count: filtered.length,
    });
    const practiceBtn = document.getElementById('btn-practice-filtered');
    practiceBtn.textContent = `⚡ ${t('vocabPracticeFiltered')}`;
    practiceBtn.disabled = filtered.length === 0;
    const commuteVocabBtn = document.getElementById('btn-commute-filtered');
    if (commuteVocabBtn) {
      commuteVocabBtn.textContent = t('commuteBtnLabel');
      commuteVocabBtn.disabled = filtered.length === 0;
    }

    const listEl = document.getElementById('vocab-list');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">${escapeHtml(t('vocabEmpty'))}</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((w) => {
        const p = window.Storage.getWordProgress(w.id);
        const meaning = window.I18n.getWordMeaning(w);
        const warning = window.I18n.getWordWarning(w);
        const exTrans = window.I18n.getWordExampleTranslation(w);
        const posLabel = window.I18n.getPosLabel(w.pos);

        const interactiveEx =
          w.exampleTarget && window.ExampleGlossary
            ? window.ExampleGlossary.renderInteractiveExample(w.exampleTarget, w, {
                uid: `vb_${w.id}`,
              })
            : `<span class="example-target">${escapeHtml(w.exampleTarget)}</span>`;

        return `
          <div class="vocab-card ${p.mastered ? 'is-mastered' : ''} ${
          p.needsReview ? 'is-review' : ''
        }">
            <div class="vocab-card-head">
              <div class="vocab-es-group">
                <button class="btn-mini-audio" data-speak-vocab="${escapeHtml(w.target)}" type="button" title="${escapeHtml(
          t('listenTitle')
        )}">🔊</button>
                <span class="vocab-target">${window.I18n.formatTargetHtml(w.target)}</span>
                ${window.Storage.isShowPron() && w.pron ? `<span class="word-pron-inline">${escapeHtml(w.pron)}</span>` : ''}
              </div>
              <div class="vocab-badges">
                <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
                <span class="badge badge-level">${escapeHtml(window.I18n.getLevelShort(w.level))}</span>
                ${
                  w.isCustom
                    ? `<span class="badge badge-custom">${escapeHtml(t('vocabCustomTag'))}</span>`
                    : ''
                }
                ${
                  p.mastered
                    ? `<span class="badge badge-mastered">✓ ${escapeHtml(t('vocabMasteredTag'))}</span>`
                    : ''
                }
                ${
                  p.needsReview
                    ? `<span class="badge badge-review">📌 ${escapeHtml(t('vocabReviewTag'))}</span>`
                    : ''
                }
                ${(() => {
                  if (!p.lastSeen) return '';
                  const now = Date.now();
                  const isDue = p.needsReview || !p.nextReviewAt || p.nextReviewAt <= now;
                  if (isDue) return `<span class="badge badge-srs-due">${escapeHtml(t('srsVocabDue'))}</span>`;
                  const days = Math.max(1, Math.ceil((p.nextReviewAt - now) / 86400000));
                  const cls = days >= 21 ? 'badge-mastered' : 'badge-qtype';
                  const lbl = days >= 21 ? t('srsVocabMature', { days }) : t('srsVocabInDays', { days });
                  return `<span class="badge ${cls}">${escapeHtml(lbl)}</span>`;
                })()}
              </div>
            </div>

            <div class="vocab-meaning">${escapeHtml(meaning)}</div>
            ${warning ? `<div class="word-warning-box">${escapeHtml(warning)}</div>` : ''}

            ${
              w.exampleTarget
                ? `
              <div class="vocab-example">
                <div class="vocab-example-top">
                  <div class="vocab-example-body">${interactiveEx}</div>
                  <button class="btn-mini-audio" data-speak-vocab="${escapeHtml(
                    w.exampleTarget
                  )}" type="button" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                </div>
                ${exTrans ? `<span class="example-trans">${escapeHtml(exTrans)}</span>` : ''}
              </div>
            `
                : ''
            }

            <div class="vocab-card-actions">
              <button class="btn-text-action" data-toggle-master="${escapeHtml(w.id)}" type="button">
                ${escapeHtml(p.mastered ? t('vocabUnmarkMastered') : t('vocabMarkMastered'))}
              </button>
              ${
                w.isCustom
                  ? `<button class="btn-text-action is-danger" data-delete-custom="${escapeHtml(
                      w.id
                    )}" type="button">${escapeHtml(t('vocabDelete'))}</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-speak-vocab]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.speakVocab));
    });
    listEl.querySelectorAll('[data-toggle-master]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleMaster;
        const prev = window.Storage.getWordProgress(id);
        window.Storage.setWordMastered(id, !prev.mastered);
        renderVocab();
      });
    });
    listEl.querySelectorAll('[data-delete-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Storage.deleteCustomWord(btn.dataset.deleteCustom);
        showToast(t('toastWordDeleted'));
        renderVocab();
      });
    });
  }

  // ==================== CUSTOM WORD MODAL ====================
  function renderAddWordModalLabels() {
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const curLang = window.I18n.getLang();
    const secLang = curLang === 'en' ? 'zh-TW' : 'en';
    const labelOf = (code) => {
      const found = window.CourseRegistry.ALL_UI_LANGS.find((l) => l.code === code);
      return found ? found.shortLabel : code;
    };
    const uA = { code: curLang, label: labelOf(curLang) };
    const uB = { code: secLang, label: labelOf(secLang) };

    document.getElementById('modal-add-title').textContent = `${course.flag} ${t('modalAddTitle')}`;
    document.getElementById('lbl-target').textContent = t('fieldTarget');
    document.getElementById('input-target').placeholder = t('fieldTargetPh');
    document.getElementById('lbl-pron').textContent = t('fieldPron');
    document.getElementById('input-pron').placeholder = t('fieldPronPh');
    document.getElementById('lbl-meaning-a').textContent = t('fieldMeaningA', { lang: uA.label });
    document.getElementById('lbl-meaning-b').textContent = t('fieldMeaningB', { lang: uB.label });
    document.getElementById('lbl-pos').textContent = t('fieldPos');
    document.getElementById('lbl-level').textContent = t('fieldLevel');
    document.getElementById('lbl-ex-target').textContent = t('fieldExampleTarget');
    document.getElementById('lbl-ex-trans-a').textContent = t('fieldExampleTransA', { lang: uA.label });
    document.getElementById('lbl-ex-trans-b').textContent = t('fieldExampleTransB', { lang: uB.label });
    document.getElementById('btn-cancel-add').textContent = t('btnCancel');
    document.getElementById('btn-save-add').textContent = t('btnSaveWord');

    const posSel = document.getElementById('input-pos');
    const prevPos = course.posKeys.includes(posSel.value) ? posSel.value : course.defaultPos;
    posSel.innerHTML = course.posKeys
      .map(
        (k) =>
          `<option value="${k}" ${k === prevPos ? 'selected' : ''}>${escapeHtml(
            window.I18n.getPosLabel(k)
          )}</option>`
      )
      .join('');

    const lvlSel = document.getElementById('input-level');
    const prevLv = course.levels.includes(lvlSel.value) ? lvlSel.value : course.levels[0];
    lvlSel.innerHTML = course.levels
      .map(
        (lv) =>
          `<option value="${lv}" ${lv === prevLv ? 'selected' : ''}>${escapeHtml(
            window.I18n.getLevelShort(lv)
          )}</option>`
      )
      .join('');
  }

  function openAddModal() {
    appState.addModalOpen = true;
    renderAddWordModalLabels();
    document.getElementById('add-word-form').reset();
    document.getElementById('add-word-modal').classList.add('is-open');
    document.getElementById('input-target').focus();
  }

  function closeAddModal() {
    appState.addModalOpen = false;
    document.getElementById('add-word-modal').classList.remove('is-open');
  }

  // ==================== BACKUP / RESTORE MODAL ====================
  function renderBackupModalLabels() {
    const t = window.I18n.t.bind(window.I18n);
    document.getElementById('modal-backup-title').textContent = `💾 ${t('backupTitle')}`;
    document.getElementById('backup-subtitle').textContent = t('backupSubtitle');
    document.getElementById('btn-copy-backup').textContent = `📋 ${t('backupExportBtn')}`;
    document.getElementById('btn-download-backup').textContent = `⬇️ ${t('backupDownloadBtn')}`;
    document.getElementById('lbl-backup-import').textContent = t('backupImportLabel');
    document.getElementById('btn-cancel-backup').textContent = t('btnCancel');
    document.getElementById('btn-restore-backup').textContent = `↻ ${t('backupImportBtn')}`;
  }

  function openBackupModal() {
    appState.backupModalOpen = true;
    renderBackupModalLabels();
    document.getElementById('backup-json-input').value = '';
    document.getElementById('backup-modal').classList.add('is-open');
  }

  function closeBackupModal() {
    appState.backupModalOpen = false;
    document.getElementById('backup-modal').classList.remove('is-open');
  }

  // ==================== VIEW SWITCHING & FULL RE-RENDER ====================
  function renderGrammarView() {
    const t = window.I18n.t.bind(window.I18n);
    const phBtn = document.getElementById('gtab-phonics');
    const grBtn = document.getElementById('gtab-grammar');
    const phRoot = document.getElementById('phonics-root');
    const grRoot = document.getElementById('grammar-root');
    if (phBtn) {
      phBtn.textContent = t('grammarSubPhonics');
      phBtn.classList.toggle('is-active', appState.grammarSubTab === 'phonics');
    }
    if (grBtn) {
      grBtn.textContent = t('grammarSubLessons');
      grBtn.classList.toggle('is-active', appState.grammarSubTab === 'grammar');
    }
    if (phRoot) phRoot.classList.toggle('is-hidden', appState.grammarSubTab !== 'phonics');
    if (grRoot) grRoot.classList.toggle('is-hidden', appState.grammarSubTab !== 'grammar');
    if (appState.grammarSubTab === 'phonics' && window.PhonicsModule) {
      window.PhonicsModule.render();
    } else if (window.GrammarModule) {
      window.GrammarModule.render();
    }
  }

  function setView(viewName) {
    closeCourseMenu();
    if (viewName !== 'reading' && window.ReadingModule && window.ReadingModule.stopAudio) {
      window.ReadingModule.stopAudio();
    }
    if (viewName !== 'roleplay' && window.RoleplayModule && window.RoleplayModule.stopAudio) {
      window.RoleplayModule.stopAudio();
    }
    appState.view = viewName;
    document.getElementById('view-home').classList.toggle('is-hidden', viewName !== 'home');
    document.getElementById('view-play').classList.toggle('is-hidden', viewName !== 'play');
    document.getElementById('view-grammar').classList.toggle('is-hidden', viewName !== 'grammar');
    document.getElementById('view-reading').classList.toggle('is-hidden', viewName !== 'reading');
    const rpView = document.getElementById('view-roleplay');
    if (rpView) rpView.classList.toggle('is-hidden', viewName !== 'roleplay');
    document.getElementById('view-vocab').classList.toggle('is-hidden', viewName !== 'vocab');

    renderHeader();
    if (viewName === 'home') renderHome();
    else if (viewName === 'grammar') renderGrammarView();
    else if (viewName === 'reading' && window.ReadingModule) window.ReadingModule.render();
    else if (viewName === 'roleplay' && window.RoleplayModule) window.RoleplayModule.render();
    else if (viewName === 'vocab') renderVocab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function rerenderEverythingForLanguage() {
    const t = window.I18n.t.bind(window.I18n);
    renderHeader();
    if (appState.view === 'home') {
      renderHome();
    } else if (appState.view === 'play') {
      document.getElementById('btn-back-home').textContent = `← ${t('backHome')}`;
      window.GameEngine.rerender();
    } else if (appState.view === 'grammar') {
      renderGrammarView();
    } else if (appState.view === 'reading' && window.ReadingModule) {
      window.ReadingModule.render();
    } else if (appState.view === 'roleplay' && window.RoleplayModule) {
      window.RoleplayModule.render();
    } else if (appState.view === 'vocab') {
      renderVocab();
    }
    if (appState.resultsOpen) renderResultsModal();
    if (appState.addModalOpen) renderAddWordModalLabels();
    if (appState.backupModalOpen) renderBackupModalLabels();
    if (appState.settingsModalOpen) renderSettingsModal();
    const pt = document.getElementById('modal-passport-title');
    if (pt) pt.textContent = t('passportBookTitle');
    if (window.PassportBook) window.PassportBook.rerenderIfOpen();
    if (window.EmergencyModule) window.EmergencyModule.rerenderIfOpen();
    if (window.CommutePlayer) window.CommutePlayer.rerenderIfOpen();
  }

  function launchPassportOnboarding() {
    if (!window.PassportBook) return;
    window.PassportBook.openOnboarding({
      onLangChange: () => {
        rerenderEverythingForLanguage();
      },
      onComplete: async ({ courseId, startPath }) => {
        if (courseId && courseId !== window.Storage.getActiveCourseId()) {
          await switchCourse(courseId);
        } else {
          rerenderEverythingForLanguage();
        }
        if (startPath === 'phonics') {
          appState.grammarSubTab = 'phonics';
          setView('grammar');
        } else if (startPath === 'flashcards') {
          startGame('flashcards', window.Storage.getAllWords(), appState.quizDirection);
        } else {
          appState.homeSubTab = 'today';
          setView('home');
        }
      },
    });
  }

  function switchLanguage(targetLang) {
    const current = window.I18n.getLang();
    if (!targetLang || targetLang === current) return;
    window.I18n.setLang(targetLang);
    rerenderEverythingForLanguage();
    showToast(window.I18n.t('toastLangSwitched'));
  }

  // ==================== INITIALIZATION ====================
  function bindEvents() {
    document.getElementById('brand-link').addEventListener('click', (e) => {
      e.preventDefault();
      window.GameEngine.stop();
      setView('home');
    });

    // Course dropdown trigger + click-outside close
    document.getElementById('btn-course-menu').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCourseMenu();
    });
    document.addEventListener('click', (e) => {
      if (appState.courseMenuOpen && !e.target.closest('#course-dropdown')) {
        closeCourseMenu();
      }
    });

    // Home 3 sub-tabs
    document.querySelectorAll('#home-subtabs [data-htab]').forEach((btn) => {
      btn.addEventListener('click', () => setHomeSubTab(btn.dataset.htab));
    });

    // Grammar / A0 Phonics 2 sub-tabs
    document.querySelectorAll('#grammar-subtabs [data-gtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.grammarSubTab = btn.dataset.gtab;
        renderGrammarView();
      });
    });

    // Desktop & Mobile nav tabs
    const navPairs = [
      ['nav-home', 'home'],
      ['nav-grammar', 'grammar'],
      ['nav-reading', 'reading'],
      ['nav-roleplay', 'roleplay'],
      ['nav-vocab', 'vocab'],
      ['mnav-home', 'home'],
      ['mnav-grammar', 'grammar'],
      ['mnav-reading', 'reading'],
      ['mnav-roleplay', 'roleplay'],
      ['mnav-vocab', 'vocab'],
    ];
    for (const [id, target] of navPairs) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          window.GameEngine.stop();
          setView(target);
        });
      }
    }

    // Accent toggle
    document.getElementById('btn-accent').addEventListener('click', () => {
      const course = window.Storage.getActiveCourse();
      const cur = window.Storage.getAccent();
      const curIdx = course.accents.findIndex((a) => a.code === cur);
      const next = course.accents[(curIdx + 1) % course.accents.length];
      window.Storage.setAccent(next.code);
      renderHeader();
      window.AudioFX.speak(course.greetingSample);
    });

    // Settings modal
    document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
    document.getElementById('btn-close-settings').addEventListener('click', closeSettingsModal);
    document.getElementById('settings-modal').addEventListener('click', (e) => {
      if (e.target.id === 'settings-modal') closeSettingsModal();
    });

    // Emergency Pocket Card modal
    const emOpenBtn = document.getElementById('btn-open-emergency');
    if (emOpenBtn) {
      emOpenBtn.addEventListener('click', () => {
        if (window.EmergencyModule) window.EmergencyModule.open();
      });
    }
    const emCloseBtn = document.getElementById('btn-close-emergency');
    if (emCloseBtn) emCloseBtn.addEventListener('click', () => window.EmergencyModule && window.EmergencyModule.close());
    const emModal = document.getElementById('emergency-modal');
    if (emModal) {
      emModal.addEventListener('click', (e) => {
        if (e.target.id === 'emergency-modal' && window.EmergencyModule) window.EmergencyModule.close();
      });
    }

    // Passport Stamp Book modal
    const pbCloseBtn = document.getElementById('btn-close-passport');
    if (pbCloseBtn) pbCloseBtn.addEventListener('click', () => window.PassportBook && window.PassportBook.closePassportBook());
    const pbModal = document.getElementById('passport-modal');
    if (pbModal) {
      pbModal.addEventListener('click', (e) => {
        if (e.target.id === 'passport-modal' && window.PassportBook) window.PassportBook.closePassportBook();
      });
    }

    // Commute Audio modal
    const cmCloseBtn = document.getElementById('btn-close-commute');
    if (cmCloseBtn) cmCloseBtn.addEventListener('click', () => window.CommutePlayer && window.CommutePlayer.close());
    const cmModal = document.getElementById('commute-modal');
    if (cmModal) {
      cmModal.addEventListener('click', (e) => {
        if (e.target.id === 'commute-modal' && window.CommutePlayer) window.CommutePlayer.close();
      });
    }

    // Backup modal controls
    document.getElementById('btn-close-backup').addEventListener('click', closeBackupModal);
    document.getElementById('btn-cancel-backup').addEventListener('click', closeBackupModal);
    document.getElementById('backup-modal').addEventListener('click', (e) => {
      if (e.target.id === 'backup-modal') closeBackupModal();
    });

    document.getElementById('btn-copy-backup').addEventListener('click', () => {
      const json = window.Storage.exportBackupJson();
      copyTextToClipboard(json);
      showToast(window.I18n.t('backupCopiedToast'));
    });

    document.getElementById('btn-download-backup').addEventListener('click', () => {
      const json = window.Storage.exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `stamplingo-backup-${window.Storage.getTodayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById('btn-restore-backup').addEventListener('click', async () => {
      const raw = document.getElementById('backup-json-input').value.trim();
      const ok = window.Storage.importBackupJson(raw);
      if (!ok) {
        showToast(window.I18n.t('backupInvalidToast'));
        return;
      }
      closeBackupModal();
      const cid = window.Storage.getActiveCourseId();
      if (window.CourseLoader) await window.CourseLoader.ensureLoaded(cid);
      const course = window.Storage.getActiveCourse();
      applyCourseTheme(course);
      window.I18n.setLang(window.Storage.getLang());
      rerenderEverythingForLanguage();
      showToast(window.I18n.t('backupImportedToast'));
    });

    // Play view back button
    document.getElementById('btn-back-home').addEventListener('click', () => {
      window.GameEngine.stop();
      setView('home');
    });

    // Vocab view controls
    document.getElementById('vocab-search').addEventListener('input', (e) => {
      appState.vocabSearch = e.target.value;
      renderVocab();
    });
    document.getElementById('vocab-cat-select').addEventListener('change', (e) => {
      appState.vocabCategory = e.target.value;
      renderVocab();
    });
    document.getElementById('vocab-level-select').addEventListener('change', (e) => {
      appState.vocabLevel = e.target.value;
      renderVocab();
    });
    document.getElementById('btn-practice-filtered').addEventListener('click', () => {
      const list = getFilteredVocabList();
      if (list.length > 0) startGame('quiz', list, appState.quizDirection);
    });
    const commuteFilteredBtn = document.getElementById('btn-commute-filtered');
    if (commuteFilteredBtn) {
      commuteFilteredBtn.addEventListener('click', () => {
        const list = getFilteredVocabList();
        if (list.length > 0 && window.CommutePlayer) {
          window.CommutePlayer.open({ filterPool: list });
        }
      });
    }

    document.getElementById('btn-open-add-word').addEventListener('click', openAddModal);
    document.getElementById('btn-cancel-add').addEventListener('click', closeAddModal);
    document.getElementById('btn-close-add').addEventListener('click', closeAddModal);
    document.getElementById('add-word-modal').addEventListener('click', (e) => {
      if (e.target.id === 'add-word-modal') closeAddModal();
    });

    // Custom word form submit
    document.getElementById('add-word-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = window.I18n.t.bind(window.I18n);
      const target = document.getElementById('input-target').value.trim();
      const pron = document.getElementById('input-pron').value.trim();
      const meaningA = document.getElementById('input-meaning-a').value.trim();
      const meaningB = document.getElementById('input-meaning-b').value.trim();
      const pos = document.getElementById('input-pos').value;
      const level = document.getElementById('input-level').value;
      const exampleTarget = document.getElementById('input-ex-target').value.trim();
      const exampleTransA = document.getElementById('input-ex-trans-a').value.trim();
      const exampleTransB = document.getElementById('input-ex-trans-b').value.trim();

      if (!target || (!meaningA && !meaningB)) {
        showToast(t('formRequiredAlert'));
        return;
      }

      window.Storage.addCustomWord({
        target,
        pron,
        meaningA,
        meaningB,
        pos,
        level,
        exampleTarget,
        exampleTransA,
        exampleTransB,
      });

      closeAddModal();
      showToast(t('toastWordAdded', { word: target }));
      if (appState.view === 'vocab') renderVocab();
      if (appState.view === 'home') renderHome();
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (appState.courseMenuOpen) {
          closeCourseMenu();
          return;
        }
        if (appState.settingsModalOpen) {
          closeSettingsModal();
          return;
        }
        if (appState.backupModalOpen) {
          closeBackupModal();
          return;
        }
        if (appState.addModalOpen) {
          closeAddModal();
          return;
        }
        if (window.EmergencyModule && window.EmergencyModule.isOpen()) {
          window.EmergencyModule.close();
          return;
        }
        if (window.CommutePlayer && window.CommutePlayer.isOpen()) {
          window.CommutePlayer.close();
          return;
        }
        if (window.PassportBook && window.PassportBook.isPassportBookOpen()) {
          window.PassportBook.closePassportBook();
          return;
        }
        if (window.PassportBook && window.PassportBook.isOnboardingOpen()) {
          window.PassportBook.closeOnboarding(true);
          return;
        }
      }
      if (
        appState.settingsModalOpen ||
        appState.backupModalOpen ||
        appState.addModalOpen ||
        appState.resultsOpen ||
        (window.EmergencyModule && window.EmergencyModule.isOpen()) ||
        (window.CommutePlayer && window.CommutePlayer.isOpen()) ||
        (window.PassportBook && (window.PassportBook.isPassportBookOpen() || window.PassportBook.isOnboardingOpen()))
      ) {
        return;
      }
      if (appState.view === 'play') {
        window.GameEngine.handleKeydown(e);
      } else if (appState.view === 'grammar') {
        if (appState.grammarSubTab === 'phonics' && window.PhonicsModule) {
          window.PhonicsModule.handleKeydown(e);
        } else if (window.GrammarModule) {
          window.GrammarModule.handleKeydown(e);
        }
      } else if (appState.view === 'roleplay' && window.RoleplayModule) {
        window.RoleplayModule.handleKeydown(e);
      }
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const isSecure =
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!isSecure) return;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
        })
        .catch(() => {});
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    readInitialCourseParam();
    const course = window.Storage.getActiveCourse();
    applyCourseTheme(course);
    window.I18n.setLang(window.Storage.getLang());
    if (window.ExampleGlossary) {
      window.ExampleGlossary.attachDelegatedHandlers(document.body);
    }
    bindEvents();
    if (window.CourseLoader) {
      await window.CourseLoader.ensureLoaded(course.id);
    }
    renderAddWordModalLabels();
    setView('home');
    if (window.Storage && !window.Storage.isOnboardingDone()) {
      setTimeout(() => launchPassportOnboarding(), 280);
    }
    registerServiceWorker();
  });
})();
