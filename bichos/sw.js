// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v169',F=["./", "/idiomas.js?v=169", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=169", "/cajas/caja.js?v=169", "/lamparas/lampara.js?v=169", "obrero.js?v=169", "bicho.js?v=169", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=169", "modelos/dragon.jpg?v=169", "modelos/pulpo.jpg?v=169", "modelos/serpiente.jpg?v=169", "modelos/arana.jpg?v=169", "modelos/ajolote.jpg?v=169", "modelos/tiburon.jpg?v=169", "modelos/cocodrilo.jpg?v=169", "modelos/oruga.jpg?v=169", "modelos/ciempies.jpg?v=169", "modelos/hormiga.jpg?v=169", "modelos/cucaracha.jpg?v=169", "modelos/mariquita.jpg?v=169", "modelos/abeja.jpg?v=169", "modelos/escorpion.jpg?v=169", "modelos/cangrejo.jpg?v=169", "modelos/tortuga.jpg?v=169", "modelos/calamar.jpg?v=169", "modelos/manta.jpg?v=169", "modelos/mero.jpg?v=169", "modelos/morena.jpg?v=169", "modelos/fredi.jpg?v=169", "modelos/estrella.jpg?v=169", "modelos/pulpon.jpg?v=169", "modelos/yorkshire.jpg?v=169", "modelos/salchicha.jpg?v=169", "modelos/bulldog.jpg?v=169", "modelos/dalmata.jpg?v=169", "modelos/bestiar.jpg?v=169"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
