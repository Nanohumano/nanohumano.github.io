// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v152',F=["./", "/idiomas.js?v=152", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=152", "/cajas/caja.js?v=152", "/lamparas/lampara.js?v=152", "obrero.js?v=152", "bicho.js?v=152", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=152", "modelos/dragon.jpg?v=152", "modelos/pulpo.jpg?v=152", "modelos/serpiente.jpg?v=152", "modelos/arana.jpg?v=152", "modelos/ajolote.jpg?v=152", "modelos/tiburon.jpg?v=152", "modelos/cocodrilo.jpg?v=152", "modelos/oruga.jpg?v=152", "modelos/ciempies.jpg?v=152", "modelos/hormiga.jpg?v=152", "modelos/cucaracha.jpg?v=152", "modelos/mariquita.jpg?v=152", "modelos/abeja.jpg?v=152", "modelos/escorpion.jpg?v=152", "modelos/cangrejo.jpg?v=152", "modelos/tortuga.jpg?v=152", "modelos/calamar.jpg?v=152", "modelos/manta.jpg?v=152", "modelos/mero.jpg?v=152", "modelos/morena.jpg?v=152", "modelos/fredi.jpg?v=152", "modelos/estrella.jpg?v=152", "modelos/pulpon.jpg?v=152"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
