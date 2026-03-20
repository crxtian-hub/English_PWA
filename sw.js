const CACHE_NAME = "english-pwa-v11";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data/restaurant_menu_exercises_final.json",
  "./data/updated_vocabulary_sets_safe.json",
  "./data/vocabulary_sets.json",
  "./data/vocabulary-drills.json",
  "./data/matteo_english_drills_24_chapters.json",
  "./data/grammar-lessons.json",
  "./manifest.json",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);
  const isSameOrigin = requestUrl.origin === self.location.origin;
  const isAudioFile = isSameOrigin && (requestUrl.pathname.endsWith(".mp3") || requestUrl.pathname.endsWith(".m4a"));
  const isAppShellFile =
    isSameOrigin &&
    (requestUrl.pathname.endsWith(".html") ||
      requestUrl.pathname.endsWith(".css") ||
      requestUrl.pathname.endsWith(".js") ||
      requestUrl.pathname.endsWith(".json"));

  if (isAudioFile) {
    event.respondWith(fetch(event.request));
    return;
  }

  if (event.request.mode === "navigate" || isAppShellFile) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && isSameOrigin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedExact = await caches.match(event.request);
          if (cachedExact) {
            return cachedExact;
          }
          return caches.match("./index.html");
        })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && isSameOrigin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        });
    }).catch(() => caches.match("./index.html"))
  );
});
