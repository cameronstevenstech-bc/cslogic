// csLogic service worker: offline copy of the app. Written by the build; do not edit the version by hand.
const V='cslogic-cd6a6be52c',CORE=['./','manifest.webmanifest','brand/icon-192.png','brand/icon-512.png','brand/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// only this app's old caches: other projects can share the same github.io address
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cslogic-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){const root=new URL('./',self.registration.scope).pathname;if(u.pathname===root||u.pathname===root+'index.html')e.respondWith(caches.open(V).then(c=>c.match('./')).then(r=>r||fetch(e.request)));return}
 e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
