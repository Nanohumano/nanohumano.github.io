// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='cositas-v140',F=["./", "/idiomas.js?v=140", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=120", "/cajas/caja.js?v=120", "/lamparas/lampara.js?v=120", "/llaveros/llavero.js?v=120", "/clics/clic.js?v=120", "obrero.js?v=120", "cosita.js?v=120", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/cajita.jpg?v=120", "modelos/pastillero.jpg?v=120", "modelos/mosqueton.jpg?v=120", "modelos/larga.jpg?v=120", "modelos/alta.jpg?v=120", "modelos/huevo.jpg?v=120", "modelos/tarjeta.jpg?v=120", "modelos/osita.jpg?v=120", "modelos/rana.jpg?v=120", "modelos/arandela.jpg?v=120"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cositas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/cositas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
