// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='latas-v157',F=["./", "/idiomas.js?v=157", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=157", "/cajas/caja.js?v=157", "/lamparas/lampara.js?v=157", "/llaveros/llavero.js?v=157", "/clics/clic.js?v=157", "/piezas/pieza.js?v=157", "obrero.js?v=157", "lata.js?v=157", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/oficina.jpg?v=157", "modelos/clips.jpg?v=157", "modelos/tornillos.jpg?v=157", "modelos/cables.jpg?v=157", "modelos/pulpo.jpg?v=157", "modelos/memoria.jpg?v=157", "modelos/amor.jpg?v=157", "modelos/paciencia.jpg?v=157", "modelos/chuches.jpg?v=157", "modelos/nanobot.jpg?v=157", "modelos/monedas.jpg?v=157", "modelos/mini.jpg?v=157"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('latas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/latas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
