// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='trofeos-v194',F=["./", "/idiomas.js?v=194", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=194", "/cajas/caja.js?v=194", "/lamparas/lampara.js?v=194", "/llaveros/llavero.js?v=194", "/clics/clic.js?v=194", "/piezas/pieza.js?v=194", "obrero.js?v=194", "trofeo.js?v=194", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/campeon.jpg?v=194", "modelos/estrella.jpg?v=194", "modelos/estrellam.jpg?v=194", "modelos/ftrail.jpg?v=194", "modelos/fvela.jpg?v=194", "modelos/ffutbol.jpg?v=194", "modelos/fpadel.jpg?v=194", "modelos/fpiragua.jpg?v=194", "modelos/futbol.jpg?v=194", "modelos/plata.jpg?v=194", "modelos/bronce.jpg?v=194", "modelos/papa.jpg?v=194", "modelos/mama.jpg?v=194", "modelos/juego.jpg?v=194", "modelos/paella.jpg?v=194", "modelos/mini.jpg?v=194", "modelos/robot.jpg?v=194"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trofeos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/trofeos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
