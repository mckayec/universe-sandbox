/* Gravity Lab service worker.
   BUILD_ID is replaced with a hash of the build by scripts/stamp-sw.mjs (run after `vite build`), so every deploy
   gets its own cache and activate deletes the caches of older builds. In `vite dev` it stays "dev". */
const BUILD_ID = '__BUILD_ID__';
const CACHE = `gravity-lab-${BUILD_ID}`;
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
// Filled in by scripts/stamp-sw.mjs from dist/, so one online visit is enough to play offline (airplane mode).
// CORE is the simulator itself and must all arrive for the install to finish. EXTRA (atlases, Universes, Powers of
// Ten, Nearby Worlds) is fetched one file at a time when the page asks (a few seconds after it starts), skipping files
// already cached, so it never competes with the app's start-up and a failure there costs nothing.
const CORE = /*__PRECACHE_CORE__*/ [];
const EXTRA = /*__PRECACHE_EXTRA__*/ [];
// How long a navigation waits for the network before falling back to the cached page.
const NAV_TIMEOUT_MS = 3500;
const scopePath = new URL(self.registration.scope).pathname;

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(cache => cache.addAll([...new Set([...SHELL, ...CORE])]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('gravity-lab-') && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

// The page posts 'precache-extra' once it is running; waitUntil keeps the worker alive until the list is done.
async function precacheExtra() {
  const cache = await caches.open(CACHE);
  for (const path of EXTRA) {
    if (await cache.match(path, { ignoreVary: true })) continue;
    await cache.add(path).catch(() => undefined);
  }
}
self.addEventListener('message', event => {
  if (event.data === 'precache-extra') event.waitUntil(precacheExtra());
});

function remember(request, response) {
  if (response.ok && response.type === 'basic') {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(request, copy));
  }
  return response;
}

// The browser asks for the same file with different headers (a module script sends Origin, the install did not), so
// a server's Vary header must not hide a cached copy; a cache-busting or settings query (?v=…, ?lite=1) must not either.
const MATCH = { ignoreVary: true };
function fromCache(request, fallback) {
  return caches
    .match(request, MATCH)
    .then(cached => cached || caches.match(request, { ...MATCH, ignoreSearch: true }))
    .then(cached => cached || (fallback ? caches.match(fallback, MATCH) : undefined));
}

function networkFirst(request, fallback, timeoutMs) {
  const network = fetch(request).then(response => remember(request, response));
  if (!timeoutMs) return network.catch(() => fromCache(request, fallback));
  // Race the network against a timer: on a slow connection show the cached copy instead of a blank wait,
  // but only if there is one; otherwise keep waiting for the network.
  return new Promise(resolve => {
    let settled = false;
    const timer = setTimeout(() => {
      fromCache(request, fallback).then(cached => {
        if (cached && !settled) {
          settled = true;
          resolve(cached);
        }
      });
    }, timeoutMs);
    network
      .then(response => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          resolve(response);
        }
      })
      .catch(() => {
        clearTimeout(timer);
        fromCache(request, fallback).then(cached => {
          if (!settled) {
            settled = true;
            resolve(cached || Response.error());
          }
        });
      });
  });
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isSimulatorShell = url.pathname === scopePath || url.pathname === `${scopePath}index.html`;
  if (event.request.mode === 'navigate') {
    // Only the simulator page stands in for itself offline; atlas pages are cached under their own URLs.
    // A folder address (powers/, exoplanets/) is precached as its index.html.
    const fallback = isSimulatorShell ? './index.html' : url.pathname.endsWith('/') ? `${url.pathname}index.html` : null;
    event.respondWith(networkFirst(event.request, fallback, NAV_TIMEOUT_MS));
    return;
  }
  // Hashed bundles and the pinned three.js copy never change, so they are served from cache first.
  const immutable = url.pathname.startsWith(`${scopePath}assets/`) || url.pathname.startsWith(`${scopePath}vendor/three-r128/`);
  if (immutable) {
    event.respondWith(caches.match(event.request, MATCH).then(cached => cached || fetch(event.request).then(response => remember(event.request, response))));
    return;
  }
  // Everything else (atlas engines, packs, data) stays fresh.
  event.respondWith(networkFirst(event.request));
});
