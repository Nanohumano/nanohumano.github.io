// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='munecos-v131',F=["./", "/idiomas.js?v=131", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=131", "/cajas/caja.js?v=131", "/lamparas/lampara.js?v=131", "/llaveros/llavero.js?v=131", "/clics/clic.js?v=131", "/piezas/pieza.js?v=131", "obrero.js?v=131", "nanito.js?v=131", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/hugo.jpg?v=131", "modelos/vega.jpg?v=131", "modelos/mateo.jpg?v=131", "modelos/aina.jpg?v=131", "modelos/bruno.jpg?v=131", "modelos/clara.jpg?v=131", "modelos/nora.jpg?v=131", "modelos/ivan.jpg?v=131"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('munecos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/munecos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
