// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='silbatos-v89',F=["./", "/idiomas.js?v=89", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=89", "/cajas/caja.js?v=89", "/lamparas/lampara.js?v=89", "/llaveros/llavero.js?v=89", "/clics/clic.js?v=89", "/piezas/pieza.js?v=89", "obrero.js?v=89", "silbato.js?v=89", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/triple.jpg?v=89", "modelos/doble.jpg?v=89", "modelos/mini.jpg?v=89", "modelos/bola.jpg?v=89", "modelos/embolo.jpg?v=89", "modelos/gato.jpg?v=89", "modelos/rana.jpg?v=89"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('silbatos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/silbatos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
