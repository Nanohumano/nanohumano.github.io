// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v180',F=["./", "/idiomas.js?v=180", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=180", "/cajas/caja.js?v=180", "/lamparas/lampara.js?v=180", "/llaveros/llavero.js?v=180", "/clics/clic.js?v=180", "/piezas/pieza.js?v=180", "obrero.js?v=180", "monstruo.js?v=180", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=180", "modelos/mina.jpg?v=180", "modelos/tuco.jpg?v=180", "modelos/siesta.jpg?v=180", "modelos/chispa.jpg?v=180", "modelos/uno.jpg?v=180", "modelos/loco.jpg?v=180", "modelos/susto.jpg?v=180", "modelos/toribio.jpg?v=180", "modelos/brotin.jpg?v=180", "modelos/miron.jpg?v=180", "modelos/ramiro.jpg?v=180", "modelos/grenas.jpg?v=180", "modelos/trufa.jpg?v=180", "modelos/vampi.jpg?v=180", "modelos/brasas.jpg?v=180", "modelos/copito.jpg?v=180", "modelos/pisto.jpg?v=180", "modelos/luna.jpg?v=180", "modelos/majo.jpg?v=180"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
