// version da14c6060cde
const C="checklist", FILES=["index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"}))))); });
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{ const q=e.request;
  if(q.method!=="GET"||q.cache==="no-store"||new URL(q.url).origin!==location.origin) return;
  e.respondWith(caches.match(q.mode==="navigate"?"index.html":q,{ignoreSearch:true}).then(r=>r||fetch(q))); });
