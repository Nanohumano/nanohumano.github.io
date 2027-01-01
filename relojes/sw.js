// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v180',F=["./", "/idiomas.js?v=180", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=180", "/cajas/caja.js?v=180", "/lamparas/lampara.js?v=180", "/llaveros/llavero.js?v=180", "/clics/clic.js?v=180", "/piezas/pieza.js?v=180", "obrero.js?v=180", "reloj.js?v=180", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=180", "modelos/madera.jpg?v=180", "modelos/hexagono.jpg?v=180", "modelos/timon.jpg?v=180", "modelos/gato.jpg?v=180", "modelos/peques.jpg?v=180", "modelos/letras.jpg?v=180", "modelos/sol.jpg?v=180", "modelos/engranaje.jpg?v=180", "modelos/brujula.jpg?v=180", "modelos/mesa.jpg?v=180", "modelos/casa.jpg?v=180", "modelos/maderahex.jpg?v=180"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
