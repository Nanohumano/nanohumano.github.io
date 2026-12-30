// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v153',F=["./", "/idiomas.js?v=153", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=153", "/cajas/caja.js?v=153", "/lamparas/lampara.js?v=153", "obrero.js?v=153", "bicho.js?v=153", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=153", "modelos/dragon.jpg?v=153", "modelos/pulpo.jpg?v=153", "modelos/serpiente.jpg?v=153", "modelos/arana.jpg?v=153", "modelos/ajolote.jpg?v=153", "modelos/tiburon.jpg?v=153", "modelos/cocodrilo.jpg?v=153", "modelos/oruga.jpg?v=153", "modelos/ciempies.jpg?v=153", "modelos/hormiga.jpg?v=153", "modelos/cucaracha.jpg?v=153", "modelos/mariquita.jpg?v=153", "modelos/abeja.jpg?v=153", "modelos/escorpion.jpg?v=153", "modelos/cangrejo.jpg?v=153", "modelos/tortuga.jpg?v=153", "modelos/calamar.jpg?v=153", "modelos/manta.jpg?v=153", "modelos/mero.jpg?v=153", "modelos/morena.jpg?v=153", "modelos/fredi.jpg?v=153", "modelos/estrella.jpg?v=153", "modelos/pulpon.jpg?v=153"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
