// 홈 화면 앱 설치용 · 항상 새 판을 받아 오고, 끊기면 받아 둔 것으로
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,e.request.mode==='navigate'||/\.html?$|\/$/.test(new URL(e.request.url).pathname)?{cache:'no-store'}:undefined).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open('murim').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
