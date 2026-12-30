// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='mesita-v156',F=["./", "/idiomas.js?v=156", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=156", "/cajas/caja.js?v=156", "/lamparas/lampara.js?v=156", "mesita.js?v=156", "modelos/completa.jpg?v=156", "modelos/pequena.jpg?v=156", "modelos/sincable.jpg?v=156", "modelos/tumbada.jpg?v=156", "modelos/gafas.jpg?v=156", "modelos/bandeja.jpg?v=156"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mesita-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/mesita/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
