// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='nombres-v160',F=["./", "/idiomas.js?v=160", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=160", "/cajas/caja.js?v=160", "/lamparas/lampara.js?v=160", "/llaveros/llavero.js?v=160", "/clics/clic.js?v=160", "/piezas/pieza.js?v=160", "obrero.js?v=160", "nombre.js?v=160", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/lucia.jpg?v=160", "modelos/hugo.jpg?v=160", "modelos/valeria.jpg?v=160", "modelos/mateo.jpg?v=160", "modelos/aina.jpg?v=160", "modelos/bruno.jpg?v=160", "modelos/noa.jpg?v=160", "modelos/leo.jpg?v=160", "modelos/mama.jpg?v=160", "modelos/nico.jpg?v=160"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nombres-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/nombres/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
