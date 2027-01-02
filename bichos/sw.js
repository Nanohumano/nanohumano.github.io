// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bichos-v189',F=["./", "/idiomas.js?v=189", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=189", "/cajas/caja.js?v=189", "/lamparas/lampara.js?v=189", "obrero.js?v=189", "bicho.js?v=189", "manifold.js", "manifold.wasm", "modelos/gecko.jpg?v=189", "modelos/dragon.jpg?v=189", "modelos/pulpo.jpg?v=189", "modelos/serpiente.jpg?v=189", "modelos/arana.jpg?v=189", "modelos/ajolote.jpg?v=189", "modelos/tiburon.jpg?v=189", "modelos/cocodrilo.jpg?v=189", "modelos/oruga.jpg?v=189", "modelos/ciempies.jpg?v=189", "modelos/hormiga.jpg?v=189", "modelos/cucaracha.jpg?v=189", "modelos/mariquita.jpg?v=189", "modelos/abeja.jpg?v=189", "modelos/escorpion.jpg?v=189", "modelos/cangrejo.jpg?v=189", "modelos/tortuga.jpg?v=189", "modelos/calamar.jpg?v=189", "modelos/manta.jpg?v=189", "modelos/mero.jpg?v=189", "modelos/morena.jpg?v=189", "modelos/fredi.jpg?v=189", "modelos/estrella.jpg?v=189", "modelos/pulpon.jpg?v=189", "modelos/yorkshire.jpg?v=189", "modelos/salchicha.jpg?v=189", "modelos/bulldog.jpg?v=189", "modelos/dalmata.jpg?v=189", "modelos/bestiar.jpg?v=189"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bichos-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bichos/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
