// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v168',F=["./", "/idiomas.js?v=168", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=168", "/cajas/caja.js?v=168", "/lamparas/lampara.js?v=168", "obrero.js?v=168", "bicho.js?v=168", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=168", "modelos/dragon.jpg?v=168", "modelos/pulpo.jpg?v=168", "modelos/serpiente.jpg?v=168", "modelos/arana.jpg?v=168", "modelos/ajolote.jpg?v=168", "modelos/tiburon.jpg?v=168", "modelos/cocodrilo.jpg?v=168", "modelos/oruga.jpg?v=168", "modelos/ciempies.jpg?v=168", "modelos/hormiga.jpg?v=168", "modelos/cucaracha.jpg?v=168", "modelos/mariquita.jpg?v=168", "modelos/abeja.jpg?v=168", "modelos/escorpion.jpg?v=168", "modelos/cangrejo.jpg?v=168", "modelos/tortuga.jpg?v=168", "modelos/calamar.jpg?v=168", "modelos/manta.jpg?v=168", "modelos/mero.jpg?v=168", "modelos/morena.jpg?v=168", "modelos/fredi.jpg?v=168", "modelos/estrella.jpg?v=168", "modelos/pulpon.jpg?v=168", "modelos/yorkshire.jpg?v=168", "modelos/salchicha.jpg?v=168", "modelos/bulldog.jpg?v=168", "modelos/dalmata.jpg?v=168", "modelos/bestiar.jpg?v=168"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
