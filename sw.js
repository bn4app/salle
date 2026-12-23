const id="noces35-7a79e54f7977"
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith('noces35-')&&k!==id)
 await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim()
 if(old.length)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url.split('#')[0]).catch(()=>{})
})())
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin===location.origin&&!u.search)e.respondWith(caches.open(id).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}