// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v178',F=["./", "/idiomas.js?v=178", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=178", "/cajas/caja.js?v=178", "/lamparas/lampara.js?v=178", "/llaveros/llavero.js?v=178", "/clics/clic.js?v=178", "/piezas/pieza.js?v=178", "obrero.js?v=178", "monstruo.js?v=178", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=178", "modelos/mina.jpg?v=178", "modelos/tuco.jpg?v=178", "modelos/siesta.jpg?v=178", "modelos/chispa.jpg?v=178", "modelos/uno.jpg?v=178", "modelos/loco.jpg?v=178", "modelos/susto.jpg?v=178", "modelos/toribio.jpg?v=178", "modelos/brotin.jpg?v=178", "modelos/miron.jpg?v=178", "modelos/ramiro.jpg?v=178", "modelos/grenas.jpg?v=178", "modelos/trufa.jpg?v=178", "modelos/vampi.jpg?v=178", "modelos/brasas.jpg?v=178", "modelos/copito.jpg?v=178", "modelos/pisto.jpg?v=178", "modelos/luna.jpg?v=178", "modelos/majo.jpg?v=178"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
