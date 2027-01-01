// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v178',F=["./", "/idiomas.js?v=178", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=178", "/cajas/caja.js?v=178", "/lamparas/lampara.js?v=178", "obrero.js?v=178", "bicho.js?v=178", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=178", "modelos/dragon.jpg?v=178", "modelos/pulpo.jpg?v=178", "modelos/serpiente.jpg?v=178", "modelos/arana.jpg?v=178", "modelos/ajolote.jpg?v=178", "modelos/tiburon.jpg?v=178", "modelos/cocodrilo.jpg?v=178", "modelos/oruga.jpg?v=178", "modelos/ciempies.jpg?v=178", "modelos/hormiga.jpg?v=178", "modelos/cucaracha.jpg?v=178", "modelos/mariquita.jpg?v=178", "modelos/abeja.jpg?v=178", "modelos/escorpion.jpg?v=178", "modelos/cangrejo.jpg?v=178", "modelos/tortuga.jpg?v=178", "modelos/calamar.jpg?v=178", "modelos/manta.jpg?v=178", "modelos/mero.jpg?v=178", "modelos/morena.jpg?v=178", "modelos/fredi.jpg?v=178", "modelos/estrella.jpg?v=178", "modelos/pulpon.jpg?v=178", "modelos/yorkshire.jpg?v=178", "modelos/salchicha.jpg?v=178", "modelos/bulldog.jpg?v=178", "modelos/dalmata.jpg?v=178", "modelos/bestiar.jpg?v=178"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
