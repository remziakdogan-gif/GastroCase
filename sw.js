// GastroCase service worker: uygulamanın kendini telefona/bilgisayara yükleyebilmesi ve hızlı açılması için.
// GitHub Pages dosyaları 10 dk tarayıcı önbelleğinde tutar; yeni sürüm hemen gelsin diye istekler önbelleği atlar.
// Sitenin kendi dosyaları ve sürüm numaralı CDN dosyaları (three.js, yazı tipleri) önbelleğe alınır.
const SURUM = 'd4d4b01b386a';
const DOSYALAR = ["./","ek.css","hasta.js","index.html","js/karne.js","js/pwa.js","karakterler.js","manifest.webmanifest","muayene.js","oyun.js","sahne.js","ses.js","ses/liste.js","simgeler/apple-touch-icon.png","simgeler/favicon-48.png","simgeler/simge-192.png","simgeler/simge-512.png","simgeler/simge-maskeli-512.png","stil.css","vakalar.js","vakalar10.js","vakalar11.js","vakalar12.js","vakalar13.js","vakalar14.js","vakalar15.js","vakalar16.js","vakalar17.js","vakalar18.js","vakalar19.js","vakalar20.js","vakalar2.js","vakalar3.js","vakalar4.js","vakalar5.js","vakalar6.js","vakalar7.js","vakalar8.js","vakalar9.js","vakalar99.js"];
const ONBELLEK = 'gastrovaka-' + SURUM, CDN = 'gastrovaka-cdn';
const CDN_ADRESLER = [/^https:\/\/cdn\.jsdelivr\.net\/npm\/three@/, /^https:\/\/fonts\.(googleapis|gstatic)\.com\//];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('gastrovaka-') && k !== ONBELLEK && k !== CDN).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // Ses kayıtları büyüktür ve parça parça istenir: tarayıcının kendi önbelleğine bırakılır.
    if (/\/ses\/.*\.mp3$/.test(u.pathname)) return;
    if (r.mode === 'navigate') {
      // Sayfalar: önce ağ (yeni sürüm hemen gelsin), ağ yoksa önbellek.
      e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(y => { const k = y.clone(); caches.open(ONBELLEK).then(c => c.put(r, k)); return y; })
        .catch(() => caches.match(r, { ignoreSearch: true }).then(y => y || caches.match('./'))));
      return;
    }
    // Diğer dosyalar: önbellekten hemen, arkada güncelle.
    e.respondWith(caches.open(ONBELLEK).then(c => c.match(r).then(y => {
      const ag = fetch(new Request(r, { cache: 'no-cache' })).then(z => { if (z.ok) c.put(r, z.clone()); return z; }).catch(() => y);
      return y || ag;
    })));
    return;
  }
  if (CDN_ADRESLER.some(x => x.test(r.url))) {
    e.respondWith(caches.open(CDN).then(c => c.match(r).then(y => y || fetch(r).then(z => { if (z.ok || z.type === 'opaque') c.put(r, z.clone()); return z; }))));
  }
});
