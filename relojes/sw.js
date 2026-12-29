// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v141',F=["./", "/idiomas.js?v=141", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=141", "/cajas/caja.js?v=141", "/lamparas/lampara.js?v=141", "/llaveros/llavero.js?v=141", "/clics/clic.js?v=141", "/piezas/pieza.js?v=141", "obrero.js?v=141", "reloj.js?v=141", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=141", "modelos/madera.jpg?v=141", "modelos/hexagono.jpg?v=141", "modelos/timon.jpg?v=141", "modelos/gato.jpg?v=141", "modelos/peques.jpg?v=141", "modelos/letras.jpg?v=141", "modelos/sol.jpg?v=141", "modelos/engranaje.jpg?v=141", "modelos/brujula.jpg?v=141", "modelos/mesa.jpg?v=141", "modelos/casa.jpg?v=141", "modelos/maderahex.jpg?v=141"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
