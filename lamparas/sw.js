// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v34',F=["./", "/idiomas.js?v=34", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=34", "/cajas/caja.js?v=34", "lampara.js?v=34", "modelos/secreto.jpg?v=34", "modelos/foto.jpg?v=34", "modelos/olas.jpg?v=34", "modelos/espiral.jpg?v=34", "modelos/faro.jpg?v=34", "modelos/seta.jpg?v=34", "modelos/celdas.jpg?v=34", "modelos/poly.jpg?v=34", "modelos/arbol.jpg?v=34", "modelos/mascota.jpg?v=34", "modelos/estrellas.jpg?v=34", "modelos/gota.jpg?v=34"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
