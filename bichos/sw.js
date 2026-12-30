// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v160',F=["./", "/idiomas.js?v=160", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=160", "/cajas/caja.js?v=160", "/lamparas/lampara.js?v=160", "obrero.js?v=160", "bicho.js?v=160", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=160", "modelos/dragon.jpg?v=160", "modelos/pulpo.jpg?v=160", "modelos/serpiente.jpg?v=160", "modelos/arana.jpg?v=160", "modelos/ajolote.jpg?v=160", "modelos/tiburon.jpg?v=160", "modelos/cocodrilo.jpg?v=160", "modelos/oruga.jpg?v=160", "modelos/ciempies.jpg?v=160", "modelos/hormiga.jpg?v=160", "modelos/cucaracha.jpg?v=160", "modelos/mariquita.jpg?v=160", "modelos/abeja.jpg?v=160", "modelos/escorpion.jpg?v=160", "modelos/cangrejo.jpg?v=160", "modelos/tortuga.jpg?v=160", "modelos/calamar.jpg?v=160", "modelos/manta.jpg?v=160", "modelos/mero.jpg?v=160", "modelos/morena.jpg?v=160", "modelos/fredi.jpg?v=160", "modelos/estrella.jpg?v=160", "modelos/pulpon.jpg?v=160"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
