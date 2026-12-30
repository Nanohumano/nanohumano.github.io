// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v150',F=["./", "/idiomas.js?v=150", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=150", "/cajas/caja.js?v=150", "/lamparas/lampara.js?v=150", "/llaveros/llavero.js?v=150", "/clics/clic.js?v=150", "/piezas/pieza.js?v=150", "obrero.js?v=150", "vitrina.js?v=150", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=150", "modelos/rejilla.jpg?v=150", "modelos/galaxia.jpg?v=150", "modelos/salto.jpg?v=150", "modelos/nave.jpg?v=150", "modelos/lejano.jpg?v=150", "modelos/ciudad.jpg?v=150", "modelos/montes.jpg?v=150", "modelos/rayos.jpg?v=150", "modelos/panal.jpg?v=150", "modelos/luz.jpg?v=150", "modelos/icono.jpg?v=150", "modelos/grupo.jpg?v=150", "modelos/sencilla.jpg?v=150"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
