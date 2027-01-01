// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v172',F=["./", "/idiomas.js?v=172", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=172", "/cajas/caja.js?v=172", "/lamparas/lampara.js?v=172", "obrero.js?v=172", "maletin.js?v=172", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=172", "modelos/camara.jpg?v=172", "modelos/taller.jpg?v=172", "modelos/botiquin.jpg?v=172", "modelos/dron.jpg?v=172", "modelos/cuadros.jpg?v=172", "modelos/pilas.jpg?v=172", "modelos/puntas.jpg?v=172", "modelos/pesca.jpg?v=172", "modelos/tesoros.jpg?v=172", "modelos/campo.jpg?v=172"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
