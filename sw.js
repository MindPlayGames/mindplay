const CACHE = 'mindplay-v050-20261216-1';
const ASSETS = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mindplay-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request; if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
if(r.mode==='navigate'){event.respondWith(fetch(r).then(response=>{if(!response.ok)throw Error('Navigation unavailable');return response;}).catch(()=>caches.match('./index.html')));return;}
if(ASSETS.some(a=>new URL(a,self.location.href).href===r.url)){event.respondWith(caches.match(r).then(c=>c||fetch(r)));}
});
