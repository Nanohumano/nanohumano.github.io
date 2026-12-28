// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v119',F=["./", "/idiomas.js?v=119", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=119", "/cajas/caja.js?v=119", "/lamparas/lampara.js?v=119", "/llaveros/llavero.js?v=119", "/clics/clic.js?v=119", "/piezas/pieza.js?v=119", "obrero.js?v=119", "mosqueton.js?v=119", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llavero.jpg?v=119", "modelos/gato.jpg?v=119", "modelos/doble.jpg?v=119", "modelos/diente.jpg?v=119", "modelos/giratorio.jpg?v=119", "modelos/rosca.jpg?v=119", "modelos/grillete.jpg?v=119", "modelos/rana.jpg?v=119"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
