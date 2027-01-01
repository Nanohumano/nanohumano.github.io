// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v180',F=["./", "/idiomas.js?v=180", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=180", "/cajas/caja.js?v=180", "/lamparas/lampara.js?v=180", "obrero.js?v=180", "bicho.js?v=180", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=180", "modelos/dragon.jpg?v=180", "modelos/pulpo.jpg?v=180", "modelos/serpiente.jpg?v=180", "modelos/arana.jpg?v=180", "modelos/ajolote.jpg?v=180", "modelos/tiburon.jpg?v=180", "modelos/cocodrilo.jpg?v=180", "modelos/oruga.jpg?v=180", "modelos/ciempies.jpg?v=180", "modelos/hormiga.jpg?v=180", "modelos/cucaracha.jpg?v=180", "modelos/mariquita.jpg?v=180", "modelos/abeja.jpg?v=180", "modelos/escorpion.jpg?v=180", "modelos/cangrejo.jpg?v=180", "modelos/tortuga.jpg?v=180", "modelos/calamar.jpg?v=180", "modelos/manta.jpg?v=180", "modelos/mero.jpg?v=180", "modelos/morena.jpg?v=180", "modelos/fredi.jpg?v=180", "modelos/estrella.jpg?v=180", "modelos/pulpon.jpg?v=180", "modelos/yorkshire.jpg?v=180", "modelos/salchicha.jpg?v=180", "modelos/bulldog.jpg?v=180", "modelos/dalmata.jpg?v=180", "modelos/bestiar.jpg?v=180"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
