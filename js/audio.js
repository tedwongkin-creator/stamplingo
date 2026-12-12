(function () {
  let audioCtx = null;
  let cachedVoices = [];
  let bestVoiceCache = {};
  let speechSeq = 0;
  let activeUtterance = null;

  const ROBOTIC_VOICE_RE =
    /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|espeak)\b/i;

  const NATURAL_NAMED_RE =
    /\b(mónica|monica|paulina|marisol|jorge|juan|luciana|jimena|elena|álvaro|alvaro|samantha|alex|daniel|karen|moira|tessa|serena|kate|oliver|ava|allison|aria|guy|jenny|sonia|ryan|xander|claire|ellen|fenna|maarten|colette|arnaud|dena|frank|lotte|ruben|kyoko|o-ren|otoya|hattori|nanami|keita|shiori|daichi|anna|petra|markus|viktor|katja|conrad|amala|florian|seraphina|helene|yannick|martin)\b/i;

  function isRoboticVoice(voice) {
    if (!voice || !voice.name) return false;
    return ROBOTIC_VOICE_RE.test(voice.name);
  }

  function getVoiceTier(voice) {
    if (!voice || !voice.name) return 'standard';
    if (isRoboticVoice(voice)) return 'robotic';
    const name = voice.name;
    if (/online\s*\(natural\)|neural|google\s+(español|us english|uk english|nederlands|deutsch|日本語)/i.test(name)) {
      return 'neural';
    }
    if (/premium|enhanced|siri|進階|增強|verbeterd|erweitert|拡張/i.test(name)) {
      return 'enhanced';
    }
    if (NATURAL_NAMED_RE.test(name)) {
      return 'natural';
    }
    return 'standard';
  }

  function scoreVoice(voice, preferredAccent, langPrefix) {
    if (!voice || !voice.lang) return -9999;
    const lang = voice.lang.toLowerCase().replace('_', '-');
    if (!lang.startsWith(langPrefix)) return -9999;

    const name = voice.name || '';
    const pref = (preferredAccent || '').toLowerCase();
    let score = 0;

    if (isRoboticVoice(voice)) score -= 1000;

    const tier = getVoiceTier(voice);
    if (tier === 'neural') score += 130;
    else if (tier === 'enhanced') score += 100;
    else if (tier === 'natural') score += 70;
    else if (tier === 'standard') score += 20;

    if (/compact/i.test(name)) score -= 15;

    if (lang === pref) score += 35;
    else if (pref === 'es-mx' && /^es-(mx|us|419|ar|co|cl|pe)/i.test(lang)) score += 28;
    else if (lang === langPrefix) score += 22;
    else score += 10;

    if (voice.localService === false && tier === 'neural') score += 10;
    return score;
  }

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      cachedVoices = voices;
      bestVoiceCache = {};
    }
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function pickVoice(preferredAccent) {
    const course = window.Storage ? window.Storage.getActiveCourse() : null;
    const accent = preferredAccent || (window.Storage ? window.Storage.getAccent() : 'es-ES');
    const langPrefix = (course && course.langPrefix) || accent.split('-')[0].toLowerCase();

    if (!cachedVoices.length) refreshVoices();
    if (!cachedVoices.length) return null;

    const cacheKey = `${langPrefix}:${accent}`;
    if (bestVoiceCache[cacheKey] !== undefined) {
      return bestVoiceCache[cacheKey];
    }

    let bestVoice = null;
    let bestScore = -Infinity;
    for (const v of cachedVoices) {
      if (!v.lang || !v.lang.toLowerCase().replace('_', '-').startsWith(langPrefix)) continue;
      const s = scoreVoice(v, accent, langPrefix);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = v;
      }
    }

    bestVoiceCache[cacheKey] = bestVoice;
    return bestVoice;
  }

  function getAudioContext() {
    if (window.Storage && window.Storage.isMuted()) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', gainPeak = 0.12, delay = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const AudioFX = {
    stopSpeech() {
      speechSeq += 1;
      activeUtterance = null;
      try {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      } catch (e) {}
    },

    speakInLang(text, uiLangCode, options = {}) {
      const langMap = {
        'zh-TW': 'zh-TW',
        en: 'en-US',
        es: 'es-ES',
        nl: 'nl-NL',
        ja: 'ja-JP',
        de: 'de-DE',
      };
      const accent = langMap[uiLangCode] || uiLangCode || 'en-US';
      const prefix = accent.split('-')[0].toLowerCase();
      if (!text || !('speechSynthesis' in window)) {
        if (typeof options.onEnd === 'function') options.onEnd();
        return false;
      }
      try {
        speechSeq += 1;
        const mySeq = speechSeq;
        window.speechSynthesis.cancel();

        const utter = new SpeechSynthesisUtterance(text);
        activeUtterance = utter;

        if (!cachedVoices.length) refreshVoices();
        let bestVoice = null;
        let bestScore = -Infinity;
        for (const v of cachedVoices) {
          if (!v.lang || !v.lang.toLowerCase().replace('_', '-').startsWith(prefix)) continue;
          const s = scoreVoice(v, accent, prefix);
          if (s > bestScore) {
            bestScore = s;
            bestVoice = v;
          }
        }
        if (bestVoice) {
          utter.voice = bestVoice;
          utter.lang = bestVoice.lang || accent;
        } else {
          utter.lang = accent;
        }
        const rate = typeof options.rate === 'number' ? options.rate : 1.0;
        utter.rate = Math.max(0.5, Math.min(1.2, rate));
        utter.pitch = 1.0;

        let settled = false;
        const finish = () => {
          if (settled || mySeq !== speechSeq) return;
          settled = true;
          if (activeUtterance === utter) activeUtterance = null;
          if (typeof options.onEnd === 'function') options.onEnd();
        };
        utter.onend = finish;
        utter.onerror = finish;
        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) {
        if (typeof options.onEnd === 'function') options.onEnd();
        return false;
      }
    },

    speak(text, options = {}) {
      if (!text) return false;
      if (!('speechSynthesis' in window)) return false;
      try {
        speechSeq += 1;
        const mySeq = speechSeq;
        window.speechSynthesis.cancel();

        const utter = new SpeechSynthesisUtterance(text);
        activeUtterance = utter;

        const accent = options.accent || (window.Storage ? window.Storage.getAccent() : 'es-ES');
        const baseRate = window.Storage ? window.Storage.getSpeechRate() : 0.8;
        let rate = typeof options.rate === 'number' ? options.rate : baseRate;
        if (options.slower || options.slow) {
          if (baseRate > 0.8) rate = 0.65;
          else if (baseRate > 0.65) rate = 0.55;
          else if (baseRate > 0.5) rate = 0.48;
          else rate = 0.42;
        }

        const voice = pickVoice(accent);
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || accent;
        } else {
          utter.lang = accent;
        }

        utter.rate = Math.max(0.4, Math.min(1.2, rate));
        utter.pitch = 1.0;

        let settled = false;
        const finish = () => {
          if (settled || mySeq !== speechSeq) return;
          settled = true;
          if (activeUtterance === utter) activeUtterance = null;
          if (typeof options.onEnd === 'function') options.onEnd();
        };
        utter.onend = finish;
        utter.onerror = finish;

        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) {
        return false;
      }
    },

    playCorrect(combo = 1) {
      const boost = Math.min(combo - 1, 5) * 35;
      playTone(523.25 + boost, 0.13, 'triangle', 0.12, 0);
      playTone(659.25 + boost, 0.18, 'triangle', 0.12, 0.08);
    },

    playWrong() {
      playTone(230, 0.16, 'sawtooth', 0.07, 0);
      playTone(185, 0.22, 'sawtooth', 0.07, 0.1);
    },

    playMatch() {
      playTone(587.33, 0.11, 'sine', 0.11, 0);
      playTone(880, 0.16, 'sine', 0.11, 0.07);
    },

    playFlip() {
      playTone(390, 0.07, 'sine', 0.06, 0);
    },

    playWin() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.22, 'triangle', 0.11, idx * 0.09);
      });
    },
  };

  window.AudioFX = AudioFX;
})();
