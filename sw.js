const C='fv7';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.svg']))));
self.addEventListener('fetch',e=>e.respondWith((e.request.mode=='navigate'?fetch(e.request.url,{cache:'no-store'}):fetch(e.request)).catch(()=>caches.match(e.request))));
