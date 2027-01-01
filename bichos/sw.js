// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v184',F=["./", "/idiomas.js?v=184", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=184", "/cajas/caja.js?v=184", "/lamparas/lampara.js?v=184", "obrero.js?v=184", "bicho.js?v=184", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=184", "modelos/dragon.jpg?v=184", "modelos/pulpo.jpg?v=184", "modelos/serpiente.jpg?v=184", "modelos/arana.jpg?v=184", "modelos/ajolote.jpg?v=184", "modelos/tiburon.jpg?v=184", "modelos/cocodrilo.jpg?v=184", "modelos/oruga.jpg?v=184", "modelos/ciempies.jpg?v=184", "modelos/hormiga.jpg?v=184", "modelos/cucaracha.jpg?v=184", "modelos/mariquita.jpg?v=184", "modelos/abeja.jpg?v=184", "modelos/escorpion.jpg?v=184", "modelos/cangrejo.jpg?v=184", "modelos/tortuga.jpg?v=184", "modelos/calamar.jpg?v=184", "modelos/manta.jpg?v=184", "modelos/mero.jpg?v=184", "modelos/morena.jpg?v=184", "modelos/fredi.jpg?v=184", "modelos/estrella.jpg?v=184", "modelos/pulpon.jpg?v=184", "modelos/yorkshire.jpg?v=184", "modelos/salchicha.jpg?v=184", "modelos/bulldog.jpg?v=184", "modelos/dalmata.jpg?v=184", "modelos/bestiar.jpg?v=184"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
