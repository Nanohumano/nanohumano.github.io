// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='plegables-v193',F=["./", "/idiomas.js?v=193", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=193", "/cajas/caja.js?v=193", "/lamparas/lampara.js?v=193", "/llaveros/llavero.js?v=193", "/clics/clic.js?v=193", "/piezas/pieza.js?v=193", "obrero.js?v=193", "plegable.js?v=193", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanobot.jpg?v=193", "modelos/llaves.jpg?v=193", "modelos/cable.jpg?v=193", "modelos/cascos.jpg?v=193", "modelos/pareja.jpg?v=193", "modelos/correa.jpg?v=193", "modelos/nevera.jpg?v=193", "modelos/taller.jpg?v=193", "modelos/entrada.jpg?v=193"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plegables-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/plegables/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
