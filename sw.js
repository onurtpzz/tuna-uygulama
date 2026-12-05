// Kabuğun servis çalışanı:
// 1) Kendi dosyalarını saklar: internet yokken de kabuk açılır (Tuna sayfası yine internet ister).
//    Yalnız bu sitenin dosyaları; Google'a giden isteklere dokunmaz.
// 2) Tuna'nın bildirimlerini gösterir. İçerik telefona şifreli gelir, tarayıcı çözer; burada yalnız gösterilir.
//    Hiçbir yere gönderilmez, saklanmaz.
var SURUM = 'tuna-kabuk-2';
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

// Bildirim: { baslik, govde, etiket, sessiz, acil, zaman }. Her gelen bildirim gösterilmek zorunda
// (iPhone göstermeyen sitenin iznini kaldırır); boş ya da bozuk gelirse yine "Tuna" yazar.
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  var secenek = {
    body: String(d.govde || 'Tuna\'yı açın.'),
    tag: String(d.etiket || 'tuna'),
    renotify: true,
    icon: 'ikon-192.png',
    timestamp: Number(d.zaman) || Date.now(),
    silent: d.sessiz === true,
    requireInteraction: d.acil === true,
    data: { acil: d.acil === true }
  };
  if (d.acil === true) secenek.vibrate = [500, 250, 500, 250, 500];
  e.waitUntil(self.registration.showNotification(String(d.baslik || 'Tuna'), secenek));
});

// Bildirime dokununca: açık Tuna penceresi varsa öne getir, yoksa aç.
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (pencereler) {
    for (var i = 0; i < pencereler.length; i++) {
      if (pencereler[i].url.indexOf(self.registration.scope) === 0 && 'focus' in pencereler[i]) return pencereler[i].focus();
    }
    return self.clients.openWindow ? self.clients.openWindow('./') : null;
  }));
});
