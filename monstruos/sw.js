// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v184',F=["./", "/idiomas.js?v=184", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=184", "/cajas/caja.js?v=184", "/lamparas/lampara.js?v=184", "/llaveros/llavero.js?v=184", "/clics/clic.js?v=184", "/piezas/pieza.js?v=184", "obrero.js?v=184", "monstruo.js?v=184", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=184", "modelos/mina.jpg?v=184", "modelos/tuco.jpg?v=184", "modelos/siesta.jpg?v=184", "modelos/chispa.jpg?v=184", "modelos/uno.jpg?v=184", "modelos/loco.jpg?v=184", "modelos/susto.jpg?v=184", "modelos/toribio.jpg?v=184", "modelos/brotin.jpg?v=184", "modelos/miron.jpg?v=184", "modelos/ramiro.jpg?v=184", "modelos/grenas.jpg?v=184", "modelos/trufa.jpg?v=184", "modelos/vampi.jpg?v=184", "modelos/brasas.jpg?v=184", "modelos/copito.jpg?v=184", "modelos/pisto.jpg?v=184", "modelos/luna.jpg?v=184", "modelos/majo.jpg?v=184"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
