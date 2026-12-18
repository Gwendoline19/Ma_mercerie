// Ma mercerie — service worker (hors connexion)
// Change ce numéro à chaque mise à jour de index.html pour que les téléphones la récupèrent.
const VERSION = 'mercerie-v12';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-v2-192.png', './icon-v2-512.png', './apple-touch-icon-v2.png'];
const RUNTIME_HOSTS = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'mercerie-runtime').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // L'appli elle-même : réponse immédiate depuis le cache, mise à jour en arrière-plan
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.open(VERSION).then(async cache => {
        const key = req.mode === 'navigate' ? './index.html' : req;
        const cached = await cache.match(key);
        const fresh = fetch(req).then(r => {
          if (r.ok) cache.put(key, r.clone());
          return r;
        }).catch(() => cached);
        return cached || fresh;
      })
    );
    return;
  }

  // Polices et lecteur PDF : gardés en cache pour marcher hors connexion
  if (RUNTIME_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.open('mercerie-runtime').then(async cache => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const r = await fetch(req);
        if (r.ok || r.type === 'opaque') cache.put(req, r.clone());
        return r;
      })
    );
  }
  // Tout le reste (Google Drive, connexion Google) passe directement par le réseau.
});
