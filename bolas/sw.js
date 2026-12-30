// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolas-v161',F=["./", "/idiomas.js?v=161", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=161", "/cajas/caja.js?v=161", "/lamparas/lampara.js?v=161", "/llaveros/llavero.js?v=161", "/clics/clic.js?v=161", "/piezas/pieza.js?v=161", "obrero.js?v=161", "bola.js?v=161", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/remolino.jpg?v=161", "modelos/facetas.jpg?v=161", "modelos/dragon.jpg?v=161", "modelos/trenza.jpg?v=161", "modelos/nombre.jpg?v=161", "modelos/farol.jpg?v=161", "modelos/estrella.jpg?v=161", "modelos/panal.jpg?v=161", "modelos/cebolla.jpg?v=161", "modelos/campana.jpg?v=161", "modelos/copo.jpg?v=161"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
