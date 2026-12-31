// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v166',F=["./", "/idiomas.js?v=166", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=166", "/cajas/caja.js?v=166", "/lamparas/lampara.js?v=166", "/llaveros/llavero.js?v=166", "/clics/clic.js?v=166", "/piezas/pieza.js?v=166", "obrero.js?v=166", "vitrina.js?v=166", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=166", "modelos/rejilla.jpg?v=166", "modelos/galaxia.jpg?v=166", "modelos/salto.jpg?v=166", "modelos/nave.jpg?v=166", "modelos/lejano.jpg?v=166", "modelos/ciudad.jpg?v=166", "modelos/montes.jpg?v=166", "modelos/rayos.jpg?v=166", "modelos/panal.jpg?v=166", "modelos/luz.jpg?v=166", "modelos/icono.jpg?v=166", "modelos/grupo.jpg?v=166", "modelos/sencilla.jpg?v=166"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
