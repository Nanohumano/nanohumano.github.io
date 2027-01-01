// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mosquetones-v169',F=["./", "/idiomas.js?v=169", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=169", "/cajas/caja.js?v=169", "/lamparas/lampara.js?v=169", "/llaveros/llavero.js?v=169", "/clics/clic.js?v=169", "/piezas/pieza.js?v=169", "obrero.js?v=169", "mosqueton.js?v=169", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llavero.jpg?v=169", "modelos/gato.jpg?v=169", "modelos/doble.jpg?v=169", "modelos/diente.jpg?v=169", "modelos/giratorio.jpg?v=169", "modelos/rosca.jpg?v=169", "modelos/grillete.jpg?v=169", "modelos/rana.jpg?v=169", "modelos/de.jpg?v=169", "modelos/pera.jpg?v=169", "modelos/hms.jpg?v=169", "modelos/expres.jpg?v=169", "modelos/tactico.jpg?v=169", "modelos/cinta.jpg?v=169", "modelos/tacdoble.jpg?v=169"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mosquetones-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mosquetones/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
