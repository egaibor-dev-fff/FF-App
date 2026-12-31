/* Release-specific app shell. Installing an update does not activate it
   while an existing client is open: the client must explicitly request it.
   Versioned chapter responses remain available to older open rounds. */
const VERSION = "v111";
const APP_VERSION = "111.0";
const SHELL_CACHE = `ff-study-coach-shell-${VERSION}`;
const DATA_CACHE = "ff-study-coach-data";
const FONT_CACHE = "ff-study-coach-fonts";
const SHELL_ASSETS = [
  "index.html",
  `styles.css?${VERSION.replace("v", "v=")}`,
  `app.js?${VERSION.replace("v", "v=")}`,
  "manifest.webmanifest",
  "data-manifest.json"
];
const SHELL_URLS = new Set(SHELL_ASSETS.map(path => new URL(path, self.location.href).href));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // Never announce an install that has not downloaded the complete shell.
    // Do not overwrite a prior release while a user is still studying.
    const files = await Promise.all(SHELL_ASSETS.map(async asset => {
      const url = new URL(asset, self.location.href);
      // Use a release-specific network URL for unversioned assets too;
      // cache the response under its normal request URL for offline use.
      const networkUrl = new URL(url);
      networkUrl.searchParams.set("ff_shell", VERSION);
      const response = await fetch(new Request(networkUrl, { cache: "no-store" }));
      if (!response.ok) throw new Error(`Could not install ${asset}`);
      if (asset === "index.html") {
        const html = await response.clone().text();
        if (!html.includes(`app.js?${VERSION.replace("v", "v=")}`)) throw new Error("Release files are not synchronized");
      }
      if (asset.startsWith("app.js")) {
        const script = await response.clone().text();
        if (!script.includes(`const APP_VERSION = "${APP_VERSION}";`)) throw new Error("Release script version mismatch");
      }
      return [url, response];
    }));
    await Promise.all(files.map(([url, response]) => cache.put(url, response)));
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "GET_VERSION") event.ports[0]?.postMessage({ version: APP_VERSION });
  if (event.data?.type === "SKIP_WAITING") event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  // Leave old chapter caches intact for existing clients, and never clear
  // unrelated origin caches or any local/session storage. Claiming a client
  // does not reload its document.
  event.waitUntil(self.clients.claim());
});

function isChapterData(url) {
  return /\/data-(?!manifest)[^/]+\.json$/.test(url.pathname);
}

async function cacheFirst(cacheName, request) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === "opaque") await cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(cacheFirst(FONT_CACHE, event.request));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(cacheFirst(SHELL_CACHE, new URL("index.html", self.location.href)));
    return;
  }
  if (SHELL_URLS.has(url.href)) {
    event.respondWith(cacheFirst(SHELL_CACHE, event.request));
    return;
  }
  if (isChapterData(url)) {
    event.respondWith(cacheFirst(DATA_CACHE, event.request));
  }
});
