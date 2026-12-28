// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='munecos-v104',F=["./", "/idiomas.js?v=104", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=104", "/cajas/caja.js?v=104", "/lamparas/lampara.js?v=104", "/llaveros/llavero.js?v=104", "/clics/clic.js?v=104", "/piezas/pieza.js?v=104", "obrero.js?v=104", "nanito.js?v=104", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/hugo.jpg?v=104", "modelos/marina.jpg?v=104", "modelos/astro.jpg?v=104", "modelos/buzo.jpg?v=104", "modelos/piloto.jpg?v=104", "modelos/obra.jpg?v=104", "modelos/monte.jpg?v=104", "modelos/remo.jpg?v=104", "modelos/clara.jpg?v=104", "modelos/socorro.jpg?v=104"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('munecos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/munecos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
