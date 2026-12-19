// Service worker de Mots en vol (généré par tools/generer_sw.py, ne pas modifier à la main).
// Les caches portent le préfixe « motsenvol- » : on n'efface jamais ceux des autres projets.
// - Code (pages, scripts, styles, mots) : réseau d'abord, pour avoir toujours la dernière version ;
//   le cache ne sert que hors ligne ou si le réseau traîne (plus de 4 s).
// - Médias (planches, voix) : cache d'abord. Ils sont gardés d'une version à l'autre
//   (repérés par leur empreinte) et téléchargés en arrière-plan, sans bloquer la mise à jour.
const VERSION = "__VERSION__";
const CACHE_CODE = "motsenvol-code-" + VERSION, CACHE_MEDIAS = "motsenvol-medias";
const CODE = [
  __CODE__
];
const MEDIAS = {
  __MEDIAS__
};
const BASE = new URL("./", self.location).href;
const cleMedia = chemin => BASE + chemin + "?h=" + MEDIAS[chemin];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_CODE)
    .then(c => c.addAll(CODE.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith("motsenvol-") && k !== CACHE_CODE && k !== CACHE_MEDIAS).map(k => caches.delete(k))))
    .then(() => caches.open(CACHE_MEDIAS))
    .then(c => c.keys().then(reqs => {
      const utiles = new Set(Object.keys(MEDIAS).map(cleMedia));
      return Promise.all(reqs.filter(r => !utiles.has(r.url)).map(r => c.delete(r)));   // médias remplacés ou retirés
    }))
    .then(() => self.clients.claim()));
});

// La page demande les médias qui manquent (6 à la fois ; un échec n'empêche pas les autres).
self.addEventListener("message", e => {
  if (e.data === "medias") e.waitUntil(remplirMedias());
});
async function remplirMedias() {
  const c = await caches.open(CACHE_MEDIAS);
  const deja = new Set((await c.keys()).map(r => r.url));
  const manque = Object.keys(MEDIAS).filter(f => !deja.has(cleMedia(f)));
  for (let i = 0; i < manque.length; i += 6) {
    await Promise.allSettled(manque.slice(i, i + 6).map(f =>
      fetch(f, { cache: "reload" }).then(r => r.ok && c.put(cleMedia(f), r))));
  }
}

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(BASE)) return;
  const chemin = e.request.url.slice(BASE.length).split(/[?#]/)[0];
  e.respondWith(MEDIAS[chemin] ? media(e.request, chemin) : codeFrais(e.request));
});

async function media(req, chemin) {
  const c = await caches.open(CACHE_MEDIAS), cle = cleMedia(chemin);
  const r = await c.match(cle);
  if (r) return r;
  const n = await fetch(req);
  if (n.ok && n.status === 200) c.put(cle, n.clone());
  return n;
}

async function codeFrais(req) {
  const c = await caches.open(CACHE_CODE);
  const enCache = () => c.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === "navigate" ? c.match("index.html") : undefined));
  const reseau = fetch(req, { cache: "no-cache" }).then(n => {
    if (n.ok && n.status === 200) c.put(req.url.split(/[?#]/)[0], n.clone());
    return n;
  });
  const lent = new Promise(ok => setTimeout(ok, 4000)).then(enCache);
  try {
    // Le premier qui répond : le réseau, ou le cache si le réseau dépasse 4 s.
    const r = await Promise.race([reseau, lent.then(r => r || reseau)]);
    return r;
  } catch {
    return (await enCache()) || Response.error();
  }
}
