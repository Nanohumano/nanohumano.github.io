// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v183',F=["./", "/idiomas.js?v=183", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=183", "/cajas/caja.js?v=183", "/lamparas/lampara.js?v=183", "/llaveros/llavero.js?v=183", "/clics/clic.js?v=183", "/piezas/pieza.js?v=183", "obrero.js?v=183", "monstruo.js?v=183", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=183", "modelos/mina.jpg?v=183", "modelos/tuco.jpg?v=183", "modelos/siesta.jpg?v=183", "modelos/chispa.jpg?v=183", "modelos/uno.jpg?v=183", "modelos/loco.jpg?v=183", "modelos/susto.jpg?v=183", "modelos/toribio.jpg?v=183", "modelos/brotin.jpg?v=183", "modelos/miron.jpg?v=183", "modelos/ramiro.jpg?v=183", "modelos/grenas.jpg?v=183", "modelos/trufa.jpg?v=183", "modelos/vampi.jpg?v=183", "modelos/brasas.jpg?v=183", "modelos/copito.jpg?v=183", "modelos/pisto.jpg?v=183", "modelos/luna.jpg?v=183", "modelos/majo.jpg?v=183"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
