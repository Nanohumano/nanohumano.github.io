// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='madera-v187',F=["./", "/idiomas.js?v=187", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=187", "/cajas/caja.js?v=187", "/lamparas/lampara.js?v=187", "/llaveros/llavero.js?v=187", "/clics/clic.js?v=187", "/piezas/pieza.js?v=187", "obrero.js?v=187", "madera.js?v=187", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/trail.jpg?v=187", "modelos/vela.jpg?v=187", "modelos/futbol.jpg?v=187", "modelos/piragua.jpg?v=187", "modelos/cima.jpg?v=187", "modelos/arco.jpg?v=187", "modelos/mtrail.jpg?v=187", "modelos/mvela.jpg?v=187", "modelos/mfutbol.jpg?v=187", "modelos/mpiragua.jpg?v=187", "modelos/impreso.jpg?v=187"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('madera-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/madera/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
