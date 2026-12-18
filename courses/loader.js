(function () {
  const loadedCourses = new Set();
  const inFlight = new Map();

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (typeof document === 'undefined' || !document.createElement) {
        resolve();
        return;
      }
      const existing = document.querySelector(`script[data-course-src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === '1') {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
          once: true,
        });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.dataset.courseSrc = src;
      s.onload = () => {
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  function isAlreadyLoaded(courseId) {
    if (loadedCourses.has(courseId)) return true;
    const pack = window.CoursePacks && window.CoursePacks[courseId];
    const rps = window.CourseRoleplays && window.CourseRoleplays[courseId];
    const ph = window.CoursePhonics && window.CoursePhonics[courseId];
    if (
      pack &&
      Array.isArray(pack.words) &&
      Array.isArray(pack.grammarUnits) &&
      Array.isArray(pack.readingPassages) &&
      pack.glossary &&
      Array.isArray(rps) &&
      Array.isArray(ph)
    ) {
      loadedCourses.add(courseId);
      return true;
    }
    return false;
  }

  function requestOfflineCache(courseId, files) {
    try {
      if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
      const urls = files.map((f) => (f.startsWith('./') ? f : `./${f}`));
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'CACHE_COURSE', courseId, urls });
      } else if (navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready
          .then((reg) => {
            if (reg && reg.active) reg.active.postMessage({ type: 'CACHE_COURSE', courseId, urls });
          })
          .catch(() => {});
      }
    } catch (e) {}
  }

  const CourseLoader = {
    isLoaded: isAlreadyLoaded,

    ensureLoaded(courseId) {
      const cfg = window.CourseRegistry && window.CourseRegistry.get(courseId);
      if (!cfg) return Promise.resolve(false);
      const cid = cfg.id;
      const files = (cfg.modules || ['vocab.js', 'grammar.js', 'reading.js', 'roleplay.js', 'glossary.js']).map(
        (m) => `courses/${cid}/${m}`
      );
      if (isAlreadyLoaded(cid)) {
        requestOfflineCache(cid, files);
        return Promise.resolve(true);
      }
      if (inFlight.has(cid)) return inFlight.get(cid);

      const promise = Promise.all(files.map((src) => loadScript(src)))
        .then(() => {
          loadedCourses.add(cid);
          inFlight.delete(cid);
          requestOfflineCache(cid, files);
          return true;
        })
        .catch((err) => {
          inFlight.delete(cid);
          console.error('[CourseLoader]', err);
          return false;
        });

      inFlight.set(cid, promise);
      return promise;
    },
  };

  window.CourseLoader = CourseLoader;
})();
