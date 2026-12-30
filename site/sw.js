/* Uso senza rete. Si gioca con la copia salvata; se c'è una versione nuova si scarica
   in sottofondo e vale dall'apertura successiva.
   I giochi del Lab condividono il dominio: qui si toccano solo le copie "top-pet-". */
const CACHE = 'top-pet-3';
const FILES = ['./', 'index.html', 'incorporato.js', 'pet.js', 'azione.js', 'giochi.js', 'game.js', 'cornice.js', 'parents.js', 'manifest.webmanifest',
  'parents-area/parents-area.classic.js', 'parents-area/bedroom-portrait.webp', 'parents-area/bedroom-landscape.webp',
  'parents-area/fredoka.woff2', 'parents-area/nunito.woff2',
  'font/bagel-fat-one.woff2', 'font/lexend.woff2', 'img/logo.webp', 'img/prato-verticale.webp', 'img/prato-orizzontale.webp',
  'icone/icona-192.png', 'icone/icona-512.png', 'icone/icona-maschera-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith('top-pet-') && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(request, { ignoreSearch: true });
    const fresh = fetch(request, { cache: 'no-cache' }).then(async response => {
      if (response.ok) await cache.put(request.url.split('?')[0], response.clone());
      return response;
    });
    if (!saved) return fresh;
    event.waitUntil(fresh.catch(() => {}));
    return saved;
  }));
});
