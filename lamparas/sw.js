// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v35',F=["./", "/idiomas.js?v=35", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=35", "/cajas/caja.js?v=35", "lampara.js?v=35", "modelos/secreto.jpg?v=35", "modelos/foto.jpg?v=35", "modelos/olas.jpg?v=35", "modelos/espiral.jpg?v=35", "modelos/faro.jpg?v=35", "modelos/seta.jpg?v=35", "modelos/celdas.jpg?v=35", "modelos/poly.jpg?v=35", "modelos/arbol.jpg?v=35", "modelos/mascota.jpg?v=35", "modelos/estrellas.jpg?v=35", "modelos/gota.jpg?v=35"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
