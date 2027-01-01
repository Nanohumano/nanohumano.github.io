// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v175',F=["./", "/idiomas.js?v=175", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=175", "/cajas/caja.js?v=175", "/lamparas/lampara.js?v=175", "obrero.js?v=175", "bicho.js?v=175", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=175", "modelos/dragon.jpg?v=175", "modelos/pulpo.jpg?v=175", "modelos/serpiente.jpg?v=175", "modelos/arana.jpg?v=175", "modelos/ajolote.jpg?v=175", "modelos/tiburon.jpg?v=175", "modelos/cocodrilo.jpg?v=175", "modelos/oruga.jpg?v=175", "modelos/ciempies.jpg?v=175", "modelos/hormiga.jpg?v=175", "modelos/cucaracha.jpg?v=175", "modelos/mariquita.jpg?v=175", "modelos/abeja.jpg?v=175", "modelos/escorpion.jpg?v=175", "modelos/cangrejo.jpg?v=175", "modelos/tortuga.jpg?v=175", "modelos/calamar.jpg?v=175", "modelos/manta.jpg?v=175", "modelos/mero.jpg?v=175", "modelos/morena.jpg?v=175", "modelos/fredi.jpg?v=175", "modelos/estrella.jpg?v=175", "modelos/pulpon.jpg?v=175", "modelos/yorkshire.jpg?v=175", "modelos/salchicha.jpg?v=175", "modelos/bulldog.jpg?v=175", "modelos/dalmata.jpg?v=175", "modelos/bestiar.jpg?v=175"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
