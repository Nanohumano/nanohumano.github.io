// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='chapas-v167',F=["./", "/idiomas.js?v=167", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=167", "/cajas/caja.js?v=167", "/lamparas/lampara.js?v=167", "/llaveros/llavero.js?v=167", "/clics/clic.js?v=167", "/piezas/pieza.js?v=167", "obrero.js?v=167", "chapa.js?v=167", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nombre.jpg?v=167", "modelos/emergencia.jpg?v=167", "modelos/laser.jpg?v=167", "modelos/perro.jpg?v=167", "modelos/equipo.jpg?v=167", "modelos/mochila.jpg?v=167", "modelos/aventura.jpg?v=167", "modelos/nh.jpg?v=167"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chapas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/chapas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
