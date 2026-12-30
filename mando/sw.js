// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mando-v163',F=["./", "/idiomas.js?v=163", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=163", "/cajas/caja.js?v=163", "/lamparas/lampara.js?v=163", "/llaveros/llavero.js?v=163", "/clics/clic.js?v=163", "/piezas/pieza.js?v=163", "obrero.js?v=163", "mando.js?v=163", "/bichos/manifold.js", "/bichos/manifold.wasm", "datos.gz?v=163", "modelos/nanohumano.jpg?v=163", "modelos/ps5.jpg?v=163", "modelos/ps4.jpg?v=163", "modelos/xbox.jpg?v=163", "modelos/blanco.jpg?v=163", "modelos/fuego.jpg?v=163", "modelos/marino.jpg?v=163", "modelos/placa.jpg?v=163", "modelos/lila.jpg?v=163"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mando-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mando/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
