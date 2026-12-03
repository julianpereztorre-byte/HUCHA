// Holgura: funciona sin conexión. La página se pide primero a la red (para recibir mejoras)
// y, si no hay conexión, se sirve la copia guardada. El resto se guarda al usarlo.
const V='holgura-v1';
const BASE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','fonts/InstrumentSans-Variable.woff2','fonts/BricolageGrotesque-Variable.woff2','icons/favicon.svg','privacidad.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 const propio=u.origin===location.origin,fuentes=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!propio&&!fuentes)return;
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
