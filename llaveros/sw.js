// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='llaveros-v169',F=["./", "/idiomas.js?v=169", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=169", "/cajas/caja.js?v=169", "/lamparas/lampara.js?v=169", "llavero.js?v=169", "modelos/hueso.jpg?v=169", "modelos/qr.jpg?v=169", "modelos/gato.jpg?v=169", "modelos/pez.jpg?v=169", "modelos/pequeno.jpg?v=169", "modelos/huella.jpg?v=169", "modelos/nombre.jpg?v=169", "modelos/casa.jpg?v=169", "modelos/barco.jpg?v=169", "modelos/corona.jpg?v=169", "modelos/moneda.jpg?v=169"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('llaveros-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/llaveros/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
