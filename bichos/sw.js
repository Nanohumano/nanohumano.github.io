// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v192',F=["./", "/idiomas.js?v=192", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=192", "/cajas/caja.js?v=192", "/lamparas/lampara.js?v=192", "obrero.js?v=192", "bicho.js?v=192", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=192", "modelos/dragon.jpg?v=192", "modelos/pulpo.jpg?v=192", "modelos/serpiente.jpg?v=192", "modelos/arana.jpg?v=192", "modelos/ajolote.jpg?v=192", "modelos/tiburon.jpg?v=192", "modelos/cocodrilo.jpg?v=192", "modelos/oruga.jpg?v=192", "modelos/ciempies.jpg?v=192", "modelos/hormiga.jpg?v=192", "modelos/cucaracha.jpg?v=192", "modelos/mariquita.jpg?v=192", "modelos/abeja.jpg?v=192", "modelos/escorpion.jpg?v=192", "modelos/cangrejo.jpg?v=192", "modelos/tortuga.jpg?v=192", "modelos/calamar.jpg?v=192", "modelos/manta.jpg?v=192", "modelos/mero.jpg?v=192", "modelos/morena.jpg?v=192", "modelos/fredi.jpg?v=192", "modelos/estrella.jpg?v=192", "modelos/pulpon.jpg?v=192", "modelos/yorkshire.jpg?v=192", "modelos/salchicha.jpg?v=192", "modelos/bulldog.jpg?v=192", "modelos/dalmata.jpg?v=192", "modelos/bestiar.jpg?v=192"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
