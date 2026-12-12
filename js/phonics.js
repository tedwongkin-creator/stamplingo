(function () {
  const pState = {
    subView: 'list', // 'list' | 'lesson' | 'quiz' | 'result'
    activeId: null,
    quiz: null,
  };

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
    return document.getElementById('phonics-root');
  }

  function getLessons() {
    return (window.Storage && window.Storage.getPhonicsLessons()) || [];
  }

  function getLessonById(id) {
    return getLessons().find((l) => l.id === id) || null;
  }

  function openLesson(id) {
    const lesson = getLessonById(id);
    if (!lesson) return;
    pState.activeId = lesson.id;
    pState.subView = 'lesson';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz(id) {
    const lesson = getLessonById(id);
    if (!lesson || !lesson.quiz || !lesson.quiz.length) return;
    pState.activeId = lesson.id;
    pState.subView = 'quiz';
    pState.quiz = {
      lessonId: lesson.id,
      index: 0,
      answered: false,
      selectedIdx: null,
      correctCount: 0,
      xpEarned: 0,
    };
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      if (lesson.quiz[0]) window.AudioFX.speak(lesson.quiz[0].audio);
    }, 220);
  }

  function submitQuizOption(optIdx) {
    const qState = pState.quiz;
    const lesson = qState ? getLessonById(qState.lessonId) : null;
    if (!qState || !lesson || qState.answered) return;
    const q = lesson.quiz[qState.index];
    qState.answered = true;
    qState.selectedIdx = optIdx;
    const ok = optIdx === q.answer;
    if (ok) {
      qState.correctCount += 1;
      qState.xpEarned += 10;
      window.AudioFX.playCorrect(1);
    } else {
      window.AudioFX.playWrong();
    }
    renderQuiz();
  }

  function nextQuizQuestion() {
    const qState = pState.quiz;
    const lesson = qState ? getLessonById(qState.lessonId) : null;
    if (!qState || !lesson) return;
    if (qState.index < lesson.quiz.length - 1) {
      qState.index += 1;
      qState.answered = false;
      qState.selectedIdx = null;
      renderQuiz();
      setTimeout(() => {
        const nextQ = lesson.quiz[qState.index];
        if (nextQ) window.AudioFX.speak(nextQ.audio);
      }, 200);
    } else {
      const pct = Math.round((qState.correctCount / lesson.quiz.length) * 100);
      const bonus = pct >= 75 ? 15 : 5;
      qState.xpEarned += bonus;
      qState.pct = pct;
      window.Storage.recordPhonicsQuiz(lesson.id, pct, qState.xpEarned);
      window.AudioFX.playWin();
      pState.subView = 'result';
      render();
    }
  }

  function renderList() {
    const root = getRoot();
    if (!root) return;
    const t = window.I18n.t.bind(window.I18n);
    const course = window.Storage.getActiveCourse();
    const lessons = getLessons();
    const doneCount = window.Storage.getCompletedPhonicsCount();

    const cardsHtml = lessons
      .map((l, idx) => {
        const prog = window.Storage.getPhonicsProgress(l.id);
        return `
          <article class="grammar-unit-card phonics-card ${prog.completed ? 'is-completed' : ''}">
            <div class="grammar-unit-top">
              <div class="grammar-unit-icon-wrap">
                <span class="grammar-unit-icon">${l.icon}</span>
                <span class="phonics-symbol-chip">${escapeHtml(l.symbol)}</span>
                ${
                  prog.completed
                    ? `<span class="rp-stamp-badge">✓ ${escapeHtml(
                        t('rpStampedBadge', { score: prog.bestScore })
                      )}</span>`
                    : ''
                }
              </div>
              <span class="grammar-unit-num">A0 · #${idx + 1}</span>
            </div>

            <div class="grammar-unit-native">${escapeHtml(l.nativeTitle)}</div>
            <h3 class="grammar-unit-title">${escapeHtml(pickText(l.title))}</h3>
            <p class="grammar-unit-summary">${escapeHtml(pickText(l.summary))}</p>

            <div class="grammar-unit-actions">
              <button class="btn btn-ghost btn-sm" data-ph-open="${escapeHtml(l.id)}" type="button">
                🗣️ ${escapeHtml(t('phonicsOpenLesson'))}
              </button>
              <button class="btn btn-primary btn-sm" data-ph-quiz="${escapeHtml(l.id)}" type="button">
                🎧 ${escapeHtml(t('phonicsStartQuiz'))}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="vocab-header">
        <div>
          <h1 class="vocab-title">${course.flag} ${escapeHtml(t('phonicsTitle'))}</h1>
          <p class="vocab-subtitle">${escapeHtml(t('phonicsSubtitle'))}</p>
        </div>
        <span class="pool-badge">🗣️ ${escapeHtml(
          t('phonicsCompletedStat', { done: doneCount, total: lessons.length })
        )}</span>
      </div>

      <div class="grammar-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('[data-ph-open]').forEach((btn) => {
      btn.addEventListener('click', () => openLesson(btn.dataset.phOpen));
    });
    root.querySelectorAll('[data-ph-quiz]').forEach((btn) => {
      btn.addEventListener('click', () => startQuiz(btn.dataset.phQuiz));
    });
  }

  function renderLesson() {
    const root = getRoot();
    const lesson = getLessonById(pState.activeId);
    if (!root || !lesson) {
      pState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const tipsHtml = (lesson.tips || [])
      .map((tp) => `<li>${escapeHtml(pickText(tp))}</li>`)
      .join('');

    const examplesHtml = (lesson.examples || [])
      .map(
        (ex) => `
        <div class="phonics-example-tile">
          <div class="phonics-ex-main">
            <strong class="phonics-ex-word">${escapeHtml(ex.word)}</strong>
            <span class="word-pron-inline">${escapeHtml(ex.pron)}</span>
            <span class="phonics-ex-meaning">${escapeHtml(pickText(ex.meaning))}</span>
          </div>
          <div class="phonics-ex-btns">
            <button type="button" class="btn-mini-audio" data-phspeak="${escapeHtml(
              ex.word
            )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
            <button type="button" class="btn-mini-audio" data-phspeak-slow="${escapeHtml(
              ex.word
            )}" title="${escapeHtml(t('listenSlowBtn'))}">🐢</button>
          </div>
        </div>
      `
      )
      .join('');

    const pairsHtml = (lesson.pairs || [])
      .map(
        (pr) => `
        <div class="phonics-pair-card">
          <div class="phonics-pair-cols">
            <button type="button" class="phonics-pair-btn" data-phspeak="${escapeHtml(pr.a)}">
              <span class="phonics-pair-word">🔊 ${escapeHtml(pr.a)}</span>
              <span class="word-pron-inline">${escapeHtml(pr.aPron)}</span>
              <span class="phonics-pair-mean">${escapeHtml(pickText(pr.aMeaning))}</span>
            </button>
            <span class="phonics-vs">VS</span>
            <button type="button" class="phonics-pair-btn" data-phspeak="${escapeHtml(pr.b)}">
              <span class="phonics-pair-word">🔊 ${escapeHtml(pr.b)}</span>
              <span class="word-pron-inline">${escapeHtml(pr.bPron)}</span>
              <span class="phonics-pair-mean">${escapeHtml(pickText(pr.bMeaning))}</span>
            </button>
          </div>
          <div class="phonics-pair-note">💡 ${escapeHtml(pickText(pr.note))}</div>
        </div>
      `
      )
      .join('');

    root.innerHTML = `
      <div class="grammar-nav-bar">
        <button class="btn btn-ghost" id="btn-ph-back" type="button">← ${escapeHtml(
          t('phonicsBackList')
        )}</button>
        <button class="btn btn-primary" id="btn-ph-top-quiz" type="button">🎧 ${escapeHtml(
          t('phonicsStartQuiz')
        )}</button>
      </div>

      <div class="grammar-lesson-hero">
        <div class="grammar-lesson-badges">
          <span class="grammar-hero-icon">${lesson.icon}</span>
          <span class="grammar-hero-native">${escapeHtml(lesson.symbol)}</span>
          <span class="badge badge-level">${escapeHtml(window.I18n.getLevelShort('A0'))}</span>
        </div>
        <h1 class="grammar-lesson-title">${escapeHtml(pickText(lesson.title))}</h1>
        <p class="grammar-lesson-summary">${escapeHtml(pickText(lesson.summary))}</p>
      </div>

      <section class="panel grammar-lesson-section">
        <h2 class="panel-title">👄 ${escapeHtml(t('phonicsTipsTitle'))}</h2>
        <ul class="grammar-points">${tipsHtml}</ul>
      </section>

      <section class="panel grammar-lesson-section">
        <h2 class="panel-title">🔊 ${escapeHtml(t('phonicsExamplesTitle'))}</h2>
        <div class="phonics-examples-grid">${examplesHtml}</div>
      </section>

      <section class="panel grammar-lesson-section">
        <h2 class="panel-title">⚡ ${escapeHtml(t('phonicsPairsTitle'))}</h2>
        <div class="phonics-pairs-list">${pairsHtml}</div>
      </section>

      <div class="grammar-bottom-cta">
        <button class="btn btn-primary btn-lg" id="btn-ph-bottom-quiz" type="button">
          🎧 ${escapeHtml(t('phonicsReadyQuizBtn', { count: lesson.quiz.length }))}
        </button>
      </div>
    `;

    document.getElementById('btn-ph-back').addEventListener('click', () => {
      pState.subView = 'list';
      renderList();
    });
    document.getElementById('btn-ph-top-quiz').addEventListener('click', () => startQuiz(lesson.id));
    document.getElementById('btn-ph-bottom-quiz').addEventListener('click', () => startQuiz(lesson.id));

    root.querySelectorAll('[data-phspeak]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.phspeak));
    });
    root.querySelectorAll('[data-phspeak-slow]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.phspeakSlow, { slower: true }));
    });
  }

  function renderQuiz() {
    const root = getRoot();
    const qState = pState.quiz;
    const lesson = qState ? getLessonById(qState.lessonId) : null;
    if (!root || !lesson) {
      pState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const rate = window.Storage.getSpeechRate();
    const q = lesson.quiz[qState.index];
    const total = lesson.quiz.length;
    const pct = Math.round(((qState.index + (qState.answered ? 1 : 0)) / total) * 100);
    const isLast = qState.index === total - 1;
    const isCorrect = qState.answered && qState.selectedIdx === q.answer;

    const optsHtml = q.options
      .map((opt, idx) => {
        let cls = 'quiz-option';
        if (qState.answered) {
          if (idx === q.answer) cls += ' is-correct';
          else if (idx === qState.selectedIdx) cls += ' is-wrong';
          else cls += ' is-dimmed';
        }
        return `
          <button class="${cls}" data-ph-opt="${idx}" type="button" ${qState.answered ? 'disabled' : ''}>
            <span class="option-key">${idx + 1}</span>
            <span class="option-text">${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join('');

    const feedbackHtml = qState.answered
      ? `
        <div class="feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="feedback-top">
            <div class="feedback-msg">${isCorrect ? '🎉' : '💡'} ${escapeHtml(
              isCorrect
                ? t('quizCorrectMsg', { xp: 10 })
                : t('quizWrongMsg', { answer: q.options[q.answer] })
            )}</div>
            <button class="btn btn-primary" id="btn-ph-next" type="button">
              ${escapeHtml(isLast ? t('seeResults') : t('nextQuestion'))} →
            </button>
          </div>
          <div class="grammar-explain-text" style="margin-top:8px;">${escapeHtml(
            pickText(q.explain)
          )}</div>
        </div>
      `
      : '';

    root.innerHTML = `
      <div class="grammar-nav-bar">
        <button class="btn btn-ghost" id="btn-phq-lesson" type="button">← ${escapeHtml(
          t('grammarReviewLesson')
        )}</button>
        <button class="btn btn-ghost" id="btn-phq-list" type="button">${escapeHtml(
          t('phonicsBackList')
        )}</button>
      </div>

      <div class="game-hud">
        <div class="hud-row">
          <span class="hud-chip">${lesson.icon} ${escapeHtml(lesson.symbol)} · ${escapeHtml(
      t('progressLabel', { current: qState.index + 1, total })
    )}</span>
          <span class="hud-chip hud-chip-xp">⭐ ${qState.xpEarned} XP</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="game-arena">
        <div class="quiz-card">
          <p class="quiz-prompt">${escapeHtml(pickText(q.prompt))}</p>
          <div class="quiz-listen-hero">
            <button class="btn-listen-big" id="btn-ph-play" type="button">
              <span class="listen-wave">🔊</span>
              <span>${escapeHtml(t('quizListenBig'))} (${rate}x)</span>
            </button>
            <button class="btn-icon-pill btn-icon-subtle" id="btn-ph-play-slow" type="button">
              🐢 ${escapeHtml(t('listenSlowBtn'))}
            </button>
          </div>
          <div class="quiz-options-grid">${optsHtml}</div>
          ${feedbackHtml}
        </div>
      </div>
    `;

    document.getElementById('btn-phq-lesson').addEventListener('click', () => {
      pState.subView = 'lesson';
      renderLesson();
    });
    document.getElementById('btn-phq-list').addEventListener('click', () => {
      pState.subView = 'list';
      renderList();
    });
    document.getElementById('btn-ph-play').addEventListener('click', () => window.AudioFX.speak(q.audio));
    document.getElementById('btn-ph-play-slow').addEventListener('click', () =>
      window.AudioFX.speak(q.audio, { slower: true })
    );
    root.querySelectorAll('[data-ph-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitQuizOption(Number(btn.dataset.phOpt)));
    });
    const nextBtn = document.getElementById('btn-ph-next');
    if (nextBtn) nextBtn.addEventListener('click', nextQuizQuestion);
  }

  function renderResult() {
    const root = getRoot();
    const qState = pState.quiz;
    const lesson = qState ? getLessonById(qState.lessonId) : null;
    if (!root || !lesson) {
      pState.subView = 'list';
      renderList();
      return;
    }
    const t = window.I18n.t.bind(window.I18n);
    const passed = qState.pct >= 75;

    root.innerHTML = `
      <div class="game-arena">
        <div class="quiz-card modal-results">
          <div class="result-trophy">${passed ? '🛂' : '🎧'}</div>
          <h2 class="result-title">${escapeHtml(t('phonicsDoneTitle'))}</h2>
          <p class="vocab-subtitle" style="margin-bottom:18px;">${lesson.icon} ${escapeHtml(
      pickText(lesson.title)
    )}</p>
          <div class="result-metrics">
            <div class="result-metric">
              <div class="metric-val">${qState.pct}%</div>
              <div class="metric-label">${escapeHtml(t('resultAccuracy'))}</div>
            </div>
            <div class="result-metric">
              <div class="metric-val">+${qState.xpEarned}</div>
              <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
            </div>
          </div>
          <div class="result-actions">
            <button class="btn btn-primary" id="btn-phr-retry" type="button">↻ ${escapeHtml(
              t('grammarRetakeQuiz')
            )}</button>
            <button class="btn btn-ghost" id="btn-phr-list" type="button">${escapeHtml(
              t('phonicsBackList')
            )}</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-phr-retry').addEventListener('click', () => startQuiz(lesson.id));
    document.getElementById('btn-phr-list').addEventListener('click', () => {
      pState.subView = 'list';
      renderList();
    });
  }

  function render() {
    if (pState.subView === 'lesson') renderLesson();
    else if (pState.subView === 'quiz') renderQuiz();
    else if (pState.subView === 'result') renderResult();
    else renderList();
  }

  function handleKeydown(e) {
    if (pState.subView !== 'quiz' || !pState.quiz) return;
    const qState = pState.quiz;
    const lesson = getLessonById(qState.lessonId);
    if (!lesson) return;
    const q = lesson.quiz[qState.index];
    if (!qState.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < q.options.length) {
        e.preventDefault();
        submitQuizOption(idx);
      }
    } else if (qState.answered && e.key === 'Enter') {
      e.preventDefault();
      nextQuizQuestion();
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      window.AudioFX.speak(q.audio);
    }
  }

  window.PhonicsModule = {
    render,
    handleKeydown,
    resetToList() {
      pState.subView = 'list';
      pState.activeId = null;
      pState.quiz = null;
    },
  };
})();
