(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function getCourseConfig() {
    return window.Storage ? window.Storage.getActiveCourse() : window.CourseRegistry.get('es');
  }

  function getActiveGlossary() {
    return (window.Storage && window.Storage.getActivePack().glossary) || {};
  }

  function getTokenRegex() {
    const cfg = getCourseConfig();
    return new RegExp(cfg.tokenRegexStr, 'g');
  }

  function getSplitRegex() {
    const cfg = getCourseConfig();
    return new RegExp(`(${cfg.tokenRegexStr})`, 'g');
  }

  function getExactTokenRegex() {
    const cfg = getCourseConfig();
    return new RegExp(`^${cfg.tokenRegexStr}$`);
  }

  function getTargetTokens(targetWord) {
    if (!targetWord || !targetWord.target) return new Set();
    const cfg = getCourseConfig();
    const stopSet = new Set(cfg.articlesSet || []);
    const rawTokens = targetWord.target.match(getTokenRegex()) || [];
    const meaningful = rawTokens.map((t) => t.toLowerCase()).filter((t) => !stopSet.has(t));
    return new Set(meaningful.length ? meaningful : rawTokens.map((t) => t.toLowerCase()));
  }

  function lookup(token) {
    if (!token) return null;
    const lower = token.toLowerCase();
    const gloss = getActiveGlossary();
    if (gloss[lower]) return gloss[lower];

    const cfg = getCourseConfig();
    const allWords = window.Storage ? window.Storage.getAllWords() : [];
    for (const w of allWords) {
      const stripped = w.target.replace(cfg.articleRegex, '').trim().toLowerCase();
      if (w.target.toLowerCase() === lower || stripped === lower) {
        return { meaning: w.meaning };
      }
    }

    const noAcc = stripAccents(lower);
    for (const [k, v] of Object.entries(gloss)) {
      if (stripAccents(k) === noAcc) return v;
    }
    return null;
  }

  function getMeaning(entry) {
    if (!entry) return '';
    return window.I18n ? window.I18n.pick(entry.meaning) : '';
  }

  function extractUniqueTokens(sentence) {
    const matches = String(sentence || '').match(getTokenRegex()) || [];
    const seen = new Set();
    const list = [];
    for (const raw of matches) {
      const lower = raw.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      const entry = lookup(lower);
      if (entry) list.push({ raw, lower, entry });
    }
    return list;
  }

  function renderInlineTokens(sentence, uid, targetWord = null) {
    if (!sentence) return '';
    const targetTokens = getTargetTokens(targetWord);
    const exactRe = getExactTokenRegex();
    const parts = String(sentence).split(getSplitRegex());
    return parts
      .map((part) => {
        if (!part) return '';
        if (!exactRe.test(part)) return escapeHtml(part);
        const lower = part.toLowerCase();
        const entry = lookup(lower);
        const isTarget =
          targetTokens.has(lower) ||
          (entry && entry.base && targetTokens.has(entry.base.toLowerCase()));
        if (!entry) {
          return `<span class="${isTarget ? 'ex-word-target-plain' : ''}">${escapeHtml(part)}</span>`;
        }
        const meaning = getMeaning(entry);
        const titleAttr = entry.base ? `${meaning} (${entry.base})` : meaning;
        return `<button type="button" class="ex-word ${isTarget ? 'is-target' : ''}" data-ex-token="${escapeHtml(
          lower
        )}" data-ex-raw="${escapeHtml(part)}" data-ex-uid="${uid}" title="${escapeHtml(
          titleAttr
        )}">${escapeHtml(part)}</button>`;
      })
      .join('');
  }

  function renderInteractiveExample(sentence, targetWord, options = {}) {
    if (!sentence) return '';
    const t = window.I18n ? window.I18n.t.bind(window.I18n) : (k) => k;
    const uid = options.uid || 'ex_' + Math.random().toString(36).slice(2, 8);
    const expanded = Boolean(options.expanded);
    const tokensHtml = renderInlineTokens(sentence, uid, targetWord);

    if (options.inline) return tokensHtml;
    if (options.compact) {
      return `
        <div class="interactive-example interactive-example-compact" data-ex-block="${uid}">
          <div class="ex-sentence-line">${tokensHtml}</div>
          <div class="ex-word-popover is-hidden" id="popover-${uid}"></div>
        </div>
      `;
    }

    const targetTokens = getTargetTokens(targetWord);
    const uniqueItems = extractUniqueTokens(sentence);
    const breakdownChips = uniqueItems
      .map(({ raw, lower, entry }) => {
        const isTarget =
          targetTokens.has(lower) ||
          (entry && entry.base && targetTokens.has(entry.base.toLowerCase()));
        const meaning = getMeaning(entry);
        return `
          <button type="button" class="gloss-chip ${isTarget ? 'is-target' : ''}" data-gloss-speak="${escapeHtml(
          raw
        )}" title="${escapeHtml(t('listenTitle'))}">
            <span class="gloss-target">${escapeHtml(raw)}</span>
            ${entry.base ? `<span class="gloss-base">(${escapeHtml(entry.base)})</span>` : ''}
            <span class="gloss-meaning">${escapeHtml(meaning)}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="interactive-example" data-ex-block="${uid}">
        <div class="ex-sentence-line">${tokensHtml}</div>
        <div class="ex-word-popover is-hidden" id="popover-${uid}"></div>
        <div class="ex-tools-row">
          <span class="ex-tap-hint">${escapeHtml(t('exampleTapWordHint'))}</span>
          ${
            uniqueItems.length
              ? `<button type="button" class="btn-gloss-toggle ${
                  expanded ? 'is-open' : ''
                }" data-gloss-toggle="${uid}">
                  📖 ${escapeHtml(expanded ? t('hideWordBreakdown') : t('showWordBreakdown'))}
                </button>`
              : ''
          }
        </div>
        ${
          uniqueItems.length
            ? `<div class="ex-gloss-drawer ${expanded ? '' : 'is-hidden'}" id="drawer-${uid}">
                ${breakdownChips}
              </div>`
            : ''
        }
      </div>
    `;
  }

  function attachDelegatedHandlers(rootEl) {
    if (!rootEl || rootEl.dataset.glossBound === '1') return;
    rootEl.dataset.glossBound = '1';

    rootEl.addEventListener('click', (e) => {
      const wordBtn = e.target.closest('.ex-word');
      if (wordBtn) {
        e.stopPropagation();
        const uid = wordBtn.dataset.exUid;
        const token = wordBtn.dataset.exToken;
        const raw = wordBtn.dataset.exRaw;
        const block = wordBtn.closest(`[data-ex-block="${uid}"]`);
        const popover = document.getElementById(`popover-${uid}`);
        if (!popover) return;

        const alreadySelected = wordBtn.classList.contains('is-active-word');
        if (block) {
          block.querySelectorAll('.ex-word.is-active-word').forEach((el) =>
            el.classList.remove('is-active-word')
          );
        }

        if (alreadySelected) {
          popover.classList.add('is-hidden');
          popover.innerHTML = '';
          return;
        }

        wordBtn.classList.add('is-active-word');
        const entry = lookup(token);
        if (!entry) return;
        const t = window.I18n.t.bind(window.I18n);
        const meaning = getMeaning(entry);
        const baseHtml = entry.base
          ? `<span class="pop-base">${escapeHtml(t('baseFormLabel'))}: ${escapeHtml(
              entry.base
            )}</span>`
          : '';

        popover.innerHTML = `
          <div class="pop-left">
            <strong class="pop-target">${escapeHtml(raw)}</strong>
            <span class="pop-meaning">${escapeHtml(meaning)}</span>
            ${baseHtml}
          </div>
          <button type="button" class="btn-mini-audio pop-speak" data-gloss-speak="${escapeHtml(
            raw
          )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
        `;
        popover.classList.remove('is-hidden');
        return;
      }

      const toggleBtn = e.target.closest('[data-gloss-toggle]');
      if (toggleBtn) {
        e.stopPropagation();
        const uid = toggleBtn.dataset.glossToggle;
        const drawer = document.getElementById(`drawer-${uid}`);
        if (!drawer) return;
        const isNowOpen = drawer.classList.toggle('is-hidden') === false;
        toggleBtn.classList.toggle('is-open', isNowOpen);
        const t = window.I18n.t.bind(window.I18n);
        toggleBtn.textContent = `📖 ${
          isNowOpen ? t('hideWordBreakdown') : t('showWordBreakdown')
        }`;
        return;
      }

      const speakEl = e.target.closest('[data-gloss-speak]');
      if (speakEl) {
        e.stopPropagation();
        window.AudioFX.speak(speakEl.dataset.glossSpeak);
      }
    });
  }

  window.ExampleGlossary = {
    lookup,
    renderInlineTokens,
    renderInteractiveExample,
    attachDelegatedHandlers,
  };
})();
