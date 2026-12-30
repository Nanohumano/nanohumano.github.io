// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v151',F=["./", "/idiomas.js?v=151", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=151", "/cajas/caja.js?v=151", "/lamparas/lampara.js?v=151", "/llaveros/llavero.js?v=151", "/clics/clic.js?v=151", "/piezas/pieza.js?v=151", "obrero.js?v=151", "mueble.js?v=151", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=151", "modelos/cajonera.jpg?v=151", "modelos/tornillos.jpg?v=151", "modelos/electronica.jpg?v=151", "modelos/rotuladores.jpg?v=151", "modelos/pilas.jpg?v=151", "modelos/pared.jpg?v=151", "modelos/mini.jpg?v=151", "modelos/prueba.jpg?v=151"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
