var CACHE = 'sams-hub-v38';

var CORE = [
  './',
  'index.html',
  'compass.html',
  'roadmaps.html',
  'remote-jobs.html',
  'opportunities.html',
  'cyber.html',
  'leaderboard.html',
  'profile.html',
  'site.webmanifest',
  'platforms.webmanifest',
  'assets/style.css',
  'assets/fonts.css',
  'assets/logo.webp',
  'assets/iua-theme.css',
  'assets/iua-shell.js',
  'assets/iua-mark.png',
  'assets/favicon.png',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/sams-bg.js',
  'majors/accounting/',
  'majors/actuarial/',
  'majors/banking/',
  'majors/economics/',
  'majors/energy/',
  'majors/finance/',
  'majors/hr/',
  'majors/marketing/',
  'majors/mis/',
  'majors/public-admin/'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(u).catch(function () {});
      }));
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./'); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
