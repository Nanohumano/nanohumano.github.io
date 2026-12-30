// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v153',F=["./", "/idiomas.js?v=153", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=153", "/cajas/caja.js?v=153", "/lamparas/lampara.js?v=153", "/llaveros/llavero.js?v=153", "/clics/clic.js?v=153", "/piezas/pieza.js?v=153", "obrero.js?v=153", "reloj.js?v=153", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=153", "modelos/madera.jpg?v=153", "modelos/hexagono.jpg?v=153", "modelos/timon.jpg?v=153", "modelos/gato.jpg?v=153", "modelos/peques.jpg?v=153", "modelos/letras.jpg?v=153", "modelos/sol.jpg?v=153", "modelos/engranaje.jpg?v=153", "modelos/brujula.jpg?v=153", "modelos/mesa.jpg?v=153", "modelos/casa.jpg?v=153", "modelos/maderahex.jpg?v=153"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
