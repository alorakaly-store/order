/* alorakaly store service worker.
   Buat PWA + notif penuh di GitHub Pages, salin file ini ke root hosting
   sejajar index.html (panduan di Panel Admin > Setup Backend). */
const CACHE = "alorakaly-v1";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
