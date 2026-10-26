/* Firefighter Study Coach service worker.

   Two caches, two strategies:

   - the shell (index.html, styles.css, app.js, the web manifest) is served
     cache-first and refreshed in the background, so a repeat visit paints
     without waiting on the network. The old worker fetched every file from
     the network first and only fell back to the cache, which made every
     launch as slow as the connection.
   - chapter data lives at data/<chapter>.json?v=<hash>. The URL changes only
     when that chapter's content changes, so those responses are immutable and
     are kept in a cache of their own across deploys. Rewriting one chapter no
     longer re-downloads the other thirty-six. */

const VERSION = "v54";
const SHELL_CACHE = `ff-study-coach-shell-${VERSION}`;
const DATA_CACHE = "ff-study-coach-data";
const FONT_CACHE = "ff-study-coach-fonts";
const KEEP = new Set([SHELL_CACHE, DATA_CACHE, FONT_CACHE]);

const SHELL_ASSETS = [
  "index.html",
  `styles.css?${VERSION.replace("v", "v=")}`,
  `app.js?${VERSION.replace("v", "v=")}`,
  "manifest.webmanifest",
  "data/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await Promise.all(
        SHELL_ASSETS.map(async (asset) => {
          try {
            const response = await fetch(new Request(asset, { cache: "reload" }));
            if (response.ok) await cache.put(asset, response);
          } catch {
            // A shell file that cannot be precached is fetched on first use.
          }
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
      await Promise.all(keys.filter((key) => !KEEP.has(key)).map((key) => caches.delete(key)));
      await pruneChapterData();
      await self.clients.claim();
    })()
  );
});

// Drop chapter files whose version is no longer the current one.
async function pruneChapterData() {
  try {
    const response = await fetch("data/manifest.json", { cache: "reload" });
    if (!response.ok) return;
    const manifest = await response.json();
    const current = new Set(
      Object.entries(manifest).map(([chapter, entry]) =>
        new URL(`data/${chapter}.json?v=${entry.v}`, self.location.href).href)
    );
    const cache = await caches.open(DATA_CACHE);
    const stored = await cache.keys();
    await Promise.all(
      stored
        .filter((request) => !current.has(request.url))
        .map((request) => cache.delete(request))
    );
  } catch {
    // Offline on activate: the stale entries are harmless and go next time.
  }
}

function isChapterData(url) {
  return url.pathname.includes("/data/") && url.pathname.endsWith(".json")
    && !url.pathname.endsWith("manifest.json");
}

// Cache-first, with a background refresh so the next launch has the new copy.
async function staleWhileRevalidate(cacheName, request, cacheKey) {
  const cache = await caches.open(cacheName);
  const key = cacheKey || request;
  const cached = await cache.match(key);

  const update = fetch(new Request(request, { cache: "no-cache" }))
    .then(async (response) => {
      if (response.ok) await cache.put(key, response.clone());
      return response;
    })
    .catch(() => null);

  if (cached) {
    update.catch(() => null);
    return cached;
  }
  return (await update) || Response.error();
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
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

  if (url.origin !== self.location.origin) return;

  // Chapter data: the URL carries a content hash, so a hit is always correct.
  if (isChapterData(url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(DATA_CACHE);
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const response = await fetch(event.request);
          if (response.ok) await cache.put(event.request, response.clone());
          return response;
        } catch {
          return Response.error();
        }
      })()
    );
    return;
  }

  // The manifest decides which chapter versions to ask for, so it goes to the
  // network first and falls back to the cached copy when offline.
  if (url.pathname.endsWith("data/manifest.json")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        try {
          const response = await fetch(new Request(event.request, { cache: "no-cache" }));
          if (response.ok) await cache.put("data/manifest.json", response.clone());
          return response;
        } catch {
          return (await cache.match("data/manifest.json")) || Response.error();
        }
      })()
    );
    return;
  }

  if (event.request.mode === "navigate") {
    event.respondWith(staleWhileRevalidate(SHELL_CACHE, event.request, "index.html"));
    return;
  }

  event.respondWith(staleWhileRevalidate(SHELL_CACHE, event.request));
});
