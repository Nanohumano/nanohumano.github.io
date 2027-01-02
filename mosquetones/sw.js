// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v194',F=["./", "/idiomas.js?v=194", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=194", "/cajas/caja.js?v=194", "/lamparas/lampara.js?v=194", "/llaveros/llavero.js?v=194", "/clics/clic.js?v=194", "/piezas/pieza.js?v=194", "obrero.js?v=194", "mosqueton.js?v=194", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/estrella.jpg?v=194", "modelos/esqueleto.jpg?v=194", "modelos/nodo.jpg?v=194", "modelos/llavero.jpg?v=194", "modelos/gato.jpg?v=194", "modelos/doble.jpg?v=194", "modelos/diente.jpg?v=194", "modelos/giratorio.jpg?v=194", "modelos/rosca.jpg?v=194", "modelos/grillete.jpg?v=194", "modelos/rana.jpg?v=194", "modelos/de.jpg?v=194", "modelos/pera.jpg?v=194", "modelos/hms.jpg?v=194", "modelos/expres.jpg?v=194", "modelos/tactico.jpg?v=194", "modelos/cinta.jpg?v=194", "modelos/tacdoble.jpg?v=194"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
