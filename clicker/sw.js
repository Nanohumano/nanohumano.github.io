// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clicker-v155',F=["./", "/idiomas.js?v=155", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=155", "/cajas/caja.js?v=155", "/lamparas/lampara.js?v=155", "/llaveros/llavero.js?v=155", "/clics/clic.js?v=155", "/piezas/pieza.js?v=155", "obrero.js?v=155", "clicker.js?v=155", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/dalle.jpg?v=155", "modelos/uno.jpg?v=155", "modelos/nombre.jpg?v=155", "modelos/numeros.jpg?v=155", "modelos/gema.jpg?v=155", "modelos/corazones.jpg?v=155", "modelos/ajedrez.jpg?v=155", "modelos/frase.jpg?v=155"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clicker-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clicker/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
