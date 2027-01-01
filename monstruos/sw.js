// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v185',F=["./", "/idiomas.js?v=185", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=185", "/cajas/caja.js?v=185", "/lamparas/lampara.js?v=185", "/llaveros/llavero.js?v=185", "/clics/clic.js?v=185", "/piezas/pieza.js?v=185", "obrero.js?v=185", "monstruo.js?v=185", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=185", "modelos/mina.jpg?v=185", "modelos/tuco.jpg?v=185", "modelos/siesta.jpg?v=185", "modelos/chispa.jpg?v=185", "modelos/uno.jpg?v=185", "modelos/loco.jpg?v=185", "modelos/susto.jpg?v=185", "modelos/toribio.jpg?v=185", "modelos/brotin.jpg?v=185", "modelos/miron.jpg?v=185", "modelos/ramiro.jpg?v=185", "modelos/grenas.jpg?v=185", "modelos/trufa.jpg?v=185", "modelos/vampi.jpg?v=185", "modelos/brasas.jpg?v=185", "modelos/copito.jpg?v=185", "modelos/pisto.jpg?v=185", "modelos/luna.jpg?v=185", "modelos/majo.jpg?v=185"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
