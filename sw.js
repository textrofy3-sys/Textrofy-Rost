/* TEXTROFY ROAST AI — Service Worker
 * - Caches static app shell & brand assets for offline use of local history and settings.
 * - STRICTLY NEVER caches Gemini API calls, API keys, private prompts, or non-GET requests.
 */

const CACHE_VERSION = '5ec397182c09';
const CACHE_NAME = `textrofy-roast-shell-${CACHE_VERSION}`;

const CORE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.png',
  '/favicon-32.png',
  '/mascot.webp',
  '/mascot.png',
  '/hero-bg.webp',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/maskable-512.png',
  '/icons/apple-touch-icon.png',
];

const EXTRA_BUILD_ASSETS = ["/assets/index-dTjpxjty.css","/assets/index-e4IKNyE5.js"];

const PRECACHE_URLS = Array.from(new Set([...CORE_ASSETS, ...EXTRA_BUILD_ASSETS]));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined)
        )
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('textrofy-roast-shell-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isForbiddenToCache(url, request) {
  if (request.method !== 'GET') return true;
  if (url.origin !== self.location.origin) return true;
  if (request.headers.has('x-goog-api-key') || request.headers.has('authorization')) return true;
  if (url.searchParams.has('key') || url.searchParams.has('apiKey')) return true;
  if (url.pathname === '/sw.js') return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Never intercept cross-origin API requests (e.g. generativelanguage.googleapis.com)
  if (isForbiddenToCache(url, request)) {
    return;
  }

  // Navigation requests: network-first, fall back to cached app shell
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => undefined);
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const shell = await caches.match('/index.html');
          return (
            shell ||
            new Response('Offline — please reconnect to load TEXTROFY ROAST AI.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            })
          );
        })
    );
    return;
  }

  // Static assets: cache-first with network fallback + background store
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.ok && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => undefined);
          }
          return response;
        })
        .catch(() => {
          return new Response('', { status: 504, statusText: 'Offline' });
        });
    })
  );
});
