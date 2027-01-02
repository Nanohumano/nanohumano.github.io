// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v186',F=["./", "/idiomas.js?v=186", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=186", "/cajas/caja.js?v=186", "/lamparas/lampara.js?v=186", "obrero.js?v=186", "bicho.js?v=186", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=186", "modelos/dragon.jpg?v=186", "modelos/pulpo.jpg?v=186", "modelos/serpiente.jpg?v=186", "modelos/arana.jpg?v=186", "modelos/ajolote.jpg?v=186", "modelos/tiburon.jpg?v=186", "modelos/cocodrilo.jpg?v=186", "modelos/oruga.jpg?v=186", "modelos/ciempies.jpg?v=186", "modelos/hormiga.jpg?v=186", "modelos/cucaracha.jpg?v=186", "modelos/mariquita.jpg?v=186", "modelos/abeja.jpg?v=186", "modelos/escorpion.jpg?v=186", "modelos/cangrejo.jpg?v=186", "modelos/tortuga.jpg?v=186", "modelos/calamar.jpg?v=186", "modelos/manta.jpg?v=186", "modelos/mero.jpg?v=186", "modelos/morena.jpg?v=186", "modelos/fredi.jpg?v=186", "modelos/estrella.jpg?v=186", "modelos/pulpon.jpg?v=186", "modelos/yorkshire.jpg?v=186", "modelos/salchicha.jpg?v=186", "modelos/bulldog.jpg?v=186", "modelos/dalmata.jpg?v=186", "modelos/bestiar.jpg?v=186"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
