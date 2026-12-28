// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='cositas-v118',F=["./", "/idiomas.js?v=118", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=113", "/cajas/caja.js?v=113", "/lamparas/lampara.js?v=113", "/llaveros/llavero.js?v=113", "/clics/clic.js?v=113", "obrero.js?v=113", "cosita.js?v=113", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/cajita.jpg?v=113", "modelos/pastillero.jpg?v=113", "modelos/mosqueton.jpg?v=113", "modelos/larga.jpg?v=113", "modelos/alta.jpg?v=113", "modelos/huevo.jpg?v=113", "modelos/tarjeta.jpg?v=113", "modelos/osita.jpg?v=113", "modelos/rana.jpg?v=113", "modelos/arandela.jpg?v=113"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cositas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/cositas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
