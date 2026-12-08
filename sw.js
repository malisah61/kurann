// Çevrimdışı önbellek: uygulama kabuğu ve data/ önce önbellekten; tefsirler ve yazı tipleri okundukça saklanır.
const SURUM = 'kurann-v12';
const KABUK = ['./', 'index.html', 'style.css?v=12', 'app.js?v=12', 'manifest.webmanifest', 'icon.svg', 'fonts/UthmanicHafs1Ver18.woff2', 'fonts/AmiriQuran.woff2', 'fonts/ScheherazadeNew-Regular.woff2', 'fonts/ScheherazadeNew-400.woff2'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SURUM).then((c) => c.addAll(KABUK)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== SURUM && x !== 'kurann-veri').map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const ayniKaynak = u.origin === location.origin;
  const veri = ayniKaynak && u.pathname.includes('/data/');
  const dis = /cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if (veri || dis) {
    // önbellekten hemen ver, arka planda tazele (veri her gece güncellenebilir)
    e.respondWith(caches.open('kurann-veri').then(async (c) => {
      const var_ = await c.match(e.request);
      const ag = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; });
      if (var_) { ag.catch(() => {}); return var_; }
      return ag;
    }));
  } else if (ayniKaynak) {
    // kabuk: ağ öncelikli, olmazsa önbellek
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => {
      if (r.ok) caches.open(SURUM).then((c) => c.put(e.request, r.clone()));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
  }
});
