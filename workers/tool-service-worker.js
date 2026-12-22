/**
 * Offline support for installed browser tools. Registered once per tool, with
 * the tool's path as scope. scripts/generate-service-worker.mjs prepends the
 * `BUILD` constant and writes the result to public/sw.js.
 *
 * Only the site's own code is cached. Files opened in a tool never pass through
 * here: they are read in the page and are not requested over the network.
 */
/* global BUILD */

const PAGE = new URL(self.registration.scope).pathname;
const CACHE_PREFIX = `helvety-tool:${PAGE}:`;
const CACHE = CACHE_PREFIX + BUILD.id;

const HASHED = new Set(BUILD.hashed);
const UNHASHED = new Set([PAGE, ...BUILD.unhashed]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll([
        ...HASHED,
        // Unhashed URLs change between builds, so skip the HTTP cache.
        ...[...UNHASHED].map((url) => new Request(url, { cache: "reload" })),
      ])
    )
  );
});

// Without skipWaiting(), an open window keeps the version it started with.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
            .map((key) => caches.delete(key))
        )
      )
  );
});

async function fromCache(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(new URL(request.url).pathname, {
    ignoreVary: true,
  });
  if (!cached || request.method !== "HEAD") return cached;
  return new Response(null, { status: cached.status, headers: cached.headers });
}

async function cacheFirst(request) {
  return (await fromCache(request)) ?? fetch(request);
}

/** Keeps pages and unhashed files current; the cache is only for offline use. */
async function networkFirst(request) {
  try {
    return await fetch(request);
  } catch (error) {
    const cached = await fromCache(request);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.method !== "GET" && request.method !== "HEAD") return;

  if (HASHED.has(url.pathname)) {
    event.respondWith(cacheFirst(request));
    return;
  }
  // The page URL also serves router data; only full page loads are cached.
  if (url.pathname === PAGE && request.mode !== "navigate") return;
  if (UNHASHED.has(url.pathname)) {
    event.respondWith(networkFirst(request));
  }
});
