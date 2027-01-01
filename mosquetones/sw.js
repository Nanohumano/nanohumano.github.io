// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v173',F=["./", "/idiomas.js?v=173", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=173", "/cajas/caja.js?v=173", "/lamparas/lampara.js?v=173", "/llaveros/llavero.js?v=173", "/clics/clic.js?v=173", "/piezas/pieza.js?v=173", "obrero.js?v=173", "mosqueton.js?v=173", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/estrella.jpg?v=173", "modelos/esqueleto.jpg?v=173", "modelos/nodo.jpg?v=173", "modelos/llavero.jpg?v=173", "modelos/gato.jpg?v=173", "modelos/doble.jpg?v=173", "modelos/diente.jpg?v=173", "modelos/giratorio.jpg?v=173", "modelos/rosca.jpg?v=173", "modelos/grillete.jpg?v=173", "modelos/rana.jpg?v=173", "modelos/de.jpg?v=173", "modelos/pera.jpg?v=173", "modelos/hms.jpg?v=173", "modelos/expres.jpg?v=173", "modelos/tactico.jpg?v=173", "modelos/cinta.jpg?v=173", "modelos/tacdoble.jpg?v=173"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
