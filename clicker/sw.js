// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='clicker-v177',F=["./", "/idiomas.js?v=177", "/cajas/three.min.js?v=1", "/cajas/fuentes.js?v=177", "/cajas/caja.js?v=177", "/lamparas/lampara.js?v=177", "/llaveros/llavero.js?v=177", "/clics/clic.js?v=177", "/piezas/pieza.js?v=177", "obrero.js?v=177", "clicker.js?v=177", "/bichos/manifold.js", "/bichos/manifold.wasm", "modelos/dalle.jpg?v=177", "modelos/uno.jpg?v=177", "modelos/gemita.jpg?v=177", "modelos/nombre.jpg?v=177", "modelos/numeros.jpg?v=177", "modelos/gema.jpg?v=177", "modelos/corazones.jpg?v=177", "modelos/ajedrez.jpg?v=177", "modelos/frase.jpg?v=177"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clicker-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/clicker/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
