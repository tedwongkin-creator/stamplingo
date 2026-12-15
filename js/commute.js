(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const cState = {
    open: false,
    playing: false,
    runSeq: 0,
    timerId: null,
    sleepTimeoutId: null,
    sleepMinutes: 0, // 0 = off, 5, 10, 15
    source: 'all', // 'all' | 'filter' | 'due' | 'mistakes'
    customFilterPool: null,
    queue: [],
    index: 0,
    phase: 'idle', // 'idle' | 'target' | 'wait' | 'meaning' | 'example'
    repeatCount: 1, // 1 | 2
    pauseMs: 1400, // 900 | 1400 | 2400
    speakMeaning: true,
    speakExample: true,
    shuffled: false,
  };

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function getPoolBySource(src) {
    if (!window.Storage) return [];
    if (src === 'filter' && Array.isArray(cState.customFilterPool) && cState.customFilterPool.length) {
      return cState.customFilterPool.slice();
    }
    if (src === 'due') {
      const due = window.Storage.getDueSrsWords();
      return due.length ? due : [];
    }
    if (src === 'mistakes') {
      return window.Storage.getMistakeWords();
    }
    return window.Storage.getAllWords();
  }

  function rebuildQueue(resetIndex = true) {
    const pool = getPoolBySource(cState.source);
    cState.queue = cState.shuffled ? shuffleArr(pool) : pool;
    if (resetIndex) cState.index = 0;
    else if (cState.index >= cState.queue.length) cState.index = 0;
  }

  function clearTimers() {
    if (cState.timerId) {
      clearTimeout(cState.timerId);
      cState.timerId = null;
    }
  }

  function clearSleepTimer() {
    if (cState.sleepTimeoutId) {
      clearTimeout(cState.sleepTimeoutId);
      cState.sleepTimeoutId = null;
    }
  }

  function scheduleSleepTimer() {
    clearSleepTimer();
    if (cState.sleepMinutes > 0 && cState.playing) {
      cState.sleepTimeoutId = setTimeout(() => {
        pause();
        showToast(window.I18n.t('commuteTimerEnded'));
      }, cState.sleepMinutes * 60 * 1000);
    }
  }

  function updateMediaSession(word) {
    try {
      if (!('mediaSession' in navigator) || !word) return;
      const course = window.Storage.getActiveCourse();
      navigator.mediaSession.metadata = new MediaMetadata({
        title: word.target,
        artist: `${course.flag} ${window.I18n.getWordMeaning(word)}`,
        album: `StampLingo · ${window.I18n.pick(course.targetName)}`,
      });
      navigator.mediaSession.playbackState = cState.playing ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => play());
      navigator.mediaSession.setActionHandler('pause', () => pause());
      navigator.mediaSession.setActionHandler('previoustrack', () => stepTrack(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => stepTrack(1));
    } catch (e) {}
  }

  function pause() {
    cState.playing = false;
    cState.runSeq += 1;
    cState.phase = 'idle';
    clearTimers();
    clearSleepTimer();
    if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
    try {
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
    } catch (e) {}
    if (cState.open) render();
  }

  function play() {
    if (!cState.queue.length) rebuildQueue(true);
    if (!cState.queue.length) {
      showToast(window.I18n.t('commuteEmptyPool'));
      return;
    }
    cState.playing = true;
    cState.runSeq += 1;
    if (window.Analytics) {
      window.Analytics.track('commute_start', { course: window.Storage.getActiveCourseId(), source: cState.source });
    }
    scheduleSleepTimer();
    runTrack(cState.runSeq);
  }

  function stepTrack(delta) {
    if (!cState.queue.length) return;
    cState.index = (cState.index + delta + cState.queue.length) % cState.queue.length;
    if (cState.playing) {
      cState.runSeq += 1;
      clearTimers();
      if (window.AudioFX) window.AudioFX.stopSpeech();
      runTrack(cState.runSeq);
    } else {
      render();
    }
  }

  function wait(ms, seq, next) {
    clearTimers();
    cState.timerId = setTimeout(() => {
      if (seq !== cState.runSeq || !cState.playing) return;
      next();
    }, ms);
  }

  function runTrack(seq) {
    if (seq !== cState.runSeq || !cState.playing || !cState.queue.length) return;
    const word = cState.queue[cState.index];
    if (!word) return;
    updateMediaSession(word);

    const steps = [];
    for (let r = 0; r < cState.repeatCount; r++) {
      steps.push({ kind: 'target', text: word.target });
      steps.push({ kind: 'wait', ms: cState.pauseMs });
    }
    if (cState.speakMeaning) {
      const meaningText = window.I18n.getWordMeaning(word);
      if (meaningText) {
        steps.push({ kind: 'meaning', text: meaningText, lang: window.I18n.getLang() });
        steps.push({ kind: 'wait', ms: 900 });
      }
    }
    if (cState.speakExample && word.exampleTarget) {
      steps.push({ kind: 'example', text: word.exampleTarget });
      steps.push({ kind: 'wait', ms: cState.pauseMs });
    }

    let stepIdx = 0;
    const execNextStep = () => {
      if (seq !== cState.runSeq || !cState.playing) return;
      if (stepIdx >= steps.length) {
        cState.index = (cState.index + 1) % cState.queue.length;
        runTrack(seq);
        return;
      }
      const st = steps[stepIdx++];
      cState.phase = st.kind;
      if (cState.open) render();

      if (st.kind === 'wait') {
        wait(st.ms, seq, execNextStep);
      } else if (st.kind === 'meaning') {
        const ok = window.AudioFX.speakInLang(st.text, st.lang, {
          rate: 0.96,
          onEnd: () => wait(300, seq, execNextStep),
        });
        if (!ok) wait(900, seq, execNextStep);
      } else {
        const ok = window.AudioFX.speak(st.text, {
          onEnd: () => wait(260, seq, execNextStep),
        });
        if (!ok) wait(1200, seq, execNextStep);
      }
    };

    execNextStep();
  }

  function open(options = {}) {
    cState.customFilterPool = Array.isArray(options.filterPool) && options.filterPool.length ? options.filterPool : null;
    if (options.source) cState.source = options.source;
    else if (cState.customFilterPool) cState.source = 'filter';
    else cState.source = 'all';
    cState.open = true;
    rebuildQueue(true);
    render();
    const modal = document.getElementById('commute-modal');
    if (modal) modal.classList.add('is-open');
  }

  function close() {
    pause();
    cState.open = false;
    const modal = document.getElementById('commute-modal');
    if (modal) modal.classList.remove('is-open');
  }

  function render() {
    const body = document.getElementById('commute-modal-body');
    const titleEl = document.getElementById('modal-commute-title');
    if (!body) return;
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    if (titleEl) titleEl.textContent = t('commuteModalTitle');

    const allCnt = window.Storage.getAllWords().length;
    const dueCnt = window.Storage.getDueSrsWords().length;
    const misCnt = window.Storage.getMistakeWords().length;
    const filtCnt = cState.customFilterPool ? cState.customFilterPool.length : 0;

    const sources = [
      { id: 'all', label: t('commuteSrcAll', { count: allCnt }) },
      ...(filtCnt > 0 ? [{ id: 'filter', label: t('commuteSrcFilter', { count: filtCnt }) }] : []),
      { id: 'due', label: t('commuteSrcDue', { count: dueCnt }) },
      { id: 'mistakes', label: t('commuteSrcMistakes', { count: misCnt }) },
    ];

    const srcBtns = sources
      .map(
        (s) => `
        <button type="button" class="level-pill ${cState.source === s.id ? 'is-active' : ''}" data-cm-src="${
          s.id
        }">${escapeHtml(s.label)}</button>
      `
      )
      .join('');

    const cur = cState.queue[cState.index] || null;
    const phaseMap = {
      target: t('commutePhaseTarget'),
      meaning: t('commutePhaseMeaning'),
      example: t('commutePhaseExample'),
      wait: t('commutePhaseWait'),
      idle: `${course.flag} ${window.I18n.pick(course.targetName)}`,
    };

    const pct = cState.queue.length
      ? Math.round(((cState.index + 1) / cState.queue.length) * 100)
      : 0;

    const stageHtml = cur
      ? `
        <div class="cm-now-card ${cState.playing ? 'is-playing' : ''}">
          <div class="cm-now-top">
            <span class="cm-phase-pill">${escapeHtml(phaseMap[cState.phase] || phaseMap.idle)}</span>
            <span class="badge badge-level">${escapeHtml(window.I18n.getLevelShort(cur.level))}</span>
          </div>
          <div class="cm-now-target">${window.I18n.formatTargetHtml(cur.target)}</div>
          ${cur.pron ? `<div class="word-pron-pill">${escapeHtml(cur.pron)}</div>` : ''}
          <div class="cm-now-meaning">${escapeHtml(window.I18n.getWordMeaning(cur))}</div>
          ${
            cur.exampleTarget
              ? `<div class="cm-now-ex">
                   <div class="cm-now-ex-t">${escapeHtml(cur.exampleTarget)}</div>
                   <div class="cm-now-ex-m">${escapeHtml(window.I18n.getWordExampleTranslation(cur))}</div>
                 </div>`
              : ''
          }
          <div class="cm-progress-meta">
            <span>${escapeHtml(
              t('commuteNowSpeaking', { current: cState.index + 1, total: cState.queue.length })
            )}</span>
            <span>${pct}%</span>
          </div>
          <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
        </div>
      `
      : `<div class="empty-state">${escapeHtml(t('commuteEmptyPool'))}</div>`;

    const timers = [0, 5, 10, 15];
    const timerBtns = timers
      .map(
        (m) => `
        <button type="button" class="dir-pill ${cState.sleepMinutes === m ? 'is-active' : ''}" data-cm-timer="${m}">
          ${m === 0 ? escapeHtml(t('commuteTimerOff')) : `${m}m`}
        </button>
      `
      )
      .join('');

    const gaps = [
      { ms: 900, lbl: '1s' },
      { ms: 1400, lbl: '1.5s' },
      { ms: 2400, lbl: '2.5s' },
    ];
    const gapBtns = gaps
      .map(
        (g) => `
        <button type="button" class="dir-pill ${cState.pauseMs === g.ms ? 'is-active' : ''}" data-cm-gap="${g.ms}">${g.lbl}</button>
      `
      )
      .join('');

    body.innerHTML = `
      <div class="cm-source-block">
        <div class="cm-lbl">${escapeHtml(t('commuteSourceLabel'))}</div>
        <div class="level-row">${srcBtns}</div>
      </div>

      ${stageHtml}

      <div class="cm-transport-row">
        <button type="button" class="btn btn-ghost cm-nav-btn" id="btn-cm-prev" ${
          !cur ? 'disabled' : ''
        }>⏮</button>
        <button type="button" class="btn ${cState.playing ? 'btn-amber' : 'btn-primary'} btn-lg cm-play-btn" id="btn-cm-toggle" ${
          !cur ? 'disabled' : ''
        }>${escapeHtml(cState.playing ? t('commutePauseBtn') : t('commutePlayBtn'))}</button>
        <button type="button" class="btn btn-ghost cm-nav-btn" id="btn-cm-next" ${
          !cur ? 'disabled' : ''
        }>⏭</button>
      </div>

      <div class="cm-controls-grid">
        <div class="cm-ctrl-item">
          <span>💬 ${escapeHtml(t('commuteSpeakMeaning'))}</span>
          <button type="button" class="btn btn-xs ${
            cState.speakMeaning ? 'btn-primary' : 'btn-ghost'
          }" id="btn-cm-meaning">${escapeHtml(cState.speakMeaning ? t('toggleOn') : t('toggleOff'))}</button>
        </div>
        <div class="cm-ctrl-item">
          <span>📖 ${escapeHtml(t('commuteSpeakExample'))}</span>
          <button type="button" class="btn btn-xs ${
            cState.speakExample ? 'btn-primary' : 'btn-ghost'
          }" id="btn-cm-example">${escapeHtml(cState.speakExample ? t('toggleOn') : t('toggleOff'))}</button>
        </div>
        <div class="cm-ctrl-item">
          <span>🔀 ${escapeHtml(t('commuteShuffleLabel'))}</span>
          <button type="button" class="btn btn-xs ${
            cState.shuffled ? 'btn-primary' : 'btn-ghost'
          }" id="btn-cm-shuffle">${escapeHtml(cState.shuffled ? t('toggleOn') : t('toggleOff'))}</button>
        </div>
        <div class="cm-ctrl-item">
          <span>🔁 ${escapeHtml(t('commuteRepeatLabel'))}</span>
          <button type="button" class="btn btn-xs btn-ghost" id="btn-cm-repeat">${cState.repeatCount}x</button>
        </div>
        <div class="cm-ctrl-item cm-ctrl-wide">
          <span>🤫 ${escapeHtml(t('commutePauseGap'))}</span>
          <div class="quiz-dir-pills">${gapBtns}</div>
        </div>
        <div class="cm-ctrl-item cm-ctrl-wide">
          <span>⏰ ${escapeHtml(t('commuteTimerLabel'))}</span>
          <div class="quiz-dir-pills">${timerBtns}</div>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-cm-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasPlaying = cState.playing;
        pause();
        cState.source = btn.dataset.cmSrc;
        rebuildQueue(true);
        if (wasPlaying && cState.queue.length) play();
        else render();
      });
    });

    const toggleBtn = document.getElementById('btn-cm-toggle');
    if (toggleBtn) toggleBtn.addEventListener('click', () => (cState.playing ? pause() : play()));

    const prevBtn = document.getElementById('btn-cm-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => stepTrack(-1));

    const nextBtn = document.getElementById('btn-cm-next');
    if (nextBtn) nextBtn.addEventListener('click', () => stepTrack(1));

    document.getElementById('btn-cm-meaning').addEventListener('click', () => {
      cState.speakMeaning = !cState.speakMeaning;
      render();
    });
    document.getElementById('btn-cm-example').addEventListener('click', () => {
      cState.speakExample = !cState.speakExample;
      render();
    });
    document.getElementById('btn-cm-shuffle').addEventListener('click', () => {
      const wasPlaying = cState.playing;
      pause();
      cState.shuffled = !cState.shuffled;
      rebuildQueue(true);
      if (wasPlaying && cState.queue.length) play();
      else render();
    });
    document.getElementById('btn-cm-repeat').addEventListener('click', () => {
      cState.repeatCount = cState.repeatCount === 1 ? 2 : 1;
      render();
    });
    body.querySelectorAll('[data-cm-gap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.pauseMs = Number(btn.dataset.cmGap) || 1400;
        render();
      });
    });
    body.querySelectorAll('[data-cm-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.sleepMinutes = Number(btn.dataset.cmTimer) || 0;
        scheduleSleepTimer();
        render();
      });
    });
  }

  window.CommutePlayer = {
    open,
    close,
    pause,
    isOpen() {
      return cState.open;
    },
    rerenderIfOpen() {
      if (cState.open) render();
    },
  };
})();
