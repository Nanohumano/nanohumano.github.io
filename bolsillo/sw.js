// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolsillo-v148',F=["./", "/idiomas.js?v=148", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=148", "/cajas/caja.js?v=148", "/lamparas/lampara.js?v=148", "nodo.js?v=148", "bolsillo.js?v=148", "caja-plana.stl?v=16", "bandeja-plana.stl?v=16", "tapa-plana.stl?v=16", "tapa-plana-s.stl?v=16", "puntos-plana.stl?v=16", "caja-14500.stl?v=16", "bandeja-14500.stl?v=16", "tapa-14500.stl?v=16", "tapa-14500-s.stl?v=16", "puntos-14500.stl?v=16", "caja-18650.stl?v=16", "bandeja-18650.stl?v=16", "tapa-18650.stl?v=16", "tapa-18650-s.stl?v=16", "puntos-18650.stl?v=16", "tapon.stl?v=16", "tapon-2.stl?v=16", "modelos/plana.jpg?v=148", "modelos/dos.jpg?v=148", "modelos/duo.jpg?v=148", "modelos/usb.jpg?v=148", "modelos/cinto.jpg?v=148", "modelos/v3.jpg?v=148", "modelos/t096.jpg?v=148", "modelos/una.jpg?v=148", "modelos/monte.jpg?v=148", "modelos/barco.jpg?v=148", "modelos/mochila.jpg?v=148", "modelos/mascota.jpg?v=148", "modelos/qr.jpg?v=148"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolsillo-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolsillo/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
