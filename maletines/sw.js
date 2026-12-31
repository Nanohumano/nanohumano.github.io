// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v166',F=["./", "/idiomas.js?v=166", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=166", "/cajas/caja.js?v=166", "/lamparas/lampara.js?v=166", "obrero.js?v=166", "maletin.js?v=166", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=166", "modelos/camara.jpg?v=166", "modelos/taller.jpg?v=166", "modelos/botiquin.jpg?v=166", "modelos/dron.jpg?v=166", "modelos/cuadros.jpg?v=166", "modelos/pilas.jpg?v=166", "modelos/puntas.jpg?v=166", "modelos/pesca.jpg?v=166", "modelos/tesoros.jpg?v=166", "modelos/campo.jpg?v=166"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
