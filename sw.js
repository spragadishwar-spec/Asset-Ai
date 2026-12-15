const CACHE_NAME = "asset-ai-v1";
const ASSETS = [
  "/asset-ai/",
  "/asset-ai/index.html",
  "/asset-ai/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
