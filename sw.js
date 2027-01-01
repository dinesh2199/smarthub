// SmartHub Progressive Web App Service Worker v44 (Updated 2027-01-01)
const CACHE_NAME = 'smarthub-v44';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './tools.html',
  './tools-index.json',
  './ai-vision-document-helper.html',
  './ai-business-creator-kit.html',
  './contact.html',
  './about.html',
  './privacy-policy.html',
  './cookie-policy.html',
  './terms.html',
  './disclaimer.html',
  './404.html',
  './photo-editor.html',
  './word-to-pdf.html',
  './pdf-to-excel.html',
  './excel-to-pdf.html',
  './protect-pdf.html',
  './unlock-pdf.html',
  './image-converter.html',
  './image-enhancer.html',
  './farm-expense-profit-calculator.html',
  './kisan-loan-kcc-interest-calculator.html',
  './tractor-calculator.html',
  './tractor-hisab-khata.html',
  './labour-attendance-calculator.html',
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
  './assets/js/tools-core.js',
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

  // Never intercept or cache cross-origin requests (AdSense, DoubleClick, GTM, Fonts, APIs)
  let reqUrl;
  try {
    reqUrl = new URL(event.request.url);
  } catch (e) {
    return;
  }
  if (reqUrl.origin !== self.location.origin) return;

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

  // Stale-while-revalidate for same-origin static assets
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
