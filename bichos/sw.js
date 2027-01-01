// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v181',F=["./", "/idiomas.js?v=181", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=181", "/cajas/caja.js?v=181", "/lamparas/lampara.js?v=181", "obrero.js?v=181", "bicho.js?v=181", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=181", "modelos/dragon.jpg?v=181", "modelos/pulpo.jpg?v=181", "modelos/serpiente.jpg?v=181", "modelos/arana.jpg?v=181", "modelos/ajolote.jpg?v=181", "modelos/tiburon.jpg?v=181", "modelos/cocodrilo.jpg?v=181", "modelos/oruga.jpg?v=181", "modelos/ciempies.jpg?v=181", "modelos/hormiga.jpg?v=181", "modelos/cucaracha.jpg?v=181", "modelos/mariquita.jpg?v=181", "modelos/abeja.jpg?v=181", "modelos/escorpion.jpg?v=181", "modelos/cangrejo.jpg?v=181", "modelos/tortuga.jpg?v=181", "modelos/calamar.jpg?v=181", "modelos/manta.jpg?v=181", "modelos/mero.jpg?v=181", "modelos/morena.jpg?v=181", "modelos/fredi.jpg?v=181", "modelos/estrella.jpg?v=181", "modelos/pulpon.jpg?v=181", "modelos/yorkshire.jpg?v=181", "modelos/salchicha.jpg?v=181", "modelos/bulldog.jpg?v=181", "modelos/dalmata.jpg?v=181", "modelos/bestiar.jpg?v=181"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
