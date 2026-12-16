/* App STS fácil · funciona sin internet. Si cambias algo, sube VERSION. */
const VERSION = 'sts-app-v4';
const ARCHIVOS = ['./', './index.html', './lecciones.js', './banco.js', './videos.js', './manifest.webmanifest',
  './icono-192.png', './icono-512.png', './Manual_STS_facil.pdf'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith('sts-app-') && x !== VERSION).map(x => caches.delete(x))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Primero internet (para tener siempre lo último); sin conexión, la copia guardada
  e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
