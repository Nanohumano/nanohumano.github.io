// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolas-v89',F=["./", "/idiomas.js?v=89", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=89", "/cajas/caja.js?v=89", "/lamparas/lampara.js?v=89", "/llaveros/llavero.js?v=89", "/clics/clic.js?v=89", "/piezas/pieza.js?v=89", "obrero.js?v=89", "bola.js?v=89", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/remolino.jpg?v=89", "modelos/facetas.jpg?v=89", "modelos/dragon.jpg?v=89", "modelos/trenza.jpg?v=89", "modelos/nombre.jpg?v=89", "modelos/farol.jpg?v=89", "modelos/estrella.jpg?v=89", "modelos/panal.jpg?v=89", "modelos/cebolla.jpg?v=89", "modelos/campana.jpg?v=89", "modelos/copo.jpg?v=89"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
