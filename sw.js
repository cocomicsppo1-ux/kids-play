const V='play-v8';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.host.includes('fonts.g')){
    e.respondWith(caches.open('fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone()).catch(()=>{});return res}))));return;
  }
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const cl=res.clone();caches.open(V).then(c=>c.put('index.html',cl));return res}).catch(()=>caches.match('index.html')));return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
