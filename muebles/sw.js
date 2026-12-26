// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v72',F=["./", "/idiomas.js?v=72", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=72", "/cajas/caja.js?v=72", "/lamparas/lampara.js?v=72", "/llaveros/llavero.js?v=72", "/clics/clic.js?v=72", "/piezas/pieza.js?v=72", "obrero.js?v=72", "mueble.js?v=72", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/escritorio.jpg?v=72", "modelos/casita.jpg?v=72", "modelos/taller.jpg?v=72", "modelos/cajonera.jpg?v=72", "modelos/pinturas.jpg?v=72", "modelos/escalera.jpg?v=72", "modelos/bano.jpg?v=72", "modelos/cargar.jpg?v=72", "modelos/prueba.jpg?v=72"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
