// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolas-v139',F=["./", "/idiomas.js?v=139", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=139", "/cajas/caja.js?v=139", "/lamparas/lampara.js?v=139", "/llaveros/llavero.js?v=139", "/clics/clic.js?v=139", "/piezas/pieza.js?v=139", "obrero.js?v=139", "bola.js?v=139", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/remolino.jpg?v=139", "modelos/facetas.jpg?v=139", "modelos/dragon.jpg?v=139", "modelos/trenza.jpg?v=139", "modelos/nombre.jpg?v=139", "modelos/farol.jpg?v=139", "modelos/estrella.jpg?v=139", "modelos/panal.jpg?v=139", "modelos/cebolla.jpg?v=139", "modelos/campana.jpg?v=139", "modelos/copo.jpg?v=139"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
