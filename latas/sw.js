// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='latas-v168',F=["./", "/idiomas.js?v=168", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=168", "/cajas/caja.js?v=168", "/lamparas/lampara.js?v=168", "/llaveros/llavero.js?v=168", "/clics/clic.js?v=168", "/piezas/pieza.js?v=168", "obrero.js?v=168", "lata.js?v=168", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/oficina.jpg?v=168", "modelos/clips.jpg?v=168", "modelos/tornillos.jpg?v=168", "modelos/cables.jpg?v=168", "modelos/pulpo.jpg?v=168", "modelos/memoria.jpg?v=168", "modelos/amor.jpg?v=168", "modelos/paciencia.jpg?v=168", "modelos/chuches.jpg?v=168", "modelos/nanobot.jpg?v=168", "modelos/monedas.jpg?v=168", "modelos/mini.jpg?v=168"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('latas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/latas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
