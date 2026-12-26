// Bei jeder neuen Version den Namen hochzählen
const C='perfusor-v8', DATEIEN=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(DATEIEN.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('perfusor-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Online: neueste Fassung holen. Offline oder nach 3 s: gespeicherte nehmen.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{
      const r=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(3000)});
      if(!r.ok) throw 0;
      await c.put(e.request,r.clone()); return r;
    }catch(_){return (await c.match(e.request,{ignoreSearch:true}))||Response.error()}
  })());
});
