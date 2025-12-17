
const CACHE_NAME = 'triumvirat-os-core-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json'
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activation et nettoyage des anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Stratégie de requête : Network First, falling back to Cache
// On privilégie le réseau pour les données dynamiques (API), mais on garde l'app shell en cache
self.addEventListener('fetch', (event) => {
  // On ignore les requêtes non-GET et les appels API externes pour le cache strict
  if (event.request.method !== 'GET' || event.request.url.includes('google') || event.request.url.includes('pollinations')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .catch(() => {
        return caches.match(event.request);
      })
  );
});
