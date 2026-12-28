// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v104',F=["./", "/idiomas.js?v=104", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=104", "/cajas/caja.js?v=104", "/lamparas/lampara.js?v=104", "/llaveros/llavero.js?v=104", "/clics/clic.js?v=104", "/piezas/pieza.js?v=104", "obrero.js?v=104", "mosqueton.js?v=104", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llavero.jpg?v=104", "modelos/gato.jpg?v=104", "modelos/doble.jpg?v=104", "modelos/diente.jpg?v=104", "modelos/giratorio.jpg?v=104", "modelos/rosca.jpg?v=104", "modelos/grillete.jpg?v=104", "modelos/rana.jpg?v=104"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
