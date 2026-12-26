// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v54',F=["./", "/idiomas.js?v=54", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=54", "/cajas/caja.js?v=54", "lampara.js?v=54", "modelos/bahia.jpg?v=54", "modelos/bosque.jpg?v=54", "modelos/mar.jpg?v=54", "modelos/espacio.jpg?v=54", "modelos/secreto.jpg?v=54", "modelos/foto.jpg?v=54", "modelos/olas.jpg?v=54", "modelos/espiral.jpg?v=54", "modelos/faro.jpg?v=54", "modelos/seta.jpg?v=54", "modelos/celdas.jpg?v=54", "modelos/poly.jpg?v=54", "modelos/arbol.jpg?v=54", "modelos/mascota.jpg?v=54", "modelos/estrellas.jpg?v=54", "modelos/gota.jpg?v=54"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
