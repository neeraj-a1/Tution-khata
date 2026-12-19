// CHANGED: pages (index.html, how-to.html and so on) are now always
// fetched fresh from the server when online (cache: 'no-store'), so an
// installed app shows a new version the next time it opens instead of a
// copy the phone saved earlier. Other files work as before.
self.addEventListener('install', function(e) { self.skipWaiting(); });
self.addEventListener('activate', function(e) { self.clients.claim(); });
self.addEventListener('fetch', function(e) {
  const isPage = e.request.mode === 'navigate';
  e.respondWith(
    (isPage ? fetch(e.request, { cache: 'no-store' }) : fetch(e.request)).catch(function() {
      return caches.match(e.request);
    })
  );
});
