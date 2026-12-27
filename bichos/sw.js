// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v96',F=["./", "/idiomas.js?v=96", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=96", "/cajas/caja.js?v=96", "/lamparas/lampara.js?v=96", "obrero.js?v=96", "bicho.js?v=96", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=96", "modelos/dragon.jpg?v=96", "modelos/pulpo.jpg?v=96", "modelos/serpiente.jpg?v=96", "modelos/arana.jpg?v=96", "modelos/ajolote.jpg?v=96", "modelos/tiburon.jpg?v=96", "modelos/cocodrilo.jpg?v=96", "modelos/oruga.jpg?v=96", "modelos/ciempies.jpg?v=96", "modelos/hormiga.jpg?v=96", "modelos/cucaracha.jpg?v=96", "modelos/mariquita.jpg?v=96", "modelos/abeja.jpg?v=96", "modelos/escorpion.jpg?v=96", "modelos/cangrejo.jpg?v=96", "modelos/tortuga.jpg?v=96", "modelos/calamar.jpg?v=96", "modelos/manta.jpg?v=96", "modelos/mero.jpg?v=96", "modelos/morena.jpg?v=96", "modelos/fredi.jpg?v=96", "modelos/estrella.jpg?v=96", "modelos/pulpon.jpg?v=96"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
