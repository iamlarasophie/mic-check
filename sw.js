// Offline-Speicher für Mic Check!  – bei jeder neuen Version die Nummer erhöhen
const CACHE = 'mic-check-v6';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'words.csv',
  'fonts/figtree-latin-wght-normal.woff2', 'fonts/nunito-sans-latin-wght-normal.woff2',
  'img/hand-pink.webp', 'img/stars-a.webp', 'img/stars-b.webp',
  'img/apple-touch-icon.png', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Erst online versuchen (damit Updates ankommen), sonst aus dem Speicher
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html')))
  );
});
