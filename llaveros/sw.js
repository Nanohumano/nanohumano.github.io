// Copia para usar la aplicación sin conexión. La página se pide primero a internet.
const N='llaveros-v174',F=["./", "/idiomas.js?v=174", "/cajas/three.min.js?v=1", "/cajas/qrcode.js?v=1", "/cajas/fuentes.js?v=174", "/cajas/caja.js?v=174", "/lamparas/lampara.js?v=174", "llavero.js?v=174", "modelos/hueso.jpg?v=174", "modelos/qr.jpg?v=174", "modelos/gato.jpg?v=174", "modelos/pez.jpg?v=174", "modelos/pequeno.jpg?v=174", "modelos/huella.jpg?v=174", "modelos/nombre.jpg?v=174", "modelos/casa.jpg?v=174", "modelos/barco.jpg?v=174", "modelos/corona.jpg?v=174", "modelos/moneda.jpg?v=174"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('llaveros-v')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/llaveros/'){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));return}
  if(u.origin!==location.origin&&!/^fonts\./.test(u.hostname))return;
  e.respondWith(caches.open(N).then(c=>c.match(q).then(g=>g||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r}))));
});
