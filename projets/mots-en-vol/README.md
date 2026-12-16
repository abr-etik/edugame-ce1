# Mots en vol

Jeu d'orthographe des mots de la semaine (listes Graphémo, CE1), sur le modèle du jeu de calcul Mathisse : des bulles montent et éclatent quand le mot est juste. Page web installable, qui fonctionne **hors connexion**, sans compte ni publicité.

Lien : https://abr-etik.github.io/edugame-ce1/projets/mots-en-vol/

## Installer sur un téléphone Android

1. Ouvrir le lien dans **Chrome**.
2. Menu ⋮ › **Ajouter à l'écran d'accueil**.

Après la première ouverture, tout fonctionne sans Internet, voix comprise.

## Le jeu (mode 2 « Mot à mot »), version 2

- La voix dit le mot dans une petite phrase, affichée aussi : « je vais **marcher** », « il est **blessé** », « un ciel **bleu** ». Le contexte lève l'ambiguïté (er ou é, accords, homophones).
- Le mot se construit **syllabe par syllabe** : pour chaque syllabe écrite, 2 à 4 bulles (la bonne et des variantes plausibles). Exemple, vacances : `vacan` `vacen` `vaquan` `vaquen`, puis `ces` `ses` `sses` `ce`. Une syllabe sans piège possible est collée à la suivante.
- Juste : la bulle éclate, la syllabe se pose dans le mot ; mot complet juste = un œuf qui vole vers le compteur. Faux : la bulle se ternit, la bonne s'allume puis se pose ; le mot est montré juste en entier, redit, et revient 3 ou 4 mots plus tard, puis le lendemain.
- Un mot **nouveau** de la liste en cours est d'abord montré en filigrane (« Nouveau ! »), avec un indice sur la bonne bulle après 4 s.
- 2 parties de 1 min 30 par jour, une seule horloge (pas de chrono par mot).

## Récompenses

- **Œufs** (1 par mot juste, +2 tous les 5 d'affilée, +3 par mot maîtrisé) : au **Couvoir**, on choisit le rapace à faire éclore (15 à 60 œufs selon sa rareté). Il devient le **compagnon** : grand sur l'accueil, en vignette pendant la partie.
- **Plumes** (1 tous les 5 mots justes, 3 par mot maîtrisé) : sur **Ma carte**, elles ouvrent les territoires de France (jardins, campagne, forêts, marais, montagnes, bord de mer), et donc leurs rapaces.
- Fin de partie : le nid de l'oiseau visé, vu du dessus, avec une place par œuf ; les œufs gagnés tombent un par un.

## Espace parent

Sur l'accueil, **appui long (1,5 s) sur la roue dentée**, puis répondre à une multiplication. On peut :
- **déclencher la liste de la semaine** (ses mots deviennent « nouveaux » ; les listes précédentes passent en révision) ;
- offrir une partie de plus aujourd'hui ;
- voir les progrès et les mots fragiles ;
- exporter ou restaurer la progression et le journal de chaque réponse (fichier JSON).

## Fichiers

```
index.html, css/, js/          l'application
data/mots.json                 mots, contextes, étapes (syllabes) et variantes (généré)
img/planches/, img/vignettes/  planches de John Gould (domaine public), recadrées
audio/voix/                    un fichier son par mot (généré)
fonts/                         Playwrite France Moderne (cursive), Andika et Fredoka (licence OFL)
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

1. `generer_mots.py` lit `ressources/donnees/listes-graphemo-theme1.json` et applique les règles de `ressources/05-fautes-plausibles.md`. Les cas particuliers sont dans les tables du script : `SPECIAUX` (homophones), `CONTEXTE` (phrase autour des mots ambigus ; les infinitifs reçoivent « je vais »), `MANUEL` et `DECOUPES` (découpages).
2. `generer_voix.py` crée les sons manquants avec Piper (`pip install piper-tts`, et `ffmpeg`). Voix : `fr_FR-siwis-medium` (https://huggingface.co/rhasspy/piper-voices).
3. `generer_sw.py` met à jour la liste des fichiers hors ligne : à relancer après **chaque** modification.

## Images

Planches de **John Gould, *The Birds of Great Britain* (1862-1873)**, domaine public, téléchargées depuis Wikimedia Commons (catégorie « The Birds of Great Britain (illustrations by John Gould) »). Elles sont utilisées entières, sans détourage, sur un fond papier crème (`mix-blend-mode: multiply` et un masque doux). Pour ajouter un oiseau : recadrer la planche sans sa légende (`img/planches/<id>.webp`, 640 px de large), faire une vignette centrée sur l'oiseau (`img/vignettes/<id>.webp`), puis passer `img: true` dans `js/rapaces.js`. Planches prêtes : crécerelle, hulotte, effraie, chevêche.
