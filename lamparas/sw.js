// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v64',F=["./", "/idiomas.js?v=64", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=64", "/cajas/caja.js?v=64", "lampara.js?v=64", "modelos/bahia.jpg?v=64", "modelos/bosque.jpg?v=64", "modelos/mar.jpg?v=64", "modelos/espacio.jpg?v=64", "modelos/osita.jpg?v=64", "modelos/gatos.jpg?v=64", "modelos/ballena.jpg?v=64", "modelos/dinos.jpg?v=64", "modelos/castillo.jpg?v=64", "modelos/navidad.jpg?v=64", "modelos/molinos.jpg?v=64", "modelos/jardin.jpg?v=64", "modelos/secreto.jpg?v=64", "modelos/foto.jpg?v=64", "modelos/olas.jpg?v=64", "modelos/espiral.jpg?v=64", "modelos/faro.jpg?v=64", "modelos/seta.jpg?v=64", "modelos/celdas.jpg?v=64", "modelos/poly.jpg?v=64", "modelos/arbol.jpg?v=64", "modelos/mascota.jpg?v=64", "modelos/estrellas.jpg?v=64", "modelos/gota.jpg?v=64"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
