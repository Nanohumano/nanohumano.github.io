// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v70',F=["./", "/idiomas.js?v=70", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=66", "/cajas/caja.js?v=66", "lampara.js?v=66", "modelos/bahia.jpg?v=66", "modelos/bosque.jpg?v=66", "modelos/mar.jpg?v=66", "modelos/espacio.jpg?v=66", "modelos/osita.jpg?v=66", "modelos/gatos.jpg?v=66", "modelos/ballena.jpg?v=66", "modelos/dinos.jpg?v=66", "modelos/castillo.jpg?v=66", "modelos/navidad.jpg?v=66", "modelos/molinos.jpg?v=66", "modelos/jardin.jpg?v=66", "modelos/arbolluz.jpg?v=66", "modelos/farol.jpg?v=66", "modelos/farorocas.jpg?v=66", "modelos/boya.jpg?v=66", "modelos/red.jpg?v=66", "modelos/erizo.jpg?v=66", "modelos/caracola.jpg?v=66", "modelos/secreto.jpg?v=66", "modelos/foto.jpg?v=66", "modelos/olas.jpg?v=66", "modelos/espiral.jpg?v=66", "modelos/faro.jpg?v=66", "modelos/seta.jpg?v=66", "modelos/celdas.jpg?v=66", "modelos/poly.jpg?v=66", "modelos/arbol.jpg?v=66", "modelos/mascota.jpg?v=66", "modelos/estrellas.jpg?v=66", "modelos/gota.jpg?v=66"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
