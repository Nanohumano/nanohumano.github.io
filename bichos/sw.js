// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v157',F=["./", "/idiomas.js?v=157", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=157", "/cajas/caja.js?v=157", "/lamparas/lampara.js?v=157", "obrero.js?v=157", "bicho.js?v=157", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=157", "modelos/dragon.jpg?v=157", "modelos/pulpo.jpg?v=157", "modelos/serpiente.jpg?v=157", "modelos/arana.jpg?v=157", "modelos/ajolote.jpg?v=157", "modelos/tiburon.jpg?v=157", "modelos/cocodrilo.jpg?v=157", "modelos/oruga.jpg?v=157", "modelos/ciempies.jpg?v=157", "modelos/hormiga.jpg?v=157", "modelos/cucaracha.jpg?v=157", "modelos/mariquita.jpg?v=157", "modelos/abeja.jpg?v=157", "modelos/escorpion.jpg?v=157", "modelos/cangrejo.jpg?v=157", "modelos/tortuga.jpg?v=157", "modelos/calamar.jpg?v=157", "modelos/manta.jpg?v=157", "modelos/mero.jpg?v=157", "modelos/morena.jpg?v=157", "modelos/fredi.jpg?v=157", "modelos/estrella.jpg?v=157", "modelos/pulpon.jpg?v=157"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
