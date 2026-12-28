// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v107',F=["./", "/idiomas.js?v=107", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=105", "/cajas/caja.js?v=105", "lampara.js?v=105", "modelos/bahia.jpg?v=105", "modelos/bosque.jpg?v=105", "modelos/mar.jpg?v=105", "modelos/espacio.jpg?v=105", "modelos/osita.jpg?v=105", "modelos/gatos.jpg?v=105", "modelos/ballena.jpg?v=105", "modelos/dinos.jpg?v=105", "modelos/castillo.jpg?v=105", "modelos/navidad.jpg?v=105", "modelos/molinos.jpg?v=105", "modelos/jardin.jpg?v=105", "modelos/arbolluz.jpg?v=105", "modelos/farol.jpg?v=105", "modelos/farorocas.jpg?v=105", "modelos/boya.jpg?v=105", "modelos/red.jpg?v=105", "modelos/erizo.jpg?v=105", "modelos/caracola.jpg?v=105", "modelos/secreto.jpg?v=105", "modelos/foto.jpg?v=105", "modelos/olas.jpg?v=105", "modelos/espiral.jpg?v=105", "modelos/faro.jpg?v=105", "modelos/seta.jpg?v=105", "modelos/celdas.jpg?v=105", "modelos/poly.jpg?v=105", "modelos/arbol.jpg?v=105", "modelos/mascota.jpg?v=105", "modelos/estrellas.jpg?v=105", "modelos/gota.jpg?v=105"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
