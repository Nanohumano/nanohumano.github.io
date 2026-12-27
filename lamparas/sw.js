// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v89',F=["./", "/idiomas.js?v=89", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=87", "/cajas/caja.js?v=87", "lampara.js?v=87", "modelos/bahia.jpg?v=87", "modelos/bosque.jpg?v=87", "modelos/mar.jpg?v=87", "modelos/espacio.jpg?v=87", "modelos/osita.jpg?v=87", "modelos/gatos.jpg?v=87", "modelos/ballena.jpg?v=87", "modelos/dinos.jpg?v=87", "modelos/castillo.jpg?v=87", "modelos/navidad.jpg?v=87", "modelos/molinos.jpg?v=87", "modelos/jardin.jpg?v=87", "modelos/arbolluz.jpg?v=87", "modelos/farol.jpg?v=87", "modelos/farorocas.jpg?v=87", "modelos/boya.jpg?v=87", "modelos/red.jpg?v=87", "modelos/erizo.jpg?v=87", "modelos/caracola.jpg?v=87", "modelos/secreto.jpg?v=87", "modelos/foto.jpg?v=87", "modelos/olas.jpg?v=87", "modelos/espiral.jpg?v=87", "modelos/faro.jpg?v=87", "modelos/seta.jpg?v=87", "modelos/celdas.jpg?v=87", "modelos/poly.jpg?v=87", "modelos/arbol.jpg?v=87", "modelos/mascota.jpg?v=87", "modelos/estrellas.jpg?v=87", "modelos/gota.jpg?v=87"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
