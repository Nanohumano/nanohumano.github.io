// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v117',F=["./", "/idiomas.js?v=117", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=113", "/cajas/caja.js?v=113", "/lamparas/lampara.js?v=113", "obrero.js?v=113", "bicho.js?v=113", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=113", "modelos/dragon.jpg?v=113", "modelos/pulpo.jpg?v=113", "modelos/serpiente.jpg?v=113", "modelos/arana.jpg?v=113", "modelos/ajolote.jpg?v=113", "modelos/tiburon.jpg?v=113", "modelos/cocodrilo.jpg?v=113", "modelos/oruga.jpg?v=113", "modelos/ciempies.jpg?v=113", "modelos/hormiga.jpg?v=113", "modelos/cucaracha.jpg?v=113", "modelos/mariquita.jpg?v=113", "modelos/abeja.jpg?v=113", "modelos/escorpion.jpg?v=113", "modelos/cangrejo.jpg?v=113", "modelos/tortuga.jpg?v=113", "modelos/calamar.jpg?v=113", "modelos/manta.jpg?v=113", "modelos/mero.jpg?v=113", "modelos/morena.jpg?v=113", "modelos/fredi.jpg?v=113", "modelos/estrella.jpg?v=113", "modelos/pulpon.jpg?v=113"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
