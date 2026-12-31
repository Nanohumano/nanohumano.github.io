// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolas-v167',F=["./", "/idiomas.js?v=167", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=167", "/cajas/caja.js?v=167", "/lamparas/lampara.js?v=167", "/llaveros/llavero.js?v=167", "/clics/clic.js?v=167", "/piezas/pieza.js?v=167", "obrero.js?v=167", "bola.js?v=167", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/remolino.jpg?v=167", "modelos/facetas.jpg?v=167", "modelos/dragon.jpg?v=167", "modelos/trenza.jpg?v=167", "modelos/nombre.jpg?v=167", "modelos/farol.jpg?v=167", "modelos/estrella.jpg?v=167", "modelos/panal.jpg?v=167", "modelos/cebolla.jpg?v=167", "modelos/campana.jpg?v=167", "modelos/copo.jpg?v=167"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
