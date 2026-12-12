(function () {
  const rpState = {
    subView: 'list', // 'list' | 'chat' | 'summary'
    levelFilter: 'all',
    activeId: null,
    turnIdx: 0,
    showTrans: false,
    history: [], // [{ sender: 'npc'|'user'|'coach'|'react', text, trans?, tier?, feedback?, bestText? }]
    turnAnswered: false,
    scorePoints: 0,
    maxPoints: 0,
    xpEarned: 0,
    addedToSrs: false,
    shadowResult: null, // { target, heard, pct }
    isListening: false,
  };

  let activeRecognition = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pickText(obj) {
    return window.I18n ? window.I18n.pick(obj) : '';
  }

  function getRoot() {
    return document.getElementById('roleplay-root');
  }

  function getScenarios() {
    return (window.Storage && window.Storage.getRoleplays()) || [];
  }

  function getScenarioById(id) {
    return getScenarios().find((s) => s.id === id) || null;
  }

  function stopMic() {
    rpState.isListening = false;
    if (activeRecognition) {
      try {
        activeRecognition.abort();
      } catch (e) {}
      activeRecognition = null;
    }
  }

  function getSpeechRecCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function normalizeForMatch(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u30FC\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function computeWordSimilarity(expected, actual) {
    const expNorm = normalizeForMatch(expected);
    const actNorm = normalizeForMatch(actual);
    if (/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/.test(expNorm)) {
      const expChars = Array.from(expNorm.replace(/\s+/g, ''));
      const actSet = new Set(Array.from(actNorm.replace(/\s+/g, '')));
      if (!expChars.length) return 0;
      let hits = 0;
      for (const ch of expChars) {
        if (actSet.has(ch)) hits += 1;
      }
      return Math.round((hits / expChars.length) * 100);
    }
    const expWords = expNorm.split(' ').filter(Boolean);
    const actWords = new Set(actNorm.split(' ').filter(Boolean));
    if (!expWords.length) return 0;
    let hits = 0;
    for (const w of expWords) {
      if (actWords.has(w)) hits += 1;
    }
    return Math.round((hits / expWords.length) * 100);
  }

  function startShadowRecognition(targetText) {
    const Ctor = getSpeechRecCtor();
    const t = window.I18n.t.bind(window.I18n);
    if (!Ctor) {
      showToastMsg(t('rpMicUnsupported'));
      return;
    }
    stopMic();
    if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();

    const rec = new Ctor();
    activeRecognition = rec;
    rec.lang = window.Storage.getAccent() || 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rpState.isListening = true;
    rpState.shadowResult = null;
    renderChat();

    rec.onresult = (evt) => {
      const transcript =
        (evt.results && evt.results[0] && evt.results[0][0] && evt.results[0][0].transcript) || '';
      const pct = computeWordSimilarity(targetText, transcript);
      rpState.isListening = false;
      rpState.shadowResult = { target: targetText, heard: transcript, pct };
      if (pct >= 70) {
        window.Storage.addXp(5);
        rpState.xpEarned += 5;
        window.AudioFX.playCorrect(1);
      }
      renderChat();
    };

    rec.onerror = () => {
      rpState.isListening = false;
      renderChat();
    };

    rec.onend = () => {
      rpState.isListening = false;
      activeRecognition = null;
      renderChat();
    };

    try {
      rec.start();
    } catch (e) {
      rpState.isListening = false;
      renderChat();
    }
  }

  function showToastMsg(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function startScenario(scenarioId) {
    const sc = getScenarioById(scenarioId);
    if (!sc || !sc.turns || !sc.turns.length) return;
    stopMic();
    if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();

    const firstTurn = sc.turns[0];
    rpState.activeId = sc.id;
    rpState.subView = 'chat';
    rpState.turnIdx = 0;
    rpState.turnAnswered = false;
    rpState.scorePoints = 0;
    rpState.maxPoints = sc.turns.length * 100;
    rpState.xpEarned = 0;
    rpState.addedToSrs = false;
    rpState.shadowResult = null;
    rpState.history = [
      {
        sender: 'npc',
        text: firstTurn.npc,
        trans: firstTurn.npcTrans,
        uid: `rp_npc_0`,
      },
    ];

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => window.AudioFX.speak(firstTurn.npc), 220);
  }

  function submitChoice(optIdx) {
    const sc = getScenarioById(rpState.activeId);
    if (!sc || rpState.turnAnswered) return;
    const turn = sc.turns[rpState.turnIdx];
    const opt = turn && turn.options && turn.options[optIdx];
    if (!opt) return;

    rpState.turnAnswered = true;
    rpState.shadowResult = null;

    const bestOpt = turn.options.find((o) => o.tier === 'best') || opt;
    let pts = 35;
    let xp = 4;
    if (opt.tier === 'best') {
      pts = 100;
      xp = 15;
      window.AudioFX.playCorrect(2);
    } else if (opt.tier === 'ok') {
      pts = 75;
      xp = 10;
      window.AudioFX.playCorrect(1);
    } else {
      pts = 35;
      xp = 4;
      window.AudioFX.playWrong();
    }

    rpState.scorePoints += pts;
    rpState.xpEarned += xp;

    rpState.history.push({
      sender: 'user',
      text: opt.text,
      trans: opt.trans,
      tier: opt.tier,
      uid: `rp_usr_${rpState.turnIdx}`,
    });

    rpState.history.push({
      sender: 'coach',
      tier: opt.tier,
      feedback: opt.feedback,
      bestText: bestOpt.text,
      bestTrans: bestOpt.trans,
      xp,
    });

    if (opt.npcReact) {
      rpState.history.push({
        sender: 'npc',
        text: opt.npcReact,
        trans: null,
        uid: `rp_react_${rpState.turnIdx}`,
      });
    }

    renderChat();
    scrollChatToBottom();

    const speakTarget = opt.npcReact || bestOpt.text;
    setTimeout(() => window.AudioFX.speak(speakTarget), 200);
  }

  function nextTurn() {
    const sc = getScenarioById(rpState.activeId);
    if (!sc) return;
    stopMic();
    if (rpState.turnIdx < sc.turns.length - 1) {
      rpState.turnIdx += 1;
      rpState.turnAnswered = false;
      rpState.shadowResult = null;
      const turn = sc.turns[rpState.turnIdx];
      rpState.history.push({
        sender: 'npc',
        text: turn.npc,
        trans: turn.npcTrans,
        uid: `rp_npc_${rpState.turnIdx}`,
      });
      renderChat();
      scrollChatToBottom();
      setTimeout(() => window.AudioFX.speak(turn.npc), 220);
    } else {
      const pct = Math.round((rpState.scorePoints / Math.max(1, rpState.maxPoints)) * 100);
      const bonus = pct >= 80 ? 25 : 15;
      rpState.xpEarned += bonus;
      rpState.finalPct = pct;
      window.Storage.recordRoleplayCompletion(sc.id, pct, rpState.xpEarned);
      window.AudioFX.playWin();
      rpState.subView = 'summary';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function scrollChatToBottom() {
    const feed = document.getElementById('rp-chat-feed');
    if (feed) {
      setTimeout(() => {
        feed.scrollTop = feed.scrollHeight;
      }, 30);
    }
  }

  function renderList() {
    const root = getRoot();
    if (!root) return;
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const scenarios = getScenarios();
    const doneCount = window.Storage.getCompletedRoleplayCount();
    const validLevels = ['all', ...course.levels];
    if (!validLevels.includes(rpState.levelFilter)) rpState.levelFilter = 'all';

    const filtered =
      rpState.levelFilter === 'all'
        ? scenarios
        : scenarios.filter((s) => s.level === rpState.levelFilter);

    const levelBtnsHtml = validLevels
      .map((lv) => {
        const key = lv === 'all' ? 'levelAll' : `level${lv}`;
        return `<button class="level-pill ${
          rpState.levelFilter === lv ? 'is-active' : ''
        }" data-rplevel="${lv}" type="button">${escapeHtml(t(key))}</button>`;
      })
      .join('');

    const cardsHtml = filtered
      .map((sc) => {
        const prog = window.Storage.getRoleplayProgress(sc.id);
        return `
          <article class="grammar-unit-card rp-scenario-card ${prog.completed ? 'is-completed' : ''}">
            <div class="grammar-unit-top">
              <div class="grammar-unit-icon-wrap">
                <span class="grammar-unit-icon">${sc.icon}</span>
                <span class="badge badge-level">${escapeHtml(window.I18n.getLevelShort(sc.level))}</span>
                ${
                  prog.completed
                    ? `<span class="rp-stamp-badge">✓ ${escapeHtml(
                        t('rpStampedBadge', { score: prog.bestScore })
                      )}</span>`
                    : ''
                }
              </div>
              <span class="rp-npc-pill">${sc.npcAvatar} ${escapeHtml(sc.npcName)} · ${escapeHtml(
          pickText(sc.npcRole)
        )}</span>
            </div>

            <div class="grammar-unit-native">${escapeHtml(sc.nativeTitle)}</div>
            <h3 class="grammar-unit-title">${escapeHtml(pickText(sc.title))}</h3>
            <p class="grammar-unit-summary">${escapeHtml(pickText(sc.setting))}</p>

            <div class="grammar-unit-meta">
              <span>💬 ${escapeHtml(t('rpTurnsCount', { count: sc.turns.length }))}</span>
              <span>📌 ${escapeHtml(t('rpPhrasesCount', { count: (sc.keyPhrases || []).length }))}</span>
            </div>

            <div class="grammar-unit-actions">
              <button class="btn btn-primary btn-sm btn-block" data-start-rp="${escapeHtml(
                sc.id
              )}" type="button">🎭 ${escapeHtml(t('rpStartBtn'))} →</button>
            </div>
          </article>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="vocab-header">
        <div>
          <h1 class="vocab-title">${course.flag} ${escapeHtml(t('rpTitle'))}</h1>
          <p class="vocab-subtitle">${escapeHtml(t('rpSubtitle'))}</p>
        </div>
        <span class="pool-badge">🎭 ${escapeHtml(
          t('rpCompletedStat', { done: doneCount, total: scenarios.length })
        )}</span>
      </div>

      <div class="panel grammar-filter-bar">
        <div class="level-row">${levelBtnsHtml}</div>
      </div>

      <div class="grammar-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('[data-rplevel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rpState.levelFilter = btn.dataset.rplevel;
        renderList();
      });
    });

    root.querySelectorAll('[data-start-rp]').forEach((btn) => {
      btn.addEventListener('click', () => startScenario(btn.dataset.startRp));
    });
  }

  function renderChat() {
    const root = getRoot();
    const sc = getScenarioById(rpState.activeId);
    if (!root || !sc) {
      rpState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const turn = sc.turns[rpState.turnIdx];
    const total = sc.turns.length;
    const pct = Math.round(((rpState.turnIdx + (rpState.turnAnswered ? 1 : 0)) / total) * 100);
    const isLast = rpState.turnIdx === total - 1;
    const bestOpt = turn.options.find((o) => o.tier === 'best') || turn.options[0];
    const hasMic = Boolean(getSpeechRecCtor());

    const bubblesHtml = rpState.history
      .map((item) => {
        if (item.sender === 'npc') {
          const lineHtml = window.ExampleGlossary
            ? window.ExampleGlossary.renderInteractiveExample(item.text, null, {
                uid: item.uid,
                compact: true,
              })
            : `<div class="ex-sentence-line">${escapeHtml(item.text)}</div>`;
          return `
            <div class="rp-msg rp-msg-npc">
              <div class="rp-avatar" aria-hidden="true">${sc.npcAvatar}</div>
              <div class="rp-bubble rp-bubble-npc">
                <div class="rp-bubble-head">
                  <span class="rp-sender-name">${escapeHtml(sc.npcName)}</span>
                  <button type="button" class="btn-mini-audio" data-rpspeak="${escapeHtml(
                    item.text
                  )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                </div>
                <div class="rp-bubble-text">${lineHtml}</div>
                ${
                  rpState.showTrans && item.trans
                    ? `<div class="rp-bubble-trans">${escapeHtml(pickText(item.trans))}</div>`
                    : ''
                }
              </div>
            </div>
          `;
        }
        if (item.sender === 'user') {
          const tierBadge =
            item.tier === 'best'
              ? `⭐⭐⭐ ${t('rpTierBest')}`
              : item.tier === 'ok'
              ? `⭐⭐ ${t('rpTierOk')}`
              : `⚠️ ${t('rpTierTrap')}`;
          return `
            <div class="rp-msg rp-msg-user">
              <div class="rp-bubble rp-bubble-user is-tier-${item.tier}">
                <div class="rp-bubble-head">
                  <span class="rp-tier-tag">${escapeHtml(tierBadge)}</span>
                  <button type="button" class="btn-mini-audio" data-rpspeak="${escapeHtml(
                    item.text
                  )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                </div>
                <div class="rp-bubble-text">${escapeHtml(item.text)}</div>
                ${
                  rpState.showTrans && item.trans
                    ? `<div class="rp-bubble-trans">${escapeHtml(pickText(item.trans))}</div>`
                    : ''
                }
              </div>
            </div>
          `;
        }
        if (item.sender === 'coach') {
          const cls =
            item.tier === 'best' ? 'is-best' : item.tier === 'ok' ? 'is-ok' : 'is-trap';
          return `
            <div class="rp-coach-card ${cls}">
              <div class="rp-coach-head">
                <strong>💡 ${escapeHtml(t('rpCoachTitle'))}</strong>
                <span class="rp-coach-xp">+${item.xp} XP</span>
              </div>
              <p class="rp-coach-text">${escapeHtml(pickText(item.feedback))}</p>
              ${
                item.tier !== 'best'
                  ? `<div class="rp-best-suggest">
                      <span>✨ ${escapeHtml(t('rpNativeWay'))}:</span>
                      <strong>${escapeHtml(item.bestText)}</strong>
                      <button type="button" class="btn-mini-audio" data-rpspeak="${escapeHtml(
                        item.bestText
                      )}">🔊</button>
                    </div>`
                  : ''
              }
            </div>
          `;
        }
        return '';
      })
      .join('');

    let actionAreaHtml = '';
    if (!rpState.turnAnswered) {
      const optsHtml = turn.options
        .map(
          (opt, idx) => `
          <button type="button" class="rp-option-btn" data-rp-opt="${idx}">
            <span class="option-key">${idx + 1}</span>
            <span class="rp-option-body">
              <span class="rp-option-text">${escapeHtml(opt.text)}</span>
              ${
                rpState.showTrans
                  ? `<span class="rp-option-trans">${escapeHtml(pickText(opt.trans))}</span>`
                  : ''
              }
            </span>
          </button>
        `
        )
        .join('');

      actionAreaHtml = `
        <div class="rp-goal-bar">🎯 ${escapeHtml(t('rpGoalLabel'))}: ${escapeHtml(
        pickText(turn.goal)
      )}</div>
        <div class="rp-options-list">${optsHtml}</div>
      `;
    } else {
      const shadowHtml = hasMic
        ? `
          <div class="rp-shadow-box">
            <button type="button" class="btn btn-ghost btn-sm ${
              rpState.isListening ? 'is-listening' : ''
            }" id="btn-rp-mic">
              🎙️ ${escapeHtml(rpState.isListening ? t('rpMicListening') : t('rpMicShadowBtn'))}
            </button>
            <span class="rp-shadow-target">“${escapeHtml(bestOpt.text)}”</span>
            ${
              rpState.shadowResult
                ? `<div class="rp-shadow-score ${
                    rpState.shadowResult.pct >= 70 ? 'is-good' : 'is-try'
                  }">
                    ${rpState.shadowResult.pct >= 70 ? '🎉' : '💬'} ${escapeHtml(
                    t('rpMicScore', { pct: rpState.shadowResult.pct })
                  )} — “${escapeHtml(rpState.shadowResult.heard)}”
                  </div>`
                : ''
            }
          </div>
        `
        : '';

      actionAreaHtml = `
        ${shadowHtml}
        <div class="rp-next-row">
          <button type="button" class="btn btn-primary btn-lg" id="btn-rp-next">
            ${escapeHtml(isLast ? t('rpFinishBtn') : t('rpNextTurnBtn'))} →
          </button>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="grammar-nav-bar">
        <button class="btn btn-ghost" id="btn-rp-back" type="button">← ${escapeHtml(
          t('rpBackList')
        )}</button>
        <button class="btn btn-ghost btn-sm ${
          rpState.showTrans ? 'is-active-soft' : ''
        }" id="btn-rp-trans" type="button">
          🌐 ${escapeHtml(rpState.showTrans ? t('readingHideTrans') : t('readingShowTrans'))}
        </button>
      </div>

      <div class="game-hud">
        <div class="hud-row">
          <span class="hud-chip">${sc.icon} ${escapeHtml(sc.nativeTitle)} · ${escapeHtml(
      t('rpTurnProgress', { current: rpState.turnIdx + 1, total })
    )}</span>
          <span class="hud-chip hud-chip-xp">⭐ ${rpState.xpEarned} XP</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="panel rp-chat-shell">
        <div class="rp-chat-feed" id="rp-chat-feed">${bubblesHtml}</div>
        <div class="rp-action-dock">${actionAreaHtml}</div>
      </div>
    `;

    document.getElementById('btn-rp-back').addEventListener('click', () => {
      stopMic();
      if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
      rpState.subView = 'list';
      renderList();
    });

    document.getElementById('btn-rp-trans').addEventListener('click', () => {
      rpState.showTrans = !rpState.showTrans;
      renderChat();
    });

    root.querySelectorAll('[data-rpspeak]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.rpspeak));
    });

    root.querySelectorAll('[data-rp-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitChoice(Number(btn.dataset.rpOpt)));
    });

    const micBtn = document.getElementById('btn-rp-mic');
    if (micBtn) {
      micBtn.addEventListener('click', () => {
        if (rpState.isListening) stopMic();
        else startShadowRecognition(bestOpt.text);
      });
    }

    const nextBtn = document.getElementById('btn-rp-next');
    if (nextBtn) nextBtn.addEventListener('click', nextTurn);
  }

  function renderSummary() {
    const root = getRoot();
    const sc = getScenarioById(rpState.activeId);
    if (!root || !sc) {
      rpState.subView = 'list';
      renderList();
      return;
    }
    const t = window.I18n.t.bind(window.I18n);
    const pct = rpState.finalPct || 0;
    const trophy = pct >= 90 ? '🏆' : pct >= 70 ? '🌟' : '🎭';

    const phrasesHtml = (sc.keyPhrases || [])
      .map(
        (ph) => `
        <li class="rp-phrase-item">
          <div>
            <strong>${escapeHtml(ph.target)}</strong>
            ${ph.pron ? `<span class="word-pron-inline">${escapeHtml(ph.pron)}</span>` : ''}
            <div class="wrong-meaning">${escapeHtml(pickText(ph.meaning))}</div>
          </div>
          <button type="button" class="btn-mini-audio" data-rpspeak="${escapeHtml(
            ph.target
          )}">🔊</button>
        </li>
      `
      )
      .join('');

    root.innerHTML = `
      <div class="game-arena">
        <div class="quiz-card modal-results">
          <div class="result-trophy">${trophy}</div>
          <h2 class="result-title">${escapeHtml(t('rpDoneTitle'))}</h2>
          <p class="vocab-subtitle" style="margin-bottom:18px;">${sc.icon} ${escapeHtml(
      sc.nativeTitle
    )} — ${escapeHtml(pickText(sc.title))}</p>

          <div class="result-metrics">
            <div class="result-metric">
              <div class="metric-val">${pct}%</div>
              <div class="metric-label">${escapeHtml(t('rpNaturalnessScore'))}</div>
            </div>
            <div class="result-metric">
              <div class="metric-val">+${rpState.xpEarned}</div>
              <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
            </div>
            <div class="result-metric">
              <div class="metric-val">${sc.turns.length}</div>
              <div class="metric-label">${escapeHtml(t('rpTurnsDone'))}</div>
            </div>
          </div>

          <div class="result-wrong-box">
            <div class="rp-phrases-head">
              <h4>📌 ${escapeHtml(t('rpKeyPhrasesTitle'))}</h4>
              <button type="button" class="btn btn-amber btn-sm" id="btn-rp-save-srs" ${
                rpState.addedToSrs ? 'disabled' : ''
              }>
                🧠 ${escapeHtml(
                  rpState.addedToSrs ? t('rpSavedToSrsBtn') : t('rpSaveToSrsBtn')
                )}
              </button>
            </div>
            <ul class="result-wrong-list">${phrasesHtml}</ul>
          </div>

          <div class="result-actions">
            <button type="button" class="btn btn-primary" id="btn-rp-replay">↻ ${escapeHtml(
              t('rpReplayBtn')
            )}</button>
            <button type="button" class="btn btn-ghost" id="btn-rp-list">${escapeHtml(
              t('rpBackList')
            )}</button>
          </div>
          ${(() => {
            const cfg = window.StampLingoConfig;
            if (!cfg || !cfg.canShowCoffee()) return '';
            return `<div class="result-coffee-row"><a class="coffee-inline-link" href="${escapeHtml(
              cfg.buyMeACoffeeUrl
            )}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('coffeeShortLabel'))}</a></div>`;
          })()}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-rpspeak]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.rpspeak));
    });

    const saveSrsBtn = document.getElementById('btn-rp-save-srs');
    if (saveSrsBtn) {
      saveSrsBtn.addEventListener('click', () => {
        const added = window.Storage.addRoleplayPhrasesToSrs(sc.keyPhrases || [], sc.level);
        rpState.addedToSrs = true;
        showToastMsg(t('rpSavedToSrsToast', { count: added }));
        renderSummary();
      });
    }

    document.getElementById('btn-rp-replay').addEventListener('click', () => startScenario(sc.id));
    document.getElementById('btn-rp-list').addEventListener('click', () => {
      rpState.subView = 'list';
      renderList();
    });
  }

  function render() {
    if (rpState.subView === 'chat') renderChat();
    else if (rpState.subView === 'summary') renderSummary();
    else renderList();
  }

  function handleKeydown(e) {
    if (rpState.subView !== 'chat') return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!rpState.turnAnswered && ['1', '2', '3'].includes(e.key)) {
      e.preventDefault();
      submitChoice(Number(e.key) - 1);
    } else if (rpState.turnAnswered && e.key === 'Enter') {
      e.preventDefault();
      nextTurn();
    }
  }

  window.RoleplayModule = {
    render,
    startScenario,
    handleKeydown,
    stopAudio() {
      stopMic();
      if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
    },
    resetToList() {
      stopMic();
      rpState.subView = 'list';
      rpState.levelFilter = 'all';
      rpState.activeId = null;
      rpState.history = [];
    },
  };
})();
