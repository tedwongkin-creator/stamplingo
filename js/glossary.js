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

  const CJK_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u30FC]/;
  const KANJI_RE = /[\u4E00-\u9FFF]/;
  let cachedCjkKeysRef = null;
  let cachedCjkSortedKeys = [];

  function formatRubyHtml(token, entry) {
    const showFuri = window.Storage && window.Storage.getShowFurigana ? window.Storage.getShowFurigana() : true;
    if (!showFuri || !entry || !entry.base || !KANJI_RE.test(token)) {
      return escapeHtml(token);
    }
    const m = String(entry.base).trim().match(/^([\u3040-\u309F\u30A0-\u30FF\u30FC]+)/);
    if (!m) return escapeHtml(token);
    const kana = m[1];
    if (!kana || kana === token) return escapeHtml(token);

    // Strip shared leading & trailing kana so furigana sits cleanly over the kanji portion
    let tStart = 0;
    let kStart = 0;
    while (
      tStart < token.length &&
      kStart < kana.length &&
      token[tStart] === kana[kStart] &&
      !KANJI_RE.test(token[tStart])
    ) {
      tStart += 1;
      kStart += 1;
    }
    let tEnd = token.length;
    let kEnd = kana.length;
    while (
      tEnd > tStart &&
      kEnd > kStart &&
      token[tEnd - 1] === kana[kEnd - 1] &&
      !KANJI_RE.test(token[tEnd - 1])
    ) {
      tEnd -= 1;
      kEnd -= 1;
    }
    const coreTok = token.slice(tStart, tEnd);
    const coreKana = kana.slice(kStart, kEnd);
    if (!coreTok || !coreKana || coreTok === coreKana) return escapeHtml(token);

    return `${escapeHtml(token.slice(0, tStart))}<ruby class="ja-ruby">${escapeHtml(
      coreTok
    )}<rt>${escapeHtml(coreKana)}</rt></ruby>${escapeHtml(token.slice(tEnd))}`;
  }

  function getSortedCjkKeys() {
    const gloss = getActiveGlossary();
    if (gloss !== cachedCjkKeysRef) {
      cachedCjkKeysRef = gloss;
      cachedCjkSortedKeys = Object.keys(gloss).sort((a, b) => b.length - a.length);
    }
    return cachedCjkSortedKeys;
  }

  function tokenizeSentence(sentence) {
    const str = String(sentence || '');
    const cfg = getCourseConfig();
    if (cfg.scriptMode === 'cjk') {
      const keys = getSortedCjkKeys();
      const gloss = getActiveGlossary();
      const segments = [];
      let i = 0;
      while (i < str.length) {
        let matched = null;
        if (CJK_CHAR_RE.test(str[i])) {
          for (let k = 0; k < keys.length; k++) {
            const key = keys[k];
            if (key.length > 0 && str.startsWith(key, i)) {
              matched = key;
              break;
            }
          }
        }
        if (matched) {
          segments.push({ text: matched, isToken: true, entry: gloss[matched] });
          i += matched.length;
        } else {
          // Group consecutive non-matched characters (punctuation, Latin, numbers, or uncovered CJK)
          const ch = str[i];
          const isCjk = CJK_CHAR_RE.test(ch);
          segments.push({ text: ch, isToken: isCjk, entry: null });
          i += 1;
        }
      }
      return segments;
    }

    const exactRe = getExactTokenRegex();
    const parts = str.split(getSplitRegex());
    const segments = [];
    for (const part of parts) {
      if (!part) continue;
      if (exactRe.test(part)) {
        segments.push({ text: part, isToken: true, entry: lookup(part.toLowerCase()) });
      } else {
        segments.push({ text: part, isToken: false, entry: null });
      }
    }
    return segments;
  }

  function getTargetTokens(targetWord) {
    if (!targetWord || !targetWord.target) return new Set();
    const cfg = getCourseConfig();
    if (cfg.scriptMode === 'cjk') {
      const set = new Set([targetWord.target.toLowerCase()]);
      for (const seg of tokenizeSentence(targetWord.target)) {
        if (seg.isToken && seg.entry) set.add(seg.text.toLowerCase());
      }
      return set;
    }
    const stopSet = new Set(cfg.articlesSet || []);
    const rawTokens = targetWord.target.match(getTokenRegex()) || [];
    const meaningful = rawTokens.map((t) => t.toLowerCase()).filter((t) => !stopSet.has(t));
    return new Set(meaningful.length ? meaningful : rawTokens.map((t) => t.toLowerCase()));
  }

  function lookup(token) {
    if (!token) return null;
    const lower = token.toLowerCase();
    const gloss = getActiveGlossary();
    if (gloss[token]) return gloss[token];
    if (gloss[lower]) return gloss[lower];

    const cfg = getCourseConfig();
    const allWords = window.Storage ? window.Storage.getAllWords() : [];
    for (const w of allWords) {
      const stripped = cfg.articleRegex
        ? w.target.replace(cfg.articleRegex, '').trim().toLowerCase()
        : w.target.toLowerCase();
      if (w.target.toLowerCase() === lower || stripped === lower) {
        return { meaning: w.meaning, base: w.pron || undefined };
      }
    }

    if (cfg.scriptMode !== 'cjk') {
      const noAcc = stripAccents(lower);
      for (const [k, v] of Object.entries(gloss)) {
        if (stripAccents(k) === noAcc) return v;
      }
    }
    return null;
  }

  function getMeaning(entry) {
    if (!entry) return '';
    return window.I18n ? window.I18n.pick(entry.meaning) : '';
  }

  function extractUniqueTokens(sentence) {
    const segments = tokenizeSentence(sentence);
    const seen = new Set();
    const list = [];
    for (const seg of segments) {
      if (!seg.isToken) continue;
      const raw = seg.text;
      const lower = raw.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      const entry = seg.entry || lookup(lower);
      if (entry) list.push({ raw, lower, entry });
    }
    return list;
  }

  function renderInlineTokens(sentence, uid, targetWord = null) {
    if (!sentence) return '';
    const targetTokens = getTargetTokens(targetWord);
    const segments = tokenizeSentence(sentence);
    return segments
      .map((seg) => {
        const part = seg.text;
        if (!part) return '';
        if (!seg.isToken) return escapeHtml(part);
        const lower = part.toLowerCase();
        const entry = seg.entry || lookup(lower);
        const isTarget =
          targetTokens.has(lower) ||
          (entry && entry.base && targetTokens.has(entry.base.toLowerCase()));
        if (!entry) {
          return `<span class="${isTarget ? 'ex-word-target-plain' : ''}">${escapeHtml(part)}</span>`;
        }
        const meaning = getMeaning(entry);
        const titleAttr = entry.base ? `${meaning} (${entry.base})` : meaning;
        const innerHtml = getCourseConfig().scriptMode === 'cjk' ? formatRubyHtml(part, entry) : escapeHtml(part);
        return `<button type="button" class="ex-word ${isTarget ? 'is-target' : ''}" data-ex-token="${escapeHtml(
          lower
        )}" data-ex-raw="${escapeHtml(part)}" data-ex-uid="${uid}" title="${escapeHtml(
          titleAttr
        )}">${innerHtml}</button>`;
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
    tokenizeSentence,
    renderInlineTokens,
    renderInteractiveExample,
    attachDelegatedHandlers,
  };
})();
