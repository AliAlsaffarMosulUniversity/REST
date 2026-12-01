const cacheName = 'rest-hospitality-v26';
const scope = self.registration.scope;
const assets = ['./', './index.html', './college-logo.jpg', './mosul-university-logo.png', './cbi-logo.png', './mosul-lamassu.webp',
  './mosul-hadba-gold.webp', './mosul-great-mosque-gold.webp', './mosul-saddam-mosque-gold.webp', './mosul-bashtabia-gold.webp', './hatra-gold.webp', './mosul-gateway-gold.webp',
  './today-campus.webp', './today-library.webp', './today-theatre.webp', './today-studies.webp',
  './university-album/01-thumb.webp', './hospitality-192.svg', './hospitality-192.png', './hospitality-512.png']
  .map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('rest-hospitality-') && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName);
      return cache.match(new URL('./', scope).href);
    }));
  } else if (assets.includes(request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
