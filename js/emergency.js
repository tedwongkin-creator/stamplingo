(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const emState = {
    open: false,
    destId: 'es',
    category: 'all',
    bigCard: null,
  };

  function open(destId) {
    emState.destId = destId || (window.Storage ? window.Storage.getActiveCourseId() : 'es');
    emState.category = 'all';
    emState.bigCard = null;
    emState.open = true;
    if (window.Analytics) window.Analytics.track('emergency_open', { dest: emState.destId });
    render();
    const modal = document.getElementById('emergency-modal');
    if (modal) modal.classList.add('is-open');
  }

  function close() {
    emState.open = false;
    emState.bigCard = null;
    if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
    const modal = document.getElementById('emergency-modal');
    if (modal) modal.classList.remove('is-open');
  }

  function speakForDest(text, slower = false) {
    const cfg = window.CourseRegistry ? window.CourseRegistry.get(emState.destId) : null;
    const accent = cfg ? cfg.defaultAccent : 'en-US';
    if (window.AudioFX) {
      window.AudioFX.speak(text, { accent, slower });
    }
  }

  function render() {
    const body = document.getElementById('emergency-modal-body');
    const titleEl = document.getElementById('modal-emergency-title');
    if (!body) return;
    const t = window.I18n.t.bind(window.I18n);
    const pick = window.I18n.pick.bind(window.I18n);
    const data = window.EmergencyCards;
    if (titleEl) titleEl.textContent = t('emergencyTitle');

    if (!data || !data.destinations || !data.destinations[emState.destId]) {
      body.innerHTML = `<p style="padding:16px;">Loading...</p>`;
      return;
    }

    const courses = window.CourseRegistry.getAll();
    const destData = data.destinations[emState.destId];
    const activeCfg = window.CourseRegistry.get(emState.destId);

    // Fullscreen "Show Big to Locals" mode
    if (emState.bigCard) {
      const card = emState.bigCard;
      body.innerHTML = `
        <div class="em-fullscreen-card" id="em-fullscreen-stage">
          <div class="em-fs-top">
            <span class="em-fs-flag">${activeCfg.flag} ${escapeHtml(pick(activeCfg.targetName))}</span>
            <span class="badge badge-mastered">${escapeHtml(t('emergencyOfflineBadge'))}</span>
          </div>
          <div class="em-fs-target">${escapeHtml(card.target)}</div>
          <div class="em-fs-pron">${escapeHtml(card.pron)}</div>
          <div class="em-fs-meaning">${escapeHtml(pick(card.meaning))}</div>
          ${
            card.tip
              ? `<div class="em-fs-tip">💡 ${escapeHtml(t('emergencyTipLabel'))}: ${escapeHtml(
                  pick(card.tip)
                )}</div>`
              : ''
          }
          <div class="em-fs-actions">
            <button type="button" class="btn btn-primary btn-lg" id="btn-em-fs-speak">🔊 ${escapeHtml(
              t('listenTitle')
            )}</button>
            <button type="button" class="btn btn-ghost btn-lg" id="btn-em-fs-slow">🐢 ${escapeHtml(
              t('listenSlowBtn')
            )}</button>
            <button type="button" class="btn btn-amber btn-lg" id="btn-em-fs-close">✕ ${escapeHtml(
              t('emergencyCloseBig')
            )}</button>
          </div>
          <p class="em-fs-hint">${escapeHtml(t('emergencyFullscreenHint'))}</p>
        </div>
      `;

      document.getElementById('btn-em-fs-speak').addEventListener('click', (e) => {
        e.stopPropagation();
        speakForDest(card.target, false);
      });
      document.getElementById('btn-em-fs-slow').addEventListener('click', (e) => {
        e.stopPropagation();
        speakForDest(card.target, true);
      });
      document.getElementById('btn-em-fs-close').addEventListener('click', (e) => {
        e.stopPropagation();
        emState.bigCard = null;
        render();
      });
      document.getElementById('em-fullscreen-stage').addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        emState.bigCard = null;
        render();
      });
      return;
    }

    const destPills = courses
      .map(
        (c) => `
        <button type="button" class="em-dest-pill ${c.id === emState.destId ? 'is-active' : ''}" data-em-dest="${
          c.id
        }">${c.flag} ${escapeHtml(c.shortCode)}</button>
      `
      )
      .join('');

    const hotlinesHtml = (destData.hotlines || [])
      .map(
        (h) => `
        <a class="em-hotline-pill" href="tel:${escapeHtml(h.num.replace(/\s+/g, ''))}">
          <span class="em-hotline-num">📞 ${escapeHtml(h.num)}</span>
          <span class="em-hotline-lbl">${escapeHtml(pick(h.label))}</span>
        </a>
      `
      )
      .join('');

    const catPills = [
      `<button type="button" class="level-pill ${
        emState.category === 'all' ? 'is-active' : ''
      }" data-em-cat="all">🌍 ${escapeHtml(t('catAll'))}</button>`,
      ...data.categories.map(
        (cat) => `
        <button type="button" class="level-pill ${
          emState.category === cat.id ? 'is-active' : ''
        }" data-em-cat="${cat.id}">${cat.icon} ${escapeHtml(pick(cat.label))}</button>
      `
      ),
    ].join('');

    const filteredCards =
      emState.category === 'all'
        ? destData.cards
        : destData.cards.filter((c) => c.category === emState.category);

    const catMap = Object.fromEntries(data.categories.map((c) => [c.id, c]));

    const cardsHtml = filteredCards
      .map((card) => {
        const cat = catMap[card.category];
        return `
          <article class="em-card">
            <div class="em-card-top">
              <span class="badge badge-pos">${cat ? `${cat.icon} ${escapeHtml(pick(cat.label))}` : ''}</span>
              <div class="em-card-audio">
                <button type="button" class="btn-mini-audio" data-em-speak="${escapeHtml(
                  card.id
                )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                <button type="button" class="btn-mini-audio" data-em-slow="${escapeHtml(
                  card.id
                )}" title="${escapeHtml(t('listenSlowBtn'))}">🐢</button>
              </div>
            </div>
            <div class="em-card-target">${escapeHtml(card.target)}</div>
            <div class="em-card-pron">${escapeHtml(card.pron)}</div>
            <div class="em-card-meaning">${escapeHtml(pick(card.meaning))}</div>
            ${
              card.tip
                ? `<div class="em-card-tip">💡 ${escapeHtml(pick(card.tip))}</div>`
                : ''
            }
            <div class="em-card-foot">
              <button type="button" class="btn btn-primary btn-xs btn-block" data-em-big="${escapeHtml(
                card.id
              )}">${escapeHtml(t('emergencyShowBigBtn'))}</button>
            </div>
          </article>
        `;
      })
      .join('');

    body.innerHTML = `
      <div class="em-top-bar">
        <p class="em-subtitle">${escapeHtml(t('emergencySubtitle'))}</p>
        <span class="badge badge-mastered">${escapeHtml(t('emergencyOfflineBadge'))}</span>
      </div>

      <div class="em-dest-row">${destPills}</div>

      <div class="em-hotlines-box">
        <div class="em-hotlines-title">🚨 ${escapeHtml(t('emergencyHotlinesTitle'))} · ${
      activeCfg.flag
    } ${escapeHtml(pick(activeCfg.targetName))}</div>
        <div class="em-hotlines-grid">${hotlinesHtml}</div>
      </div>

      <div class="level-row em-cat-row">${catPills}</div>

      <div class="em-cards-grid">${cardsHtml}</div>
    `;

    body.querySelectorAll('[data-em-dest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        emState.destId = btn.dataset.emDest;
        render();
      });
    });

    body.querySelectorAll('[data-em-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        emState.category = btn.dataset.emCat;
        render();
      });
    });

    const cardById = Object.fromEntries(destData.cards.map((c) => [c.id, c]));

    body.querySelectorAll('[data-em-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = cardById[btn.dataset.emSpeak];
        if (c) speakForDest(c.target, false);
      });
    });

    body.querySelectorAll('[data-em-slow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = cardById[btn.dataset.emSlow];
        if (c) speakForDest(c.target, true);
      });
    });

    body.querySelectorAll('[data-em-big]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = cardById[btn.dataset.emBig];
        if (c) {
          emState.bigCard = c;
          render();
          speakForDest(c.target, false);
        }
      });
    });
  }

  window.EmergencyModule = {
    open,
    close,
    isOpen() {
      return emState.open;
    },
    rerenderIfOpen() {
      if (emState.open) render();
    },
  };
})();
