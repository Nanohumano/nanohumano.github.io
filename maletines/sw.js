// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v154',F=["./", "/idiomas.js?v=154", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=154", "/cajas/caja.js?v=154", "/lamparas/lampara.js?v=154", "obrero.js?v=154", "maletin.js?v=154", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=154", "modelos/camara.jpg?v=154", "modelos/taller.jpg?v=154", "modelos/botiquin.jpg?v=154", "modelos/dron.jpg?v=154", "modelos/cuadros.jpg?v=154", "modelos/pilas.jpg?v=154", "modelos/puntas.jpg?v=154", "modelos/pesca.jpg?v=154", "modelos/tesoros.jpg?v=154", "modelos/campo.jpg?v=154"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
