// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='lamparas-v114',F=["./", "/idiomas.js?v=114", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=113", "/cajas/caja.js?v=113", "lampara.js?v=113", "modelos/bahia.jpg?v=113", "modelos/bosque.jpg?v=113", "modelos/mar.jpg?v=113", "modelos/espacio.jpg?v=113", "modelos/osita.jpg?v=113", "modelos/gatos.jpg?v=113", "modelos/ballena.jpg?v=113", "modelos/dinos.jpg?v=113", "modelos/castillo.jpg?v=113", "modelos/navidad.jpg?v=113", "modelos/molinos.jpg?v=113", "modelos/jardin.jpg?v=113", "modelos/arbolluz.jpg?v=113", "modelos/farol.jpg?v=113", "modelos/farorocas.jpg?v=113", "modelos/boya.jpg?v=113", "modelos/red.jpg?v=113", "modelos/erizo.jpg?v=113", "modelos/caracola.jpg?v=113", "modelos/secreto.jpg?v=113", "modelos/foto.jpg?v=113", "modelos/olas.jpg?v=113", "modelos/espiral.jpg?v=113", "modelos/faro.jpg?v=113", "modelos/seta.jpg?v=113", "modelos/celdas.jpg?v=113", "modelos/poly.jpg?v=113", "modelos/arbol.jpg?v=113", "modelos/mascota.jpg?v=113", "modelos/estrellas.jpg?v=113", "modelos/gota.jpg?v=113"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lamparas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/lamparas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
