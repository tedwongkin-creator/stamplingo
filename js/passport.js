(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let obState = {
    open: false,
    step: 1,
    courseId: 'es',
    uiLang: 'en',
    dailyGoal: 5,
    travelerName: '',
    startPath: 'today', // 'phonics' | 'today' | 'flashcards'
    onLangChange: null,
    onComplete: null,
  };

  let bookOpen = false;

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  // ==================== 1. 30-SECOND ONBOARDING WIZARD ====================
  function openOnboarding(options = {}) {
    obState = {
      open: true,
      step: 1,
      courseId: window.Storage ? window.Storage.getActiveCourseId() : 'es',
      uiLang: window.I18n ? window.I18n.getLang() : 'en',
      dailyGoal: window.Storage ? window.Storage.getDailyGoalMin() : 5,
      travelerName: window.Storage ? window.Storage.getTravelerName() : '',
      startPath: 'today',
      onLangChange: options.onLangChange || null,
      onComplete: options.onComplete || null,
    };
    const modal = document.getElementById('onboarding-modal');
    if (!modal) return;
    renderOnboarding();
    modal.classList.add('is-open');
    document.body.classList.add('has-modal-open');
  }

  function closeOnboarding(markDone = true) {
    obState.open = false;
    if (markDone && window.Storage) window.Storage.setOnboardingDone(true);
    const modal = document.getElementById('onboarding-modal');
    if (modal) modal.classList.remove('is-open');
    document.body.classList.remove('has-modal-open');
  }

  function renderOnboarding() {
    const body = document.getElementById('onboarding-modal-body');
    if (!body) return;
    const t = window.I18n.t.bind(window.I18n);
    const courses = window.CourseRegistry.getAll();
    const uiLangs = window.CourseRegistry.ALL_UI_LANGS;

    const dotsHtml = [1, 2, 3]
      .map(
        (n) =>
          `<span class="ob-step-dot ${obState.step === n ? 'is-active' : ''} ${
            obState.step > n ? 'is-done' : ''
          }"></span>`
      )
      .join('');

    let stepHtml = '';
    if (obState.step === 1) {
      const destCards = courses
        .map((c) => {
          const active = c.id === obState.courseId;
          return `
            <button type="button" class="ob-dest-card ${active ? 'is-active' : ''}" data-ob-course="${c.id}">
              <span class="ob-dest-flag">${c.flag}</span>
              <span class="ob-dest-info">
                <strong>${escapeHtml(window.I18n.pick(c.targetName))}</strong>
                <small>${escapeHtml(c.destCode)} · ${escapeHtml(c.levelRange)}</small>
              </span>
              ${active ? '<span class="ob-check">✓</span>' : ''}
            </button>
          `;
        })
        .join('');

      stepHtml = `
        <h3 class="ob-step-heading">${escapeHtml(t('obStep1'))}</h3>
        <div class="ob-dest-grid">${destCards}</div>
        <div class="form-group ob-name-group">
          <label for="ob-name-input">${escapeHtml(t('obNameLabel'))}</label>
          <input type="text" id="ob-name-input" maxlength="28" value="${escapeHtml(
            obState.travelerName
          )}" placeholder="${escapeHtml(t('obNamePh'))}" />
        </div>
      `;
    } else if (obState.step === 2) {
      const langBtns = uiLangs
        .map(
          (l) => `
          <button type="button" class="settings-opt-btn ${
            obState.uiLang === l.code ? 'is-active' : ''
          }" data-ob-lang="${l.code}">${escapeHtml(l.label)}</button>
        `
        )
        .join('');

      const goals = [
        { min: 5, key: 'obGoal5', icon: '☕' },
        { min: 10, key: 'obGoal10', icon: '🎒' },
        { min: 15, key: 'obGoal15', icon: '✈️' },
      ];
      const goalBtns = goals
        .map(
          (g) => `
          <button type="button" class="ob-goal-card ${
            obState.dailyGoal === g.min ? 'is-active' : ''
          }" data-ob-goal="${g.min}">
            <span class="ob-goal-ico">${g.icon}</span>
            <span>${escapeHtml(t(g.key))}</span>
          </button>
        `
        )
        .join('');

      stepHtml = `
        <h3 class="ob-step-heading">${escapeHtml(t('obStep2'))}</h3>
        <div class="settings-opt-grid">${langBtns}</div>
        <div class="ob-sub-label">${escapeHtml(t('obGoalLabel'))}</div>
        <div class="ob-goal-grid">${goalBtns}</div>
      `;
    } else {
      const paths = [
        { id: 'phonics', title: 'obStartPhonics', desc: 'obStartPhonicsDesc' },
        { id: 'today', title: 'obStartToday', desc: 'obStartTodayDesc' },
        { id: 'flashcards', title: 'obStartFlash', desc: 'obStartFlashDesc' },
      ];
      const pathCards = paths
        .map(
          (p) => `
          <button type="button" class="ob-path-card ${
            obState.startPath === p.id ? 'is-active' : ''
          }" data-ob-path="${p.id}">
            <strong>${escapeHtml(t(p.title))}</strong>
            <span>${escapeHtml(t(p.desc))}</span>
          </button>
        `
        )
        .join('');

      const chosen = window.CourseRegistry.get(obState.courseId);
      const holder = (obState.travelerName || 'TRAVELER').toUpperCase();
      stepHtml = `
        <h3 class="ob-step-heading">${escapeHtml(t('obStep3'))}</h3>
        <div class="ob-mini-pass">
          <span>${chosen.flag} ${escapeHtml(window.I18n.pick(chosen.targetName))} · ${escapeHtml(
        chosen.destCode
      )}</span>
          <span class="ob-mini-holder">${escapeHtml(holder)} · ${obState.dailyGoal}m/day</span>
        </div>
        <div class="ob-path-list">${pathCards}</div>
      `;
    }

    const topLangBarHtml = uiLangs
      .map(
        (l) => `
        <button type="button" class="ob-top-lang-pill ${
          obState.uiLang === l.code ? 'is-active' : ''
        }" data-ob-lang="${l.code}">${escapeHtml(l.label)}</button>
      `
      )
      .join('');

    body.innerHTML = `
      <div class="ob-top-lang-bar" role="group" aria-label="Interface Language">
        ${topLangBarHtml}
      </div>
      <div class="ob-header">
        <div>
          <div class="ob-kicker">STAMPLINGO · WORKING HOLIDAY PASSPORT</div>
          <h2 class="ob-title">${escapeHtml(t('obTitle'))}</h2>
          <p class="ob-subtitle">${escapeHtml(t('obSubtitle'))}</p>
        </div>
        <button type="button" class="modal-close" id="btn-ob-skip" aria-label="Skip">×</button>
      </div>
      <div class="ob-steps-bar">${dotsHtml}</div>
      <div class="ob-step-body">${stepHtml}</div>
      <div class="ob-footer">
        ${
          obState.step > 1
            ? `<button type="button" class="btn btn-ghost" id="btn-ob-back">${escapeHtml(
                t('obBack')
              )}</button>`
            : `<button type="button" class="btn btn-ghost" id="btn-ob-skip-text">${escapeHtml(
                t('obSkip')
              )}</button>`
        }
        ${
          obState.step < 3
            ? `<button type="button" class="btn btn-primary" id="btn-ob-next">${escapeHtml(
                t('obNext')
              )}</button>`
            : `<button type="button" class="btn btn-primary" id="btn-ob-finish">${escapeHtml(
                t('obIssueBtn')
              )}</button>`
        }
      </div>
    `;

    const skipBtn = document.getElementById('btn-ob-skip');
    if (skipBtn) skipBtn.addEventListener('click', () => closeOnboarding(true));
    const skipTxt = document.getElementById('btn-ob-skip-text');
    if (skipTxt) skipTxt.addEventListener('click', () => closeOnboarding(true));

    const nameInput = document.getElementById('ob-name-input');
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        obState.travelerName = nameInput.value;
      });
    }

    body.querySelectorAll('[data-ob-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        obState.courseId = btn.dataset.obCourse;
        renderOnboarding();
      });
    });

    body.querySelectorAll('[data-ob-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        obState.uiLang = btn.dataset.obLang;
        window.I18n.setLang(obState.uiLang);
        if (typeof obState.onLangChange === 'function') {
          obState.onLangChange(obState.uiLang);
        }
        renderOnboarding();
      });
    });

    body.querySelectorAll('[data-ob-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        obState.dailyGoal = Number(btn.dataset.obGoal) || 5;
        renderOnboarding();
      });
    });

    body.querySelectorAll('[data-ob-path]').forEach((btn) => {
      btn.addEventListener('click', () => {
        obState.startPath = btn.dataset.obPath;
        renderOnboarding();
      });
    });

    const backBtn = document.getElementById('btn-ob-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        obState.step = Math.max(1, obState.step - 1);
        renderOnboarding();
      });
    }

    const nextBtn = document.getElementById('btn-ob-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        obState.step = Math.min(3, obState.step + 1);
        renderOnboarding();
      });
    }

    const finishBtn = document.getElementById('btn-ob-finish');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        window.Storage.setTravelerName(obState.travelerName);
        window.Storage.setDailyGoalMin(obState.dailyGoal);
        window.Storage.setOnboardingDone(true);
        window.I18n.setLang(obState.uiLang);
        if (window.AudioFX) window.AudioFX.playWin();
        const chosen = window.CourseRegistry.get(obState.courseId);
        const cb = obState.onComplete;
        const pickedCourse = obState.courseId;
        const pickedPath = obState.startPath;
        if (window.Analytics) {
          window.Analytics.track('onboarding_complete', {
            course: pickedCourse,
            uiLang: obState.uiLang,
            dailyGoal: obState.dailyGoal,
            startPath: pickedPath,
          });
        }
        closeOnboarding(true);
        showToast(
          window.I18n.t('obIssuedToast', {
            name: `${chosen.flag} ${window.I18n.pick(chosen.targetName)}`,
          })
        );
        if (typeof cb === 'function') {
          cb({ courseId: pickedCourse, startPath: pickedPath });
        }
      });
    }
  }

  // ==================== 2. PASSPORT STAMP BOOK & SHAREABLE CARD ====================
  function openPassportBook() {
    bookOpen = true;
    renderPassportBook();
    const modal = document.getElementById('passport-modal');
    if (modal) modal.classList.add('is-open');
  }

  function closePassportBook() {
    bookOpen = false;
    const modal = document.getElementById('passport-modal');
    if (modal) modal.classList.remove('is-open');
  }

  function renderPassportBook() {
    const body = document.getElementById('passport-modal-body');
    if (!body) return;
    const t = window.I18n.t.bind(window.I18n);
    const data = window.Storage.getPassportOverview();
    const holderRaw = window.Storage.getTravelerName();
    const year = new Date().getFullYear();
    const passportNo = `SL-${year}-WH05`;

    const countriesHtml = data.courses
      .map((c) => {
        const stampsHtml = c.levelStamps
          .map(
            (st) => `
            <span class="pb-stamp-chip ${st.passed ? 'is-earned' : ''}">
              <span class="pb-stamp-code">${escapeHtml(c.stampCode)}</span>
              <strong>${escapeHtml(st.displayLevel)}</strong>
              <small>${st.passed ? `${st.bestScore}%` : '—'}</small>
            </span>
          `
          )
          .join('');
        return `
          <div class="pb-country-card">
            <div class="pb-country-top">
              <div class="pb-country-id">
                <span class="pb-flag">${c.flag}</span>
                <div>
                  <strong>${escapeHtml(window.I18n.pick(c.targetName))}</strong>
                  <small>${escapeHtml(c.destCode)} · ${escapeHtml(c.levelRange)}</small>
                </div>
              </div>
              <div class="pb-country-meta">
                <span>⭐ ${c.xp} XP</span>
                <span>🎓 ${c.mastered}</span>
                <span>🎭 ${escapeHtml(t('passportRoleplayCleared', { count: c.roleplayCleared }))}</span>
              </div>
            </div>
            <div class="pb-stamps-row">${stampsHtml}</div>
          </div>
        `;
      })
      .join('');

    const canWebShare =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function';

    body.innerHTML = `
      <div class="pb-cover-banner">
        <div class="pb-cover-top">
          <span>STAMPLINGO · WORKING HOLIDAY PASSPORT</span>
          <span class="pb-cover-no">${escapeHtml(passportNo)}</span>
        </div>
        <div class="pb-cover-holder-row">
          <div>
            <div class="pb-field-lbl">${escapeHtml(t('passportHolderLabel'))}</div>
            <div class="pb-holder-val">${escapeHtml(data.travelerName.toUpperCase())}</div>
          </div>
          <div class="pb-name-edit-wrap">
            <input type="text" id="pb-name-input" class="pb-name-input" maxlength="28" value="${escapeHtml(
              holderRaw
            )}" placeholder="${escapeHtml(t('passportEditNamePh'))}" />
            <button type="button" class="btn btn-amber btn-xs" id="btn-pb-save-name">${escapeHtml(
              t('passportSaveNameBtn')
            )}</button>
          </div>
        </div>
        <div class="pb-stats-strip">
          <div class="pb-stat"><strong>${data.totalXp}</strong><span>${escapeHtml(
      t('passportTotalXp')
    )}</span></div>
          <div class="pb-stat"><strong>${data.totalMastered}</strong><span>${escapeHtml(
      t('passportTotalMastered')
    )}</span></div>
          <div class="pb-stat"><strong>${data.totalStamps}</strong><span>${escapeHtml(
      t('passportTotalStamps')
    )}</span></div>
          <div class="pb-stat"><strong>🔥 ${data.bestStreak}</strong><span>${escapeHtml(
      t('passportBestStreak')
    )}</span></div>
        </div>
      </div>

      <div class="pb-section-title">${escapeHtml(t('passportVisaSection'))}</div>
      <div class="pb-countries-list">${countriesHtml}</div>

      <div class="pb-actions-row">
        <button type="button" class="btn btn-primary" id="btn-pb-download">${escapeHtml(
          t('passportDownloadCard')
        )}</button>
        ${
          canWebShare
            ? `<button type="button" class="btn btn-amber" id="btn-pb-share">${escapeHtml(
                t('passportShareCard')
              )}</button>`
            : ''
        }
      </div>
    `;

    const saveNameBtn = document.getElementById('btn-pb-save-name');
    const nameInput = document.getElementById('pb-name-input');
    if (saveNameBtn && nameInput) {
      saveNameBtn.addEventListener('click', () => {
        window.Storage.setTravelerName(nameInput.value);
        renderPassportBook();
      });
    }

    const dlBtn = document.getElementById('btn-pb-download');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => exportPassportImage(false));
    }
    const shareBtn = document.getElementById('btn-pb-share');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => exportPassportImage(true));
    }
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderPassportCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    const data = window.Storage.getPassportOverview();
    const year = new Date().getFullYear();

    // Warm paper background
    ctx.fillStyle = '#f6f2e8';
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle dot grid texture
    ctx.fillStyle = 'rgba(27, 69, 107, 0.045)';
    for (let gx = 36; gx < 1080; gx += 36) {
      for (let gy = 36; gy < 1350; gy += 36) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Top passport ribbon
    const ribbonColors = ['#1b456b', '#c94a32', '#d9911e', '#1e4a3b', '#1d2d44'];
    ribbonColors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(i * 216, 0, 216, 16);
    });

    // Navy Header Cover Card
    const grad = ctx.createLinearGradient(60, 56, 1020, 390);
    grad.addColorStop(0, '#142c47');
    grad.addColorStop(1, '#234a73');
    drawRoundedRect(ctx, 60, 56, 960, 330, 30);
    ctx.fillStyle = grad;
    ctx.fill();

    // Gold passport border accent
    ctx.strokeStyle = 'rgba(226, 180, 90, 0.45)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 76, 72, 928, 298, 22);
    ctx.stroke();

    ctx.fillStyle = '#e5bd6c';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('STAMPLINGO · WORKING HOLIDAY PASSPORT', 110, 126);
    ctx.textAlign = 'right';
    ctx.fillText(`SL-${year}-WH05`, 970, 126);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px Georgia, serif';
    ctx.fillText(data.travelerName.toUpperCase(), 110, 206);

    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '500 24px -apple-system, sans-serif';
    ctx.fillText(`5-Country Language Field Passport · ${data.dailyGoalMin} min/day`, 110, 248);

    // 4 Stat Pills inside Cover
    const statItems = [
      { v: `${data.totalXp}`, l: 'TOTAL XP' },
      { v: `${data.totalMastered}`, l: 'MASTERED' },
      { v: `${data.totalStamps}`, l: 'STAMPS' },
      { v: `${data.bestStreak}d`, l: 'BEST STREAK' },
    ];
    statItems.forEach((s, i) => {
      const sx = 110 + i * 222;
      drawRoundedRect(ctx, sx, 278, 204, 72, 14);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 28px -apple-system, sans-serif';
      ctx.fillText(s.v, sx + 18, 314);
      ctx.fillStyle = '#e5bd6c';
      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.fillText(s.l, sx + 18, 338);
    });

    // 5 Destination Rows with Rubber-Ink Visa Stamps
    let y = 428;
    data.courses.forEach((c) => {
      drawRoundedRect(ctx, 60, y, 960, 152, 22);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#dfd5c3';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#1b2230';
      ctx.font = '700 32px -apple-system, sans-serif';
      ctx.fillText(`${c.flag}  ${window.I18n.pick(c.targetName)}`, 92, y + 52);

      ctx.fillStyle = '#675a4e';
      ctx.font = '600 20px "JetBrains Mono", monospace';
      ctx.fillText(`${c.destCode}  ·  ${c.levelRange}`, 94, y + 88);

      ctx.fillStyle = '#1b456b';
      ctx.font = '700 20px -apple-system, sans-serif';
      ctx.fillText(`⭐ ${c.xp} XP   🎓 ${c.mastered}   🎭 ${c.roleplayCleared}`, 94, y + 124);

      // Draw level stamp seals on the right
      const startX = 580;
      c.levelStamps.forEach((st, idx) => {
        const cx = startX + idx * 102 + 44;
        const cy = y + 76;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(st.passed ? -0.14 : 0);
        drawRoundedRect(ctx, -44, -44, 88, 88, 16);
        if (st.passed) {
          ctx.fillStyle = 'rgba(201, 74, 50, 0.1)';
          ctx.fill();
          ctx.strokeStyle = '#c94a32';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.fillStyle = '#c94a32';
        } else {
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = '#cbbda6';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#a09382';
        }
        ctx.textAlign = 'center';
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillText(c.stampCode, 0, -14);
        ctx.font = '800 26px -apple-system, sans-serif';
        ctx.fillText(st.displayLevel, 0, 14);
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillText(st.passed ? 'CLEARED' : 'LOCKED', 0, 32);
        ctx.restore();
      });

      y += 170;
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#675a4e';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('✈️  STAMPLINGO.APP · FREE WORKING HOLIDAY LANGUAGE PASSPORT', 540, 1312);

    return canvas;
  }

  async function exportPassportImage(tryShare) {
    const canvas = renderPassportCanvas();
    const t = window.I18n.t.bind(window.I18n);
    const filename = `stamplingo-passport-${window.Storage.getTodayKey()}.png`;
    if (window.Analytics) {
      const ov = window.Storage.getPassportOverview();
      window.Analytics.track('passport_card_export', { totalStamps: ov.totalStamps, mode: tryShare ? 'share' : 'download' });
    }

    if (tryShare && navigator.share && canvas.toBlob) {
      try {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
        if (blob) {
          const file = new File([blob], filename, { type: 'image/png' });
          if (!navigator.canShare || navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: 'My StampLingo Language Passport',
              files: [file],
            });
            return;
          }
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(t('passportCardSavedToast'));
  }

  window.PassportBook = {
    openOnboarding,
    closeOnboarding,
    isOnboardingOpen() {
      return obState.open;
    },
    openPassportBook,
    closePassportBook,
    isPassportBookOpen() {
      return bookOpen;
    },
    rerenderIfOpen() {
      if (obState.open) renderOnboarding();
      if (bookOpen) renderPassportBook();
    },
  };
})();
