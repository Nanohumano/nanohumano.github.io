// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolsillo-v44',F=["./", "/idiomas.js?v=56", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=44", "/cajas/caja.js?v=54", "/lamparas/lampara.js?v=54", "nodo.js?v=44", "bolsillo.js?v=44", "caja-plana.stl?v=3", "bandeja-plana.stl?v=3", "tapa-plana.stl?v=3", "tapa-plana-s.stl?v=3", "puntos-plana.stl?v=3", "caja-14500.stl?v=3", "bandeja-14500.stl?v=3", "tapa-14500.stl?v=3", "tapa-14500-s.stl?v=3", "puntos-14500.stl?v=3", "caja-18650.stl?v=3", "bandeja-18650.stl?v=3", "tapa-18650.stl?v=3", "tapa-18650-s.stl?v=3", "puntos-18650.stl?v=3", "tapon.stl?v=3", "modelos/plana.jpg?v=44", "modelos/dos.jpg?v=44", "modelos/una.jpg?v=44", "modelos/monte.jpg?v=44", "modelos/barco.jpg?v=44", "modelos/mochila.jpg?v=44", "modelos/mascota.jpg?v=44", "modelos/qr.jpg?v=44"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolsillo-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolsillo/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
