// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolsillo-v120',F=["./", "/idiomas.js?v=120", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=120", "/cajas/caja.js?v=120", "/lamparas/lampara.js?v=120", "nodo.js?v=120", "bolsillo.js?v=120", "caja-plana.stl?v=12", "bandeja-plana.stl?v=12", "tapa-plana.stl?v=12", "tapa-plana-s.stl?v=12", "puntos-plana.stl?v=12", "caja-14500.stl?v=12", "bandeja-14500.stl?v=12", "tapa-14500.stl?v=12", "tapa-14500-s.stl?v=12", "puntos-14500.stl?v=12", "caja-18650.stl?v=12", "bandeja-18650.stl?v=12", "tapa-18650.stl?v=12", "tapa-18650-s.stl?v=12", "puntos-18650.stl?v=12", "tapon.stl?v=12", "tapon-2.stl?v=12", "modelos/plana.jpg?v=120", "modelos/dos.jpg?v=120", "modelos/duo.jpg?v=120", "modelos/usb.jpg?v=120", "modelos/cinto.jpg?v=120", "modelos/v3.jpg?v=120", "modelos/t096.jpg?v=120", "modelos/una.jpg?v=120", "modelos/monte.jpg?v=120", "modelos/barco.jpg?v=120", "modelos/mochila.jpg?v=120", "modelos/mascota.jpg?v=120", "modelos/qr.jpg?v=120"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolsillo-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolsillo/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
