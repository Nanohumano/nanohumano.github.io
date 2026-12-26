// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='silbatos-v73',F=["./", "/idiomas.js?v=73", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=73", "/cajas/caja.js?v=73", "/lamparas/lampara.js?v=73", "/llaveros/llavero.js?v=73", "/clics/clic.js?v=73", "/piezas/pieza.js?v=73", "obrero.js?v=73", "silbato.js?v=73", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/triple.jpg?v=73", "modelos/doble.jpg?v=73", "modelos/mini.jpg?v=73", "modelos/bola.jpg?v=73", "modelos/embolo.jpg?v=73", "modelos/gato.jpg?v=73", "modelos/rana.jpg?v=73"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('silbatos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/silbatos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
