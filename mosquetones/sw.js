// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v186',F=["./", "/idiomas.js?v=186", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=186", "/cajas/caja.js?v=186", "/lamparas/lampara.js?v=186", "/llaveros/llavero.js?v=186", "/clics/clic.js?v=186", "/piezas/pieza.js?v=186", "obrero.js?v=186", "mosqueton.js?v=186", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/estrella.jpg?v=186", "modelos/esqueleto.jpg?v=186", "modelos/nodo.jpg?v=186", "modelos/llavero.jpg?v=186", "modelos/gato.jpg?v=186", "modelos/doble.jpg?v=186", "modelos/diente.jpg?v=186", "modelos/giratorio.jpg?v=186", "modelos/rosca.jpg?v=186", "modelos/grillete.jpg?v=186", "modelos/rana.jpg?v=186", "modelos/de.jpg?v=186", "modelos/pera.jpg?v=186", "modelos/hms.jpg?v=186", "modelos/expres.jpg?v=186", "modelos/tactico.jpg?v=186", "modelos/cinta.jpg?v=186", "modelos/tacdoble.jpg?v=186"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
