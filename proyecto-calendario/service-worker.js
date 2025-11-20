const cacheName = 'calendario-app-cache-v1';
const assets = [
  '/',
  '/index.html',
  '/css/style.css',
  '/css/modal.css',
  '/css/calendar.css',
  '/css/pastel-theme.css',
  '/css/animations.css',
  '/js/app.js',
  '/js/calendar.js',
  '/js/events.js',
  '/js/storage.js',
  '/js/google-auth.js',
  '/js/google-sync.js',
  '/js/map.js',
  '/js/weather.js',
  '/js/share.js',
  '/js/filters.js',
  '/js/pdf-export.js',
  '/js/gif-export.js',
  '/js/collaborators.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
