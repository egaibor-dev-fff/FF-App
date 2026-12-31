/* Run from the repository root with Node 22+. Use real HTTP redirects and
   native Fetch Response objects, plus an in-memory service-worker event/cache
   harness. The test does not represent a physical Safari/iOS device. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const vm = require("node:vm");

const source = fs.readFileSync("sw.js", "utf8");
const app = fs.readFileSync("app.js", "utf8");
const html = fs.readFileSync("index.html", "utf8");
const appVersion = source.match(/const APP_VERSION = "([^"]+)";/)[1];
const version = source.match(/const VERSION = "([^"]+)";/)[1];
const cacheName = `ff-study-coach-shell-${version}`;
const versionedApp = `app.js?${version.replace("v","v=")}`;
let redirectRootQuery = false, breakShell = false, redirectAsset = false;
const requests = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  requests.push(url.pathname + url.search);
  if (url.pathname === "/index.html" || (url.pathname === "/" && redirectRootQuery && url.search)) {
    res.writeHead(308, { Location: "/" }); res.end(); return;
  }
  if (url.pathname === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(breakShell ? html.replace(versionedApp, "app.js?v=wrong") : html); return;
  }
  if (url.pathname === "/app.js") {
    if (redirectAsset) { res.writeHead(302, {Location: "/wrong.js"}); res.end(); return; }
    res.setHeader("Content-Type", "application/javascript"); res.end(app); return;
  }
  if (url.pathname === "/other") {
    res.setHeader("Content-Type", "text/plain"); res.end("normal route"); return;
  }
  if (url.pathname === "/sw.js") {
    res.setHeader("Content-Type", "application/javascript"); res.end(source); return;
  }
  if (["/styles.css","/manifest.webmanifest","/data-manifest.json"].includes(url.pathname)) {
    res.end("test asset"); return;
  }
  res.writeHead(404);res.end("not found");
});

function worker(origin, sourceText = source) {
  const events = new Map(), stores = new Map();
  const calls = {skip:0, claim:0, network:[]};
  const key = request => typeof request === "string" ? request : request.href || request.url;
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name,new Map());
      const store = stores.get(name);
      return {
        async match(request) { return store.get(key(request))?.clone(); },
        async put(request, response) { store.set(key(request),response.clone()); }
      };
    },
    // An accidental destructive call should fail this regression.
    async delete() { throw new Error("Recovery must not delete prior caches"); }
  };
  const self = {
    location:new URL(origin+"/sw.js?ff_release="+appVersion),
    addEventListener:(name,fn)=>events.set(name,fn),
    skipWaiting: async()=>{ calls.skip++; },
    clients:{claim:async()=>{calls.claim++;}}
  };
  const context = { self,caches,URL,Request,Response,Headers,
    fetch:async request=>{
      calls.network.push(key(request));
      if (!(request instanceof Request) && typeof request === "object" && request.url && !request.href)
        return fetch(request.url,{redirect:request.redirect,cache:"no-store"});
      return fetch(request);
    }
  };
  vm.createContext(context); vm.runInContext(sourceText,context);
  return {stores,calls,caches,
    trigger(name) {
      let promise; events.get(name)({waitUntil(p){promise=p}});return promise;
    },
    navigate(path) {
      const request={url:origin+path,mode:"navigate",redirect:"manual",method:"GET"};
      let promise;events.get("fetch")({request,respondWith(p){promise=p}});return promise;
    },
    asset(path) {
      const request=new Request(origin+path);
      let promise;events.get("fetch")({request,respondWith(p){promise=p}});return promise;
    }
  };
}

(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin=`http://127.0.0.1:${server.address().port}`;
  try {
    // Actual failure mechanism: a server redirect yields a followed response;
    // returning that response to a manual-mode navigation is forbidden.
    const followed=await fetch(origin+"/index.html?ff_shell=v111");
    assert.equal(followed.redirected,true);
    assert.equal(new URL(followed.url).pathname,"/");
    const w=worker(origin);
    const prior=await w.caches.open("ff-study-coach-shell-v111");
    await prior.put(origin+"/index.html",followed.clone());

    requests.length=0;
    await w.trigger("install");
    assert(requests.includes(`/?ff_shell=${version}`));
    assert(!requests.some(p=>p.startsWith("/index.html")),"install must use canonical root, not index.html");
    assert.equal(w.calls.skip,appVersion==="112.0"?1:0);
    await w.trigger("activate");assert.equal(w.calls.claim,1);
    // No prior cache is touched; the emergency activation does not destroy progress.
    assert((await prior.match(origin+"/index.html")).redirected);

    for (const route of ["/","/?refresh=1","/index.html"]) {
      const response=await w.navigate(route);
      assert.equal(response.redirected,false,route);
      assert.equal(response.url,"",route+" must have fresh response metadata");
      assert.equal(response.status,200);
      assert.match(response.headers.get("content-type"),/text\/html/);
      assert((await response.text()).includes(versionedApp));
    }
    assert.equal(w.navigate("/other"),undefined,"non-app routes must pass through");

    // Even if an existing cache contains a followed redirect, never replay
    // its redirected metadata to Safari.
    const newCache=await w.caches.open(cacheName);
    await newCache.put(origin+"/",followed.clone());
    const recovered=await w.navigate("/");
    assert.equal(recovered.redirected,false);assert.equal(recovered.url,"");
    assert((await recovered.text()).includes(versionedApp));

    // Cache absent: pass the original manual-mode navigation to the network.
    w.stores.get(cacheName).delete(origin+"/");
    const root=await w.navigate("/");
    assert.equal(root.redirected,false);assert.equal(root.status,200);
    const networkRedirect=await w.navigate("/index.html");
    assert.equal(networkRedirect.redirected,false);assert.equal(networkRedirect.status,308);
    // Node exposes a 308 instead of browser opaqueredirect; in either case
    // the original request remains manual and the worker did not follow it.
    assert.equal(networkRedirect.headers.get("location"),"/");

    // Hosting that strips the cache-busting root query is also safe.
    redirectRootQuery=true;
    const queryRedirect=worker(origin);
    await queryRedirect.trigger("install");
    const q=await queryRedirect.navigate("/");
    assert.equal(q.redirected,false);assert.equal(q.url,"");
    assert((await q.text()).includes(versionedApp));
    redirectRootQuery=false;

    // Never activate a partial or mismatched release, including static assets
    // that redirect. The old app and its progress remain intact.
    breakShell=true;
    const mismatch=worker(origin);
    await assert.rejects(mismatch.trigger("install"),/not synchronized/);
    assert.equal(mismatch.calls.skip,0);
    breakShell=false;
    redirectAsset=true;
    const assetRedirect=worker(origin);
    await assert.rejects(assetRedirect.trigger("install"));
    assert.equal(assetRedirect.calls.skip,0);
    redirectAsset=false;

    // A future normal release does not automatically activate.
    const futureSource=source.replace(/const APP_VERSION = "[^"]+";/,'const APP_VERSION = "999.0";');
    const future=worker(origin,futureSource);
    // Its intentionally mismatched app source must fail before activation.
    await assert.rejects(future.trigger("install"),/script version mismatch/);
    assert.equal(future.calls.skip,0);
    console.log("PASS: reproduced followed HTTP redirect, canonical shell install, fresh redirect-free navigation responses, contaminated-cache recovery, original network redirects, query canonicalization, safe recovery activation, and failed-release protection.");
  } finally {server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
