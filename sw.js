// Offline cache for the app's own files only. No network calls to other sites.
const CACHE = 'gahnameh-v30';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'events.js', 'splash.js', 'theme.js', 'manifest.webmanifest',
  'fonts/vazirmatn.woff2', 'icons/icon-192-v4.png', 'icons/icon-512-v4.png', 'icons/maskable-512-v4.png', 'icons/icon-180-v4.png',
  'icons/emblem.webp', 'icons/emblem-s.webp', 'icons/favicon-32-v4.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first, revalidating with the server every time (so updates arrive at once), cache as fallback when offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      if (res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
