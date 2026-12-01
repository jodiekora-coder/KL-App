const V='jua-v3';const FILES=["./", "index.html", "fonts.css", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/DMSans-400.woff2", "fonts/DMSans-500.woff2", "fonts/DMSans-700.woff2", "fonts/Marcellus-400.woff2"];
// install: always take fresh copies from the server, never the browser's HTTP cache
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// network first (checking the server for a newer copy every time) so updates arrive straight away; cache when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);const same=u.origin===location.origin;
  const net=same?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request);
  e.respondWith(net.then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined))))});

