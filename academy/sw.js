// 다시, 아카데미 · 홈 화면 앱 설치용 · 늘 새 판을 받아 오고, 인터넷이 끊기면 받아 둔 것으로
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,e.request.mode==='navigate'||/\.html?$|\/$/.test(u.pathname)?{cache:'no-store'}:undefined).then(r=>{if(r.ok){const c=r.clone();caches.open('academy').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
