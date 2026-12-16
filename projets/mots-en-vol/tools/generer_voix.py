#!/usr/bin/env python3
"""Génère un fichier son par mot (audio/voix/<id>.mp3) avec la voix Piper « siwis » (français).

Prérequis : pip install piper-tts ; ffmpeg ; le modèle fr_FR-siwis-medium.onnx (+ .onnx.json),
téléchargé depuis https://huggingface.co/rhasspy/piper-voices (fr/fr_FR/siwis/medium).
Usage : python3 tools/generer_voix.py CHEMIN/fr_FR-siwis-medium.onnx [--tout]
Sans --tout, seuls les fichiers manquants sont générés.
"""
import json, pathlib, subprocess, sys, tempfile, wave
from piper import PiperVoice, SynthesisConfig

ICI = pathlib.Path(__file__).resolve().parent.parent
modele, tout = sys.argv[1], "--tout" in sys.argv
voix = PiperVoice.load(modele)
conf = SynthesisConfig(length_scale=1.1)
donnees = json.loads((ICI / "data" / "mots.json").read_text())
# Les mots (dits dans leur petite phrase) et les phrases de la chasse aux fautes.
mots = donnees["mots"] + [dict(id=p["id"], dit=p["texte"].rstrip(".")) for p in donnees.get("phrases", []) + donnees.get("fins", [])]
mots += [dict(id="fa-" + i, dit=f) for f, i in donnees.get("familles", {}).items()]   # mots de la famille (indices)
dossier = ICI / "audio" / "voix"
dossier.mkdir(parents=True, exist_ok=True)
n = 0
for m in mots:
    sortie = dossier / f"{m['id']}.mp3"
    if sortie.exists() and not tout:
        continue
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        with wave.open(t.name, "wb") as w:
            voix.synthesize_wav(m["dit"] if m["dit"][-1] in "?!" else m["dit"] + ".", w, syn_config=conf)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", t.name, "-af",
                        "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
                        "-ac", "1", "-ar", "22050", "-b:a", "40k", str(sortie)], check=True)
    n += 1
ids = {m["id"] for m in mots}
vieux = [f for f in dossier.glob("*.mp3") if f.stem not in ids]
for f in vieux:
    f.unlink()
print(n, "fichiers générés,", len(vieux), "supprimés, dans", dossier)
