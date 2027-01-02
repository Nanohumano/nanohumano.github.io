// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v194',F=["./", "/idiomas.js?v=194", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=194", "/cajas/caja.js?v=194", "/lamparas/lampara.js?v=194", "obrero.js?v=194", "bicho.js?v=194", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=194", "modelos/dragon.jpg?v=194", "modelos/pulpo.jpg?v=194", "modelos/serpiente.jpg?v=194", "modelos/arana.jpg?v=194", "modelos/ajolote.jpg?v=194", "modelos/tiburon.jpg?v=194", "modelos/cocodrilo.jpg?v=194", "modelos/oruga.jpg?v=194", "modelos/ciempies.jpg?v=194", "modelos/hormiga.jpg?v=194", "modelos/cucaracha.jpg?v=194", "modelos/mariquita.jpg?v=194", "modelos/abeja.jpg?v=194", "modelos/escorpion.jpg?v=194", "modelos/cangrejo.jpg?v=194", "modelos/tortuga.jpg?v=194", "modelos/calamar.jpg?v=194", "modelos/manta.jpg?v=194", "modelos/mero.jpg?v=194", "modelos/morena.jpg?v=194", "modelos/fredi.jpg?v=194", "modelos/estrella.jpg?v=194", "modelos/pulpon.jpg?v=194", "modelos/yorkshire.jpg?v=194", "modelos/salchicha.jpg?v=194", "modelos/bulldog.jpg?v=194", "modelos/dalmata.jpg?v=194", "modelos/bestiar.jpg?v=194"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
