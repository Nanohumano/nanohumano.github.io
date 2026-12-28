// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clicker-v107',F=["./", "/idiomas.js?v=107", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=107", "/cajas/caja.js?v=107", "/lamparas/lampara.js?v=107", "/llaveros/llavero.js?v=107", "/clics/clic.js?v=107", "/piezas/pieza.js?v=107", "obrero.js?v=107", "clicker.js?v=107", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/dalle.jpg?v=107", "modelos/uno.jpg?v=107", "modelos/nombre.jpg?v=107", "modelos/numeros.jpg?v=107", "modelos/gema.jpg?v=107", "modelos/corazones.jpg?v=107", "modelos/ajedrez.jpg?v=107", "modelos/frase.jpg?v=107"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clicker-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clicker/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
