// Đổi số phiên bản mỗi khi sửa ứng dụng, để iPad tải bản mới.
const VERSION = 'v3';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/content.js', 'js/letters.js', 'js/store.js', 'js/sound.js',
  'js/pet.js', 'js/games.js', 'js/app.js', 'audio/manifest.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));
    const list = await (await cache.match('audio/manifest.json')).json();
    await cache.addAll(Object.values(list).map((f) => new Request('audio/' + f, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
