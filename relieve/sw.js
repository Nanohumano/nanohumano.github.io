// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='relieve-v191',F=["./", "/idiomas.js?v=191", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=191", "/cajas/caja.js?v=191", "/lamparas/lampara.js?v=191", "/llaveros/llavero.js?v=191", "/clics/clic.js?v=191", "/piezas/pieza.js?v=191", "obrero.js?v=191", "relieve.js?v=191", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/trapa.jpg?v=191", "modelos/impreso.jpg?v=191", "modelos/galatzo.jpg?v=191", "modelos/dragonera.jpg?v=191", "modelos/teide.jpg?v=191", "modelos/cervino.jpg?v=191", "modelos/picos.jpg?v=191", "modelos/montserrat.jpg?v=191"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('relieve-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/relieve/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
