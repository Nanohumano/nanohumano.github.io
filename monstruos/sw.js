// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v182',F=["./", "/idiomas.js?v=182", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=182", "/cajas/caja.js?v=182", "/lamparas/lampara.js?v=182", "/llaveros/llavero.js?v=182", "/clics/clic.js?v=182", "/piezas/pieza.js?v=182", "obrero.js?v=182", "monstruo.js?v=182", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=182", "modelos/mina.jpg?v=182", "modelos/tuco.jpg?v=182", "modelos/siesta.jpg?v=182", "modelos/chispa.jpg?v=182", "modelos/uno.jpg?v=182", "modelos/loco.jpg?v=182", "modelos/susto.jpg?v=182", "modelos/toribio.jpg?v=182", "modelos/brotin.jpg?v=182", "modelos/miron.jpg?v=182", "modelos/ramiro.jpg?v=182", "modelos/grenas.jpg?v=182", "modelos/trufa.jpg?v=182", "modelos/vampi.jpg?v=182", "modelos/brasas.jpg?v=182", "modelos/copito.jpg?v=182", "modelos/pisto.jpg?v=182", "modelos/luna.jpg?v=182", "modelos/majo.jpg?v=182"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
