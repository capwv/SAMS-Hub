var CACHE = 'sams-hub-v206';
var CACHE_PREFIX = 'sams-hub-';

// The two listing scripts change with every content update. GitHub Pages sends
// Cache-Control: max-age=600, so a plain network-first fetch can still be
// answered from the browser's cache and the change never lands. The service
// worker therefore fetches them with a cache-busting query, stamps the HTML
// with a content hash of each script (?v=...), and serves the last good copy
// from the cache when offline.
var LISTING = ['opportunities.js', 'remote-jobs.js', 'depi.js', 'depi-exams.js'];

var CORE = [
 './',
 'index.html',
 'compass.html',
 'roadmaps.html',
 'remote-jobs.html',
 'opportunities.html',
 'depi.html',
 'depi.js',
 'depi-exams.js',
 'cyber.html',
 'leaderboard.html',
 'profile.html',
 'verify.html',
 '404.html',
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
 'assets/install.js',
 'assets/quiz.js',
 'data/sources.js',
 'data/salaries.js',
 'majors/accounting/',
 'majors/hr/',
 'majors/mis/',
 'majors/public-admin/'
];

function bust(u) {
 return u + (u.indexOf('?') > -1 ? '&' : '?') + '_sw=' + Date.now();
}

function stamp(s) {
 var h = 5381;
 for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
 return h.toString(36);
}

function listingName(pathname) {
 for (var i = 0; i < LISTING.length; i++) {
 if (pathname.slice(-LISTING[i].length - 1) === '/' + LISTING[i]) return LISTING[i];
 }
 return null;
}

function fetchText(u) {
 return fetch(bust(u), { cache: 'no-store' }).then(function (res) {
 return res && res.ok ? res.text() : null;
 }).catch(function () { return null; });
}

// A navigation needs the status code: a 404 from the server means "no such
// page", not "we are offline", and must never be answered with the cached
// home page.
function fetchNav(u) {
 return fetch(bust(u), { cache: 'no-store' }).then(function (res) {
 return { ok: !!(res && res.ok), status: res ? res.status : 0, html: res && res.ok ? res.text() : null };
 }).catch(function () { return { ok: false, status: 0, html: null }; });
}

function notFound() {
 var u = new URL('404.html', self.location.href).href;
 return caches.match(u).then(function (nf) {
 if (nf) return new Response(nf.body, { status: 404, statusText: 'Not Found', headers: { 'Content-Type': 'text/html; charset=utf-8' } });
 return fetch(u).catch(function () { return caches.match('./'); });
 });
}

// Precache through a cache-busting query so GitHub Pages' max-age=600 can
// never hand us a stale copy, then store it under the clean URL the page asks
// for. c.add() alone re-used the browser's HTTP cache and precached old files.
self.addEventListener('install', function (e) {
 self.skipWaiting();
 e.waitUntil(
 caches.open(CACHE).then(function (c) {
 return Promise.all(CORE.map(function (u) {
 var abs = new URL(u, self.location.href).href;
 return fetch(bust(abs), { cache: 'no-store' }).then(function (res) {
 if (!res || !res.ok) throw new Error('precache failed');
 return c.put(new Request(abs), res);
 }).catch(function () {});
 }));
 })
 );
});

self.addEventListener('activate', function (e) {
 e.waitUntil(
 caches.keys().then(function (keys) {
 return Promise.all(keys.map(function (k) {
 // Only old SAMS-Hub generations. Other projects share this origin.
 if (k !== CACHE && k.indexOf(CACHE_PREFIX) === 0) return caches.delete(k);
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
 fetchNav(req.url).then(function (nav) {
 if (nav.status === 404 || nav.status === 410) return notFound();
 if (!nav.html) return caches.match(req).then(function (hit) { return hit || caches.match('./'); });
 return nav.html.then(function (html) {
 var needed = LISTING.filter(function (f) { return html.indexOf(f) > -1; });
 return Promise.all(needed.map(function (f) {
 var abs = new URL(f, url.href).href;
 return fetchText(abs).then(function (body) {
 if (body === null) return null;
 var v = f + '?v=' + stamp(body);
 return caches.open(CACHE).then(function (c) {
 return c.put(new Request(new URL(v, url.href).href), new Response(body, {
 headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
 })).catch(function () {});
 }).then(function () { return [f, v]; });
 });
 })).then(function (pairs) {
 var out = html;
 pairs.forEach(function (p) {
 if (!p) return;
 var re = new RegExp('(src=")' + p[0].replace('.', '\\.') + '(")', 'g');
 out = out.replace(re, '$1' + p[1] + '$2');
 });
 var res = new Response(out, {
 headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
 });
 return caches.open(CACHE).then(function (c) {
 return c.put(req, res.clone()).catch(function () {});
 }).then(function () { return res; });
 });
 });
 }).catch(function () {
 return caches.match(req).then(function (hit) { return hit || caches.match('./'); });
 })
 );
 return;
 }

if (listingName(url.pathname)) {
 e.respondWith(
 fetchText(req.url).then(function (body) {
 if (body === null) throw new Error('listing refresh failed');
 var res = new Response(body, {
 headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
 });
 return caches.open(CACHE).then(function (c) {
 return c.put(req, res.clone()).catch(function () {});
 }).then(function () { return res; });
 }).catch(function () {
 return caches.match(req).then(function (hit) {
 if (hit) return hit;
 return new Response('/* offline: no cached copy */', {
 status: 503,
 headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
 });
 });
 })
 );
 return;
 }

 e.respondWith(
 caches.match(req).then(function (hit) {
 var net = fetch(req).then(function (res) {
 if (res && res.ok) {
 var copy = res.clone();
 return caches.open(CACHE).then(function (c) { return c.put(req, copy); }).then(function () { return res; });
 }
 return res;
 }).catch(function () { return hit; });
 if (hit) {
 e.waitUntil(net.catch(function () {}));
 return hit;
 }
 return net;
 })
 );
});

