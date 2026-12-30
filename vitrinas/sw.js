// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v157',F=["./", "/idiomas.js?v=157", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=157", "/cajas/caja.js?v=157", "/lamparas/lampara.js?v=157", "/llaveros/llavero.js?v=157", "/clics/clic.js?v=157", "/piezas/pieza.js?v=157", "obrero.js?v=157", "vitrina.js?v=157", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=157", "modelos/rejilla.jpg?v=157", "modelos/galaxia.jpg?v=157", "modelos/salto.jpg?v=157", "modelos/nave.jpg?v=157", "modelos/lejano.jpg?v=157", "modelos/ciudad.jpg?v=157", "modelos/montes.jpg?v=157", "modelos/rayos.jpg?v=157", "modelos/panal.jpg?v=157", "modelos/luz.jpg?v=157", "modelos/icono.jpg?v=157", "modelos/grupo.jpg?v=157", "modelos/sencilla.jpg?v=157"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
