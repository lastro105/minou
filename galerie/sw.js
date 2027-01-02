// Garde l'app en mémoire pour qu'elle s'ouvre sans réseau.
const PREFIXE = 'galerie-', CACHE = PREFIXE + '1';
const FICHIERS = ['./', 'planche.jpg', 'photos.json', 'pico.js', 'visage.bin', 'fond.jpg', 'icone.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const r = await c.match(e.request, { ignoreSearch: true });
    if (r) return r;
    const n = await fetch(e.request);
    if (n.ok) c.put(e.request, n.clone());
    return n;
  }));
});
