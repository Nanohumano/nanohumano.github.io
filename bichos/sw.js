// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v183',F=["./", "/idiomas.js?v=183", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=183", "/cajas/caja.js?v=183", "/lamparas/lampara.js?v=183", "obrero.js?v=183", "bicho.js?v=183", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=183", "modelos/dragon.jpg?v=183", "modelos/pulpo.jpg?v=183", "modelos/serpiente.jpg?v=183", "modelos/arana.jpg?v=183", "modelos/ajolote.jpg?v=183", "modelos/tiburon.jpg?v=183", "modelos/cocodrilo.jpg?v=183", "modelos/oruga.jpg?v=183", "modelos/ciempies.jpg?v=183", "modelos/hormiga.jpg?v=183", "modelos/cucaracha.jpg?v=183", "modelos/mariquita.jpg?v=183", "modelos/abeja.jpg?v=183", "modelos/escorpion.jpg?v=183", "modelos/cangrejo.jpg?v=183", "modelos/tortuga.jpg?v=183", "modelos/calamar.jpg?v=183", "modelos/manta.jpg?v=183", "modelos/mero.jpg?v=183", "modelos/morena.jpg?v=183", "modelos/fredi.jpg?v=183", "modelos/estrella.jpg?v=183", "modelos/pulpon.jpg?v=183", "modelos/yorkshire.jpg?v=183", "modelos/salchicha.jpg?v=183", "modelos/bulldog.jpg?v=183", "modelos/dalmata.jpg?v=183", "modelos/bestiar.jpg?v=183"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
