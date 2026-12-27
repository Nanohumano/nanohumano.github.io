// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v87',F=["./", "/idiomas.js?v=87", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=87", "/cajas/caja.js?v=87", "/lamparas/lampara.js?v=87", "obrero.js?v=87", "bicho.js?v=87", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=87", "modelos/dragon.jpg?v=87", "modelos/pulpo.jpg?v=87", "modelos/serpiente.jpg?v=87", "modelos/arana.jpg?v=87", "modelos/ajolote.jpg?v=87", "modelos/tiburon.jpg?v=87", "modelos/cocodrilo.jpg?v=87", "modelos/oruga.jpg?v=87", "modelos/ciempies.jpg?v=87", "modelos/hormiga.jpg?v=87", "modelos/cucaracha.jpg?v=87", "modelos/mariquita.jpg?v=87", "modelos/abeja.jpg?v=87", "modelos/escorpion.jpg?v=87", "modelos/cangrejo.jpg?v=87", "modelos/tortuga.jpg?v=87", "modelos/calamar.jpg?v=87", "modelos/manta.jpg?v=87", "modelos/mero.jpg?v=87", "modelos/morena.jpg?v=87", "modelos/fredi.jpg?v=87", "modelos/estrella.jpg?v=87", "modelos/pulpon.jpg?v=87"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
