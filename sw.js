const CACHE_PREFIX = "ff-study-coach-";
const CACHE_NAME = `${CACHE_PREFIX}v32`;
const FONT_CACHE = "ff-study-coach-fonts";
const ASSETS = [
  "index.html",
  "styles.css?v=32",
  "question-bank-v30.js?v=32",
  "app.js?v=32",
  "manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        ASSETS.map(async (asset) => {
          const response = await fetch(new Request(asset, { cache: "reload" }));
          if (!response.ok) throw new Error(`Unable to cache ${asset}`);
          await cache.put(asset, response);
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const oldCaches = keys.filter(
        (key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME && key !== FONT_CACHE
      );
      await Promise.all(oldCaches.map((key) => caches.delete(key)));
      await self.clients.claim();

      if (oldCaches.length) {
        const windows = await self.clients.matchAll({ type: "window" });
        await Promise.all(
          windows.map((client) => client.navigate(client.url).catch(() => null))
        );
      }
    })()
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestUrl = new URL(event.request.url);

  // Google Fonts: cache-first so the typefaces also work offline after one visit.
  if (requestUrl.hostname === "fonts.googleapis.com" || requestUrl.hostname === "fonts.gstatic.com") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(FONT_CACHE);
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const response = await fetch(event.request);
          if (response.ok || response.type === "opaque") await cache.put(event.request, response.clone());
          return response;
        } catch {
          return Response.error();
        }
      })()
    );
    return;
  }

  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const networkResponse = await fetch(
          new Request(event.request, {
            cache: event.request.mode === "navigate" ? "no-store" : "no-cache"
          })
        );

        if (networkResponse.ok) {
          const cacheKey =
            event.request.mode === "navigate" ? "index.html" : event.request;
          await cache.put(cacheKey, networkResponse.clone());
        }

        return networkResponse;
      } catch {
        if (event.request.mode === "navigate") {
          return (await cache.match("index.html")) || Response.error();
        }

        return (await cache.match(event.request)) || Response.error();
      }
    })()
  );
});
