// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relojes-v189',F=["./", "/idiomas.js?v=189", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=189", "/cajas/caja.js?v=189", "/lamparas/lampara.js?v=189", "/llaveros/llavero.js?v=189", "/clics/clic.js?v=189", "/piezas/pieza.js?v=189", "obrero.js?v=189", "reloj.js?v=189", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=189", "modelos/madera.jpg?v=189", "modelos/hexagono.jpg?v=189", "modelos/timon.jpg?v=189", "modelos/gato.jpg?v=189", "modelos/peques.jpg?v=189", "modelos/letras.jpg?v=189", "modelos/sol.jpg?v=189", "modelos/engranaje.jpg?v=189", "modelos/brujula.jpg?v=189", "modelos/mesa.jpg?v=189", "modelos/casa.jpg?v=189", "modelos/maderahex.jpg?v=189"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relojes-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relojes/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
