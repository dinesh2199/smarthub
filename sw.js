// SmartHub Progressive Web App Service Worker v14 (Updated 2026-12-01)
const CACHE_NAME = 'smarthub-v14';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './tools.html',
  './contact.html',
  './about.html',
  './privacy-policy.html',
  './terms.html',
  './disclaimer.html',
  './photo-editor.html',
  './tractor-calculator.html',
  './bigha-calculator.html',
  './crop-profit-calculator.html',
  './fertilizer-calculator.html',
  './irrigation-calculator.html',
  './invoice-generator.html',
  './gst-calculator.html',
  './emi-calculator.html',
  './assets/css/style.css',
  './assets/css/tools.css',
  './assets/js/main.js',
  './assets/js/tools-data.js',
  './assets/images/favicon.svg',
  './assets/images/logo.svg',
  './assets/images/icon-192.png',
  './assets/images/icon-512.png',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Network-first for HTML pages so installed app always gets latest tools immediately
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for static assets
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => {});

      return cachedResponse || fetchPromise;
    })
  );
});
