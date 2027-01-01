// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v182',F=["./", "/idiomas.js?v=182", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=182", "/cajas/caja.js?v=182", "/lamparas/lampara.js?v=182", "obrero.js?v=182", "bicho.js?v=182", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=182", "modelos/dragon.jpg?v=182", "modelos/pulpo.jpg?v=182", "modelos/serpiente.jpg?v=182", "modelos/arana.jpg?v=182", "modelos/ajolote.jpg?v=182", "modelos/tiburon.jpg?v=182", "modelos/cocodrilo.jpg?v=182", "modelos/oruga.jpg?v=182", "modelos/ciempies.jpg?v=182", "modelos/hormiga.jpg?v=182", "modelos/cucaracha.jpg?v=182", "modelos/mariquita.jpg?v=182", "modelos/abeja.jpg?v=182", "modelos/escorpion.jpg?v=182", "modelos/cangrejo.jpg?v=182", "modelos/tortuga.jpg?v=182", "modelos/calamar.jpg?v=182", "modelos/manta.jpg?v=182", "modelos/mero.jpg?v=182", "modelos/morena.jpg?v=182", "modelos/fredi.jpg?v=182", "modelos/estrella.jpg?v=182", "modelos/pulpon.jpg?v=182", "modelos/yorkshire.jpg?v=182", "modelos/salchicha.jpg?v=182", "modelos/bulldog.jpg?v=182", "modelos/dalmata.jpg?v=182", "modelos/bestiar.jpg?v=182"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
