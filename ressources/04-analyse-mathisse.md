# Analyse de Mathisse (github.com/cosmith/mathisse)

Analyse faite le 15 décembre 2026, sur le code au commit `8382d3c`. J'ai lu la documentation, tout l'historique (33 commits, du 29 novembre au 10 décembre 2026) et la logique du jeu. J'ai aussi fait tourner la version web sur un téléphone simulé.

**Licence :** le dépôt n'en a aucune. Par défaut, tous les droits sont réservés. On peut donc s'inspirer des idées, mais pas copier le code, les modèles 3D ni les sons.

---

## 1. Ce que c'est

Un jeu pour apprendre les tables d'addition, de multiplication et de division.

Pendant une partie :
- des « bulles » portant un calcul montent du bas de l'écran ;
- l'enfant tape le résultat sur un gros pavé numérique, et la bulle éclate ;
- une partie dure **1 min 30**, et l'enfant a droit à **2 parties par jour**.

Autour de la partie :
- des pièces pour habiller son personnage ;
- des briques pour construire des îles ;
- un chemin qui montre la progression.

Il existe en deux versions :
- **version web :** React et Three.js, environ 8 000 lignes ;
- **appli Android native :** réécrite en Godot 4, environ 12 000 lignes. C'est elle qui est utilisée aujourd'hui. Elle est distribuée en APK, construit gratuitement par GitHub Actions et publié dans les Releases du dépôt.

## 2. La sensation de jeu : pourquoi ça donne envie

### Un seul geste, une réponse immédiate
- Il n'y a **pas de bouton OK**. Il a été retiré : la réponse est vérifiée dès qu'un chiffre est tapé.
  - Un bon résultat fait éclater la bulle aussitôt.
  - Dès qu'aucune bulle ne peut plus correspondre, la saisie tremble et s'efface.
- Le programme évite qu'une réponse en recouvre une autre. Par exemple, 2 et 24 ne sont jamais à l'écran en même temps : taper « 2 » ne doit pas faire éclater la bulle de 24.
- Le jeu ne pose aucune question à l'enfant, n'affiche aucune consigne et ne demande aucune lecture. On voit tout de suite ce qu'il faut faire.

### Chaque bonne réponse est une petite fête
L'éclatement déclenche, en même temps :
- des particules propres au monde ;
- un son d'éclatement propre au monde, avec 3 variantes ;
- une pièce qui vole jusqu'au compteur, avec son tintement ;
- la mascotte qui saute de joie.

Les **combos** s'affichent en gros (« Combo ×5 ») et rapportent des pièces en plus : +2 à 3 d'affilée, +5 à 5, puis +5 tous les 3.

### Une erreur ne coûte presque rien
- Mauvaise touche : un petit bourdonnement doux (« pas agressif : c'est pour des enfants », dit le code), une courte vibration et la saisie qui tremble. Il n'y a **ni écran de correction ni explication**.
- Bulle ratée : elle s'éteint doucement en sortant par le haut.
- **Le calcul raté revient tout seul**, 3 ou 4 bulles plus tard dans la même partie, puis les jours suivants.
- La seule « sanction » est la remise à zéro du combo.
- En fin de partie, une liste « À revoir (ils reviendront bientôt) » montre les calculs ratés avec leur réponse, en pastilles. Elle est limitée à 8.

### Apprendre sans échouer d'abord
La **première fois** qu'un calcul apparaît :
- la bulle porte une étiquette « Nouveau ! » et **affiche la réponse** (« 1 + 1 = 2 ») ;
- elle monte 30 % plus lentement ;
- l'enfant recopie simplement la réponse ;
- le calcul revient 3 bulles plus tard, **sans** la réponse.

C'est de l'apprentissage sans erreur, intégré au jeu sans aucun texte. On introduit au plus **6 nouveaux calculs par partie**.

### La rareté crée l'envie
- Il n'y a que 2 parties de 1 min 30 par jour. L'accueil affiche « encore 2 parties aujourd'hui », et la fin de partie dit « À demain ! ».
- L'enfant s'arrête **avant** de se lasser, et revient le lendemain.
- Un parent peut offrir « +1 partie ».
- Une partie quittée en cours reprend là où elle s'était arrêtée.

### La vitesse s'adapte en continu
- L'âge fixe une plage de vitesses. À 7 ou 8 ans, une bulle met de 18 à 11,5 secondes à traverser l'écran, et il y a au plus 2 bulles.
- Un niveau entre 0 et 1 se déplace dans cette plage :
  - il monte avec les réponses rapides ;
  - il baisse après une erreur ou une bulle ratée.
- La 2e bulle n'apparaît qu'au-dessus de 0,6.
- La partie suivante repart un peu en dessous du niveau atteint, pour un échauffement.

## 3. Le moteur d'apprentissage

- **Répétition espacée FSRS**, l'algorithme d'Anki, appliqué à chaque calcul.
  - La note vient **du temps de réponse** : moins de 4 s = facile, moins de 9 s = bien, au-delà = difficile, erreur = à revoir.
  - L'enfant ne s'auto-évalue jamais.
- **Ordre des calculs :**
  1. ceux ratés dans la partie (ils reviennent après 3-4 bulles) ;
  2. ceux dus aujourd'hui, les plus fragiles d'abord, environ 65 % du temps ;
  3. les nouveaux, dans l'ordre ;
  4. à défaut, les moins solides.
- **Déblocage :** les tables s'ouvrent dans l'ordre 1, 2, 10, 5, 3, 4, 9, 6, 7, 8. La suivante s'ouvre quand 80 % de la table en cours est « connue ».
- **Quatre niveaux par calcul :** pas vu, en apprentissage, connu, maîtrisé. Un calcul « maîtrisé » rapporte 3 briques, avec une fanfare et un message « 3 × 4 = 12 maîtrisé ! ».

## 4. L'économie des récompenses

Il y a deux monnaies, chacune avec son usage :

| Monnaie | Comment on la gagne | À quoi elle sert | Rythme |
|---|---|---|---|
| Pièces | 1 par bonne réponse, plus les combos | Boutique : 73 objets sur 5 rayons (chapeaux, visage, main, dos, compagnons), de 25 à 7 000 pièces, avec une rareté (commun → légendaire) | Le moins cher en 1 jour, les épées et le dragon en plusieurs mois |
| Briques | 1 toutes les 5 bonnes réponses, 3 par calcul maîtrisé | Construire 4 îles en 34 étapes : maison, ferme, château, base spatiale | Environ 4 mois à 2 parties par jour |

Ce qui fonctionne :
- **On essaie avant d'acheter.** Toucher un objet le pose sur le personnage, sur un podium, et la caméra le cadre. Ça déclenche l'envie.
- **L'identité :** le personnage porte ses objets **pendant les parties**, et un animal compagnon le suit partout.
- **Le long terme visible :** sur l'île, la prochaine pièce à construire apparaît en hologramme bleu. Une pièce construite tombe en place, avec poussière et confettis. On peut faire tourner l'île au doigt, et le chat miaule quand on le touche.
- **« Mon chemin » :** une carte qui monte de la plage jusqu'à l'espace. Chaque table est une étape avec 3 étoiles (4 connus, 8 connus, 10 maîtrisés), et un repère « Tu es ici » suit le joueur.

## 5. L'esthétique

- Tout est en **3D douce** : formes rondes, couleurs bonbon, lumière chaude.
- **Le personnage** est une petite créature ronde aux grands yeux brillants. Il respire, cligne des yeux et regarde autour de lui.
- **Les mondes** sont la mer, l'espace, le ciel, le volcan et la banquise. Chacun a son décor animé (poissons, raie manta, planète à anneaux, aurores boréales…).
  - Les « bulles » changent selon le monde : bulles de savon, astéroïdes, ballons, boules de feu, cristaux.
  - Trois « cracheurs » au sol (des coquillages dans la mer) envoient les calculs vers le haut.
- **L'interface :**
  - gros boutons arrondis et brillants, avec un rebord épais qui s'enfonce quand on appuie ;
  - police ronde (Fredoka) ;
  - icônes plutôt que texte ;
  - zones tactiles d'au moins 88 px.
- **Le son :**
  - tous les sons sont synthétisés par un script : clochettes FM, cordes pincées, marimba, kalimba ;
  - **une musique en boucle par monde**, plus une pour le menu ;
  - la musique baisse automatiquement quand un effet sonore joue.
- **Pas de voix du tout**, et très peu de mots à l'écran.

## 6. La méthode de l'auteur : itérer avec de vraies données

Chaque bulle est enregistrée sur l'appareil, et l'espace parents permet d'exporter ce journal. L'auteur l'a utilisé pour régler le jeu :

- **Rythme :** « 8 ans : niveau au maximum dès la 2e partie… la plupart des fautes de frappe avec 2 ou 3 bulles à l'écran, et les parties finissaient en débâcle ». Il a donc ralenti les 7-8 ans à la vitesse des 6 ans et limité à 2 bulles.
- **Durée :** 5 minutes par jour, puis 5 parties de 30 secondes, puis 2 parties de 1 min 30.
- **Notes FSRS :** elles ont été recalibrées parce qu'il y avait trop de « facile » quand plusieurs bulles étaient à l'écran.
- **Monnaies :** les étoiles ont été supprimées, et une seule monnaie sert pour la boutique.
- **Choix du monde :** l'accueil le proposait d'abord directement, puis le choix s'est déplacé vers un seul écran « Où jouer ? ».

En deux semaines, il y a eu une dizaine de révisions guidées par l'observation des enfants.
