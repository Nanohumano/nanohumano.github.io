// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='munecos-v138',F=["./", "/idiomas.js?v=138", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=138", "/cajas/caja.js?v=138", "/lamparas/lampara.js?v=138", "/llaveros/llavero.js?v=138", "/clics/clic.js?v=138", "/piezas/pieza.js?v=138", "obrero.js?v=138", "nanito.js?v=138", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/hugo.jpg?v=138", "modelos/vega.jpg?v=138", "modelos/mateo.jpg?v=138", "modelos/aina.jpg?v=138", "modelos/bruno.jpg?v=138", "modelos/clara.jpg?v=138", "modelos/nora.jpg?v=138", "modelos/ivan.jpg?v=138"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('munecos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/munecos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
