// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v159',F=["./", "/idiomas.js?v=159", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=159", "/cajas/caja.js?v=159", "/lamparas/lampara.js?v=159", "obrero.js?v=159", "bicho.js?v=159", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=159", "modelos/dragon.jpg?v=159", "modelos/pulpo.jpg?v=159", "modelos/serpiente.jpg?v=159", "modelos/arana.jpg?v=159", "modelos/ajolote.jpg?v=159", "modelos/tiburon.jpg?v=159", "modelos/cocodrilo.jpg?v=159", "modelos/oruga.jpg?v=159", "modelos/ciempies.jpg?v=159", "modelos/hormiga.jpg?v=159", "modelos/cucaracha.jpg?v=159", "modelos/mariquita.jpg?v=159", "modelos/abeja.jpg?v=159", "modelos/escorpion.jpg?v=159", "modelos/cangrejo.jpg?v=159", "modelos/tortuga.jpg?v=159", "modelos/calamar.jpg?v=159", "modelos/manta.jpg?v=159", "modelos/mero.jpg?v=159", "modelos/morena.jpg?v=159", "modelos/fredi.jpg?v=159", "modelos/estrella.jpg?v=159", "modelos/pulpon.jpg?v=159"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
