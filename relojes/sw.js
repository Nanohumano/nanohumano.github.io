// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v152',F=["./", "/idiomas.js?v=152", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=152", "/cajas/caja.js?v=152", "/lamparas/lampara.js?v=152", "/llaveros/llavero.js?v=152", "/clics/clic.js?v=152", "/piezas/pieza.js?v=152", "obrero.js?v=152", "reloj.js?v=152", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=152", "modelos/madera.jpg?v=152", "modelos/hexagono.jpg?v=152", "modelos/timon.jpg?v=152", "modelos/gato.jpg?v=152", "modelos/peques.jpg?v=152", "modelos/letras.jpg?v=152", "modelos/sol.jpg?v=152", "modelos/engranaje.jpg?v=152", "modelos/brujula.jpg?v=152", "modelos/mesa.jpg?v=152", "modelos/casa.jpg?v=152", "modelos/maderahex.jpg?v=152"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
