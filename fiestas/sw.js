// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='fiestas-v192',F=["./", "/idiomas.js?v=192", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=192", "/cajas/caja.js?v=192", "/lamparas/lampara.js?v=192", "/llaveros/llavero.js?v=192", "/clics/clic.js?v=192", "/piezas/pieza.js?v=192", "obrero.js?v=192", "fiesta.js?v=192", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/llave.jpg?v=192", "modelos/llavea.jpg?v=192", "modelos/corona.jpg?v=192", "modelos/ondas.jpg?v=192", "modelos/castillo.jpg?v=192", "modelos/estrellas.jpg?v=192", "modelos/peluche.jpg?v=192", "modelos/melchor.jpg?v=192", "modelos/gaspar.jpg?v=192", "modelos/baltasar.jpg?v=192", "modelos/banyeta.jpg?v=192", "modelos/sutge.jpg?v=192", "modelos/caliu.jpg?v=192", "modelos/foguero.jpg?v=192"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fiestas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/fiestas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
