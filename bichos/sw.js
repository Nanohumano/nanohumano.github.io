// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v156',F=["./", "/idiomas.js?v=156", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=156", "/cajas/caja.js?v=156", "/lamparas/lampara.js?v=156", "obrero.js?v=156", "bicho.js?v=156", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=156", "modelos/dragon.jpg?v=156", "modelos/pulpo.jpg?v=156", "modelos/serpiente.jpg?v=156", "modelos/arana.jpg?v=156", "modelos/ajolote.jpg?v=156", "modelos/tiburon.jpg?v=156", "modelos/cocodrilo.jpg?v=156", "modelos/oruga.jpg?v=156", "modelos/ciempies.jpg?v=156", "modelos/hormiga.jpg?v=156", "modelos/cucaracha.jpg?v=156", "modelos/mariquita.jpg?v=156", "modelos/abeja.jpg?v=156", "modelos/escorpion.jpg?v=156", "modelos/cangrejo.jpg?v=156", "modelos/tortuga.jpg?v=156", "modelos/calamar.jpg?v=156", "modelos/manta.jpg?v=156", "modelos/mero.jpg?v=156", "modelos/morena.jpg?v=156", "modelos/fredi.jpg?v=156", "modelos/estrella.jpg?v=156", "modelos/pulpon.jpg?v=156"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
