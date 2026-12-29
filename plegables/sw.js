// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='plegables-v131',F=["./", "/idiomas.js?v=131", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=131", "/cajas/caja.js?v=131", "/lamparas/lampara.js?v=131", "/llaveros/llavero.js?v=131", "/clics/clic.js?v=131", "/piezas/pieza.js?v=131", "obrero.js?v=131", "plegable.js?v=131", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanobot.jpg?v=131", "modelos/llaves.jpg?v=131", "modelos/cable.jpg?v=131", "modelos/cascos.jpg?v=131", "modelos/pareja.jpg?v=131", "modelos/correa.jpg?v=131", "modelos/nevera.jpg?v=131", "modelos/taller.jpg?v=131", "modelos/entrada.jpg?v=131"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plegables-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/plegables/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
