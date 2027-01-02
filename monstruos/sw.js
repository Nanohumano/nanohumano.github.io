// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v186',F=["./", "/idiomas.js?v=186", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=186", "/cajas/caja.js?v=186", "/lamparas/lampara.js?v=186", "/llaveros/llavero.js?v=186", "/clics/clic.js?v=186", "/piezas/pieza.js?v=186", "obrero.js?v=186", "monstruo.js?v=186", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=186", "modelos/mina.jpg?v=186", "modelos/tuco.jpg?v=186", "modelos/siesta.jpg?v=186", "modelos/chispa.jpg?v=186", "modelos/uno.jpg?v=186", "modelos/loco.jpg?v=186", "modelos/susto.jpg?v=186", "modelos/toribio.jpg?v=186", "modelos/brotin.jpg?v=186", "modelos/miron.jpg?v=186", "modelos/ramiro.jpg?v=186", "modelos/grenas.jpg?v=186", "modelos/trufa.jpg?v=186", "modelos/vampi.jpg?v=186", "modelos/brasas.jpg?v=186", "modelos/copito.jpg?v=186", "modelos/pisto.jpg?v=186", "modelos/luna.jpg?v=186", "modelos/majo.jpg?v=186", "modelos/banyeta.jpg?v=186", "modelos/sutge.jpg?v=186", "modelos/caliu.jpg?v=186"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
