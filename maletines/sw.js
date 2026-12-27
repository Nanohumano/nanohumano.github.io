// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v88',F=["./", "/idiomas.js?v=88", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=86", "/cajas/caja.js?v=86", "/lamparas/lampara.js?v=86", "obrero.js?v=86", "maletin.js?v=86", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=86", "modelos/taller.jpg?v=86", "modelos/botiquin.jpg?v=86", "modelos/dron.jpg?v=86", "modelos/cuadros.jpg?v=86", "modelos/pilas.jpg?v=86", "modelos/puntas.jpg?v=86", "modelos/pesca.jpg?v=86", "modelos/tesoros.jpg?v=86", "modelos/campo.jpg?v=86"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
