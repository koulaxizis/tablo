// The old games app was replaced by a static page. This worker clears the old
// app's caches and unregisters itself so returning visitors see the new page.
// Caches named "tablo-game-..." belong to the new offline games (each game has
// its own worker in its own folder) and are left alone.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => !k.startsWith('tablo-game-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
