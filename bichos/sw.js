// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v49',F=["./", "/idiomas.js?v=51", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=49", "/cajas/caja.js?v=49", "/lamparas/lampara.js?v=49", "obrero.js?v=49", "bicho.js?v=49", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=49", "modelos/dragon.jpg?v=49", "modelos/pulpo.jpg?v=49", "modelos/serpiente.jpg?v=49", "modelos/arana.jpg?v=49", "modelos/ajolote.jpg?v=49", "modelos/tiburon.jpg?v=49", "modelos/cocodrilo.jpg?v=49", "modelos/oruga.jpg?v=49", "modelos/ciempies.jpg?v=49", "modelos/hormiga.jpg?v=49", "modelos/cucaracha.jpg?v=49", "modelos/mariquita.jpg?v=49", "modelos/abeja.jpg?v=49", "modelos/escorpion.jpg?v=49", "modelos/cangrejo.jpg?v=49", "modelos/tortuga.jpg?v=49", "modelos/calamar.jpg?v=49", "modelos/manta.jpg?v=49", "modelos/mero.jpg?v=49", "modelos/morena.jpg?v=49", "modelos/fredi.jpg?v=49"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
