// Página: rede primeiro, cópia guardada quando não há internet. O banco de dados nunca passa por aqui.
const C='quadradinhos-v1', FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const keep=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
  if(u.origin===location.origin)e.respondWith(fetch(e.request).then(keep).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
  else if(/^fonts\./.test(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(keep)));
});
