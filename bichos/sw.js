// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v110',F=["./", "/idiomas.js?v=110", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=110", "/cajas/caja.js?v=110", "/lamparas/lampara.js?v=110", "obrero.js?v=110", "bicho.js?v=110", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=110", "modelos/dragon.jpg?v=110", "modelos/pulpo.jpg?v=110", "modelos/serpiente.jpg?v=110", "modelos/arana.jpg?v=110", "modelos/ajolote.jpg?v=110", "modelos/tiburon.jpg?v=110", "modelos/cocodrilo.jpg?v=110", "modelos/oruga.jpg?v=110", "modelos/ciempies.jpg?v=110", "modelos/hormiga.jpg?v=110", "modelos/cucaracha.jpg?v=110", "modelos/mariquita.jpg?v=110", "modelos/abeja.jpg?v=110", "modelos/escorpion.jpg?v=110", "modelos/cangrejo.jpg?v=110", "modelos/tortuga.jpg?v=110", "modelos/calamar.jpg?v=110", "modelos/manta.jpg?v=110", "modelos/mero.jpg?v=110", "modelos/morena.jpg?v=110", "modelos/fredi.jpg?v=110", "modelos/estrella.jpg?v=110", "modelos/pulpon.jpg?v=110"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
