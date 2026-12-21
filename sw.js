const CACHE_NAME = 'mera-gullak-v3';
const ASSETS = ['./', './index.html', './admin.html', './manifest.json', './admin-manifest.json', './privacy.html', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http') || e.request.url.includes('firebasedatabase.app')) return;
  e.respondWith(fetch(e.request).then((res) => { if (res && res.status === 200 && res.type === 'basic') { const cl = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cl)); } return res; }).catch(() => caches.match(e.request)));
});
