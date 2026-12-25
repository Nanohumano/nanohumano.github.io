// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='laser-v38',F=["./", "/idiomas.js?v=38", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=38", "/cajas/caja.js?v=38", "laser.js?v=38", "modelos/joyero.jpg?v=38", "modelos/cofre.jpg?v=38", "modelos/farol.jpg?v=38", "modelos/arbol.jpg?v=38", "modelos/reloj.jpg?v=38", "modelos/osita.jpg?v=38", "modelos/movil.jpg?v=38", "modelos/escritorio.jpg?v=38", "modelos/tornillos.jpg?v=38", "modelos/te.jpg?v=38", "modelos/lapicero.jpg?v=38", "modelos/cesta.jpg?v=38", "modelos/regalo.jpg?v=38", "modelos/etiquetas.jpg?v=38", "modelos/posavasos.jpg?v=38", "modelos/llaveros.jpg?v=38"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('laser-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/laser/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
