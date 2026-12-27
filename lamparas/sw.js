// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v103',F=["./", "/idiomas.js?v=103", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=98", "/cajas/caja.js?v=98", "lampara.js?v=98", "modelos/bahia.jpg?v=98", "modelos/bosque.jpg?v=98", "modelos/mar.jpg?v=98", "modelos/espacio.jpg?v=98", "modelos/osita.jpg?v=98", "modelos/gatos.jpg?v=98", "modelos/ballena.jpg?v=98", "modelos/dinos.jpg?v=98", "modelos/castillo.jpg?v=98", "modelos/navidad.jpg?v=98", "modelos/molinos.jpg?v=98", "modelos/jardin.jpg?v=98", "modelos/arbolluz.jpg?v=98", "modelos/farol.jpg?v=98", "modelos/farorocas.jpg?v=98", "modelos/boya.jpg?v=98", "modelos/red.jpg?v=98", "modelos/erizo.jpg?v=98", "modelos/caracola.jpg?v=98", "modelos/secreto.jpg?v=98", "modelos/foto.jpg?v=98", "modelos/olas.jpg?v=98", "modelos/espiral.jpg?v=98", "modelos/faro.jpg?v=98", "modelos/seta.jpg?v=98", "modelos/celdas.jpg?v=98", "modelos/poly.jpg?v=98", "modelos/arbol.jpg?v=98", "modelos/mascota.jpg?v=98", "modelos/estrellas.jpg?v=98", "modelos/gota.jpg?v=98"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
