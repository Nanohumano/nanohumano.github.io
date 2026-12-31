// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v167',F=["./", "/idiomas.js?v=167", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=167", "/cajas/caja.js?v=167", "/lamparas/lampara.js?v=167", "obrero.js?v=167", "bicho.js?v=167", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=167", "modelos/dragon.jpg?v=167", "modelos/pulpo.jpg?v=167", "modelos/serpiente.jpg?v=167", "modelos/arana.jpg?v=167", "modelos/ajolote.jpg?v=167", "modelos/tiburon.jpg?v=167", "modelos/cocodrilo.jpg?v=167", "modelos/oruga.jpg?v=167", "modelos/ciempies.jpg?v=167", "modelos/hormiga.jpg?v=167", "modelos/cucaracha.jpg?v=167", "modelos/mariquita.jpg?v=167", "modelos/abeja.jpg?v=167", "modelos/escorpion.jpg?v=167", "modelos/cangrejo.jpg?v=167", "modelos/tortuga.jpg?v=167", "modelos/calamar.jpg?v=167", "modelos/manta.jpg?v=167", "modelos/mero.jpg?v=167", "modelos/morena.jpg?v=167", "modelos/fredi.jpg?v=167", "modelos/estrella.jpg?v=167", "modelos/pulpon.jpg?v=167", "modelos/yorkshire.jpg?v=167", "modelos/salchicha.jpg?v=167", "modelos/bulldog.jpg?v=167", "modelos/dalmata.jpg?v=167", "modelos/bestiar.jpg?v=167"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
