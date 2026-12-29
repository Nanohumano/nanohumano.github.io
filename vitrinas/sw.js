// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v144',F=["./", "/idiomas.js?v=144", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=144", "/cajas/caja.js?v=144", "/lamparas/lampara.js?v=144", "/llaveros/llavero.js?v=144", "/clics/clic.js?v=144", "/piezas/pieza.js?v=144", "obrero.js?v=144", "vitrina.js?v=144", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=144", "modelos/galaxia.jpg?v=144", "modelos/ciudad.jpg?v=144", "modelos/montes.jpg?v=144", "modelos/rayos.jpg?v=144", "modelos/panal.jpg?v=144", "modelos/luz.jpg?v=144", "modelos/icono.jpg?v=144", "modelos/grupo.jpg?v=144", "modelos/sencilla.jpg?v=144"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
