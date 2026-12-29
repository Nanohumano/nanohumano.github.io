// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v140',F=["./", "/idiomas.js?v=140", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=120", "/cajas/caja.js?v=120", "/lamparas/lampara.js?v=120", "obrero.js?v=120", "bicho.js?v=120", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=120", "modelos/dragon.jpg?v=120", "modelos/pulpo.jpg?v=120", "modelos/serpiente.jpg?v=120", "modelos/arana.jpg?v=120", "modelos/ajolote.jpg?v=120", "modelos/tiburon.jpg?v=120", "modelos/cocodrilo.jpg?v=120", "modelos/oruga.jpg?v=120", "modelos/ciempies.jpg?v=120", "modelos/hormiga.jpg?v=120", "modelos/cucaracha.jpg?v=120", "modelos/mariquita.jpg?v=120", "modelos/abeja.jpg?v=120", "modelos/escorpion.jpg?v=120", "modelos/cangrejo.jpg?v=120", "modelos/tortuga.jpg?v=120", "modelos/calamar.jpg?v=120", "modelos/manta.jpg?v=120", "modelos/mero.jpg?v=120", "modelos/morena.jpg?v=120", "modelos/fredi.jpg?v=120", "modelos/estrella.jpg?v=120", "modelos/pulpon.jpg?v=120"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
