const CACHE_NAME = 'stamplingo-v10';

const APP_SHELL_ASSETS = [
  './',
  './styles.css',
  './manifest.json',
  './js/config.js',
  './data/emergency.js',
  './courses/registry.js',
  './courses/loader.js',
  './courses/es/vocab.js',
  './courses/es/grammar.js',
  './courses/es/reading.js',
  './courses/es/roleplay.js',
  './courses/es/phonics.js',
  './courses/es/glossary.js',
  './courses/en/vocab.js',
  './courses/en/grammar.js',
  './courses/en/reading.js',
  './courses/en/roleplay.js',
  './courses/en/phonics.js',
  './courses/en/glossary.js',
  './courses/nl/vocab.js',
  './courses/nl/grammar.js',
  './courses/nl/reading.js',
  './courses/nl/roleplay.js',
  './courses/nl/phonics.js',
  './courses/nl/glossary.js',
  './courses/ja/vocab.js',
  './courses/ja/grammar.js',
  './courses/ja/reading.js',
  './courses/ja/roleplay.js',
  './courses/ja/phonics.js',
  './courses/ja/glossary.js',
  './courses/de/vocab.js',
  './courses/de/grammar.js',
  './courses/de/reading.js',
  './courses/de/roleplay.js',
  './courses/de/phonics.js',
  './courses/de/glossary.js',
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
      .then((cache) => cache.addAll(APP_SHELL_ASSETS))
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

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      caches.match('./').then((cached) => {
        const networkFetch = fetch('./')
          .then((res) => {
            if (res && res.status === 200 && !res.redirected) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put('./', copy));
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }
        return networkFetch.then((res) => res || caches.match('./'));
      })
    );
    return;
  }

  if (url.origin === self.location.origin) {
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
