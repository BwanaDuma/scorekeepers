const CACHE_NAME = 'scorekeepers-v9';
const ASSETS = [
  './',
  './index.html',
  './five-crowns.html',
  './wizard.html',
  './hilo.html',
  './haus.html',
  './manifest.json',
  './icons/five-crowns.jpg',
  './icons/wizard.jpg',
  './icons/hilo.jpg',
  './icons/haus.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
