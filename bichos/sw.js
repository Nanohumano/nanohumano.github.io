// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v81',F=["./", "/idiomas.js?v=81", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=79", "/cajas/caja.js?v=79", "/lamparas/lampara.js?v=79", "obrero.js?v=79", "bicho.js?v=79", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=79", "modelos/dragon.jpg?v=79", "modelos/pulpo.jpg?v=79", "modelos/serpiente.jpg?v=79", "modelos/arana.jpg?v=79", "modelos/ajolote.jpg?v=79", "modelos/tiburon.jpg?v=79", "modelos/cocodrilo.jpg?v=79", "modelos/oruga.jpg?v=79", "modelos/ciempies.jpg?v=79", "modelos/hormiga.jpg?v=79", "modelos/cucaracha.jpg?v=79", "modelos/mariquita.jpg?v=79", "modelos/abeja.jpg?v=79", "modelos/escorpion.jpg?v=79", "modelos/cangrejo.jpg?v=79", "modelos/tortuga.jpg?v=79", "modelos/calamar.jpg?v=79", "modelos/manta.jpg?v=79", "modelos/mero.jpg?v=79", "modelos/morena.jpg?v=79", "modelos/fredi.jpg?v=79", "modelos/estrella.jpg?v=79", "modelos/pulpon.jpg?v=79"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
