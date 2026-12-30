// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='latas-v165',F=["./", "/idiomas.js?v=165", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=165", "/cajas/caja.js?v=165", "/lamparas/lampara.js?v=165", "/llaveros/llavero.js?v=165", "/clics/clic.js?v=165", "/piezas/pieza.js?v=165", "obrero.js?v=165", "lata.js?v=165", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/oficina.jpg?v=165", "modelos/clips.jpg?v=165", "modelos/tornillos.jpg?v=165", "modelos/cables.jpg?v=165", "modelos/pulpo.jpg?v=165", "modelos/memoria.jpg?v=165", "modelos/amor.jpg?v=165", "modelos/paciencia.jpg?v=165", "modelos/chuches.jpg?v=165", "modelos/nanobot.jpg?v=165", "modelos/monedas.jpg?v=165", "modelos/mini.jpg?v=165"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('latas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/latas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
