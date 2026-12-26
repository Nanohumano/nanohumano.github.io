// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v46',F=["./", "/idiomas.js?v=47", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=46", "/cajas/caja.js?v=46", "/lamparas/lampara.js?v=46", "obrero.js?v=46", "bicho.js?v=46", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=46", "modelos/dragon.jpg?v=46", "modelos/pulpo.jpg?v=46", "modelos/serpiente.jpg?v=46", "modelos/arana.jpg?v=46", "modelos/ajolote.jpg?v=46", "modelos/tiburon.jpg?v=46", "modelos/cocodrilo.jpg?v=46", "modelos/ciempies.jpg?v=46"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
