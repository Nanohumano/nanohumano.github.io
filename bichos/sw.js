// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v68',F=["./", "/idiomas.js?v=68", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=68", "/cajas/caja.js?v=68", "/lamparas/lampara.js?v=68", "obrero.js?v=68", "bicho.js?v=68", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=68", "modelos/dragon.jpg?v=68", "modelos/pulpo.jpg?v=68", "modelos/serpiente.jpg?v=68", "modelos/arana.jpg?v=68", "modelos/ajolote.jpg?v=68", "modelos/tiburon.jpg?v=68", "modelos/cocodrilo.jpg?v=68", "modelos/oruga.jpg?v=68", "modelos/ciempies.jpg?v=68", "modelos/hormiga.jpg?v=68", "modelos/cucaracha.jpg?v=68", "modelos/mariquita.jpg?v=68", "modelos/abeja.jpg?v=68", "modelos/escorpion.jpg?v=68", "modelos/cangrejo.jpg?v=68", "modelos/tortuga.jpg?v=68", "modelos/calamar.jpg?v=68", "modelos/manta.jpg?v=68", "modelos/mero.jpg?v=68", "modelos/morena.jpg?v=68", "modelos/fredi.jpg?v=68", "modelos/estrella.jpg?v=68", "modelos/pulpon.jpg?v=68"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
