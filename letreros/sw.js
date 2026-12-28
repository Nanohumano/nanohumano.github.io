// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='letreros-v117',F=["./", "/idiomas.js?v=117", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=117", "/cajas/caja.js?v=117", "/lamparas/lampara.js?v=117", "/llaveros/llavero.js?v=117", "/clics/clic.js?v=117", "/piezas/pieza.js?v=117", "obrero.js?v=117", "letrero.js?v=117", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/lucia.jpg?v=117", "modelos/nanobot.jpg?v=117", "modelos/gaming.jpg?v=117", "modelos/bar.jpg?v=117", "modelos/bebe.jpg?v=117", "modelos/boda.jpg?v=117", "modelos/negocio.jpg?v=117", "modelos/amor.jpg?v=117"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('letreros-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/letreros/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
