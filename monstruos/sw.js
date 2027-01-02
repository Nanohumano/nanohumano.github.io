// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v192',F=["./", "/idiomas.js?v=192", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=192", "/cajas/caja.js?v=192", "/lamparas/lampara.js?v=192", "/llaveros/llavero.js?v=192", "/clics/clic.js?v=192", "/piezas/pieza.js?v=192", "obrero.js?v=192", "monstruo.js?v=192", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=192", "modelos/mina.jpg?v=192", "modelos/tuco.jpg?v=192", "modelos/siesta.jpg?v=192", "modelos/chispa.jpg?v=192", "modelos/uno.jpg?v=192", "modelos/loco.jpg?v=192", "modelos/susto.jpg?v=192", "modelos/toribio.jpg?v=192", "modelos/brotin.jpg?v=192", "modelos/miron.jpg?v=192", "modelos/ramiro.jpg?v=192", "modelos/grenas.jpg?v=192", "modelos/trufa.jpg?v=192", "modelos/vampi.jpg?v=192", "modelos/brasas.jpg?v=192", "modelos/copito.jpg?v=192", "modelos/pisto.jpg?v=192", "modelos/luna.jpg?v=192", "modelos/majo.jpg?v=192", "modelos/banyeta.jpg?v=192", "modelos/sutge.jpg?v=192", "modelos/caliu.jpg?v=192"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
