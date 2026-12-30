// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v154',F=["./", "/idiomas.js?v=154", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=154", "/cajas/caja.js?v=154", "/lamparas/lampara.js?v=154", "/llaveros/llavero.js?v=154", "/clics/clic.js?v=154", "/piezas/pieza.js?v=154", "obrero.js?v=154", "vitrina.js?v=154", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=154", "modelos/rejilla.jpg?v=154", "modelos/galaxia.jpg?v=154", "modelos/salto.jpg?v=154", "modelos/nave.jpg?v=154", "modelos/lejano.jpg?v=154", "modelos/ciudad.jpg?v=154", "modelos/montes.jpg?v=154", "modelos/rayos.jpg?v=154", "modelos/panal.jpg?v=154", "modelos/luz.jpg?v=154", "modelos/icono.jpg?v=154", "modelos/grupo.jpg?v=154", "modelos/sencilla.jpg?v=154"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
