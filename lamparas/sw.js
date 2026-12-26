// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v74',F=["./", "/idiomas.js?v=74", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=72", "/cajas/caja.js?v=72", "lampara.js?v=72", "modelos/bahia.jpg?v=72", "modelos/bosque.jpg?v=72", "modelos/mar.jpg?v=72", "modelos/espacio.jpg?v=72", "modelos/osita.jpg?v=72", "modelos/gatos.jpg?v=72", "modelos/ballena.jpg?v=72", "modelos/dinos.jpg?v=72", "modelos/castillo.jpg?v=72", "modelos/navidad.jpg?v=72", "modelos/molinos.jpg?v=72", "modelos/jardin.jpg?v=72", "modelos/arbolluz.jpg?v=72", "modelos/farol.jpg?v=72", "modelos/farorocas.jpg?v=72", "modelos/boya.jpg?v=72", "modelos/red.jpg?v=72", "modelos/erizo.jpg?v=72", "modelos/caracola.jpg?v=72", "modelos/secreto.jpg?v=72", "modelos/foto.jpg?v=72", "modelos/olas.jpg?v=72", "modelos/espiral.jpg?v=72", "modelos/faro.jpg?v=72", "modelos/seta.jpg?v=72", "modelos/celdas.jpg?v=72", "modelos/poly.jpg?v=72", "modelos/arbol.jpg?v=72", "modelos/mascota.jpg?v=72", "modelos/estrellas.jpg?v=72", "modelos/gota.jpg?v=72"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
