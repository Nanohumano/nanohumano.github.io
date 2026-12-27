// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v77',F=["./", "/idiomas.js?v=77", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=77", "/cajas/caja.js?v=77", "/lamparas/lampara.js?v=77", "/llaveros/llavero.js?v=77", "/clics/clic.js?v=77", "/piezas/pieza.js?v=77", "obrero.js?v=77", "mosqueton.js?v=77", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llavero.jpg?v=77", "modelos/gato.jpg?v=77", "modelos/doble.jpg?v=77", "modelos/diente.jpg?v=77", "modelos/giratorio.jpg?v=77", "modelos/rosca.jpg?v=77", "modelos/grillete.jpg?v=77", "modelos/rana.jpg?v=77"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
