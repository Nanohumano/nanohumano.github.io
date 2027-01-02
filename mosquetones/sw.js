// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v187',F=["./", "/idiomas.js?v=187", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=187", "/cajas/caja.js?v=187", "/lamparas/lampara.js?v=187", "/llaveros/llavero.js?v=187", "/clics/clic.js?v=187", "/piezas/pieza.js?v=187", "obrero.js?v=187", "mosqueton.js?v=187", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/estrella.jpg?v=187", "modelos/esqueleto.jpg?v=187", "modelos/nodo.jpg?v=187", "modelos/llavero.jpg?v=187", "modelos/gato.jpg?v=187", "modelos/doble.jpg?v=187", "modelos/diente.jpg?v=187", "modelos/giratorio.jpg?v=187", "modelos/rosca.jpg?v=187", "modelos/grillete.jpg?v=187", "modelos/rana.jpg?v=187", "modelos/de.jpg?v=187", "modelos/pera.jpg?v=187", "modelos/hms.jpg?v=187", "modelos/expres.jpg?v=187", "modelos/tactico.jpg?v=187", "modelos/cinta.jpg?v=187", "modelos/tacdoble.jpg?v=187"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
