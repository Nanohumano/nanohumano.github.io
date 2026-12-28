// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='plegables-v128',F=["./", "/idiomas.js?v=128", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=128", "/cajas/caja.js?v=128", "/lamparas/lampara.js?v=128", "/llaveros/llavero.js?v=128", "/clics/clic.js?v=128", "/piezas/pieza.js?v=128", "obrero.js?v=128", "plegable.js?v=128", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanobot.jpg?v=128", "modelos/llaves.jpg?v=128", "modelos/cable.jpg?v=128", "modelos/cascos.jpg?v=128", "modelos/pareja.jpg?v=128", "modelos/correa.jpg?v=128", "modelos/nevera.jpg?v=128", "modelos/taller.jpg?v=128", "modelos/entrada.jpg?v=128"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plegables-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/plegables/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
