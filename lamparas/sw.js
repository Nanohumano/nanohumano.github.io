// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v104',F=["./", "/idiomas.js?v=104", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=104", "/cajas/caja.js?v=104", "lampara.js?v=104", "modelos/bahia.jpg?v=104", "modelos/bosque.jpg?v=104", "modelos/mar.jpg?v=104", "modelos/espacio.jpg?v=104", "modelos/osita.jpg?v=104", "modelos/gatos.jpg?v=104", "modelos/ballena.jpg?v=104", "modelos/dinos.jpg?v=104", "modelos/castillo.jpg?v=104", "modelos/navidad.jpg?v=104", "modelos/molinos.jpg?v=104", "modelos/jardin.jpg?v=104", "modelos/arbolluz.jpg?v=104", "modelos/farol.jpg?v=104", "modelos/farorocas.jpg?v=104", "modelos/boya.jpg?v=104", "modelos/red.jpg?v=104", "modelos/erizo.jpg?v=104", "modelos/caracola.jpg?v=104", "modelos/secreto.jpg?v=104", "modelos/foto.jpg?v=104", "modelos/olas.jpg?v=104", "modelos/espiral.jpg?v=104", "modelos/faro.jpg?v=104", "modelos/seta.jpg?v=104", "modelos/celdas.jpg?v=104", "modelos/poly.jpg?v=104", "modelos/arbol.jpg?v=104", "modelos/mascota.jpg?v=104", "modelos/estrellas.jpg?v=104", "modelos/gota.jpg?v=104"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
