// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v184',F=["./", "/idiomas.js?v=184", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=184", "/cajas/caja.js?v=184", "/lamparas/lampara.js?v=184", "/llaveros/llavero.js?v=184", "/clics/clic.js?v=184", "/piezas/pieza.js?v=184", "obrero.js?v=184", "mosqueton.js?v=184", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/estrella.jpg?v=184", "modelos/esqueleto.jpg?v=184", "modelos/nodo.jpg?v=184", "modelos/llavero.jpg?v=184", "modelos/gato.jpg?v=184", "modelos/doble.jpg?v=184", "modelos/diente.jpg?v=184", "modelos/giratorio.jpg?v=184", "modelos/rosca.jpg?v=184", "modelos/grillete.jpg?v=184", "modelos/rana.jpg?v=184", "modelos/de.jpg?v=184", "modelos/pera.jpg?v=184", "modelos/hms.jpg?v=184", "modelos/expres.jpg?v=184", "modelos/tactico.jpg?v=184", "modelos/cinta.jpg?v=184", "modelos/tacdoble.jpg?v=184"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
