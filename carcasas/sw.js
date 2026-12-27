// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='carcasas-v78',F=["./", "/idiomas.js?v=78", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=78", "/cajas/caja.js?v=78", "/lamparas/lampara.js?v=78", "/llaveros/llavero.js?v=78", "/clics/clic.js?v=78", "/piezas/pieza.js?v=78", "obrero.js?v=78", "carcasa.js?v=78", "/bichos/manifold.js", "/bichos/manifold.wasm", "datos.bin?v=78", "modelos/flexible.jpg?v=78", "modelos/rigida.jpg?v=78", "modelos/marco.jpg?v=78"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carcasas-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/carcasas/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
