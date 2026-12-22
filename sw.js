const id="noces35-14dfaa43647b"
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('noces35-')&&k!==id).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin===location.origin&&!u.search)e.respondWith(caches.open(id).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}