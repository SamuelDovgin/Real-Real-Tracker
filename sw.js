'use strict';

const cachePrefix = `realtrack:${self.registration.scope}:`;
const cacheName = `${cachePrefix}v2`;
const shell = new URL('index.html', self.registration.scope).href;
const assets = ['manifest.webmanifest', 'apple-touch-icon.png', 'realtrack-icon-192.png', 'realtrack-icon-512.png']
  .map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => {
    return cache.addAll([shell, ...assets].map(url => new Request(url, {cache: 'reload'})));
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (request.mode === 'navigate' &&
      (url.href.split(/[?#]/)[0] === shell || url.href.split(/[?#]/)[0] === self.registration.scope)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(shell, response.clone());
        return response;
      } catch {
        return (await cache.match(shell)) || Response.error();
      }
    })());
  } else if (assets.includes(request.url)) {
    event.respondWith(caches.open(cacheName).then(async cache => {
      return (await cache.match(request)) || fetch(request);
    }));
  }
});
