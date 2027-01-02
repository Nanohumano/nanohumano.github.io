// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v187',F=["./", "/idiomas.js?v=187", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=187", "/cajas/caja.js?v=187", "/lamparas/lampara.js?v=187", "/llaveros/llavero.js?v=187", "/clics/clic.js?v=187", "/piezas/pieza.js?v=187", "obrero.js?v=187", "monstruo.js?v=187", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=187", "modelos/mina.jpg?v=187", "modelos/tuco.jpg?v=187", "modelos/siesta.jpg?v=187", "modelos/chispa.jpg?v=187", "modelos/uno.jpg?v=187", "modelos/loco.jpg?v=187", "modelos/susto.jpg?v=187", "modelos/toribio.jpg?v=187", "modelos/brotin.jpg?v=187", "modelos/miron.jpg?v=187", "modelos/ramiro.jpg?v=187", "modelos/grenas.jpg?v=187", "modelos/trufa.jpg?v=187", "modelos/vampi.jpg?v=187", "modelos/brasas.jpg?v=187", "modelos/copito.jpg?v=187", "modelos/pisto.jpg?v=187", "modelos/luna.jpg?v=187", "modelos/majo.jpg?v=187", "modelos/banyeta.jpg?v=187", "modelos/sutge.jpg?v=187", "modelos/caliu.jpg?v=187"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
