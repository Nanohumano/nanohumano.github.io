// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clics-v147',F=["./", "/idiomas.js?v=147", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=120", "/cajas/caja.js?v=120", "/lamparas/lampara.js?v=120", "/llaveros/llavero.js?v=120", "clic.js?v=120", "modelos/robot.jpg?v=120", "modelos/rana.jpg?v=120", "modelos/nombre.jpg?v=120", "modelos/gato.jpg?v=120", "modelos/fantasma.jpg?v=120", "modelos/oso.jpg?v=120", "modelos/seta.jpg?v=120", "modelos/perro.jpg?v=120", "modelos/corazon.jpg?v=120", "modelos/estrella.jpg?v=120", "modelos/flor.jpg?v=120", "modelos/huella.jpg?v=120"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clics-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clics/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
