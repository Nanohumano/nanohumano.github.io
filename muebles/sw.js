// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v96',F=["./", "/idiomas.js?v=96", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=96", "/cajas/caja.js?v=96", "/lamparas/lampara.js?v=96", "/llaveros/llavero.js?v=96", "/clics/clic.js?v=96", "/piezas/pieza.js?v=96", "obrero.js?v=96", "mueble.js?v=96", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=96", "modelos/cajonera.jpg?v=96", "modelos/tornillos.jpg?v=96", "modelos/electronica.jpg?v=96", "modelos/rotuladores.jpg?v=96", "modelos/pilas.jpg?v=96", "modelos/pared.jpg?v=96", "modelos/mini.jpg?v=96", "modelos/prueba.jpg?v=96"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
