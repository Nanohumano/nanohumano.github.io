// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v181',F=["./", "/idiomas.js?v=181", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=181", "/cajas/caja.js?v=181", "/lamparas/lampara.js?v=181", "/llaveros/llavero.js?v=181", "/clics/clic.js?v=181", "/piezas/pieza.js?v=181", "obrero.js?v=181", "monstruo.js?v=181", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=181", "modelos/mina.jpg?v=181", "modelos/tuco.jpg?v=181", "modelos/siesta.jpg?v=181", "modelos/chispa.jpg?v=181", "modelos/uno.jpg?v=181", "modelos/loco.jpg?v=181", "modelos/susto.jpg?v=181", "modelos/toribio.jpg?v=181", "modelos/brotin.jpg?v=181", "modelos/miron.jpg?v=181", "modelos/ramiro.jpg?v=181", "modelos/grenas.jpg?v=181", "modelos/trufa.jpg?v=181", "modelos/vampi.jpg?v=181", "modelos/brasas.jpg?v=181", "modelos/copito.jpg?v=181", "modelos/pisto.jpg?v=181", "modelos/luna.jpg?v=181", "modelos/majo.jpg?v=181"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
