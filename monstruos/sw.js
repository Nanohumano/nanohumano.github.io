// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v176',F=["./", "/idiomas.js?v=176", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=176", "/cajas/caja.js?v=176", "/lamparas/lampara.js?v=176", "/llaveros/llavero.js?v=176", "/clics/clic.js?v=176", "/piezas/pieza.js?v=176", "obrero.js?v=176", "monstruo.js?v=176", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=176", "modelos/mina.jpg?v=176", "modelos/tuco.jpg?v=176", "modelos/siesta.jpg?v=176", "modelos/chispa.jpg?v=176", "modelos/uno.jpg?v=176", "modelos/loco.jpg?v=176", "modelos/susto.jpg?v=176", "modelos/toribio.jpg?v=176", "modelos/brotin.jpg?v=176", "modelos/miron.jpg?v=176", "modelos/ramiro.jpg?v=176", "modelos/grenas.jpg?v=176", "modelos/trufa.jpg?v=176", "modelos/vampi.jpg?v=176", "modelos/brasas.jpg?v=176", "modelos/copito.jpg?v=176", "modelos/pisto.jpg?v=176", "modelos/luna.jpg?v=176", "modelos/majo.jpg?v=176"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
