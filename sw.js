/* QUDSIWOOD SERVICE WORKER FOR OFFLINE CACHING & FAST LOAD */

const CACHE_NAME = "qudsiwood-cache-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./assets/css/main.css",
  "./assets/css/player.css",
  "./assets/css/admin.css",
  "./assets/js/i18n.js",
  "./assets/js/db.js",
  "./assets/js/ai_engine.js",
  "./assets/js/player.js",
  "./assets/js/admin.js",
  "./assets/js/app.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
