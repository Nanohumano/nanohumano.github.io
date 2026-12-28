// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v111',F=["./", "/idiomas.js?v=111", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=110", "/cajas/caja.js?v=110", "lampara.js?v=110", "modelos/bahia.jpg?v=110", "modelos/bosque.jpg?v=110", "modelos/mar.jpg?v=110", "modelos/espacio.jpg?v=110", "modelos/osita.jpg?v=110", "modelos/gatos.jpg?v=110", "modelos/ballena.jpg?v=110", "modelos/dinos.jpg?v=110", "modelos/castillo.jpg?v=110", "modelos/navidad.jpg?v=110", "modelos/molinos.jpg?v=110", "modelos/jardin.jpg?v=110", "modelos/arbolluz.jpg?v=110", "modelos/farol.jpg?v=110", "modelos/farorocas.jpg?v=110", "modelos/boya.jpg?v=110", "modelos/red.jpg?v=110", "modelos/erizo.jpg?v=110", "modelos/caracola.jpg?v=110", "modelos/secreto.jpg?v=110", "modelos/foto.jpg?v=110", "modelos/olas.jpg?v=110", "modelos/espiral.jpg?v=110", "modelos/faro.jpg?v=110", "modelos/seta.jpg?v=110", "modelos/celdas.jpg?v=110", "modelos/poly.jpg?v=110", "modelos/arbol.jpg?v=110", "modelos/mascota.jpg?v=110", "modelos/estrellas.jpg?v=110", "modelos/gota.jpg?v=110"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
