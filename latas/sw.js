// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='latas-v159',F=["./", "/idiomas.js?v=159", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=159", "/cajas/caja.js?v=159", "/lamparas/lampara.js?v=159", "/llaveros/llavero.js?v=159", "/clics/clic.js?v=159", "/piezas/pieza.js?v=159", "obrero.js?v=159", "lata.js?v=159", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/oficina.jpg?v=159", "modelos/clips.jpg?v=159", "modelos/tornillos.jpg?v=159", "modelos/cables.jpg?v=159", "modelos/pulpo.jpg?v=159", "modelos/memoria.jpg?v=159", "modelos/amor.jpg?v=159", "modelos/paciencia.jpg?v=159", "modelos/chuches.jpg?v=159", "modelos/nanobot.jpg?v=159", "modelos/monedas.jpg?v=159", "modelos/mini.jpg?v=159"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('latas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/latas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
