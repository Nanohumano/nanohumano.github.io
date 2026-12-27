// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v94',F=["./", "/idiomas.js?v=94", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=94", "/cajas/caja.js?v=94", "/lamparas/lampara.js?v=94", "obrero.js?v=94", "bicho.js?v=94", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=94", "modelos/dragon.jpg?v=94", "modelos/pulpo.jpg?v=94", "modelos/serpiente.jpg?v=94", "modelos/arana.jpg?v=94", "modelos/ajolote.jpg?v=94", "modelos/tiburon.jpg?v=94", "modelos/cocodrilo.jpg?v=94", "modelos/oruga.jpg?v=94", "modelos/ciempies.jpg?v=94", "modelos/hormiga.jpg?v=94", "modelos/cucaracha.jpg?v=94", "modelos/mariquita.jpg?v=94", "modelos/abeja.jpg?v=94", "modelos/escorpion.jpg?v=94", "modelos/cangrejo.jpg?v=94", "modelos/tortuga.jpg?v=94", "modelos/calamar.jpg?v=94", "modelos/manta.jpg?v=94", "modelos/mero.jpg?v=94", "modelos/morena.jpg?v=94", "modelos/fredi.jpg?v=94", "modelos/estrella.jpg?v=94", "modelos/pulpon.jpg?v=94"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
