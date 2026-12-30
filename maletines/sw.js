// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v153',F=["./", "/idiomas.js?v=153", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=153", "/cajas/caja.js?v=153", "/lamparas/lampara.js?v=153", "obrero.js?v=153", "maletin.js?v=153", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=153", "modelos/camara.jpg?v=153", "modelos/taller.jpg?v=153", "modelos/botiquin.jpg?v=153", "modelos/dron.jpg?v=153", "modelos/cuadros.jpg?v=153", "modelos/pilas.jpg?v=153", "modelos/puntas.jpg?v=153", "modelos/pesca.jpg?v=153", "modelos/tesoros.jpg?v=153", "modelos/campo.jpg?v=153"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
