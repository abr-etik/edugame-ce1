"""Écrit sw.js avec la liste de tous les fichiers de l'appli et un numéro de version
(empreinte du contenu). À relancer après chaque modification : python3 tools/build_sw.py"""
import hashlib, os, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = ['./', 'index.html', 'manifest.webmanifest']
for d in ('css', 'js', 'fonts', 'icons'):
    for root, _, names in os.walk(os.path.join(R, d)):
        for n in sorted(names):
            files.append(os.path.relpath(os.path.join(root, n), R).replace(os.sep, '/'))
hsh = hashlib.sha256()
for f in files[1:]:
    hsh.update(open(os.path.join(R, f), 'rb').read())
version = hsh.hexdigest()[:10]
sw = f"""// Fichier généré par tools/build_sw.py : met toute l'appli en cache pour qu'elle marche hors ligne.
const VERSION = 'voyage-{version}';
const FILES = {json.dumps(files, indent=1)};

self.addEventListener('install', (e) => {{
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
}});
self.addEventListener('activate', (e) => {{
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('voyage-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener('fetch', (e) => {{
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {{ ignoreSearch: true }}).then((r) => r || fetch(e.request).catch(() => caches.match('./'))));
}});
"""
open(os.path.join(R, 'sw.js'), 'w').write(sw)
print('sw.js', version, len(files), 'fichiers')
