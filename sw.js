const C="imposteur-2",F=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("imposteur-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Reseau d'abord (mises a jour), cache si pas de connexion
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("check="))return;e.respondWith((e.request.mode==="navigate"?fetch(e.request.url,{cache:"no-cache"}):fetch(e.request)).then(r=>{if(r.ok||r.type==="opaque"){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"}).then(r=>r||Response.error())))});
