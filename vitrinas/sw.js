// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v180',F=["./", "/idiomas.js?v=180", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=180", "/cajas/caja.js?v=180", "/lamparas/lampara.js?v=180", "/llaveros/llavero.js?v=180", "/clics/clic.js?v=180", "/piezas/pieza.js?v=180", "obrero.js?v=180", "vitrina.js?v=180", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=180", "modelos/rejilla.jpg?v=180", "modelos/galaxia.jpg?v=180", "modelos/salto.jpg?v=180", "modelos/nave.jpg?v=180", "modelos/lejano.jpg?v=180", "modelos/ciudad.jpg?v=180", "modelos/montes.jpg?v=180", "modelos/rayos.jpg?v=180", "modelos/panal.jpg?v=180", "modelos/luz.jpg?v=180", "modelos/icono.jpg?v=180", "modelos/grupo.jpg?v=180", "modelos/sencilla.jpg?v=180"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
