const C='kassa-v4',F=['./','index.html','demo.html','pro.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(c=>{
  const net=fetch(e.request,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(e.request,n.clone());return n});
  const tmo=new Promise((_,r)=>setTimeout(r,3000));
  return Promise.race([net,tmo]).catch(()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||net));
 }));
});
