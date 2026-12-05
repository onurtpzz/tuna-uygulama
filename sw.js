// Kabuğun kendi dosyalarını saklar: internet yokken de kabuk açılır (Tuna sayfası yine internet ister).
// Yalnız bu sitenin dosyaları; Google'a giden isteklere dokunmaz.
var SURUM = 'tuna-kabuk-1';
var DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(SURUM).then(function (c) { return c.addAll(DOSYALAR); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (adlar) {
    return Promise.all(adlar.filter(function (a) { return a !== SURUM; }).map(function (a) { return caches.delete(a); }));
  }).then(function () { return self.clients.claim(); }));
});
// Önce internet (güncel kabuk), olmazsa saklanan.
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (y) {
    var kopya = y.clone();
    caches.open(SURUM).then(function (c) { c.put(e.request, kopya); });
    return y;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (s) { return s || caches.match('index.html'); });
  }));
});