// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v175',F=["./", "/idiomas.js?v=175", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=175", "/cajas/caja.js?v=175", "/lamparas/lampara.js?v=175", "/llaveros/llavero.js?v=175", "/clics/clic.js?v=175", "/piezas/pieza.js?v=175", "obrero.js?v=175", "monstruo.js?v=175", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=175", "modelos/mina.jpg?v=175", "modelos/tuco.jpg?v=175", "modelos/siesta.jpg?v=175", "modelos/chispa.jpg?v=175", "modelos/uno.jpg?v=175", "modelos/loco.jpg?v=175", "modelos/susto.jpg?v=175", "modelos/toribio.jpg?v=175", "modelos/brotin.jpg?v=175", "modelos/miron.jpg?v=175", "modelos/ramiro.jpg?v=175", "modelos/grenas.jpg?v=175", "modelos/trufa.jpg?v=175", "modelos/vampi.jpg?v=175", "modelos/brasas.jpg?v=175", "modelos/copito.jpg?v=175", "modelos/pisto.jpg?v=175", "modelos/luna.jpg?v=175", "modelos/majo.jpg?v=175"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
