const C='fv9';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.svg']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;const nav=q.mode=='navigate';e.respondWith((nav?fetch(q.url,{cache:'no-store'}):fetch(q)).then(r=>{if(nav&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put('./index.html',c))}return r}).catch(()=>caches.match(nav?'./index.html':q)))});
