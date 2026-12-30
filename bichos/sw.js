// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v158',F=["./", "/idiomas.js?v=158", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=158", "/cajas/caja.js?v=158", "/lamparas/lampara.js?v=158", "obrero.js?v=158", "bicho.js?v=158", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=158", "modelos/dragon.jpg?v=158", "modelos/pulpo.jpg?v=158", "modelos/serpiente.jpg?v=158", "modelos/arana.jpg?v=158", "modelos/ajolote.jpg?v=158", "modelos/tiburon.jpg?v=158", "modelos/cocodrilo.jpg?v=158", "modelos/oruga.jpg?v=158", "modelos/ciempies.jpg?v=158", "modelos/hormiga.jpg?v=158", "modelos/cucaracha.jpg?v=158", "modelos/mariquita.jpg?v=158", "modelos/abeja.jpg?v=158", "modelos/escorpion.jpg?v=158", "modelos/cangrejo.jpg?v=158", "modelos/tortuga.jpg?v=158", "modelos/calamar.jpg?v=158", "modelos/manta.jpg?v=158", "modelos/mero.jpg?v=158", "modelos/morena.jpg?v=158", "modelos/fredi.jpg?v=158", "modelos/estrella.jpg?v=158", "modelos/pulpon.jpg?v=158"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
