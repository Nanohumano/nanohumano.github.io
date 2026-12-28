// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clics-v117',F=["./", "/idiomas.js?v=117", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=113", "/cajas/caja.js?v=113", "/lamparas/lampara.js?v=113", "/llaveros/llavero.js?v=113", "clic.js?v=113", "modelos/robot.jpg?v=113", "modelos/rana.jpg?v=113", "modelos/nombre.jpg?v=113", "modelos/gato.jpg?v=113", "modelos/fantasma.jpg?v=113", "modelos/oso.jpg?v=113", "modelos/seta.jpg?v=113", "modelos/perro.jpg?v=113", "modelos/corazon.jpg?v=113", "modelos/estrella.jpg?v=113", "modelos/flor.jpg?v=113", "modelos/huella.jpg?v=113"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clics-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clics/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
