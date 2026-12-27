// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v88',F=["./", "/idiomas.js?v=88", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=88", "/cajas/caja.js?v=88", "/lamparas/lampara.js?v=88", "/llaveros/llavero.js?v=88", "/clics/clic.js?v=88", "/piezas/pieza.js?v=88", "obrero.js?v=88", "mueble.js?v=88", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=88", "modelos/cajonera.jpg?v=88", "modelos/tornillos.jpg?v=88", "modelos/electronica.jpg?v=88", "modelos/rotuladores.jpg?v=88", "modelos/pilas.jpg?v=88", "modelos/pared.jpg?v=88", "modelos/mini.jpg?v=88", "modelos/prueba.jpg?v=88"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
