// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mando-v172',F=["./", "/idiomas.js?v=172", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=172", "/cajas/caja.js?v=172", "/lamparas/lampara.js?v=172", "/llaveros/llavero.js?v=172", "/clics/clic.js?v=172", "/piezas/pieza.js?v=172", "obrero.js?v=172", "mando.js?v=172", "/bichos/manifold.js", "/bichos/manifold.wasm", "datos.gz?v=172", "modelos/nanohumano.jpg?v=172", "modelos/ps5.jpg?v=172", "modelos/ps4.jpg?v=172", "modelos/xbox.jpg?v=172", "modelos/blanco.jpg?v=172", "modelos/fuego.jpg?v=172", "modelos/marino.jpg?v=172", "modelos/placa.jpg?v=172", "modelos/lila.jpg?v=172"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mando-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mando/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
