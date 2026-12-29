// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='latas-v143',F=["./", "/idiomas.js?v=143", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=143", "/cajas/caja.js?v=143", "/lamparas/lampara.js?v=143", "/llaveros/llavero.js?v=143", "/clics/clic.js?v=143", "/piezas/pieza.js?v=143", "obrero.js?v=143", "lata.js?v=143", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/oficina.jpg?v=143", "modelos/clips.jpg?v=143", "modelos/tornillos.jpg?v=143", "modelos/cables.jpg?v=143", "modelos/pulpo.jpg?v=143", "modelos/memoria.jpg?v=143", "modelos/amor.jpg?v=143", "modelos/paciencia.jpg?v=143", "modelos/chuches.jpg?v=143", "modelos/nanobot.jpg?v=143", "modelos/monedas.jpg?v=143", "modelos/mini.jpg?v=143"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('latas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/latas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
