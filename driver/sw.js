// Cache sederhana supaya aplikasi tetap bisa dibuka tanpa sinyal
const C='log-driver-v63';const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.indexOf(C.replace(/-v\d+$/,''))===0).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{caches.open(C).then(c=>c.put('./index.html',x.clone()));return x}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok&&(new URL(r.url).origin===location.origin||/cdnjs/.test(r.url))){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})))});
