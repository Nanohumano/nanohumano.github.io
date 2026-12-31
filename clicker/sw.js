// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clicker-v166',F=["./", "/idiomas.js?v=166", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=166", "/cajas/caja.js?v=166", "/lamparas/lampara.js?v=166", "/llaveros/llavero.js?v=166", "/clics/clic.js?v=166", "/piezas/pieza.js?v=166", "obrero.js?v=166", "clicker.js?v=166", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/dalle.jpg?v=166", "modelos/uno.jpg?v=166", "modelos/gemita.jpg?v=166", "modelos/nombre.jpg?v=166", "modelos/numeros.jpg?v=166", "modelos/gema.jpg?v=166", "modelos/corazones.jpg?v=166", "modelos/ajedrez.jpg?v=166", "modelos/frase.jpg?v=166"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clicker-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clicker/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
