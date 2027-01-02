// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v187',F=["./", "/idiomas.js?v=187", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=187", "/cajas/caja.js?v=187", "/lamparas/lampara.js?v=187", "obrero.js?v=187", "bicho.js?v=187", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=187", "modelos/dragon.jpg?v=187", "modelos/pulpo.jpg?v=187", "modelos/serpiente.jpg?v=187", "modelos/arana.jpg?v=187", "modelos/ajolote.jpg?v=187", "modelos/tiburon.jpg?v=187", "modelos/cocodrilo.jpg?v=187", "modelos/oruga.jpg?v=187", "modelos/ciempies.jpg?v=187", "modelos/hormiga.jpg?v=187", "modelos/cucaracha.jpg?v=187", "modelos/mariquita.jpg?v=187", "modelos/abeja.jpg?v=187", "modelos/escorpion.jpg?v=187", "modelos/cangrejo.jpg?v=187", "modelos/tortuga.jpg?v=187", "modelos/calamar.jpg?v=187", "modelos/manta.jpg?v=187", "modelos/mero.jpg?v=187", "modelos/morena.jpg?v=187", "modelos/fredi.jpg?v=187", "modelos/estrella.jpg?v=187", "modelos/pulpon.jpg?v=187", "modelos/yorkshire.jpg?v=187", "modelos/salchicha.jpg?v=187", "modelos/bulldog.jpg?v=187", "modelos/dalmata.jpg?v=187", "modelos/bestiar.jpg?v=187"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
