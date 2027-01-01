// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v181',F=["./", "/idiomas.js?v=181", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=181", "/cajas/caja.js?v=181", "/lamparas/lampara.js?v=181", "/llaveros/llavero.js?v=181", "/clics/clic.js?v=181", "/piezas/pieza.js?v=181", "obrero.js?v=181", "vitrina.js?v=181", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=181", "modelos/rejilla.jpg?v=181", "modelos/galaxia.jpg?v=181", "modelos/salto.jpg?v=181", "modelos/nave.jpg?v=181", "modelos/lejano.jpg?v=181", "modelos/ciudad.jpg?v=181", "modelos/montes.jpg?v=181", "modelos/rayos.jpg?v=181", "modelos/panal.jpg?v=181", "modelos/luz.jpg?v=181", "modelos/icono.jpg?v=181", "modelos/grupo.jpg?v=181", "modelos/sencilla.jpg?v=181"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
