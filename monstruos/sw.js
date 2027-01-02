// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v193',F=["./", "/idiomas.js?v=193", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=193", "/cajas/caja.js?v=193", "/lamparas/lampara.js?v=193", "/llaveros/llavero.js?v=193", "/clics/clic.js?v=193", "/piezas/pieza.js?v=193", "obrero.js?v=193", "monstruo.js?v=193", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=193", "modelos/mina.jpg?v=193", "modelos/tuco.jpg?v=193", "modelos/siesta.jpg?v=193", "modelos/chispa.jpg?v=193", "modelos/uno.jpg?v=193", "modelos/loco.jpg?v=193", "modelos/susto.jpg?v=193", "modelos/toribio.jpg?v=193", "modelos/brotin.jpg?v=193", "modelos/miron.jpg?v=193", "modelos/ramiro.jpg?v=193", "modelos/grenas.jpg?v=193", "modelos/trufa.jpg?v=193", "modelos/vampi.jpg?v=193", "modelos/brasas.jpg?v=193", "modelos/copito.jpg?v=193", "modelos/pisto.jpg?v=193", "modelos/luna.jpg?v=193", "modelos/majo.jpg?v=193", "modelos/banyeta.jpg?v=193", "modelos/sutge.jpg?v=193", "modelos/caliu.jpg?v=193"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
