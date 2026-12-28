// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v127',F=["./", "/idiomas.js?v=127", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=127", "/cajas/caja.js?v=127", "/lamparas/lampara.js?v=127", "/llaveros/llavero.js?v=127", "/clics/clic.js?v=127", "/piezas/pieza.js?v=127", "obrero.js?v=127", "reloj.js?v=127", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=127", "modelos/madera.jpg?v=127", "modelos/hexagono.jpg?v=127", "modelos/timon.jpg?v=127", "modelos/gato.jpg?v=127", "modelos/peques.jpg?v=127", "modelos/letras.jpg?v=127", "modelos/sol.jpg?v=127", "modelos/engranaje.jpg?v=127", "modelos/brujula.jpg?v=127", "modelos/mesa.jpg?v=127", "modelos/casa.jpg?v=127", "modelos/maderahex.jpg?v=127"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
