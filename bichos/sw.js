// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v173',F=["./", "/idiomas.js?v=173", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=173", "/cajas/caja.js?v=173", "/lamparas/lampara.js?v=173", "obrero.js?v=173", "bicho.js?v=173", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=173", "modelos/dragon.jpg?v=173", "modelos/pulpo.jpg?v=173", "modelos/serpiente.jpg?v=173", "modelos/arana.jpg?v=173", "modelos/ajolote.jpg?v=173", "modelos/tiburon.jpg?v=173", "modelos/cocodrilo.jpg?v=173", "modelos/oruga.jpg?v=173", "modelos/ciempies.jpg?v=173", "modelos/hormiga.jpg?v=173", "modelos/cucaracha.jpg?v=173", "modelos/mariquita.jpg?v=173", "modelos/abeja.jpg?v=173", "modelos/escorpion.jpg?v=173", "modelos/cangrejo.jpg?v=173", "modelos/tortuga.jpg?v=173", "modelos/calamar.jpg?v=173", "modelos/manta.jpg?v=173", "modelos/mero.jpg?v=173", "modelos/morena.jpg?v=173", "modelos/fredi.jpg?v=173", "modelos/estrella.jpg?v=173", "modelos/pulpon.jpg?v=173", "modelos/yorkshire.jpg?v=173", "modelos/salchicha.jpg?v=173", "modelos/bulldog.jpg?v=173", "modelos/dalmata.jpg?v=173", "modelos/bestiar.jpg?v=173"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
