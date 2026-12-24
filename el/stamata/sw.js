// Offline support for one game. Copy this file into a new game's folder and
// change GAME, VERSION and FILES. Bump VERSION whenever a listed file changes.
// The cache name must start with "tablo-game-" (the root /sw.js leaves those alone).
const GAME = 'stamata';
const VERSION = 3;
const FILES = ['./', './kartes/', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', '/favicon.svg',
  './music/stamata-go-loop.mp3', './music/stamata-breaths.mp3', './music/LICENCE.txt'];

const CACHE = `tablo-game-${GAME}-v${VERSION}`;
const PREFIX = `tablo-game-${GAME}-`;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Cache first, so the game opens instantly and without internet;
// refresh the cached copy in the background when online.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then((res) => {
      if (res.ok && cached) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { event.waitUntil(fresh); return cached; }
    const res = await fresh;
    return res || new Response('Χωρίς σύνδεση', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
