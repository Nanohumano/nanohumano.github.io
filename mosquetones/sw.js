// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v84',F=["./", "/idiomas.js?v=84", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=84", "/cajas/caja.js?v=84", "/lamparas/lampara.js?v=84", "/llaveros/llavero.js?v=84", "/clics/clic.js?v=84", "/piezas/pieza.js?v=84", "obrero.js?v=84", "mosqueton.js?v=84", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llavero.jpg?v=84", "modelos/gato.jpg?v=84", "modelos/doble.jpg?v=84", "modelos/diente.jpg?v=84", "modelos/giratorio.jpg?v=84", "modelos/rosca.jpg?v=84", "modelos/grillete.jpg?v=84", "modelos/rana.jpg?v=84"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
