/* Huh?! Japan service worker: pages network-first, assets stale-while-revalidate */
const V = "huh-v11";
const CORE = ['/', '/izakaya/', '/trains/', '/konbini/', '/onsen/', '/trash/', '/getting-around/', '/paying/', '/where-to-stay/', '/where-to-stay-in-tokyo/', '/kamakura/', '/shrine/', '/new-rules-2026/', '/dont-be-that-tourist/', '/is-this-rude/', '/phrases/', '/quiz/', '/about/', '/food-cards/', '/signs/', '/jr-pass-calculator/', '/checklist/', '/offline.html'].concat(["/assets/style.css", "/assets/app.js", "/assets/data.js", "/assets/favicon.svg", "/assets/icon-192.png", "/manifest.webmanifest"]);
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k.startsWith("huh-")).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;
  if (sameOrigin && url.pathname.startsWith("/api/")) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("/offline.html"))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
