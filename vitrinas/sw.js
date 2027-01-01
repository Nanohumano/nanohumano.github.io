// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='vitrinas-v177',F=["./", "/idiomas.js?v=177", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=177", "/cajas/caja.js?v=177", "/lamparas/lampara.js?v=177", "/llaveros/llavero.js?v=177", "/clics/clic.js?v=177", "/piezas/pieza.js?v=177", "obrero.js?v=177", "vitrina.js?v=177", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/circuito.jpg?v=177", "modelos/rejilla.jpg?v=177", "modelos/galaxia.jpg?v=177", "modelos/salto.jpg?v=177", "modelos/nave.jpg?v=177", "modelos/lejano.jpg?v=177", "modelos/ciudad.jpg?v=177", "modelos/montes.jpg?v=177", "modelos/rayos.jpg?v=177", "modelos/panal.jpg?v=177", "modelos/luz.jpg?v=177", "modelos/icono.jpg?v=177", "modelos/grupo.jpg?v=177", "modelos/sencilla.jpg?v=177"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrinas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/vitrinas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
