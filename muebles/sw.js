// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v81',F=["./", "/idiomas.js?v=81", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=81", "/cajas/caja.js?v=81", "/lamparas/lampara.js?v=81", "/llaveros/llavero.js?v=81", "/clics/clic.js?v=81", "/piezas/pieza.js?v=81", "obrero.js?v=81", "mueble.js?v=81", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=81", "modelos/cajonera.jpg?v=81", "modelos/tornillos.jpg?v=81", "modelos/electronica.jpg?v=81", "modelos/rotuladores.jpg?v=81", "modelos/pilas.jpg?v=81", "modelos/pared.jpg?v=81", "modelos/mini.jpg?v=81", "modelos/prueba.jpg?v=81"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
