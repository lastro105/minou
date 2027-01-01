// Garde la page en mémoire pour qu'elle s'ouvre sans réseau.
const CACHE = 'minou-6';
const FICHIERS = ['./', 'fond.jpg', 'fond-app.jpg', 'flou.jpg', 'flou-app.jpg', 'chiffres.png', 'queue.png', 'statut.jpg', 'icone.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('minou-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
