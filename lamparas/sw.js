// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v31',F=["./", "/idiomas.js?v=31", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=31", "/cajas/caja.js?v=31", "lampara.js?v=31", "modelos/secreto.jpg?v=31", "modelos/foto.jpg?v=31", "modelos/olas.jpg?v=31", "modelos/espiral.jpg?v=31", "modelos/faro.jpg?v=31", "modelos/seta.jpg?v=31", "modelos/celdas.jpg?v=31", "modelos/poly.jpg?v=31", "modelos/arbol.jpg?v=31", "modelos/mascota.jpg?v=31", "modelos/estrellas.jpg?v=31", "modelos/gota.jpg?v=31"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
