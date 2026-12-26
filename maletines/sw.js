// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v65',F=["./", "/idiomas.js?v=65", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=61", "/cajas/caja.js?v=61", "/lamparas/lampara.js?v=61", "obrero.js?v=61", "maletin.js?v=61", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=61", "modelos/taller.jpg?v=61", "modelos/botiquin.jpg?v=61", "modelos/dron.jpg?v=61", "modelos/cuadros.jpg?v=61", "modelos/pilas.jpg?v=61", "modelos/puntas.jpg?v=61", "modelos/pesca.jpg?v=61", "modelos/tesoros.jpg?v=61", "modelos/campo.jpg?v=61"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
