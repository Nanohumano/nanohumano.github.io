// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v75',F=["./", "/idiomas.js?v=75", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=75", "/cajas/caja.js?v=75", "/lamparas/lampara.js?v=75", "/llaveros/llavero.js?v=75", "/clics/clic.js?v=75", "/piezas/pieza.js?v=75", "obrero.js?v=75", "mosqueton.js?v=75", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llavero.jpg?v=75", "modelos/gato.jpg?v=75", "modelos/doble.jpg?v=75", "modelos/diente.jpg?v=75", "modelos/giratorio.jpg?v=75", "modelos/rosca.jpg?v=75", "modelos/grillete.jpg?v=75", "modelos/rana.jpg?v=75"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
