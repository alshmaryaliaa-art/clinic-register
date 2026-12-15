// Keeps the empty program on the tablet so it opens without internet. It never touches patient data.
const C='clinic-cloud-app',F=['./','config.js','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?self.registration.scope:e.request.url;
  const net=fetch(key,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await caches.open(C)).put(key,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net));
});
