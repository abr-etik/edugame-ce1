#!/usr/bin/env python3
"""Écrit sw.js : le code (pages, scripts, données) et les médias (images, voix) à garder hors ligne.
À relancer après chaque changement (la version change avec le contenu)."""
import hashlib, json, pathlib
ICI = pathlib.Path(__file__).resolve().parent.parent
liste = lambda dossiers: [str(p.relative_to(ICI)) for d in dossiers for p in sorted((ICI / d).rglob("*")) if p.is_file()]
code = ["./", "index.html", "manifest.webmanifest"] + liste(["css", "js", "data", "fonts", "icons"])
medias = {f: hashlib.sha1((ICI / f).read_bytes()).hexdigest()[:8] for f in liste(["img", "audio/voix"])}
h = hashlib.sha1()
for f in code[1:]:
    h.update((ICI / f).read_bytes())
h.update(json.dumps(medias, sort_keys=True).encode())
version = h.hexdigest()[:10]
modele = (ICI / "tools" / "sw-modele.js").read_text()
(ICI / "sw.js").write_text(modele.replace("__VERSION__", version)
    .replace("__CODE__", ",\n  ".join(f'"{f}"' for f in code))
    .replace("__MEDIAS__", ",\n  ".join(f'"{f}": "{v}"' for f, v in medias.items())))
print("sw.js : version", version, "-", len(code), "fichiers de code,", len(medias), "médias")
