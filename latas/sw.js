// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='latas-v183',F=["./", "/idiomas.js?v=183", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=183", "/cajas/caja.js?v=183", "/lamparas/lampara.js?v=183", "/llaveros/llavero.js?v=183", "/clics/clic.js?v=183", "/piezas/pieza.js?v=183", "obrero.js?v=183", "lata.js?v=183", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/oficina.jpg?v=183", "modelos/clips.jpg?v=183", "modelos/tornillos.jpg?v=183", "modelos/cables.jpg?v=183", "modelos/pulpo.jpg?v=183", "modelos/memoria.jpg?v=183", "modelos/amor.jpg?v=183", "modelos/paciencia.jpg?v=183", "modelos/chuches.jpg?v=183", "modelos/nanobot.jpg?v=183", "modelos/monedas.jpg?v=183", "modelos/mini.jpg?v=183"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('latas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/latas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
