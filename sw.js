/* Versioned app shell. Ordinary releases wait for explicit approval.
   Version 112 is a one-time recovery for the broken v111 Safari navigation:
   it activates only after a complete, verified install, without reloading
   existing documents or touching their localStorage/IndexedDB progress. */
const VERSION = "v113";
const APP_VERSION = "113.0";
const SHELL_CACHE = `ff-study-coach-shell-${VERSION}`;
const DATA_CACHE = "ff-study-coach-data";
const FONT_CACHE = "ff-study-coach-fonts";
const APP_ROOT = new URL("./", self.location.href);
const LEGACY_INDEX = new URL("index.html", self.location.href);
const SHELL_ASSETS = [
  "./",
  `styles.css?${VERSION.replace("v", "v=")}`,
  `app.js?${VERSION.replace("v", "v=")}`,
  "manifest.webmanifest",
  "data-manifest.json"
];
const SHELL_URLS = new Set(SHELL_ASSETS.map(path => new URL(path, self.location.href).href));

// Browser navigation requests use redirect:"manual". Never give them a
// response carrying a followed redirect or a different URL's fetch metadata.
// Clone the actual HTML bytes into a fresh response (not just response.clone()).
// Strip transport headers because the fetched bytes are already decoded.
async function navigationDocument(response) {
  const headers = new Headers(response.headers);
  for (const name of ["content-encoding", "content-length", "transfer-encoding", "location"])
    headers.delete(name);
  return new Response(await response.arrayBuffer(), {
    status: response.status, statusText: response.statusText, headers
  });
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const files = await Promise.all(SHELL_ASSETS.map(async asset => {
      const url = new URL(asset, self.location.href);
      const networkUrl = new URL(url);
      networkUrl.searchParams.set("ff_shell", VERSION);
      // Fetch the canonical directory URL, not /index.html (Pages may redirect it).
      // Static assets cannot redirect. For the landing document only, accept
      // a same-origin canonical-root redirect (such as query removal), then
      // synthesize new HTML bytes so no redirect metadata is ever cached.
      const response = await fetch(new Request(networkUrl, { cache: "no-store", redirect: asset === "./" ? "follow" : "error" }));
      if (!response.ok) throw new Error(`Could not install ${asset}`);
      if (asset === "./") {
        const finalURL = new URL(response.url);
        if (finalURL.origin !== APP_ROOT.origin || finalURL.pathname !== APP_ROOT.pathname)
          throw new Error("The app shell redirected away from the canonical app URL");
        const html = await response.clone().text();
        if (!html.includes(`app.js?${VERSION.replace("v", "v=")}`)) throw new Error("Release files are not synchronized");
        return [url, await navigationDocument(response)];
      }
      if (response.redirected) throw new Error(`Unexpected redirect for ${asset}`);
      if (asset.startsWith("app.js")) {
        const script = await response.clone().text();
        if (!script.includes(`const APP_VERSION = "${APP_VERSION}";`)) throw new Error("Release script version mismatch");
      }
      return [url, response];
    }));
    await Promise.all(files.map(([url, response]) => cache.put(url, response)));
    // One-time exception: Safari's error page cannot display the upgrade dialog.
    // No auto-reload; active exam snapshots stay in their existing stores.
    // Future versions must continue to wait for the user's Upgrade now action.
    if (APP_VERSION === "112.0") await self.skipWaiting();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "GET_VERSION") event.ports[0]?.postMessage({ version: APP_VERSION });
  if (event.data?.type === "SKIP_WAITING") event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  // Claiming clients does not reload open documents. Preserve prior release
  // caches, question data caches and both progress stores.
  event.waitUntil(self.clients.claim());
});

function isChapterData(url) {
  return /\/data-(?!manifest)[^/]+\.json$/.test(url.pathname);
}

async function cacheFirst(cacheName, request) {
  let cache;
  try {
    cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached && !cached.redirected) return cached;
  } catch { /* Storage may be unavailable; the network remains usable. */ }
  const response = await fetch(request);
  if (cache && !response.redirected && (response.ok || response.type === "opaque")) {
    try { await cache.put(request, response.clone()); } catch { /* Noncritical cache failure. */ }
  }
  return response;
}

async function serveAppNavigation(request) {
  try {
    const cache = await caches.open(SHELL_CACHE);
    const shell = await cache.match(APP_ROOT);
    if (shell?.ok) return await navigationDocument(shell);
  } catch { /* If the shell is missing or unreadable, let the network handle it. */ }
  // Preserve the actual browser navigation request, including manual redirect
  // semantics. Do not fetch /index.html and follow a redirect ourselves.
  return fetch(request);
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
    // Only the actual app routes get an app shell; other routes are handled
    // normally by the host/browser.
    if (url.pathname === APP_ROOT.pathname || url.pathname === LEGACY_INDEX.pathname)
      event.respondWith(serveAppNavigation(event.request));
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
