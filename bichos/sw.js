// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v188',F=["./", "/idiomas.js?v=188", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=188", "/cajas/caja.js?v=188", "/lamparas/lampara.js?v=188", "obrero.js?v=188", "bicho.js?v=188", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=188", "modelos/dragon.jpg?v=188", "modelos/pulpo.jpg?v=188", "modelos/serpiente.jpg?v=188", "modelos/arana.jpg?v=188", "modelos/ajolote.jpg?v=188", "modelos/tiburon.jpg?v=188", "modelos/cocodrilo.jpg?v=188", "modelos/oruga.jpg?v=188", "modelos/ciempies.jpg?v=188", "modelos/hormiga.jpg?v=188", "modelos/cucaracha.jpg?v=188", "modelos/mariquita.jpg?v=188", "modelos/abeja.jpg?v=188", "modelos/escorpion.jpg?v=188", "modelos/cangrejo.jpg?v=188", "modelos/tortuga.jpg?v=188", "modelos/calamar.jpg?v=188", "modelos/manta.jpg?v=188", "modelos/mero.jpg?v=188", "modelos/morena.jpg?v=188", "modelos/fredi.jpg?v=188", "modelos/estrella.jpg?v=188", "modelos/pulpon.jpg?v=188", "modelos/yorkshire.jpg?v=188", "modelos/salchicha.jpg?v=188", "modelos/bulldog.jpg?v=188", "modelos/dalmata.jpg?v=188", "modelos/bestiar.jpg?v=188"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
