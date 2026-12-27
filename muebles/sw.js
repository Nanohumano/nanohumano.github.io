// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v95',F=["./", "/idiomas.js?v=95", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=94", "/cajas/caja.js?v=94", "/lamparas/lampara.js?v=94", "/llaveros/llavero.js?v=94", "/clics/clic.js?v=94", "/piezas/pieza.js?v=94", "obrero.js?v=94", "mueble.js?v=94", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=94", "modelos/cajonera.jpg?v=94", "modelos/tornillos.jpg?v=94", "modelos/electronica.jpg?v=94", "modelos/rotuladores.jpg?v=94", "modelos/pilas.jpg?v=94", "modelos/pared.jpg?v=94", "modelos/mini.jpg?v=94", "modelos/prueba.jpg?v=94"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
