// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v193',F=["./", "/idiomas.js?v=193", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=193", "/cajas/caja.js?v=193", "/lamparas/lampara.js?v=193", "obrero.js?v=193", "bicho.js?v=193", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=193", "modelos/dragon.jpg?v=193", "modelos/pulpo.jpg?v=193", "modelos/serpiente.jpg?v=193", "modelos/arana.jpg?v=193", "modelos/ajolote.jpg?v=193", "modelos/tiburon.jpg?v=193", "modelos/cocodrilo.jpg?v=193", "modelos/oruga.jpg?v=193", "modelos/ciempies.jpg?v=193", "modelos/hormiga.jpg?v=193", "modelos/cucaracha.jpg?v=193", "modelos/mariquita.jpg?v=193", "modelos/abeja.jpg?v=193", "modelos/escorpion.jpg?v=193", "modelos/cangrejo.jpg?v=193", "modelos/tortuga.jpg?v=193", "modelos/calamar.jpg?v=193", "modelos/manta.jpg?v=193", "modelos/mero.jpg?v=193", "modelos/morena.jpg?v=193", "modelos/fredi.jpg?v=193", "modelos/estrella.jpg?v=193", "modelos/pulpon.jpg?v=193", "modelos/yorkshire.jpg?v=193", "modelos/salchicha.jpg?v=193", "modelos/bulldog.jpg?v=193", "modelos/dalmata.jpg?v=193", "modelos/bestiar.jpg?v=193"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
