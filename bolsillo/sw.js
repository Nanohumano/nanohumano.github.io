// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolsillo-v121',F=["./", "/idiomas.js?v=121", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=121", "/cajas/caja.js?v=121", "/lamparas/lampara.js?v=121", "nodo.js?v=121", "bolsillo.js?v=121", "caja-plana.stl?v=13", "bandeja-plana.stl?v=13", "tapa-plana.stl?v=13", "tapa-plana-s.stl?v=13", "puntos-plana.stl?v=13", "caja-14500.stl?v=13", "bandeja-14500.stl?v=13", "tapa-14500.stl?v=13", "tapa-14500-s.stl?v=13", "puntos-14500.stl?v=13", "caja-18650.stl?v=13", "bandeja-18650.stl?v=13", "tapa-18650.stl?v=13", "tapa-18650-s.stl?v=13", "puntos-18650.stl?v=13", "tapon.stl?v=13", "tapon-2.stl?v=13", "modelos/plana.jpg?v=121", "modelos/dos.jpg?v=121", "modelos/duo.jpg?v=121", "modelos/usb.jpg?v=121", "modelos/cinto.jpg?v=121", "modelos/v3.jpg?v=121", "modelos/t096.jpg?v=121", "modelos/una.jpg?v=121", "modelos/monte.jpg?v=121", "modelos/barco.jpg?v=121", "modelos/mochila.jpg?v=121", "modelos/mascota.jpg?v=121", "modelos/qr.jpg?v=121"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolsillo-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolsillo/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
