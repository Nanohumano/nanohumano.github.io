// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='maletines-v180',F=["./", "/idiomas.js?v=180", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=180", "/cajas/caja.js?v=180", "/lamparas/lampara.js?v=180", "obrero.js?v=180", "maletin.js?v=180", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nanohumano.jpg?v=180", "modelos/camara.jpg?v=180", "modelos/taller.jpg?v=180", "modelos/botiquin.jpg?v=180", "modelos/dron.jpg?v=180", "modelos/cuadros.jpg?v=180", "modelos/pilas.jpg?v=180", "modelos/puntas.jpg?v=180", "modelos/pesca.jpg?v=180", "modelos/tesoros.jpg?v=180", "modelos/campo.jpg?v=180"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maletines-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/maletines/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
