// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='trofeos-v187',F=["./", "/idiomas.js?v=187", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=187", "/cajas/caja.js?v=187", "/lamparas/lampara.js?v=187", "/llaveros/llavero.js?v=187", "/clics/clic.js?v=187", "/piezas/pieza.js?v=187", "obrero.js?v=187", "trofeo.js?v=187", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/campeon.jpg?v=187", "modelos/estrella.jpg?v=187", "modelos/estrellam.jpg?v=187", "modelos/ftrail.jpg?v=187", "modelos/fvela.jpg?v=187", "modelos/ffutbol.jpg?v=187", "modelos/fpadel.jpg?v=187", "modelos/fpiragua.jpg?v=187", "modelos/futbol.jpg?v=187", "modelos/plata.jpg?v=187", "modelos/bronce.jpg?v=187", "modelos/papa.jpg?v=187", "modelos/mama.jpg?v=187", "modelos/juego.jpg?v=187", "modelos/paella.jpg?v=187", "modelos/mini.jpg?v=187", "modelos/robot.jpg?v=187"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trofeos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/trofeos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
