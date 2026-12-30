// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v165',F=["./", "/idiomas.js?v=165", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=165", "/cajas/caja.js?v=165", "/lamparas/lampara.js?v=165", "/llaveros/llavero.js?v=165", "/clics/clic.js?v=165", "/piezas/pieza.js?v=165", "obrero.js?v=165", "reloj.js?v=165", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=165", "modelos/madera.jpg?v=165", "modelos/hexagono.jpg?v=165", "modelos/timon.jpg?v=165", "modelos/gato.jpg?v=165", "modelos/peques.jpg?v=165", "modelos/letras.jpg?v=165", "modelos/sol.jpg?v=165", "modelos/engranaje.jpg?v=165", "modelos/brujula.jpg?v=165", "modelos/mesa.jpg?v=165", "modelos/casa.jpg?v=165", "modelos/maderahex.jpg?v=165"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
