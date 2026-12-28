// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolas-v115',F=["./", "/idiomas.js?v=115", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=115", "/cajas/caja.js?v=115", "/lamparas/lampara.js?v=115", "/llaveros/llavero.js?v=115", "/clics/clic.js?v=115", "/piezas/pieza.js?v=115", "obrero.js?v=115", "bola.js?v=115", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/remolino.jpg?v=115", "modelos/facetas.jpg?v=115", "modelos/dragon.jpg?v=115", "modelos/trenza.jpg?v=115", "modelos/nombre.jpg?v=115", "modelos/farol.jpg?v=115", "modelos/estrella.jpg?v=115", "modelos/panal.jpg?v=115", "modelos/cebolla.jpg?v=115", "modelos/campana.jpg?v=115", "modelos/copo.jpg?v=115"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
