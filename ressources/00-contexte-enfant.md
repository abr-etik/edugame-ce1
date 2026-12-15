# Contexte : l'enfant, ses apprentissages et les attentes du parent

Informations fournies par le parent. C'est la source de vérité pour tout projet du dossier `projets/`.

## L'enfant

- Garçon de 7 ans, en CE1 (France), année scolaire 2026-2027. Ce document est à jour en décembre 2026, en période 2.
- **Un seul joueur.**
- **Passions :**
  - les animaux, surtout les oiseaux, et en premier lieu les **rapaces** : il cite facilement plus de 20 rapaces par leur nom et en reconnaît une partie ;
  - il aime aussi les félins et les autres animaux.
  - C'est un **connaisseur** : il repère une représentation fausse ou approximative.
- **Lecture :** il lit presque tous les sons et combinaisons de lettres. Sa fluence (mots lus par minute) n'est pas connue.
- **Écriture :** à l'école, il écrit en **cursive**.

## Contraintes générales

- **Appareil :** un téléphone Android. Le modèle et la taille d'écran ne sont pas connus.
- **Hors ligne :** l'application doit fonctionner sans Internet.
- **Coût :** gratuit, sans abonnement ni achat.
- **Installation :** le jeu de maths actuel est une application web installée depuis un lien (GitHub Pages, dépôt public `edugame-ce1`). Tout ce qui est dans le dépôt est donc visible publiquement, y compris les listes de mots.
- **Plusieurs matières :** d'autres matières viendront ; chaque jeu est un projet à part dans `projets/`.

## Mathématiques (où il en est)

- Additions de nombres à 2 chiffres, jusqu'à 1000, avec retenues.
- Soustractions de nombres à 2 et 3 chiffres (centaines), avec retenues.
- Ne connaît pas les nombres négatifs.
- Prévoir des niveaux qui vont au-delà.

## Français (où il en est)

### Ce qu'il sait faire

D'après le parent, il sait déjà :
- remettre les mots d'une phrase dans l'ordre ;
- lire presque tous les sons et les combinaisons de lettres ;
- mettre une phrase au pluriel avec les bons accords et les bonnes conjugaisons ;
- relier un infinitif et une forme conjuguée ;
- reconnaître les lettres accentuées.

### Le fonctionnement en classe (méthode Graphémo)

- **Une nouvelle liste de mots chaque semaine**, tirée du livret *Graphémo CE1-CE2, Mon livret de mots, Thème 1* (MDI 2023).
- Chaque liste est centrée sur **une lettre, un son ou une règle**, et a 2 niveaux : « • » (niveau 1) et « •• » (niveau 2), de 5 mots chacun.
- **Une dictée de classe** réinvestit les mots de la liste, parfois sous forme de deux phrases (une par niveau).
- Le livret suit l'**orthographe rectifiée** : « maitresse », « gouter », « fraiche ». L'enfant peut rencontrer les deux formes ; les deux doivent être acceptées.
- Les 30 listes du livret sont dans `donnees/listes-graphemo-theme1.json`.
- Les listes **1 à 12 sont apprises**. Les listes **13 à 30 viendront au rythme d'une par semaine** (hors vacances scolaires), donc jusqu'à la fin de l'année scolaire environ.

### Listes déjà apprises (1 à 12)

| # | Thème | Niveau • | Niveau •• |
|---|---|---|---|
| 1 | L'alphabet | voici, deux, un élève, une année, l'école | un tableau, la maîtresse, noter, un mot, le français |
| 2 | Combinaison des lettres | découvrir, la maîtresse, nouvelle, la classe, arriver | dans, un copain, retrouver, le car, la cour |
| 3 | Lettres finales muettes | petit, grand, un enfant, plus, il/elle est (être) | toujours, beaucoup, content, maintenant, ils/elles sont (être) |
| 4 | La lettre r | rose, gros, la terre, un ver, un matin | monsieur, prêter, pour, une loupe, observer |
| 5 | La lettre t | présenter, tout, le tri, un exposé, devant | une partie, la pollution, le déchet, travailler, seulement |
| 6 | La lettre d | le fond, drôle, regarder, donner, un cadeau | demander, le livre, aujourd'hui, un dragon, madame |
| 7 | La lettre p | apporter, une photo, plusieurs, la peur, un loup | un éléphant, un chapeau, trop, ils/elles ont (avoir), une peluche |
| 8 | La lettre a | annoncer, à/au, un voyage, la fin, aimer | ils/elles vont (aller), la campagne, la ferme, un animal, s'occuper |
| 9 | La lettre e | proposer, un marché, inviter, les parents, financer | la vente, avoir lieu, novembre, une idée, content |
| 10 | Les accents | après, un vélo, très, la forêt, un arrêt | même, voilà, pédaler, à côté de, le château |
| 11 | La lettre s | préparer, son/sa, le déjeuner, la cuisine, une surprise | une tasse, du jus, le chocolat, du raisin, une biscotte |
| 12 | La lettre o | la soupe, le poivre, une carotte, avoir besoin, un potiron | souvent, une soirée, une sœur, organiser, la maison |

### Listes à venir (13 à 30)

| # | Thème |
|---|---|
| 13 | La lettre h |
| 14 | La lettre m |
| 15 | La lettre c |
| 16 | Les consonnes doubles |
| 17 | La lettre g |
| 18 | La lettre i |
| 19 | La lettre i (suite) |
| 20 | Les graphies proches |
| 21 | Le e final dans les noms féminins |
| 22 | Le féminin des mots en -er et en -ier |
| 23 | Le féminin des adjectifs |
| 24 | Le genre des noms et des adjectifs |
| 25 | Le nombre des noms |
| 26 | Le nombre des adjectifs |
| 27 | La lettre x |
| 28 | Les mots dérivés |
| 29 | Les accords dans le groupe nominal |
| 30 | L'accord sujet-verbe |

Les mots de ces listes sont dans le fichier JSON. Leur analyse (difficultés, pièges) est dans `01-programme-ce1.md` §4.5. À partir de la liste 21, le livret passe des **graphies** aux **accords** (genre, nombre, sujet-verbe).

### Dictées de la classe

Ce sont les dictées réellement faites en classe. Chacune porte sur la liste du même numéro. Il n'y a pas de dictée de classe connue pour les listes 1 à 4 et 8.

| Liste | Dictée |
|---|---|
| 5 | « Lila présente un exposé sur le tri devant toute la classe. » |
| 6 | « Les élèves regardent le cadeau au fond de la classe. » |
| 7 | « Ce matin, Tao apporte plusieurs photos en classe. » |
| 9 | « Les élèves proposent de faire un marché à l'école et invitent les parents. » |
| 10 | « Après l'école, les enfants font du vélo dans la forêt. » |
| 10 (niveau ••) | « Ils pédalent vite, très vite même ! » |
| 11 | « Ce matin, nous préparons un petit déjeuner surprise. » |
| 12 | « Tao et Lila ont besoin d'un potiron, de carottes et de poivre pour la soupe. » |

Lila et Tao sont les personnages récurrents des dictées de la classe.

## Exigences du parent

### Exigences de départ (pour tous les jeux)
- **La répétition**, surtout après une erreur, pour créer des automatismes.
- **Très ludique :** niveaux, points, récompenses à débloquer.
- **Thème :** les animaux, les rapaces en premier, puis les félins.
- Des niveaux qui permettent d'aller au-delà de ce qu'il sait.

### Retour du parent sur la première version (décembre 2026)

La première version (`projets/voyage-rapaces/`) fonctionne. Le parent la juge peut-être pertinente sur le plan éducatif, mais elle ne donne pas envie de jouer :
- **« le gameplay est horrible » ;**
- **la voix n'est pas agréable** : c'était la synthèse vocale du téléphone ;
- **les images d'oiseaux ne sont pas attrayantes** et font « vraiment très jeu pour bébé » ;
- **la lecture comme l'écriture sont très scolaires** et ne donnent pas envie de jouer ni d'apprendre.

### Référence choisie par le parent

Le jeu de calcul **Mathisse** (github.com/cosmith/mathisse) est jugé « beaucoup plus attrayant pour un enfant ». Le nouveau jeu de français doit être **un jeu à part, sur le modèle de Mathisse**, en transposant au français ce qui le rend attrayant.

Mathisse n'a pas de licence. On peut s'inspirer de ses idées, mais pas reprendre son code, ses images ni ses sons.

Son analyse détaillée est dans `04-analyse-mathisse.md`, et les principes généraux de game design dans `03-game-design.md`.

## Réponses et décisions du parent (décembre 2026)

**Apprentissage des listes**
- L'enfant doit apprendre **les deux niveaux (• et ••)** de chaque liste.
- La dictée de la semaine a lieu **le lundi**.
- La liste 13 a été faite cette semaine, ou le sera la semaine de la rentrée de janvier 2027.
- Les mots sont étudiés avant la dictée. Le parent ne sait pas si le texte des dictées est préparé en classe.
- À l'école, l'enfant écrit les mots **en cursive**.

**Le jeu de français**
- **Périmètre :** on commence par le **jeu de français seul**. Le jeu de maths viendra plus tard, comme une évolution.
- **Durée :** des **parties courtes, de 1 à 3 minutes**. Le temps de jeu est limité, pour donner envie de rejouer et éviter la lassitude.
- **Correction des erreurs :** le parent est ouvert à plusieurs façons de faire, mais la **priorité va au plaisir de jouer**, pour que l'enfant ait envie d'apprendre.
- **Voix :** elle n'est **pas indispensable**. Si elle est utile, le parent peut **enregistrer sa propre voix** sur les mots, ou on peut utiliser une **voix générique plus ludique**.
- **Installation :** une page web, comme Mathisse (https://cosmith.github.io/mathisse/). Ce mode est très pratique à l'usage et convient au parent.
- **Style graphique :** le parent veut **voir des propositions** avant de choisir.
