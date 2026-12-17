const C='kassa-v11',F=['./','index.html','demo.html','pro.html','config.js'],G=['manifest.webmanifest','icon-192.png','icon-512.png'];

self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{
 await Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})));
 await Promise.all(G.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))
}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{
  const net=fetch(q,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(q,n.clone());return n});net.catch(()=>{});
  try{return await Promise.race([net,new Promise((_,r)=>setTimeout(r,3000))])}
  catch(x){const m=await c.match(q,{ignoreSearch:true});if(m)return m;if(q.mode=='navigate'){const f=await c.match('index.html');if(f)return f}return net}}))});
