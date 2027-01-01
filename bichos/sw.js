// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v174',F=["./", "/idiomas.js?v=174", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=174", "/cajas/caja.js?v=174", "/lamparas/lampara.js?v=174", "obrero.js?v=174", "bicho.js?v=174", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=174", "modelos/dragon.jpg?v=174", "modelos/pulpo.jpg?v=174", "modelos/serpiente.jpg?v=174", "modelos/arana.jpg?v=174", "modelos/ajolote.jpg?v=174", "modelos/tiburon.jpg?v=174", "modelos/cocodrilo.jpg?v=174", "modelos/oruga.jpg?v=174", "modelos/ciempies.jpg?v=174", "modelos/hormiga.jpg?v=174", "modelos/cucaracha.jpg?v=174", "modelos/mariquita.jpg?v=174", "modelos/abeja.jpg?v=174", "modelos/escorpion.jpg?v=174", "modelos/cangrejo.jpg?v=174", "modelos/tortuga.jpg?v=174", "modelos/calamar.jpg?v=174", "modelos/manta.jpg?v=174", "modelos/mero.jpg?v=174", "modelos/morena.jpg?v=174", "modelos/fredi.jpg?v=174", "modelos/estrella.jpg?v=174", "modelos/pulpon.jpg?v=174", "modelos/yorkshire.jpg?v=174", "modelos/salchicha.jpg?v=174", "modelos/bulldog.jpg?v=174", "modelos/dalmata.jpg?v=174", "modelos/bestiar.jpg?v=174"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
