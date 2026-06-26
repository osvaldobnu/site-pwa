const CACHE_NAME = "explorer-v1";

self.addEventListener("install", event => {
  event.waitUntil( // Não finalize a instalação até acabar isso debaixo
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll([
        "/",
        "index.html",
        "style.css",
        "script.js"
      ]);
    })
  );
});

// intercepta requisições
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});