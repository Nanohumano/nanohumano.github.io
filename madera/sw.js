// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='madera-v192',F=["./", "/idiomas.js?v=192", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=192", "/cajas/caja.js?v=192", "/lamparas/lampara.js?v=192", "/llaveros/llavero.js?v=192", "/clics/clic.js?v=192", "/piezas/pieza.js?v=192", "obrero.js?v=192", "madera.js?v=192", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/trail.jpg?v=192", "modelos/vela.jpg?v=192", "modelos/futbol.jpg?v=192", "modelos/piragua.jpg?v=192", "modelos/cima.jpg?v=192", "modelos/arco.jpg?v=192", "modelos/mtrail.jpg?v=192", "modelos/mvela.jpg?v=192", "modelos/mfutbol.jpg?v=192", "modelos/mpiragua.jpg?v=192", "modelos/impreso.jpg?v=192"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('madera-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/madera/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
