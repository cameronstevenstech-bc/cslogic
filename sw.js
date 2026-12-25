// csLogic service worker: offline copy of the app. Versions are written by tools/stamp.py; do not edit them by hand.
const V='cslogic-aad4b6c46c',CORE=['./','manifest.webmanifest','brand/icon-192.png','brand/icon-512.png','brand/apple-touch-icon.png'];
// language files live in their own cache, so only the ones this person has used are downloaded
const L='cslogic-lang',LANGFILES=['lang/es.js?v=075ba28aff','lang/fr.js?v=8f0d15645a','lang/pt.js?v=f1472b0dd4'];
const full=u=>new URL(u,self.registration.scope).href;
// on an update, fetch the new copy of each language already in use before taking over
const refresh=()=>caches.open(L).then(async c=>{const have=(await c.keys()).map(r=>new URL(r.url).pathname);
 const want=LANGFILES.map(full).filter(u=>have.includes(new URL(u).pathname));await c.addAll(want);
 await Promise.all((await c.keys()).filter(r=>!want.includes(r.url)&&want.some(u=>new URL(u).pathname===new URL(r.url).pathname)).map(r=>c.delete(r)))});
const keep=(c,req,res)=>c.keys().then(k=>Promise.all(k.filter(r=>new URL(r.url).pathname===new URL(req.url).pathname).map(r=>c.delete(r)))).then(()=>c.put(req,res));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(refresh).then(()=>self.skipWaiting())));
// only this app's old caches: other projects can share the same github.io address
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cslogic-')&&n!==V&&n!==L).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){const root=new URL('./',self.registration.scope).pathname;if(u.pathname===root||u.pathname===root+'index.html')e.respondWith(caches.open(V).then(c=>c.match('./')).then(r=>r||fetch(e.request)));return}
 if(u.pathname.startsWith(new URL(full('lang/')).pathname)){e.respondWith(caches.open(L).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;
  try{const res=await fetch(e.request);if(res.ok)await keep(c,e.request,res.clone());return res}catch(x){const old=await c.match(e.request,{ignoreSearch:true});if(old)return old;throw x}}));return}
 e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
