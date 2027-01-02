// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='monstruos-v189',F=["./", "/idiomas.js?v=189", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=189", "/cajas/caja.js?v=189", "/lamparas/lampara.js?v=189", "/llaveros/llavero.js?v=189", "/clics/clic.js?v=189", "/piezas/pieza.js?v=189", "obrero.js?v=189", "monstruo.js?v=189", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/glup.jpg?v=189", "modelos/mina.jpg?v=189", "modelos/tuco.jpg?v=189", "modelos/siesta.jpg?v=189", "modelos/chispa.jpg?v=189", "modelos/uno.jpg?v=189", "modelos/loco.jpg?v=189", "modelos/susto.jpg?v=189", "modelos/toribio.jpg?v=189", "modelos/brotin.jpg?v=189", "modelos/miron.jpg?v=189", "modelos/ramiro.jpg?v=189", "modelos/grenas.jpg?v=189", "modelos/trufa.jpg?v=189", "modelos/vampi.jpg?v=189", "modelos/brasas.jpg?v=189", "modelos/copito.jpg?v=189", "modelos/pisto.jpg?v=189", "modelos/luna.jpg?v=189", "modelos/majo.jpg?v=189", "modelos/banyeta.jpg?v=189", "modelos/sutge.jpg?v=189", "modelos/caliu.jpg?v=189"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monstruos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/monstruos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
