// Fichier généré par tools/build_sw.py : met toute l'appli en cache pour qu'elle marche hors ligne.
const VERSION = 'voyage-11fe9c5440';
const FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "css/app.css",
 "js/art.js",
 "js/audio.js",
 "js/calcgen.js",
 "js/keyboard.js",
 "js/main.js",
 "js/parent.js",
 "js/screens.js",
 "js/session.js",
 "js/srs.js",
 "js/state.js",
 "js/ui.js",
 "js/words.js",
 "js/data/animals.js",
 "js/data/listes.js",
 "js/games/calc.js",
 "js/games/dict.js",
 "fonts/andika-400.woff2",
 "fonts/andika-700.woff2",
 "fonts/cursive-fr.woff2",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('voyage-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('./'))));
});
