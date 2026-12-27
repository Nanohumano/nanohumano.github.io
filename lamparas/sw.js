// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v81',F=["./", "/idiomas.js?v=81", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=79", "/cajas/caja.js?v=79", "lampara.js?v=79", "modelos/bahia.jpg?v=79", "modelos/bosque.jpg?v=79", "modelos/mar.jpg?v=79", "modelos/espacio.jpg?v=79", "modelos/osita.jpg?v=79", "modelos/gatos.jpg?v=79", "modelos/ballena.jpg?v=79", "modelos/dinos.jpg?v=79", "modelos/castillo.jpg?v=79", "modelos/navidad.jpg?v=79", "modelos/molinos.jpg?v=79", "modelos/jardin.jpg?v=79", "modelos/arbolluz.jpg?v=79", "modelos/farol.jpg?v=79", "modelos/farorocas.jpg?v=79", "modelos/boya.jpg?v=79", "modelos/red.jpg?v=79", "modelos/erizo.jpg?v=79", "modelos/caracola.jpg?v=79", "modelos/secreto.jpg?v=79", "modelos/foto.jpg?v=79", "modelos/olas.jpg?v=79", "modelos/espiral.jpg?v=79", "modelos/faro.jpg?v=79", "modelos/seta.jpg?v=79", "modelos/celdas.jpg?v=79", "modelos/poly.jpg?v=79", "modelos/arbol.jpg?v=79", "modelos/mascota.jpg?v=79", "modelos/estrellas.jpg?v=79", "modelos/gota.jpg?v=79"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
