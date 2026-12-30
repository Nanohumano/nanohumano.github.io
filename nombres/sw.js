// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='nombres-v163',F=["./", "/idiomas.js?v=163", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=163", "/cajas/caja.js?v=163", "/lamparas/lampara.js?v=163", "/llaveros/llavero.js?v=163", "/clics/clic.js?v=163", "/piezas/pieza.js?v=163", "obrero.js?v=163", "nombre.js?v=163", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/lucia.jpg?v=163", "modelos/hugo.jpg?v=163", "modelos/valeria.jpg?v=163", "modelos/mateo.jpg?v=163", "modelos/aina.jpg?v=163", "modelos/bruno.jpg?v=163", "modelos/noa.jpg?v=163", "modelos/leo.jpg?v=163", "modelos/mama.jpg?v=163", "modelos/nico.jpg?v=163"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nombres-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/nombres/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
