// Permite abrir la app sin conexión. Primero red (para recibir mejoras) y, si no hay, la copia guardada.
const CACHE = 'tuki-1';
const FILES = ['./', 'styles.css', 'app.js', 'data.js', 'engine.js', 'voice.js', 'store.js', 'tuki.js', 'tutor-prompt.js', 'manifest.webmanifest', 'icons/icon-192.png'];
const good = r => r && r.ok && !r.redirected;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('tuki-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const { request: q } = e, url = new URL(q.url);
  if (q.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!font && !url.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), old = await c.match(q, { ignoreSearch: !font });
    if (font && old) return old;
    const net = fetch(q).then(r => { if (good(r)) c.put(q, r.clone()); return r; });
    if (!old) return net;
    net.catch(() => {});
    const slow = new Promise(r => setTimeout(r, 2500, old)); // Con mala cobertura no se queda esperando.
    return Promise.race([net.catch(() => old), slow]);
  })());
});
