// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='trofeos-v191',F=["./", "/idiomas.js?v=191", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=191", "/cajas/caja.js?v=191", "/lamparas/lampara.js?v=191", "/llaveros/llavero.js?v=191", "/clics/clic.js?v=191", "/piezas/pieza.js?v=191", "obrero.js?v=191", "trofeo.js?v=191", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/campeon.jpg?v=191", "modelos/estrella.jpg?v=191", "modelos/estrellam.jpg?v=191", "modelos/ftrail.jpg?v=191", "modelos/fvela.jpg?v=191", "modelos/ffutbol.jpg?v=191", "modelos/fpadel.jpg?v=191", "modelos/fpiragua.jpg?v=191", "modelos/futbol.jpg?v=191", "modelos/plata.jpg?v=191", "modelos/bronce.jpg?v=191", "modelos/papa.jpg?v=191", "modelos/mama.jpg?v=191", "modelos/juego.jpg?v=191", "modelos/paella.jpg?v=191", "modelos/mini.jpg?v=191", "modelos/robot.jpg?v=191"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trofeos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/trofeos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
