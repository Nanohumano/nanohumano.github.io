// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v147',F=["./", "/idiomas.js?v=147", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=147", "/cajas/caja.js?v=147", "/lamparas/lampara.js?v=147", "obrero.js?v=147", "maletin.js?v=147", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=147", "modelos/camara.jpg?v=147", "modelos/taller.jpg?v=147", "modelos/botiquin.jpg?v=147", "modelos/dron.jpg?v=147", "modelos/cuadros.jpg?v=147", "modelos/pilas.jpg?v=147", "modelos/puntas.jpg?v=147", "modelos/pesca.jpg?v=147", "modelos/tesoros.jpg?v=147", "modelos/campo.jpg?v=147"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
