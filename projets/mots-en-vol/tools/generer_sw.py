#!/usr/bin/env python3
"""Écrit sw.js avec la liste de tous les fichiers à garder hors ligne.
À relancer après chaque changement (la version du cache change avec le contenu)."""
import hashlib, pathlib
ICI = pathlib.Path(__file__).resolve().parent.parent
fichiers = ["./", "index.html", "manifest.webmanifest"]
for d in ["css", "js", "data", "fonts", "icons", "img", "audio/voix"]:
    fichiers += sorted(str(p.relative_to(ICI)) for p in (ICI / d).rglob("*") if p.is_file())
h = hashlib.sha1()
for f in fichiers[1:]:
    h.update((ICI / f).read_bytes())
version = h.hexdigest()[:10]
modele = (ICI / "tools" / "sw-modele.js").read_text()
(ICI / "sw.js").write_text(modele.replace("__VERSION__", version).replace("__FICHIERS__", ",\n  ".join(f'"{f}"' for f in fichiers)))
print("sw.js : version", version, "-", len(fichiers), "fichiers")
