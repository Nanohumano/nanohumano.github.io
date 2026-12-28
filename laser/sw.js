// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='laser-v112',F=["./", "/idiomas.js?v=112", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=110", "/cajas/caja.js?v=110", "laser.js?v=110", "modelos/joyero.jpg?v=110", "modelos/cofre.jpg?v=110", "modelos/farol.jpg?v=110", "modelos/arbol.jpg?v=110", "modelos/reloj.jpg?v=110", "modelos/osita.jpg?v=110", "modelos/movil.jpg?v=110", "modelos/escritorio.jpg?v=110", "modelos/tornillos.jpg?v=110", "modelos/te.jpg?v=110", "modelos/lapicero.jpg?v=110", "modelos/cesta.jpg?v=110", "modelos/regalo.jpg?v=110", "modelos/etiquetas.jpg?v=110", "modelos/posavasos.jpg?v=110", "modelos/llaveros.jpg?v=110"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('laser-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/laser/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
