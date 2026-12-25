// Có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu
const CACHE = "on-ngu-am";
const FILES = ["./", "index.html", "thu-vien-ngu-am.json", "icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }))));
});
