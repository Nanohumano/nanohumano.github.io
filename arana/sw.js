// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='arana-v175',F=["./", "/idiomas.js?v=175", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=175", "/cajas/caja.js?v=175", "/lamparas/lampara.js?v=175", "/llaveros/llavero.js?v=175", "/clics/clic.js?v=175", "/piezas/pieza.js?v=175", "obrero.js?v=175", "arana.js?v=175", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/nh.jpg?v=175", "modelos/clips.jpg?v=175", "modelos/roja.jpg?v=175", "modelos/salto.jpg?v=175", "modelos/peque.jpg?v=175", "modelos/gigante.jpg?v=175"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('arana-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/arana/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
