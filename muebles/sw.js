// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='muebles-v146',F=["./", "/idiomas.js?v=146", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=146", "/cajas/caja.js?v=146", "/lamparas/lampara.js?v=146", "/llaveros/llavero.js?v=146", "/clics/clic.js?v=146", "/piezas/pieza.js?v=146", "obrero.js?v=146", "mueble.js?v=146", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/taller.jpg?v=146", "modelos/cajonera.jpg?v=146", "modelos/tornillos.jpg?v=146", "modelos/electronica.jpg?v=146", "modelos/rotuladores.jpg?v=146", "modelos/pilas.jpg?v=146", "modelos/pared.jpg?v=146", "modelos/mini.jpg?v=146", "modelos/prueba.jpg?v=146"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/muebles/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
