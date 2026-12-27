// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolsillo-v92',F=["./", "/idiomas.js?v=92", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=90", "/cajas/caja.js?v=90", "/lamparas/lampara.js?v=90", "nodo.js?v=90", "bolsillo.js?v=90", "caja-plana.stl?v=6", "bandeja-plana.stl?v=6", "tapa-plana.stl?v=6", "tapa-plana-s.stl?v=6", "puntos-plana.stl?v=6", "caja-14500.stl?v=6", "bandeja-14500.stl?v=6", "tapa-14500.stl?v=6", "tapa-14500-s.stl?v=6", "puntos-14500.stl?v=6", "caja-18650.stl?v=6", "bandeja-18650.stl?v=6", "tapa-18650.stl?v=6", "tapa-18650-s.stl?v=6", "puntos-18650.stl?v=6", "tapon.stl?v=6", "modelos/plana.jpg?v=90", "modelos/dos.jpg?v=90", "modelos/duo.jpg?v=90", "modelos/usb.jpg?v=90", "modelos/cinto.jpg?v=90", "modelos/v3.jpg?v=90", "modelos/t096.jpg?v=90", "modelos/una.jpg?v=90", "modelos/monte.jpg?v=90", "modelos/barco.jpg?v=90", "modelos/mochila.jpg?v=90", "modelos/mascota.jpg?v=90", "modelos/qr.jpg?v=90"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolsillo-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolsillo/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
