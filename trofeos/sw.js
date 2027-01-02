// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='trofeos-v188',F=["./", "/idiomas.js?v=188", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=188", "/cajas/caja.js?v=188", "/lamparas/lampara.js?v=188", "/llaveros/llavero.js?v=188", "/clics/clic.js?v=188", "/piezas/pieza.js?v=188", "obrero.js?v=188", "trofeo.js?v=188", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/campeon.jpg?v=188", "modelos/estrella.jpg?v=188", "modelos/estrellam.jpg?v=188", "modelos/ftrail.jpg?v=188", "modelos/fvela.jpg?v=188", "modelos/ffutbol.jpg?v=188", "modelos/fpadel.jpg?v=188", "modelos/fpiragua.jpg?v=188", "modelos/futbol.jpg?v=188", "modelos/plata.jpg?v=188", "modelos/bronce.jpg?v=188", "modelos/papa.jpg?v=188", "modelos/mama.jpg?v=188", "modelos/juego.jpg?v=188", "modelos/paella.jpg?v=188", "modelos/mini.jpg?v=188", "modelos/robot.jpg?v=188"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trofeos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/trofeos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
