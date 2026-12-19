# Mots en vol — cahier des charges (version 2, décembre 2026)

Décisions prises avec le parent, et leur lien avec `ressources/`.

## Principe

Jeu à part, sur le modèle de Mathisse (`04-analyse-mathisse.md`) : un seul geste, des bulles qui éclatent, la beauté vient du décor. Aucun code, image ni son de Mathisse n'est repris.

## Modes prévus

| Mode | Geste | État |
|---|---|---|
| 2 « Mot à mot » | La voix dit le mot ; l'enfant le compose avec des touches de morceaux | **Version 1** |
| 1 « À l'oreille » | La voix dit le mot ; 2 ou 3 bulles portent des orthographes, on touche la bonne | À faire |
| 3a « Dictée » | Lire la phrase, « Go ! », puis choisir chaque mot dans l'ordre | À faire |
| « Ce qu'on n'entend pas » | Une fin de mot muette à trouver dans une phrase : accord (s, x, nt, e…) ou lettre muette (t, d, s…) | **Version 1** |
| 3b « Chasse aux fautes » | Une phrase lue par la voix, 1 ou 2 mots des listes mal écrits ; toucher le mot, puis choisir sa bonne écriture parmi 3 ou 4 bulles | **Version 1** |

Enchaînement des modes : fondé sur la **progression** de l'enfant, pas sur le jour (décision du parent). Proposition à valider : le mode 2 d'abord ; le mode 1 s'ouvre pour les mots « connus » ; le mode 3 s'ouvre quand la liste en cours est connue ; ensuite, le jeu propose en priorité le mode où le taux de réussite est le plus bas. Chaque mode a son décor (aube, nuit, montagne).

## Règles du mode 2

- Mot dit par la voix Piper « siwis » (générée à l'avance, hors ligne). Homophones dits dans un contexte (`SPECIAUX`).
- Morceaux : graphèmes porteurs d'une difficulté isolés, le reste regroupé. La fin muette (lettre muette, e final) est fusionnée avec le morceau précédent, pour que le nombre de cases ne la trahisse pas.
- Pièges : `05-fautes-plausibles.md` §5 (même son, régularités respectées, une seule difficulté). Majuscule fautive seulement pour *novembre* et *français* (02 §7.3).
- 8 touches au plus (≈ 2 cm de large sur un écran de 360 px). Nombre de pièges : 2 à 5 selon le niveau.
- Vérification quand toutes les cases sont remplies, ou dès que le mot est juste. Pas de correction lettre par lettre (02 §7.2).
- Erreur (tous les jeux, décision du parent) : la bulle fausse tremble et se ternit, avec le petit bruit ; la bonne n'est pas montrée, l'enfant la cherche parmi les bulles restantes. Trouvée, elle éclate comme d'habitude, mais sans œuf ni combo, et la réponse compte comme une erreur pour la mémoire du mot. En « Mot à mot », le mot fini est ensuite montré en entier et redit. Le mot revient 3-4 mots plus tard dans la partie.
- Niveau (0 à 1) : vitesse de montée de 28 s à 15 s, nombre de pièges. +0,03 réponse rapide, +0,015 juste, −0,05 faux, −0,1 bulle échappée. (Il règle la difficulté du jeu, pas le choix des mots.)
- Choix des mots : 6 règles (décision du parent, déc. 2026, pour rester simple) :
  1. Chaque mot a un stade : pas vu, en cours, connu, maîtrisé.
  2. Bonne réponse de mémoire : +1 cran, une fois par séance au plus (connu après 2 séances réussies, maîtrisé après 4) ; à chaque bonne réponse en mode test. Erreur : −2 crans.
  3. Une partie prend d'abord le chantier (vus, pas maîtrisés), les moins avancés d'abord, après 1-2 mots connus pour s'échauffer.
  4. Quand la partie a fait le tour du chantier : des mots nouveaux, liste la plus récente puis la précédente, etc., montrés avec leur modèle. Pas de plafond : le chantier reste à peu près à la taille d'une partie.
  5. Un mot sur 4 : un mot maîtrisé, celui qu'on n'a pas vu depuis le plus longtemps.
  6. Un mot raté revient 3-4 mots plus tard dans la partie.
- Chasse aux fautes : phrases et fautes choisies d'abord sur les mots du chantier, puis sur les maîtrisés.

## Récompenses

- 1 œuf par mot juste, +2 tous les 5 d'affilée, +3 pour un mot maîtrisé (avec fanfare).
- Le nid éclot à 20, 30, 40… œufs (au plus 70) : 24 rapaces réels, le faucon crécerelle offert au départ, le nid déjà garni de 6 œufs.

## Grille de revue (03 §17), version 1

| Case | État |
|---|---|
| ★ Geste = exercice | Oui |
| ★ 1 à 3 touchers, vérification automatique | Vérification automatique oui ; 2 à 7 touchers par mot (choix du parent : écrire le mot entier) |
| ★ Geste agréable sans décor | À confirmer en observant l'enfant |
| ★ Réaction < 50 ms et son | Oui (à l'appui) |
| ★ Particules, son varié, récompense qui vole, personnage qui réagit | Oui, sauf le personnage : pas de personnage en version 1 |
| ★ Erreur douce, sans texte, l'élément revient | Oui |
| Nouveautés montrées d'abord | Oui |
| Bilan 3 chiffres + 1 ligne, « À revoir » ≤ 8 | Oui |
| ★ Adaptation 75-85 %, échauffement | Oui (à régler avec le journal) |
| ★ Parties ≤ 3 min, fin par le temps | Oui (1 min 30) |
| ≤ 6 nouveautés mélangées | Oui |
| Limite quotidienne, reprise, pause | Oui |
| ★ Récompense concrète qui se garde | Oui (collection de rapaces) |
| Monnaie rare liée à la maîtrise | Non : bonus d'œufs seulement |
| Carte de progression | Non |
| Pas de hasard payant | Oui |
| ★ Cibles ≥ 2 cm, rien d'important dans les coins du bas, retour sans quitter | Cibles oui (sauf écrans < 360 px) ; le clavier occupe les coins du bas ; retour = pause |
| ★ < 10 mots à l'écran | Oui |
| ★ Rendu soigné, rapaces exacts | Décor et silhouettes justes ; collection en silhouettes par famille, pas encore d'illustration par espèce |
| Musique, son coupable | Une musique ; son coupable depuis l'accueil |
| Voix agréable | Voix générée, à valider à l'oreille par le parent |
| ★ Éthique (§14) | Oui |
| Espace parent, journal exportable | Oui |
| Journal de chaque action | Oui ; séance d'observation à prévoir |

## Changements de la version 2 (retours du parent sur la V1)

- **Ambiguïté** : un mot seul comme « marcher » ne dit pas s'il faut écrire er ou é. Chaque mot ambigu a un contexte dit et affiché (`CONTEXTE` dans `tools/generer_mots.py`) ; les infinitifs reçoivent « je vais ».
- **Découpage** : syllabes écrites au lieu de graphèmes (va-can-ces, ca-ro-tte, mar-cher) ; pour chaque syllabe, des variantes plausibles en bulles (un changement d'abord, puis deux). Une syllabe sans piège se colle à la suivante ; une consonne double reste avec la syllabe suivante.
- **Fin de partie** : nid vu du dessus avec une place par œuf nécessaire ; plus de chiffres sans explication ni phrase « il manque ».
- **Univers (méthode Mathisse)** : accueil avec carte « Salut ! », compteurs, compagnon au centre, gros bouton Jouer et tuiles ; deux monnaies : œufs (boutique : Couvoir) et plumes (construction : carte des territoires).
- **Images** : planches de Gould entières sur fond papier, à la place des silhouettes.

## Changements de la version 2.1 (retours du parent sur la V2)

- Mot de plusieurs syllabes : jamais le mot entier mal écrit dans une bulle. Il se compose en au moins deux parties ; la première, sans piège, reçoit une majuscule fautive ou une liaison écrite (« tu es arrivé » → a, A, za, sa).
- Mot d'une syllabe (sac, six, sont, vont) : choix du mot entier.
- Les bulles de la dernière partie portent un point final : l'enfant sait que le mot s'arrête là.
- Écriture cursive attachée (Playwrite France Moderne, licence OFL) pour la phrase et les bulles.
- Le compagnon apparaît en grand, pâle, en fond de partie.
- Couvoir : une seule page qui défile (la liste seule), une section par territoire ; les rapaces des territoires non découverts restent masqués. Toucher un rapace ouvre sa fiche (planche, rareté, anecdote, action). Choisir un compagnon, ou en faire éclore un, ramène à l'accueil.
- Majuscule en début de phrase (« Voici », « L'école ») ; quand le mot ouvre la phrase, le piège est l'oubli de la majuscule.
- Réglages : petite roue crantée pâle sur l'accueil (protégée par une multiplication). Toutes les listes y sont, avec leurs mots colorés par stade (pas vu, en cours, connu, maîtrisé) ; le parent coche les listes étudiées, la plus récente cochée est « en cours ».

## Règles du mode 3b « Chasse aux fautes »

- Phrases écrites à la main (`tools/phrases.txt`) ; les mots des listes y sont repérés automatiquement. Une phrase n'est proposée que si tous ses mots des listes sont déjà étudiés.
- Fautes : le mot entier avec une seule faute, tirée des mêmes pièges que le mode « Mot à mot » ; pas de liaison écrite, pas de faute qui soit un autre mot des listes (sauf homophones à/a, son/sont, est/et…).
- 1 faute ; 2 quand le niveau dépasse 0,45 et que la phrase s'y prête. Mots déjà vus en priorité.
- Toucher un mot juste : il tremble, sans pénalité d'œufs ; au 2e essai, ou après 14 s, les mots faux se soulignent.
- Toucher le mot faux : 3 ou 4 bulles (la bonne écriture, la fausse affichée, d'autres fautes). Juste : œuf, comme en « Mot à mot ». Faux : la bonne écriture s'allume puis se pose.
- Phrase terminée : elle reste un instant affichée, juste, sans être relue à voix haute. Même horloge (1 min 30), même nid, même répétition espacée.
- Ouverture : automatique, une partie sur deux dès que 8 mots des listes cochées sont « connus » ; le parent peut forcer un jeu dans les réglages.

## Règles du mode « Ce qu'on n'entend pas »

- Phrases écrites à la main (`tools/fins.txt`), 1 ou 2 fins cachées chacune. Deux sortes : accord (« Les élève{s@Les:plusieurs} ») et lettre muette (« gourman{d#gourmande} »).
- Le trou actif est surligné ; les bulles ne portent que des fins (-s, -x, -nt, -e, -t, -d) ; « rien à ajouter » est une case vide en pointillés, la même que le trou (le mot « rien » se lisait comme 4 lettres à écrire). Aucun mot mal écrit n'est montré.
- Indice toujours visible : accord, « Qui commande ? » avec les mots qui commandent en bleu ; lettre muette, « Sa famille : gourmande », écrit seulement (dit à voix haute juste après la phrase, il la rendait confuse), sans lettre mise en couleur (l'enfant raisonne, il ne recopie pas).
- Erreur : comme dans les autres jeux, l'enfant cherche lui-même la bonne fin parmi les bulles restantes (pas d'œuf) ; l'indice reste affiché. Phrase complète : elle reste un instant affichée, sans être relue.
- Seules les lettres muettes d'un mot des listes comptent pour la mémoire de ce mot. Œufs, nid, horloge : comme les autres jeux.
- Ouverture automatique : une partie sur deux, en alternance avec la chasse aux fautes (une séance l'un, une séance l'autre).

## Prochaines étapes

1. Observer l'enfant jouer, exporter le journal, régler vitesse et pièges.
2. Mode 1, puis mode 3, et leur enchaînement selon la progression.
3. Illustrations exactes par espèce dans la collection.

## Ajustements (décembre 2026)

- Espace parent : la barrière est un clavier numérique (taper le résultat de la multiplication), et un bouton « Retour à l'accueil » est placé en bas de page, sous « Tout effacer ».
- Accueil : « N mots à revoir » est retiré (l'enfant ne peut rien en faire, le jeu ramène ces mots tout seul).
- Stades expliqués dans l'espace parent : un cran par séance au plus ; connu = réussi lors de 2 séances différentes ; maîtrisé = 4 séances.
- Mode test (espace parent) : sans la limite d'un cran par séance ni l'exigence de rapidité, connu dès 2 bonnes réponses, maîtrisé dès 4. « mode test » s'affiche sur l'accueil tant qu'il est actif.
- Nouvelles planches : épervier, faucon pèlerin, buse variable, milan royal, busard cendré, puis milan noir, bondrée, autour, hobereau, busard des roseaux, hibou des marais, balbuzard, grand-duc, Tengmalm, aigle royal, percnoptère, émerillon, pygargue. Les 23 rapaces ont leur planche de Gould.
- Hibou moyen-duc remplacé par le hibou petit-duc (même territoire, même rareté) : pas de planche de Gould du moyen-duc sur Wikimedia.

## Profils (décembre 2026)

- Premier écran : « Qui joue ? ». Une carte par joueur (son compagnon, son prénom, son nombre de rapaces) et une carte « + Nouveau joueur ». L'écran revient à chaque ouverture de l'appli ; sur l'accueil, « Changer de joueur » y ramène.
- Chaque profil a sa propre progression : clés `motsenvol-<id>-profil`, `-mots`, `-journal`, `-partie`. Communes : `motsenvol-profils`, `motsenvol-actif`, `motsenvol-son`. La progression d'avant les profils devient le profil « p1 », sous le prénom enregistré.
- Espace parent, bloc « Profil » : renommer, copier la progression d'un autre profil (tout sauf le prénom ; le mode test et le jeu forcé du profil sont gardés ; la partie en cours n'est pas copiée), supprimer le profil. Sauvegarde, restauration et remise à zéro ne touchent que le profil ouvert.

## Page « Réviser » (décembre 2026)

- Tuile « Réviser » sur l'accueil. La page montre les 6 mots du chantier les moins avancés (puis ceux qui ont eu le plus d'erreurs), en cursive, la partie à apprendre en bleu, avec 4 points de progression jusqu'à « maîtrisé ».
- Toucher un mot le fait dire par la voix. Consigne : l'écrire sur une feuille, sans regarder. Rien n'est compté : c'est une aide, pas un jeu.
- Les mots s'affichent avec leur majuscule, comme dans le jeu (« Je vais marcher », « Souvent »).

## Séances (décembre 2026)

- 2 parties par séance (au lieu de 2 par jour). À la fin de la 2e partie, le bouton dit « Reviens dans 5 h » et le compte à rebours démarre : l'enfant ne peut pas enchaîner, et il a envie de revenir. L'accueil affiche ensuite « Reviens dans 3 h » (ou « dans 40 min ») ; le bouton se réactive tout seul. Une séance laissée après 1 partie se ferme 5 h après son début.
- Progression : chaque séance compte à part. Un mot peut monter d'un cran par séance (avant : par jour). Deux séances le même jour, à 5 h d'écart, comptent donc comme deux révisions.
- Espace parent : « Offrir une partie de plus » et « Nouvelle séance maintenant ».

## Découpage et pièges (décembre 2026)

- Coupures revues : on coupe à l'oral (maî|tresse, infir|mière, va|cances, é|lève). Une syllabe muette finale (« -tresse », « -ge ») reste collée à la précédente : les mots d'une syllabe à l'oral (classe, terre, livre, arbre…) se tapent d'un bloc. Pas de coupure entre i et la voyelle suivante (fière, ciel).
- Liaisons : la première partie du mot propose toujours, en premier, la liaison écrite fautive (« je vais a… » → sa, za ; « un a… » → na ; « il est » → lest).
- neige : pièges nège, naige, neig.
- Pièges tirés au hasard : le 1er piège de la syllabe (le plus typique) est toujours proposé, les autres sont tirés au hasard parmi les pièges prévus (avant : toujours les premiers de la liste).


## Couvoir et territoires (décembre 2026)

- Couvoir : en haut, « Mes rapaces » (N / 23). Le compagnon en grande carte dorée « ⭐ Mon compagnon », puis les autres rapaces éclos, cadre vert, « ✔ éclos ». Ensuite, une section par territoire avec les rapaces qui restent à faire éclore (images un peu ternies, prix en œufs) ; « Tous éclos ✔ » quand il n'en reste plus.
- Territoires : dès qu'il y a assez de plumes, le territoire suivant s'ouvre tout seul (les plumes sont dépensées). Annonce plein écran « Nouveau territoire : … ! » avec ses rapaces, « Voir ses rapaces » (couvoir, à la section du territoire) ou « Plus tard ». L'annonce vient en fin de partie, après les œufs, sinon à l'accueil.

## Mises à jour (décembre 2026)

- Le code (pages, scripts, styles, mots) est pris sur le réseau à chaque ouverture : la dernière version s'affiche sans rien effacer. Le cache ne sert que hors ligne (ou si le réseau met plus de 4 s).
- Les planches et les voix sont gardées en cache d'une version à l'autre, et téléchargées en arrière-plan.
- La progression (localStorage) n'est jamais touchée par ces caches.
