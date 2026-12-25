// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='laser-v28',F=["./", "/idiomas.js?v=28", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=28", "/cajas/caja.js?v=28", "laser.js?v=28", "modelos/joyero.jpg?v=28", "modelos/cofre.jpg?v=28", "modelos/farol.jpg?v=28", "modelos/arbol.jpg?v=28", "modelos/reloj.jpg?v=28", "modelos/osita.jpg?v=28", "modelos/movil.jpg?v=28", "modelos/escritorio.jpg?v=28", "modelos/tornillos.jpg?v=28", "modelos/te.jpg?v=28", "modelos/lapicero.jpg?v=28", "modelos/cesta.jpg?v=28", "modelos/regalo.jpg?v=28", "modelos/etiquetas.jpg?v=28", "modelos/posavasos.jpg?v=28", "modelos/llaveros.jpg?v=28"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('laser-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/laser/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
