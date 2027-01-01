// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v179',F=["./", "/idiomas.js?v=179", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=179", "/cajas/caja.js?v=179", "/lamparas/lampara.js?v=179", "obrero.js?v=179", "bicho.js?v=179", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=179", "modelos/dragon.jpg?v=179", "modelos/pulpo.jpg?v=179", "modelos/serpiente.jpg?v=179", "modelos/arana.jpg?v=179", "modelos/ajolote.jpg?v=179", "modelos/tiburon.jpg?v=179", "modelos/cocodrilo.jpg?v=179", "modelos/oruga.jpg?v=179", "modelos/ciempies.jpg?v=179", "modelos/hormiga.jpg?v=179", "modelos/cucaracha.jpg?v=179", "modelos/mariquita.jpg?v=179", "modelos/abeja.jpg?v=179", "modelos/escorpion.jpg?v=179", "modelos/cangrejo.jpg?v=179", "modelos/tortuga.jpg?v=179", "modelos/calamar.jpg?v=179", "modelos/manta.jpg?v=179", "modelos/mero.jpg?v=179", "modelos/morena.jpg?v=179", "modelos/fredi.jpg?v=179", "modelos/estrella.jpg?v=179", "modelos/pulpon.jpg?v=179", "modelos/yorkshire.jpg?v=179", "modelos/salchicha.jpg?v=179", "modelos/bulldog.jpg?v=179", "modelos/dalmata.jpg?v=179", "modelos/bestiar.jpg?v=179"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
