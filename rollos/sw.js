// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='rollos-v164',F=["./", "/idiomas.js?v=164", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=164", "/cajas/caja.js?v=164", "/lamparas/lampara.js?v=164", "/llaveros/llavero.js?v=164", "/clics/clic.js?v=164", "/piezas/pieza.js?v=164", "obrero.js?v=164", "rollo.js?v=164", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/clasico.jpg?v=164", "modelos/corto.jpg?v=164", "modelos/largo.jpg?v=164", "modelos/gigante.jpg?v=164", "modelos/robot.jpg?v=164", "modelos/corazon.jpg?v=164", "modelos/trono.jpg?v=164", "modelos/cinta.jpg?v=164"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rollos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/rollos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
