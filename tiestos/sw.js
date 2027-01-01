// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='tiestos-v175',F=["./", "/idiomas.js?v=175", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=175", "/cajas/caja.js?v=175", "/lamparas/lampara.js?v=175", "obrero.js?v=175", "tiesto.js?v=175", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/trio.jpg?v=175", "modelos/secreto.jpg?v=175", "modelos/joyas.jpg?v=175", "modelos/tulipan.jpg?v=175", "modelos/uno.jpg?v=175", "modelos/diamante.jpg?v=175", "modelos/cara.jpg?v=175", "modelos/familia.jpg?v=175", "modelos/espiral.jpg?v=175", "modelos/trebol.jpg?v=175", "modelos/tejido.jpg?v=175"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiestos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/tiestos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
