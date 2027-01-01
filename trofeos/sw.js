// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='trofeos-v181',F=["./", "/idiomas.js?v=181", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=181", "/cajas/caja.js?v=181", "/lamparas/lampara.js?v=181", "/llaveros/llavero.js?v=181", "/clics/clic.js?v=181", "/piezas/pieza.js?v=181", "obrero.js?v=181", "trofeo.js?v=181", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/campeon.jpg?v=181", "modelos/estrella.jpg?v=181", "modelos/estrellam.jpg?v=181", "modelos/ftrail.jpg?v=181", "modelos/fvela.jpg?v=181", "modelos/ffutbol.jpg?v=181", "modelos/fpadel.jpg?v=181", "modelos/fpiragua.jpg?v=181", "modelos/futbol.jpg?v=181", "modelos/plata.jpg?v=181", "modelos/bronce.jpg?v=181", "modelos/papa.jpg?v=181", "modelos/mama.jpg?v=181", "modelos/juego.jpg?v=181", "modelos/paella.jpg?v=181", "modelos/mini.jpg?v=181", "modelos/robot.jpg?v=181"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trofeos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/trofeos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
