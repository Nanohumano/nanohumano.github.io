// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v171',F=["./", "/idiomas.js?v=171", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=171", "/cajas/caja.js?v=171", "/lamparas/lampara.js?v=171", "obrero.js?v=171", "bicho.js?v=171", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=171", "modelos/dragon.jpg?v=171", "modelos/pulpo.jpg?v=171", "modelos/serpiente.jpg?v=171", "modelos/arana.jpg?v=171", "modelos/ajolote.jpg?v=171", "modelos/tiburon.jpg?v=171", "modelos/cocodrilo.jpg?v=171", "modelos/oruga.jpg?v=171", "modelos/ciempies.jpg?v=171", "modelos/hormiga.jpg?v=171", "modelos/cucaracha.jpg?v=171", "modelos/mariquita.jpg?v=171", "modelos/abeja.jpg?v=171", "modelos/escorpion.jpg?v=171", "modelos/cangrejo.jpg?v=171", "modelos/tortuga.jpg?v=171", "modelos/calamar.jpg?v=171", "modelos/manta.jpg?v=171", "modelos/mero.jpg?v=171", "modelos/morena.jpg?v=171", "modelos/fredi.jpg?v=171", "modelos/estrella.jpg?v=171", "modelos/pulpon.jpg?v=171", "modelos/yorkshire.jpg?v=171", "modelos/salchicha.jpg?v=171", "modelos/bulldog.jpg?v=171", "modelos/dalmata.jpg?v=171", "modelos/bestiar.jpg?v=171"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
