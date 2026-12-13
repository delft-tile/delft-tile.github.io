const C='eisaku-02eb7e08bb',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eisaku-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 開くときは保存済みをすぐ出す。新しい版は裏で取り込み、次に開いたときに切り替わる
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(C).then(async c=>await c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)))});
