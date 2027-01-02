// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v192',F=["./", "/idiomas.js?v=192", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=192", "/cajas/caja.js?v=192", "/lamparas/lampara.js?v=192", "/llaveros/llavero.js?v=192", "/clics/clic.js?v=192", "/piezas/pieza.js?v=192", "obrero.js?v=192", "reloj.js?v=192", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=192", "modelos/madera.jpg?v=192", "modelos/hexagono.jpg?v=192", "modelos/timon.jpg?v=192", "modelos/gato.jpg?v=192", "modelos/peques.jpg?v=192", "modelos/letras.jpg?v=192", "modelos/sol.jpg?v=192", "modelos/engranaje.jpg?v=192", "modelos/brujula.jpg?v=192", "modelos/mesa.jpg?v=192", "modelos/casa.jpg?v=192", "modelos/maderahex.jpg?v=192"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
