// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v185',F=["./", "/idiomas.js?v=185", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=185", "/cajas/caja.js?v=185", "/lamparas/lampara.js?v=185", "obrero.js?v=185", "bicho.js?v=185", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=185", "modelos/dragon.jpg?v=185", "modelos/pulpo.jpg?v=185", "modelos/serpiente.jpg?v=185", "modelos/arana.jpg?v=185", "modelos/ajolote.jpg?v=185", "modelos/tiburon.jpg?v=185", "modelos/cocodrilo.jpg?v=185", "modelos/oruga.jpg?v=185", "modelos/ciempies.jpg?v=185", "modelos/hormiga.jpg?v=185", "modelos/cucaracha.jpg?v=185", "modelos/mariquita.jpg?v=185", "modelos/abeja.jpg?v=185", "modelos/escorpion.jpg?v=185", "modelos/cangrejo.jpg?v=185", "modelos/tortuga.jpg?v=185", "modelos/calamar.jpg?v=185", "modelos/manta.jpg?v=185", "modelos/mero.jpg?v=185", "modelos/morena.jpg?v=185", "modelos/fredi.jpg?v=185", "modelos/estrella.jpg?v=185", "modelos/pulpon.jpg?v=185", "modelos/yorkshire.jpg?v=185", "modelos/salchicha.jpg?v=185", "modelos/bulldog.jpg?v=185", "modelos/dalmata.jpg?v=185", "modelos/bestiar.jpg?v=185"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
