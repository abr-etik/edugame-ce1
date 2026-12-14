# 04 — Cahier des charges : « Le Grand Voyage des Rapaces » (version 1)

Ce document rassemble les choix du parent et les trois études (01 programme, 02 pédagogie, 03 game design).
Il fait foi pour la construction de la version 1.

## 1. Décisions prises

| Sujet | Choix |
|---|---|
| Univers | **Explorateur du monde** : un tour du monde des milieux naturels pour découvrir rapaces, félins et autres animaux |
| Retour des erreurs | **Animaux à retrouver** : une erreur fait fuir un animal ; on le retrouve en réussissant l'item sur plusieurs jours |
| Profils | Un seul enfant. Prénom saisi au premier lancement, stocké seulement sur le téléphone |
| Écriture | **Cursive scolaire** pour les mots affichés en dictée (modèle, correction). Clavier en script minuscule |
| Soustraction posée | Les deux méthodes (emprunt et compensation), au choix dans l'espace parent |
| Voix | Synthèse vocale du téléphone (fr-FR), téléchargée une fois pour le hors-ligne ; enregistrement de la voix du parent possible pour un mot |
| Technique | PWA (HTML, CSS, JavaScript sans dépendance lourde), hors ligne, hébergée gratuitement sur GitHub Pages, installée depuis Chrome |

## 2. L'univers

- **Guide : Milo, un milan noir migrateur.** Il voyage réellement entre l'Europe et l'Afrique, ce qui justifie le tour du monde. Il parle à voix haute et donne les consignes.
- **La carte du monde** : une suite d'étapes (milieux) reliées par un chemin.
  1. Les falaises de France (faucon pèlerin, grand-duc, buse variable…)
  2. Les montagnes (aigle royal, gypaète barbu, lynx…)
  3. La savane africaine (serpentaire, aigle martial, guépard, lion…)
  4. La forêt amazonienne (harpie féroce, jaguar…)
  5. Les Andes (condor des Andes, puma…)
  6. L'Arctique (harfang des neiges, gerfaut…)
  7. Les forêts d'Asie (aigle des singes, tigre, panthère des neiges…)
  8. L'Amérique du Nord (pygargue à tête blanche…)
- **Avancer sur la carte** : chaque bonne réponse, dans n'importe quelle matière, remplit les **jumelles**. Jumelles pleines = un nouvel animal observé (carte d'Atlas, avec son fait réel lu à voix haute). Assez d'animaux observés dans une étape = l'étape suivante s'ouvre. Ainsi la carte du monde récompense **l'effort total**, et chaque matière garde ses propres niveaux.
- **Aucun hasard** : l'enfant voit toujours le prochain animal à découvrir (silhouette).

## 3. Les erreurs : « les animaux à retrouver »

- Un mot ou un calcul raté fait **fuir un animal** de l'étape en cours. Il laisse des **traces** dans le **carnet de pistes**.
- Les états suivent les boîtes de révision espacée (doc 02) :
  - traces fraîches → empreintes → plumes trouvées → aperçu aux jumelles → **retrouvé** (photo collée dans l'Atlas).
  - Intervalles : même séance (3 puis 6 items plus loin), puis 1, 2, 4, 7, 14 jours. Révision d'entretien à 30 jours.
- Un item raté de nouveau recule d'**une seule** étape, jamais à zéro (rétrogradation douce).
- La **piste du jour** (bouton sur l'accueil) mélange les items en attente des deux matières.
- Ce que l'enfant voit : « 3 animaux t'attendent sur la piste ! », jamais « 3 erreurs ».

## 4. Séance et récompenses

- Séance conseillée : environ 10 minutes. Après 15 minutes, Milo propose une pause (sans bloquer).
- Une séance commence et finit par des items faciles.
- **Étoiles** (1 à 3) selon la précision, jamais selon la vitesse.
- **Plumes** (monnaie) : pour décorer le **campement** de l'explorateur (tente, sac, jumelles, chapeau). Aucun effet sur l'apprentissage.
- **Rangs d'explorateur** (XP) : Apprenti, Pisteur, Observateur, Naturaliste, Explorateur, Grand Explorateur…
- **Carnet de la semaine** : 5 jours de pratique sur 7 → un tampon spécial. Deux jours de repos toujours permis, aucune série qui se brise.
- Interdits : publicité, achats, récompenses au hasard, vies perdues, chrono imposé, classement, notifications.

## 5. Jeu de calcul (version 1)

Chapitres générés par algorithme (aucun résultat négatif) :

| # | Contenu |
|---|---|
| 0 | Échauffement : compléments à 10, doubles, additions < 20 |
| 1 | Dizaines et unités : décomposer, + 10, − 10, compléments à 100 |
| 2 | Addition à 2 chiffres sans retenue |
| 3 | Addition à 2 chiffres avec retenue |
| 4 | Addition à 3 chiffres (jusqu'à 1000), 1 puis 2 retenues |
| 5 | Soustraction à 2 chiffres, sans puis avec retenue |
| 6 | Soustraction à 3 chiffres, avec retenues et zéro au milieu |
| 7 | Calcul mental malin (99 + 47, moitiés, 250 + 250) |
| 8 | Tables de 2, 5, 10 puis 3, 4 |

Mini-jeux :
- **Le Piqué du faucon** : calcul mental, pavé numérique géant, pas de chrono visible.
- **L'Atelier des colonnes** : calcul posé au doigt, saisie de droite à gauche, cases de retenue, 3 niveaux de guidage (guidé, semi-guidé, libre), correction colonne par colonne avec explication.
- **Le Nid mystère** : nombre manquant (47 + ? = 63).

## 6. Jeu de dictée (version 1)

- Contenu : les 12 listes Graphémo (niveaux • et ••) et les 7 dictées de phrases, plus la **saisie d'une nouvelle liste chaque semaine** par le parent (moins de 3 minutes), avec une phrase de dictée.
- Progression par liste : Découverte → Lettre manquante et accents → Mot dicté (clavier réduit) → Mot dicté (clavier complet) → Phrase du jour.
- Mini-jeux :
  - **Le Mot entendu** : Milo dit le mot, une phrase d'exemple, puis le mot. Saisie au clavier géant. Correction lettre par lettre (vert, ambre, lettre manquante, lettre en trop, accent). Après une erreur : Regarde (mot en cursive, partie difficile en couleur) → Cache → Écris → Vérifie.
  - **La Lettre manquante** : beau_coup, choix entre 3 ou 4 tuiles.
  - **Le Chapeau des accents** : poser le bon accent sur la voyelle.
  - **La Phrase du jour** : dictée de phrase, groupe de mots par groupe de mots ; le score compte les mots justes ; un fil relie les mots à accorder en cas d'erreur d'accord.
- Liste « maîtrisée » quand tous ses mots ont été écrits justes, sans aide, deux jours différents.
- Clavier : AZERTY minuscule, rangée d'accents `é è ê à ç` (puis `ù â î ô û œ` au besoin), majuscule, apostrophe, espace large, effacer.

## 7. Espace parent

- Accès protégé (appui long + petit calcul pour adulte).
- Ajouter, modifier ou supprimer une liste de mots et sa phrase de dictée.
- Réglages : méthode de soustraction, voix (test de la voix française), sons, animations, chapitre de départ en calcul.
- Suivi : temps de jeu par jour, mots et calculs encore « sur la piste », mots à revoir aussi sur papier, listes maîtrisées.
- Sauvegarde : export et import d'un fichier, pour changer de téléphone sans rien perdre.

## 8. Architecture

- Une matière = un module (chapitres, générateur d'items, mini-jeux, correction). Le moteur commun gère révision espacée, étoiles, XP, plumes, Atlas et carte du monde. Ajouter une matière plus tard = ajouter un module.
- Stockage sur le téléphone uniquement (localStorage ou IndexedDB). Aucune donnée envoyée sur Internet.
- Polices embarquées : Andika (script) et une cursive scolaire libre de droits.
- Dessins en SVG géométriques simples et emoji embarqués, sons générés dans le navigateur.

## 9. Hors version 1 (plus tard)

Course du ciel, comptage des migrateurs, mots mêlés, phrase à remettre en ordre, mise au pluriel, « Milo fait une dictée », boss d'étape, défis quotidiens, badges, nouvelles matières (heure, monnaie, le vivant et les rapaces, conjugaison, lecture).

## 10. Points à vérifier

- Méthode de soustraction apprise en classe (réglage parent en attendant).
- Présence de la voix française hors ligne sur le téléphone (test intégré à l'espace parent).
- Faits naturalistes marqués « à vérifier » dans le doc 03 : on n'utilise d'abord que les faits vérifiés.
