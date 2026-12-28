// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='letreros-v113',F=["./", "/idiomas.js?v=113", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=113", "/cajas/caja.js?v=113", "/lamparas/lampara.js?v=113", "/llaveros/llavero.js?v=113", "/clics/clic.js?v=113", "/piezas/pieza.js?v=113", "obrero.js?v=113", "letrero.js?v=113", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/lucia.jpg?v=113", "modelos/nanobot.jpg?v=113", "modelos/gaming.jpg?v=113", "modelos/bar.jpg?v=113", "modelos/bebe.jpg?v=113", "modelos/boda.jpg?v=113", "modelos/negocio.jpg?v=113", "modelos/amor.jpg?v=113"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('letreros-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/letreros/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
