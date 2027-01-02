// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v191',F=["./", "/idiomas.js?v=191", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=191", "/cajas/caja.js?v=191", "/lamparas/lampara.js?v=191", "/llaveros/llavero.js?v=191", "/clics/clic.js?v=191", "/piezas/pieza.js?v=191", "obrero.js?v=191", "monstruo.js?v=191", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=191", "modelos/mina.jpg?v=191", "modelos/tuco.jpg?v=191", "modelos/siesta.jpg?v=191", "modelos/chispa.jpg?v=191", "modelos/uno.jpg?v=191", "modelos/loco.jpg?v=191", "modelos/susto.jpg?v=191", "modelos/toribio.jpg?v=191", "modelos/brotin.jpg?v=191", "modelos/miron.jpg?v=191", "modelos/ramiro.jpg?v=191", "modelos/grenas.jpg?v=191", "modelos/trufa.jpg?v=191", "modelos/vampi.jpg?v=191", "modelos/brasas.jpg?v=191", "modelos/copito.jpg?v=191", "modelos/pisto.jpg?v=191", "modelos/luna.jpg?v=191", "modelos/majo.jpg?v=191", "modelos/banyeta.jpg?v=191", "modelos/sutge.jpg?v=191", "modelos/caliu.jpg?v=191"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
