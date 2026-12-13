// เก็บไฟล์เกมไว้ในเครื่อง เพื่อให้เปิดเล่นได้แม้ไม่มีอินเทอร์เน็ต
// เมื่อแก้เกม ให้เปลี่ยนเลขเวอร์ชันด้านล่าง (เช่น v2) เครื่องจะโหลดไฟล์ใหม่
const CACHE = 'circle-tarot-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/mitr-thai-300-normal.woff2', 'fonts/mitr-latin-300-normal.woff2', 'fonts/mitr-thai-400-normal.woff2', 'fonts/mitr-latin-400-normal.woff2', 'fonts/mitr-thai-500-normal.woff2', 'fonts/mitr-latin-500-normal.woff2', 'fonts/mitr-thai-600-normal.woff2', 'fonts/mitr-latin-600-normal.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : undefined))
  );
});
