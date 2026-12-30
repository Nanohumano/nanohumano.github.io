// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v163',F=["./", "/idiomas.js?v=163", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=163", "/cajas/caja.js?v=163", "/lamparas/lampara.js?v=163", "obrero.js?v=163", "bicho.js?v=163", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=163", "modelos/dragon.jpg?v=163", "modelos/pulpo.jpg?v=163", "modelos/serpiente.jpg?v=163", "modelos/arana.jpg?v=163", "modelos/ajolote.jpg?v=163", "modelos/tiburon.jpg?v=163", "modelos/cocodrilo.jpg?v=163", "modelos/oruga.jpg?v=163", "modelos/ciempies.jpg?v=163", "modelos/hormiga.jpg?v=163", "modelos/cucaracha.jpg?v=163", "modelos/mariquita.jpg?v=163", "modelos/abeja.jpg?v=163", "modelos/escorpion.jpg?v=163", "modelos/cangrejo.jpg?v=163", "modelos/tortuga.jpg?v=163", "modelos/calamar.jpg?v=163", "modelos/manta.jpg?v=163", "modelos/mero.jpg?v=163", "modelos/morena.jpg?v=163", "modelos/fredi.jpg?v=163", "modelos/estrella.jpg?v=163", "modelos/pulpon.jpg?v=163"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
