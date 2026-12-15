// Service worker de Mots en vol (généré par tools/generer_sw.py, ne pas modifier à la main).
// Les caches portent le préfixe « motsenvol- » : on n'efface jamais ceux des autres projets.
const CACHE = "motsenvol-__VERSION__";
const FICHIERS = [
  __FICHIERS__
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith("motsenvol-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
