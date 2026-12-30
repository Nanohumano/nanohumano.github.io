// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clicker-v159',F=["./", "/idiomas.js?v=159", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=159", "/cajas/caja.js?v=159", "/lamparas/lampara.js?v=159", "/llaveros/llavero.js?v=159", "/clics/clic.js?v=159", "/piezas/pieza.js?v=159", "obrero.js?v=159", "clicker.js?v=159", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/dalle.jpg?v=159", "modelos/uno.jpg?v=159", "modelos/nombre.jpg?v=159", "modelos/numeros.jpg?v=159", "modelos/gema.jpg?v=159", "modelos/corazones.jpg?v=159", "modelos/ajedrez.jpg?v=159", "modelos/frase.jpg?v=159"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clicker-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clicker/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
