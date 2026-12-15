# Mots en vol

Jeu d'orthographe des mots de la semaine (listes Graphémo, CE1), sur le modèle du jeu de calcul Mathisse : des bulles montent et éclatent quand le mot est juste. Page web installable, qui fonctionne **hors connexion**, sans compte ni publicité.

Lien : https://abr-etik.github.io/edugame-ce1/projets/mots-en-vol/

## Installer sur un téléphone Android

1. Ouvrir le lien dans **Chrome**.
2. Menu ⋮ › **Ajouter à l'écran d'accueil**.

Après la première ouverture, tout fonctionne sans Internet, voix comprise.

## Le jeu (mode 2 « Mot à mot »)

- La voix dit le mot (avec son déterminant, ou dans un petit contexte pour les homophones : « il va **à** l'école »).
- L'enfant compose le mot avec de grosses touches de morceaux (`ca` `r` `o` `tte`). Parmi les touches, des pièges plausibles : lettre muette finale, fins en [e], lettres doublées, majuscule fautive (`Novembre`).
- Le nombre de cases est visible ; la vérification est automatique quand toutes les cases sont remplies.
- Juste : la bulle éclate, un œuf vole jusqu'au compteur. Faux : la bulle tremble, la bonne orthographe remplace la saisie (partie corrigée en couleur), et le mot revient 3 ou 4 bulles plus tard, puis le lendemain.
- Un mot **nouveau** de la liste en cours est d'abord montré (« Nouveau ! », lettres en filigrane à recopier), puis redemandé caché.
- 2 parties de 1 min 30 par jour. Les œufs remplissent un nid : chaque nid plein fait éclore un nouveau rapace (24 espèces réelles).

## Espace parent

Sur l'accueil, **appui long (1,5 s) sur la roue dentée**, puis répondre à une multiplication. On peut :
- **déclencher la liste de la semaine** (ses mots deviennent « nouveaux » ; les listes précédentes passent en révision) ;
- offrir une partie de plus aujourd'hui ;
- voir les progrès et les mots fragiles ;
- exporter ou restaurer la progression et le journal de chaque réponse (fichier JSON).

## Fichiers

```
index.html, css/, js/          l'application
data/mots.json                 mots, morceaux et pièges (généré)
audio/voix/                    un fichier son par mot (généré)
fonts/                         Andika et Fredoka (licence OFL)
sw.js                          service worker (généré), caches préfixés « motsenvol- »
tools/                         scripts de génération
docs/cahier-des-charges.md     choix de conception
```

Clés `localStorage` : toutes préfixées `motsenvol-` (`profil`, `mots`, `journal`, `partie`, `son`).

## Régénérer les données

Depuis `projets/mots-en-vol/` :

```bash
python3 tools/generer_mots.py
```

```bash
python3 tools/generer_voix.py CHEMIN/fr_FR-siwis-medium.onnx
```

```bash
python3 tools/generer_sw.py
```

1. `generer_mots.py` lit `ressources/donnees/listes-graphemo-theme1.json` et applique les règles de `ressources/05-fautes-plausibles.md`. Les cas particuliers (homophones, découpages) sont dans les tables `SPECIAUX`, `MANUEL` et `DECOUPES` du script.
2. `generer_voix.py` crée les sons manquants avec Piper (`pip install piper-tts`, et `ffmpeg`). Voix : `fr_FR-siwis-medium` (https://huggingface.co/rhasspy/piper-voices).
3. `generer_sw.py` met à jour la liste des fichiers hors ligne : à relancer après **chaque** modification.
