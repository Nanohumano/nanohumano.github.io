// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v48',F=["./", "/idiomas.js?v=48", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=48", "/cajas/caja.js?v=48", "/lamparas/lampara.js?v=48", "obrero.js?v=48", "bicho.js?v=48", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=48", "modelos/dragon.jpg?v=48", "modelos/pulpo.jpg?v=48", "modelos/serpiente.jpg?v=48", "modelos/arana.jpg?v=48", "modelos/ajolote.jpg?v=48", "modelos/tiburon.jpg?v=48", "modelos/cocodrilo.jpg?v=48", "modelos/oruga.jpg?v=48", "modelos/ciempies.jpg?v=48", "modelos/hormiga.jpg?v=48", "modelos/cucaracha.jpg?v=48", "modelos/mariquita.jpg?v=48", "modelos/abeja.jpg?v=48", "modelos/escorpion.jpg?v=48", "modelos/cangrejo.jpg?v=48", "modelos/tortuga.jpg?v=48"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
