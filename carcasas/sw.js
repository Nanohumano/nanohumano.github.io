// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='carcasas-v193',F=["./", "/idiomas.js?v=193", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=193", "/cajas/caja.js?v=193", "/lamparas/lampara.js?v=193", "/llaveros/llavero.js?v=193", "/clics/clic.js?v=193", "/piezas/pieza.js?v=193", "obrero.js?v=193", "carcasa.js?v=193", "/bichos/manifold.js", "/bichos/manifold.wasm", "datos.gz?v=193", "modelos/abierta.jpg?v=193", "modelos/abiertaflex.jpg?v=193", "modelos/abiertauna.jpg?v=193", "modelos/rigida.jpg?v=193", "modelos/flexible.jpg?v=193", "modelos/marco.jpg?v=193"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carcasas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/carcasas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
