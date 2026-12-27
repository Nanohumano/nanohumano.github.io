// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v77',F=["./", "/idiomas.js?v=77", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=75", "/cajas/caja.js?v=75", "lampara.js?v=75", "modelos/bahia.jpg?v=75", "modelos/bosque.jpg?v=75", "modelos/mar.jpg?v=75", "modelos/espacio.jpg?v=75", "modelos/osita.jpg?v=75", "modelos/gatos.jpg?v=75", "modelos/ballena.jpg?v=75", "modelos/dinos.jpg?v=75", "modelos/castillo.jpg?v=75", "modelos/navidad.jpg?v=75", "modelos/molinos.jpg?v=75", "modelos/jardin.jpg?v=75", "modelos/arbolluz.jpg?v=75", "modelos/farol.jpg?v=75", "modelos/farorocas.jpg?v=75", "modelos/boya.jpg?v=75", "modelos/red.jpg?v=75", "modelos/erizo.jpg?v=75", "modelos/caracola.jpg?v=75", "modelos/secreto.jpg?v=75", "modelos/foto.jpg?v=75", "modelos/olas.jpg?v=75", "modelos/espiral.jpg?v=75", "modelos/faro.jpg?v=75", "modelos/seta.jpg?v=75", "modelos/celdas.jpg?v=75", "modelos/poly.jpg?v=75", "modelos/arbol.jpg?v=75", "modelos/mascota.jpg?v=75", "modelos/estrellas.jpg?v=75", "modelos/gota.jpg?v=75"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
