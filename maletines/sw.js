// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v169',F=["./", "/idiomas.js?v=169", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=169", "/cajas/caja.js?v=169", "/lamparas/lampara.js?v=169", "obrero.js?v=169", "maletin.js?v=169", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=169", "modelos/camara.jpg?v=169", "modelos/taller.jpg?v=169", "modelos/botiquin.jpg?v=169", "modelos/dron.jpg?v=169", "modelos/cuadros.jpg?v=169", "modelos/pilas.jpg?v=169", "modelos/puntas.jpg?v=169", "modelos/pesca.jpg?v=169", "modelos/tesoros.jpg?v=169", "modelos/campo.jpg?v=169"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
