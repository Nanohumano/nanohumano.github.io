// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v173',F=["./", "/idiomas.js?v=173", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=173", "/cajas/caja.js?v=173", "/lamparas/lampara.js?v=173", "/llaveros/llavero.js?v=173", "/clics/clic.js?v=173", "/piezas/pieza.js?v=173", "obrero.js?v=173", "reloj.js?v=173", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=173", "modelos/madera.jpg?v=173", "modelos/hexagono.jpg?v=173", "modelos/timon.jpg?v=173", "modelos/gato.jpg?v=173", "modelos/peques.jpg?v=173", "modelos/letras.jpg?v=173", "modelos/sol.jpg?v=173", "modelos/engranaje.jpg?v=173", "modelos/brujula.jpg?v=173", "modelos/mesa.jpg?v=173", "modelos/casa.jpg?v=173", "modelos/maderahex.jpg?v=173"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
