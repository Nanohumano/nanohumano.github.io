// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v161',F=["./", "/idiomas.js?v=161", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=161", "/cajas/caja.js?v=161", "/lamparas/lampara.js?v=161", "obrero.js?v=161", "bicho.js?v=161", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=161", "modelos/dragon.jpg?v=161", "modelos/pulpo.jpg?v=161", "modelos/serpiente.jpg?v=161", "modelos/arana.jpg?v=161", "modelos/ajolote.jpg?v=161", "modelos/tiburon.jpg?v=161", "modelos/cocodrilo.jpg?v=161", "modelos/oruga.jpg?v=161", "modelos/ciempies.jpg?v=161", "modelos/hormiga.jpg?v=161", "modelos/cucaracha.jpg?v=161", "modelos/mariquita.jpg?v=161", "modelos/abeja.jpg?v=161", "modelos/escorpion.jpg?v=161", "modelos/cangrejo.jpg?v=161", "modelos/tortuga.jpg?v=161", "modelos/calamar.jpg?v=161", "modelos/manta.jpg?v=161", "modelos/mero.jpg?v=161", "modelos/morena.jpg?v=161", "modelos/fredi.jpg?v=161", "modelos/estrella.jpg?v=161", "modelos/pulpon.jpg?v=161"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
