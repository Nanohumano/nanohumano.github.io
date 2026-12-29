// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bisagras-v134',F=["./", "/idiomas.js?v=134", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=134", "/cajas/caja.js?v=134", "/lamparas/lampara.js?v=134", "/llaveros/llavero.js?v=134", "/clics/clic.js?v=134", "/piezas/pieza.js?v=134", "obrero.js?v=134", "bisagra.js?v=134", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/normal.jpg?v=134", "modelos/mini.jpg?v=134", "modelos/cofre.jpg?v=134", "modelos/fuerte.jpg?v=134", "modelos/metal.jpg?v=134", "modelos/nanobot.jpg?v=134", "modelos/piano.jpg?v=134", "modelos/lisa.jpg?v=134"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bisagras-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bisagras/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
