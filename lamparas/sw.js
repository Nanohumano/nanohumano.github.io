// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v97',F=["./", "/idiomas.js?v=97", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=97", "/cajas/caja.js?v=97", "lampara.js?v=97", "modelos/bahia.jpg?v=97", "modelos/bosque.jpg?v=97", "modelos/mar.jpg?v=97", "modelos/espacio.jpg?v=97", "modelos/osita.jpg?v=97", "modelos/gatos.jpg?v=97", "modelos/ballena.jpg?v=97", "modelos/dinos.jpg?v=97", "modelos/castillo.jpg?v=97", "modelos/navidad.jpg?v=97", "modelos/molinos.jpg?v=97", "modelos/jardin.jpg?v=97", "modelos/arbolluz.jpg?v=97", "modelos/farol.jpg?v=97", "modelos/farorocas.jpg?v=97", "modelos/boya.jpg?v=97", "modelos/red.jpg?v=97", "modelos/erizo.jpg?v=97", "modelos/caracola.jpg?v=97", "modelos/secreto.jpg?v=97", "modelos/foto.jpg?v=97", "modelos/olas.jpg?v=97", "modelos/espiral.jpg?v=97", "modelos/faro.jpg?v=97", "modelos/seta.jpg?v=97", "modelos/celdas.jpg?v=97", "modelos/poly.jpg?v=97", "modelos/arbol.jpg?v=97", "modelos/mascota.jpg?v=97", "modelos/estrellas.jpg?v=97", "modelos/gota.jpg?v=97"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
