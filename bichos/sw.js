// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v149',F=["./", "/idiomas.js?v=149", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=149", "/cajas/caja.js?v=149", "/lamparas/lampara.js?v=149", "obrero.js?v=149", "bicho.js?v=149", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=149", "modelos/dragon.jpg?v=149", "modelos/pulpo.jpg?v=149", "modelos/serpiente.jpg?v=149", "modelos/arana.jpg?v=149", "modelos/ajolote.jpg?v=149", "modelos/tiburon.jpg?v=149", "modelos/cocodrilo.jpg?v=149", "modelos/oruga.jpg?v=149", "modelos/ciempies.jpg?v=149", "modelos/hormiga.jpg?v=149", "modelos/cucaracha.jpg?v=149", "modelos/mariquita.jpg?v=149", "modelos/abeja.jpg?v=149", "modelos/escorpion.jpg?v=149", "modelos/cangrejo.jpg?v=149", "modelos/tortuga.jpg?v=149", "modelos/calamar.jpg?v=149", "modelos/manta.jpg?v=149", "modelos/mero.jpg?v=149", "modelos/morena.jpg?v=149", "modelos/fredi.jpg?v=149", "modelos/estrella.jpg?v=149", "modelos/pulpon.jpg?v=149"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
