// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v172',F=["./", "/idiomas.js?v=172", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=172", "/cajas/caja.js?v=172", "/lamparas/lampara.js?v=172", "obrero.js?v=172", "bicho.js?v=172", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=172", "modelos/dragon.jpg?v=172", "modelos/pulpo.jpg?v=172", "modelos/serpiente.jpg?v=172", "modelos/arana.jpg?v=172", "modelos/ajolote.jpg?v=172", "modelos/tiburon.jpg?v=172", "modelos/cocodrilo.jpg?v=172", "modelos/oruga.jpg?v=172", "modelos/ciempies.jpg?v=172", "modelos/hormiga.jpg?v=172", "modelos/cucaracha.jpg?v=172", "modelos/mariquita.jpg?v=172", "modelos/abeja.jpg?v=172", "modelos/escorpion.jpg?v=172", "modelos/cangrejo.jpg?v=172", "modelos/tortuga.jpg?v=172", "modelos/calamar.jpg?v=172", "modelos/manta.jpg?v=172", "modelos/mero.jpg?v=172", "modelos/morena.jpg?v=172", "modelos/fredi.jpg?v=172", "modelos/estrella.jpg?v=172", "modelos/pulpon.jpg?v=172", "modelos/yorkshire.jpg?v=172", "modelos/salchicha.jpg?v=172", "modelos/bulldog.jpg?v=172", "modelos/dalmata.jpg?v=172", "modelos/bestiar.jpg?v=172"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
