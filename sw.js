const CACHE_NAME = 'stamplingo-v15';

// Lightweight Core App Shell (~700 KB) so first-time PWA install succeeds in <1s even on roaming mobile data.
// Course packs (~1.3-1.5 MB each) are cached automatically on demand whenever the user selects a destination!
const CORE_SHELL_ASSETS = [
  './',
  './styles.css',
  './manifest.json',
  './js/config.js',
  './js/analytics.js',
  './data/emergency.js',
  './courses/registry.js',
  './courses/loader.js',
  './js/storage.js',
  './js/i18n.js',
  './js/audio.js',
  './js/glossary.js',
  './js/games.js',
  './js/phonics.js',
  './js/grammar.js',
  './js/reading.js',
  './js/roleplay.js',
  './js/passport.js',
  './js/emergency.js',
  './js/commute.js',
  './js/app.js',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

// On-demand per-course offline caching & instant update trigger
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data) return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type !== 'CACHE_COURSE' || !Array.isArray(data.urls)) return;
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          data.urls.map((u) =>
            cache.match(u).then((hit) => {
              if (hit) return;
              return fetch(u)
                .then((res) => {
                  if (res && res.status === 200 && !res.redirected) {
                    return cache.put(u, res.clone());
                  }
                })
                .catch(() => {});
            })
          )
        )
      )
      .catch(() => {})
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      fetch('./', { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200 && !res.redirected) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./', copy));
          }
          return res;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }

  if (url.origin === self.location.origin) {
    const isCoreShell =
      url.pathname.endsWith('/styles.css') ||
      url.pathname.includes('/js/') ||
      url.pathname.endsWith('/registry.js') ||
      url.pathname.endsWith('/loader.js') ||
      url.pathname.endsWith('/manifest.json');

    if (isCoreShell) {
      // Network-first for core shell so UI/CSS fixes arrive on the very next open, with full offline fallback
      event.respondWith(
        fetch(req, { cache: 'no-cache' })
          .then((res) => {
            if (res && res.status === 200 && !res.redirected) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() =>
            caches.match(req).then((cached) => cached || new Response('', { status: 504, statusText: 'Offline' }))
          )
      );
      return;
    }

    // Course data packs & icons: stale-while-revalidate so loaded destinations open instantly & work offline
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.status === 200 && !res.redirected) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }
        return networkFetch.then(
          (res) => res || new Response('', { status: 504, statusText: 'Offline' })
        );
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => new Response('', { status: 504, statusText: 'Offline' }));
    })
  );
});
