// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v180',F=["./", "/idiomas.js?v=180", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=180", "/cajas/caja.js?v=180", "/lamparas/lampara.js?v=180", "/llaveros/llavero.js?v=180", "/clics/clic.js?v=180", "/piezas/pieza.js?v=180", "obrero.js?v=180", "mosqueton.js?v=180", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/estrella.jpg?v=180", "modelos/esqueleto.jpg?v=180", "modelos/nodo.jpg?v=180", "modelos/llavero.jpg?v=180", "modelos/gato.jpg?v=180", "modelos/doble.jpg?v=180", "modelos/diente.jpg?v=180", "modelos/giratorio.jpg?v=180", "modelos/rosca.jpg?v=180", "modelos/grillete.jpg?v=180", "modelos/rana.jpg?v=180", "modelos/de.jpg?v=180", "modelos/pera.jpg?v=180", "modelos/hms.jpg?v=180", "modelos/expres.jpg?v=180", "modelos/tactico.jpg?v=180", "modelos/cinta.jpg?v=180", "modelos/tacdoble.jpg?v=180"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
