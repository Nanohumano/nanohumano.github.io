// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v154',F=["./", "/idiomas.js?v=154", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=154", "/cajas/caja.js?v=154", "/lamparas/lampara.js?v=154", "obrero.js?v=154", "bicho.js?v=154", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=154", "modelos/dragon.jpg?v=154", "modelos/pulpo.jpg?v=154", "modelos/serpiente.jpg?v=154", "modelos/arana.jpg?v=154", "modelos/ajolote.jpg?v=154", "modelos/tiburon.jpg?v=154", "modelos/cocodrilo.jpg?v=154", "modelos/oruga.jpg?v=154", "modelos/ciempies.jpg?v=154", "modelos/hormiga.jpg?v=154", "modelos/cucaracha.jpg?v=154", "modelos/mariquita.jpg?v=154", "modelos/abeja.jpg?v=154", "modelos/escorpion.jpg?v=154", "modelos/cangrejo.jpg?v=154", "modelos/tortuga.jpg?v=154", "modelos/calamar.jpg?v=154", "modelos/manta.jpg?v=154", "modelos/mero.jpg?v=154", "modelos/morena.jpg?v=154", "modelos/fredi.jpg?v=154", "modelos/estrella.jpg?v=154", "modelos/pulpon.jpg?v=154"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
