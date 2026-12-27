// GeniusArtMathEdu (G.A.M.E.) Lightweight PWA Service Worker
const CACHE_NAME = 'game-pwa-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './vendor/phaser.min.js',
  './src/types.js',
  './src/audio.js',
  './src/engine.js',
  './src/ui.js',
  './src/assets-bundle.js'
];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS).catch(function () {});
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return caches.match(event.request);
    })
  );
});
