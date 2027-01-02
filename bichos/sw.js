// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v191',F=["./", "/idiomas.js?v=191", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=191", "/cajas/caja.js?v=191", "/lamparas/lampara.js?v=191", "obrero.js?v=191", "bicho.js?v=191", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=191", "modelos/dragon.jpg?v=191", "modelos/pulpo.jpg?v=191", "modelos/serpiente.jpg?v=191", "modelos/arana.jpg?v=191", "modelos/ajolote.jpg?v=191", "modelos/tiburon.jpg?v=191", "modelos/cocodrilo.jpg?v=191", "modelos/oruga.jpg?v=191", "modelos/ciempies.jpg?v=191", "modelos/hormiga.jpg?v=191", "modelos/cucaracha.jpg?v=191", "modelos/mariquita.jpg?v=191", "modelos/abeja.jpg?v=191", "modelos/escorpion.jpg?v=191", "modelos/cangrejo.jpg?v=191", "modelos/tortuga.jpg?v=191", "modelos/calamar.jpg?v=191", "modelos/manta.jpg?v=191", "modelos/mero.jpg?v=191", "modelos/morena.jpg?v=191", "modelos/fredi.jpg?v=191", "modelos/estrella.jpg?v=191", "modelos/pulpon.jpg?v=191", "modelos/yorkshire.jpg?v=191", "modelos/salchicha.jpg?v=191", "modelos/bulldog.jpg?v=191", "modelos/dalmata.jpg?v=191", "modelos/bestiar.jpg?v=191"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
