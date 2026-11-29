/* Word of Life Bible — minimal service worker (2026-11-29).
   Purpose: let Chrome offer the app install. Chrome only fires
   beforeinstallprompt (which makes the green "Install app" button
   appear) when the app has a service worker with a fetch handler.
   This worker caches NOTHING: every request goes to the network
   exactly as before, so content can never go stale. */
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function () {
  /* Pass-through: no caching, no interception. */
});
