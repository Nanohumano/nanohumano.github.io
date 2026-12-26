// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='bolsillo-v41',F=["./", "/idiomas.js?v=41", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=41", "/cajas/caja.js?v=41", "/lamparas/lampara.js?v=41", "nodo.js?v=41", "bolsillo.js?v=41", "caja-plana.stl?v=1", "bandeja-plana.stl?v=1", "tapa-plana.stl?v=1", "tapa-plana-s.stl?v=1", "puntos-plana.stl?v=1", "caja-14500.stl?v=1", "bandeja-14500.stl?v=1", "tapa-14500.stl?v=1", "tapa-14500-s.stl?v=1", "puntos-14500.stl?v=1", "caja-18650.stl?v=1", "bandeja-18650.stl?v=1", "tapa-18650.stl?v=1", "tapa-18650-s.stl?v=1", "puntos-18650.stl?v=1", "tapon.stl?v=1", "modelos/plana.jpg?v=41", "modelos/dos.jpg?v=41", "modelos/una.jpg?v=41", "modelos/monte.jpg?v=41", "modelos/barco.jpg?v=41", "modelos/mochila.jpg?v=41", "modelos/mascota.jpg?v=41", "modelos/qr.jpg?v=41"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bolsillo-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/bolsillo/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
