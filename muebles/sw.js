// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v147',F=["./", "/idiomas.js?v=147", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=147", "/cajas/caja.js?v=147", "/lamparas/lampara.js?v=147", "/llaveros/llavero.js?v=147", "/clics/clic.js?v=147", "/piezas/pieza.js?v=147", "obrero.js?v=147", "mueble.js?v=147", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=147", "modelos/cajonera.jpg?v=147", "modelos/tornillos.jpg?v=147", "modelos/electronica.jpg?v=147", "modelos/rotuladores.jpg?v=147", "modelos/pilas.jpg?v=147", "modelos/pared.jpg?v=147", "modelos/mini.jpg?v=147", "modelos/prueba.jpg?v=147"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
