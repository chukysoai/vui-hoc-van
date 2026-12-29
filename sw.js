// Đổi số phiên bản mỗi khi sửa ứng dụng, để iPad tải bản mới. Đổi cả APP_VERSION trong js/app.js.
const VERSION = 'v9';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/lessons.js', 'js/content.js', 'js/letters.js', 'js/store.js', 'js/sound.js',
  'js/pet.js', 'js/games.js', 'js/stories.js', 'js/app.js', 'audio/manifest.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));
    const list = await (await cache.match('audio/manifest.json')).json();
    // Tên tệp giọng kèm mã nội dung (?v=...): tệp không đổi thì chép từ bản cũ, tệp mới thì tải từng nhóm.
    const todo = Object.values(list).map((f) => 'audio/' + f);
    const one = async (f) => {
      if (await cache.match(f)) return;
      const have = await caches.match(f); if (have) return cache.put(f, have);
      for (let i = 0; ; i++) {
        try { const r = await fetch(f, { cache: 'reload' }); if (!r.ok) throw new Error(f); return await cache.put(f, r); } catch (e) { if (i === 2) throw e; await new Promise((ok) => setTimeout(ok, 1500 * (i + 1))); }
      }
    };
    await Promise.all(Array.from({ length: 12 }, async () => { while (todo.length) await one(todo.shift()); }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const old = await caches.keys();
    for (const k of old) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
    // Các bản v1 tới v4 không tự mở lại khi có bản mới, nên mở lại giúp.
    if (old.some((k) => /^v[1-4]$/.test(k))) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
