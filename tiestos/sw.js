// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='tiestos-v184',F=["./", "/idiomas.js?v=184", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=184", "/cajas/caja.js?v=184", "/lamparas/lampara.js?v=184", "obrero.js?v=184", "tiesto.js?v=184", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/trio.jpg?v=184", "modelos/secreto.jpg?v=184", "modelos/joyas.jpg?v=184", "modelos/tulipan.jpg?v=184", "modelos/uno.jpg?v=184", "modelos/diamante.jpg?v=184", "modelos/cara.jpg?v=184", "modelos/familia.jpg?v=184", "modelos/espiral.jpg?v=184", "modelos/trebol.jpg?v=184", "modelos/tejido.jpg?v=184"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiestos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/tiestos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
