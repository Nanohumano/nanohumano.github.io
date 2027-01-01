// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='trofeos-v182',F=["./", "/idiomas.js?v=182", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=182", "/cajas/caja.js?v=182", "/lamparas/lampara.js?v=182", "/llaveros/llavero.js?v=182", "/clics/clic.js?v=182", "/piezas/pieza.js?v=182", "obrero.js?v=182", "trofeo.js?v=182", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/campeon.jpg?v=182", "modelos/estrella.jpg?v=182", "modelos/estrellam.jpg?v=182", "modelos/ftrail.jpg?v=182", "modelos/fvela.jpg?v=182", "modelos/ffutbol.jpg?v=182", "modelos/fpadel.jpg?v=182", "modelos/fpiragua.jpg?v=182", "modelos/futbol.jpg?v=182", "modelos/plata.jpg?v=182", "modelos/bronce.jpg?v=182", "modelos/papa.jpg?v=182", "modelos/mama.jpg?v=182", "modelos/juego.jpg?v=182", "modelos/paella.jpg?v=182", "modelos/mini.jpg?v=182", "modelos/robot.jpg?v=182"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trofeos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/trofeos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
