// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v170',F=["./", "/idiomas.js?v=170", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=170", "/cajas/caja.js?v=170", "/lamparas/lampara.js?v=170", "obrero.js?v=170", "bicho.js?v=170", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=170", "modelos/dragon.jpg?v=170", "modelos/pulpo.jpg?v=170", "modelos/serpiente.jpg?v=170", "modelos/arana.jpg?v=170", "modelos/ajolote.jpg?v=170", "modelos/tiburon.jpg?v=170", "modelos/cocodrilo.jpg?v=170", "modelos/oruga.jpg?v=170", "modelos/ciempies.jpg?v=170", "modelos/hormiga.jpg?v=170", "modelos/cucaracha.jpg?v=170", "modelos/mariquita.jpg?v=170", "modelos/abeja.jpg?v=170", "modelos/escorpion.jpg?v=170", "modelos/cangrejo.jpg?v=170", "modelos/tortuga.jpg?v=170", "modelos/calamar.jpg?v=170", "modelos/manta.jpg?v=170", "modelos/mero.jpg?v=170", "modelos/morena.jpg?v=170", "modelos/fredi.jpg?v=170", "modelos/estrella.jpg?v=170", "modelos/pulpon.jpg?v=170", "modelos/yorkshire.jpg?v=170", "modelos/salchicha.jpg?v=170", "modelos/bulldog.jpg?v=170", "modelos/dalmata.jpg?v=170", "modelos/bestiar.jpg?v=170"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
