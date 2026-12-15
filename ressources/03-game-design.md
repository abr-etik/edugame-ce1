# 03 — Game design : « Le Refuge des Rapaces »

> Document de game design pour une application Android hors ligne et gratuite (PWA), destinée à un garçon de 7 ans en CE1, passionné de rapaces (voir `00-contexte-enfant.md`).
> Premiers jeux : **Calcul** et **Dictée**. D'autres matières viendront ensuite.
> Rédigé en décembre 2026. Les sources sont listées à la fin (§ 9).

---

## Sommaire

0. [Résumé et principes directeurs](#0-résumé-et-principes-directeurs)
1. [Principes UX et UI pour un enfant de 7 ans](#1-principes-ux-et-ui-pour-un-enfant-de-7-ans)
2. [Univers : cinq concepts comparés et recommandation](#2-univers--cinq-concepts-comparés-et-recommandation)
3. [Bestiaire à collectionner (rapaces, félins et autres animaux)](#3-bestiaire-à-collectionner)
4. [Système de progression](#4-système-de-progression)
5. [Faire de la répétition des erreurs un jeu](#5-faire-de-la-répétition-des-erreurs-un-jeu)
6. [Gameplay des deux premiers jeux](#6-gameplay-des-deux-premiers-jeux)
7. [MVP et évolutions](#7-mvp-et-évolutions)
8. [Direction artistique sans illustrateur](#8-direction-artistique-sans-illustrateur)
9. [Sources](#9-sources)

---

## 0. Résumé et principes directeurs

**Concept recommandé :** l'enfant est l'apprenti soigneur d'un **centre de soins pour rapaces**. Chaque bonne réponse soigne, nourrit ou entraîne un oiseau. Chaque erreur fait arriver un **oiseau blessé à l'infirmerie**. On le guérit en retrouvant la bonne réponse plusieurs fois, à quelques jours d'intervalle, avant de le **relâcher** dans la nature. Chaque oiseau soigné rejoint l'**Atlas** sous forme de fiche naturaliste avec de vrais faits. La **volière** se décore avec les plumes gagnées.

Ces dix règles servent de référence pour toutes les décisions :

1. **L'apprentissage est le jeu, pas un péage avant le jeu.** Les récompenses illustrent ce que l'enfant vient de faire (soigner, entraîner), elles ne servent pas à le « payer ».
2. **Une erreur n'est jamais punie.** Elle devient une mission (l'oiseau blessé). Pas de vie perdue, pas de « Game Over », pas de son négatif agressif.
3. **Tout ce qui se gagne se gagne par l'effort et la maîtrise.** Pas de hasard payant, pas de boîte à butin (loot box), pas de roue de la fortune. L'enfant voit à l'avance ce qu'il va débloquer.
4. **La répétition est espacée et ciblée.** Les items ratés reviennent dans la même séance, puis le lendemain, puis plus tard (système de Leitner).
5. **On joue sans savoir bien lire.** Chaque consigne est dite à voix haute et doublée d'une icône.
6. **Séances courtes, fin naturelle.** Environ 10 à 15 minutes, puis « le refuge s'endort ». Pas de notification culpabilisante.
7. **Zéro dark pattern :** pas de pub, pas d'achat, pas de minuteur artificiel, pas de série qui s'effondre en un jour.
8. **Vrais faits naturalistes**, vérifiés, adaptés à son âge. L'enfant en connaît déjà beaucoup et doit pouvoir en apprendre d'autres.
9. **Hors ligne à 100 %** : polices, sons, images et voix sont embarqués ou fournis par le système.
10. **Architecture modulaire** : une nouvelle matière se branche comme un nouveau « pavillon » du refuge.

---

## 1. Principes UX et UI pour un enfant de 7 ans

### 1.1 Ce que l'on sait des 6-8 ans

- À 7 ans, l'enfant **lit des mots simples** mais déchiffre encore lentement, et un texte long le fatigue. Il faut donc doubler toute consigne écrite d'un audio.
- Sa **motricité fine progresse** mais reste moins précise que celle d'un adulte. Il touche souvent à côté et appuie parfois deux fois.
- Il est **très sensible à l'équité** et à la cohérence des règles. Il remarque tout de suite si un jeu « triche ».
- Il aime **collectionner, classer et devenir expert**. C'est le cas ici avec les rapaces, et le jeu doit s'appuyer sur cette expertise.
- Le Nielsen Norman Group conseille de tester les 6-8 ans **en binôme** (dyades) plutôt que seuls. On peut donc faire tester l'app avec un copain.

### 1.2 Zones tactiles

| Élément | Taille cible | Remarque |
|---|---|---|
| Boutons principaux (jouer, valider, écouter) | **≥ 2 cm × 2 cm** (environ 120 dp sur Android) | Recommandation du NN/g pour les jeunes enfants : 4 fois la cible adulte de 1 cm |
| Boutons secondaires (retour, menu) | ≥ 1,5 cm (environ 90 dp) | Toujours au même endroit |
| Touches du clavier de dictée | **≥ 56 dp, idéalement 64 dp**, espacement ≥ 6 dp | Compromis inévitable, car un clavier complet ne tient pas en 2 cm par touche (voir § 6.2) |
| Réponses à choisir (QCM, étiquettes) | ≥ 2 cm de haut, largeur pleine ou demi-écran | 2 à 4 choix maximum par écran |
| Espacement entre deux cibles | ≥ 8 dp (idéal 16 dp) | Évite les appuis à côté |

Règles complémentaires :
- **Gestes simples uniquement :** toucher, glisser-déposer, faire glisser. Pas de double-tap, de pincement ni de geste à plusieurs doigts (recommandation de Google « Building for kids »).
- **Glisser-déposer tolérant :** la zone de dépôt est 1,5 fois plus grande que la cible visible, avec un aimantage (« snap ») quand l'objet arrive près.
- **Anti-double-appui :** on ignore un second appui pendant 300 ms après une validation.
- **Rien d'important dans les bords** de l'écran (barre de gestes Android) : marges de sécurité de 24 dp.
- **Orientation :** portrait pour les menus et le calcul, **paysage conseillé pour la dictée** (clavier plus large). L'app doit fonctionner dans les deux.

### 1.3 Typographie

- **Police recommandée : Andika** (SIL International, licence libre SIL OFL 1.1). Elle a été conçue pour l'alphabétisation, avec des lettres faciles à distinguer : « a » et « g » à un seul étage (proches de l'écriture scolaire), « I », « l » et « 1 » bien différents.
- **Alternative : Luciole** (conçue par le CTRDV et typographies.fr pour les personnes malvoyantes, licence CC BY 4.0), très lisible, avec de beaux chiffres.
- Les deux polices sont **embarquées dans l'app** (fichiers `.woff2` mis en cache par le service worker). On ne dépend jamais de Google Fonts en ligne.
- Tailles (en CSS px sur mobile) :
  - consignes et libellés : **22 à 24 px minimum** (le chiffre de 18-19 px souvent cité pour les enfants est un plancher, pas une cible) ;
  - question ou calcul affiché : **40 à 56 px** ;
  - chiffres du calcul posé : **48 à 64 px**, police à chasse fixe ou chiffres tabulaires (`font-variant-numeric: tabular-nums`) pour bien aligner les colonnes ;
  - mot à écrire en dictée : 40 px ou plus.
- Interligne 1,4 à 1,6. Texte aligné à gauche, jamais justifié, **jamais tout en majuscules** (l'enfant lit surtout en minuscules d'imprimerie).
- **Option « cursive »** dans les réglages parent, pour afficher les mots en écriture attachée comme en classe (police cursive scolaire à licence libre, à vérifier avant intégration).

### 1.4 Couleurs et contrastes

- Contraste texte/fond **≥ 4,5:1** (WCAG AA), et ≥ 7:1 pour les chiffres du calcul.
- Fond **crème ou ciel très clair** plutôt que blanc pur (moins éblouissant).
- **Ne jamais coder une information uniquement par la couleur** : on l'associe toujours à une forme ou une icône (✔ coche, ↻ flèche, pastille) pour les daltoniens (environ 8 % des garçons).
- Code couleur stable dans toute l'app :
  - **Vert sauge** = réussi ;
  - **Orange doux / ambre** = « à revoir », jamais de rouge vif agressif ;
  - **Bleu ciel** = information, consigne ;
  - **Or** = récompense.
- Une couleur par matière (Calcul = bleu « ciel », Dictée = vert « forêt »), reprise dans les boutons, les fonds et les pavillons.

### 1.5 Consignes audio et navigation sans lecture lourde

- **Chaque écran a un bouton 🔊 « réécouter »** fixe, toujours au même endroit (en haut à gauche, par exemple), qui répète la consigne.
- **La consigne est lue automatiquement** à l'ouverture d'un exercice (on peut couper cela dans les réglages parent).
- **Consignes courtes :** une phrase de 6 à 10 mots (« Trouve le nombre caché dans l'œuf ! »). Google constate que les enfants n'aiment pas écouter de longs messages en synthèse vocale.
- **Montrer plutôt que dire :** la première fois, une main animée fait le geste (glisser la retenue, toucher la case).
- **Navigation par icônes :** maison 🏠, retour ←, pause ⏸. Pas de bouton contenant seulement du texte. **Profondeur maximale : 3 écrans** depuis l'accueil (Accueil → Pavillon → Mini-jeu).
- **Synthèse vocale :** Web Speech API (`speechSynthesis`) avec une voix `fr-FR`. On privilégie une voix `localService === true` (hors ligne). Points de vigilance :
  - une voix peut apparaître dans la liste sans que son pack soit téléchargé ;
  - l'API **n'est pas disponible dans une WebView Android** (si l'on emballe la PWA dans une app native, il faut un relais natif) ;
  - Edge sur Android renvoie une liste vide.
  - **Plan B indispensable :** le parent peut **enregistrer sa propre voix** pour les mots de la semaine (MediaRecorder, stockage IndexedDB). C'est très motivant pour l'enfant et fiable pour l'orthographe (liaisons, homophones).
  - Débit : `rate` entre 0,8 et 0,9 pour la dictée.

### 1.6 Retours visuels et sonores (feedback)

Les retours doivent être **immédiats (< 100 ms), multimodaux (son + image + mouvement) et proportionnés.**

| Situation | Visuel | Son | Durée |
|---|---|---|---|
| Bonne réponse | La case devient verte, ✔, petit rebond, une plume s'envole vers le compteur | « tink » cristallin + cri d'oiseau bref aléatoire | 0,6 s |
| Série de 5 bonnes | L'oiseau fait un looping | Petite fanfare | 1 s |
| Erreur | La case tremble doucement, devient ambre, **la bonne réponse est montrée** | Son doux et neutre (« bloop »), jamais de buzzer | 1 à 1,5 s |
| Niveau terminé | Étoiles qui tombent une par une, l'oiseau soigné s'envole | Jingle de victoire | 2 à 3 s (on peut passer en touchant l'écran) |
| Déblocage d'une carte | Carte qui se retourne, brillance | Son « magique » + fait lu à voix haute | Passable |

- Suivre la consigne de Google : **après une erreur, un indice visuel pointe la bonne réponse** (flèche, halo, pulsation) plutôt qu'un message écrit, puis l'enfant revient vite dans le jeu.
- **Encouragements variés** (lus à voix haute) : « Bien vu ! », « Le faucon est fier de toi ! ». Une vingtaine de phrases tirées au sort pour éviter la lassitude. **On félicite l'effort et la stratégie** (« Tu as bien pensé à la retenue ! »), pas l'intelligence.
- **Vibration** courte (30 ms) sur validation, désactivable.

### 1.7 Animations

- Courtes (200 à 400 ms) avec des courbes douces (ease-out). Les longues animations de récompense peuvent toujours être **passées d'un toucher**.
- **Jamais d'animation qui bloque la saisie** plus de 1,5 s.
- Respecter `prefers-reduced-motion` et proposer un réglage « animations calmes ».
- Pas de clignotement rapide (risque épileptique) : moins de 3 flashs par seconde.

### 1.8 Sons et musique

- Trois curseurs séparés dans les réglages parent : **voix**, **effets**, **musique**. La musique est **désactivée par défaut pendant les exercices** pour ne pas gêner la concentration ni la dictée.
- La voix est prioritaire : on baisse automatiquement (« ducking ») les effets quand la synthèse vocale parle.
- Si le son du téléphone est coupé, une icône 🔇 clignote doucement, car un enfant ne pense pas toujours à monter le volume.

### 1.9 Accessibilité et confort

- Mode **gaucher** : on inverse la position du pavé numérique et du bouton de validation.
- Mode **« sans chrono »** par défaut. La vitesse est un bonus, jamais une condition.
- **Pause à tout moment** sans rien perdre (sauvegarde après chaque réponse).
- **Pas de texte en mouvement** à lire.
- **Rappel de pause bienveillant** après 20 minutes : « Pip a besoin de se reposer, et toi aussi ? ». C'est le genre de « nudge » vers le bien-être que recommande l'Age Appropriate Design Code britannique.
- Données : **tout reste sur le téléphone**. Aucun compte, aucune collecte, aucun tracker.

### 1.10 Éthique : ce qu'on s'interdit

Une étude de Radesky et coll. (JAMA Network Open, 2022) montre que **80 % des applis utilisées par des enfants de 3 à 5 ans contiennent des mécanismes manipulateurs** : pression temporelle inventée, navigation bloquée, pression à l'achat. Prodigy a fait l'objet en 2021 d'une plainte à la FTC, déposée par 22 associations, pour avoir poussé les enfants à réclamer l'abonnement premium : les tenues réservées aux abonnés étaient visibles par tous, et les abonnés progressaient plus vite.

**Liste rouge (à ne jamais faire) :**
- ❌ Loot box, coffre aléatoire, roue de la fortune, gacha.
- ❌ Monnaie premium, achat, publicité.
- ❌ Minuteur artificiel (« plus que 2 h pour récupérer ton bonus ! »).
- ❌ Série (streak) qui tombe à zéro en un jour manqué, ou rachat de série.
- ❌ Notifications culpabilisantes (« Pip est triste que tu ne sois pas venu »).
- ❌ Personnage qui pleure ou souffre si l'enfant arrête de jouer.
- ❌ Classement contre d'autres enfants.
- ❌ Écran de fin qui enchaîne automatiquement sur « encore une partie ».
- ❌ Récompense qui dépend de la durée passée dans l'app plutôt que des progrès.

**Liste verte :**
- ✅ Objectifs visibles et atteignables, progression déterministe.
- ✅ L'enfant se compare **à lui-même** (son record, son « fantôme »).
- ✅ Fin de séance naturelle (« Le refuge s'endort, à demain ! »).
- ✅ Le parent voit les progrès réels (mode parent).

---

## 2. Univers : cinq concepts comparés et recommandation

### Concept A — « Le Centre de soins » (centre de sauvegarde de la faune)

- **Pitch :** des rapaces blessés (heurtés par une voiture, tombés du nid, affaiblis) arrivent au centre. L'enfant, apprenti soigneur, les nourrit, les soigne, les entraîne à voler, puis les **relâche dans la nature**. C'est exactement ce que font les centres de soins de la LPO en France.
- **Mascotte :** **Pip, une chevêche d'Athéna** (petite chouette de 22 cm, symbole de la déesse de la sagesse). Elle est curieuse, un peu maladroite et porte des lunettes de vétérinaire. Avantage : une chevêche se dessine en SVG avec deux ronds et deux yeux.
- **Boucle principale (2 à 4 min) :** un oiseau arrive avec un besoin (faim, aile, entraînement) → l'enfant fait un mini-jeu de calcul ou de dictée (10 questions) → chaque bonne réponse fait avancer le soin (jauge) → l'oiseau va mieux, étoiles et plumes.
- **Méta-progression :** les oiseaux guéris s'envolent et rejoignent l'**Atlas**. Le centre s'agrandit (nouvelles volières, infirmerie, bassin pour le balbuzard). Les rangs vont d'apprenti soigneur à vétérinaire en chef.
- **Points forts :** les **erreurs deviennent des oiseaux blessés à soigner**, donc la répétition a du sens. La valeur est positive et empathique (protection de la nature). Le thème colle à sa passion. La boucle est courte et répétable à l'infini.
- **Points faibles :** il y a un risque de culpabiliser (« l'oiseau souffre si je rate ») : il faut que **l'oiseau ne se dégrade jamais** et attende toujours tranquillement, au chaud. Les blessures restent stylisées (un bandage, une aile en écharpe), jamais de sang. Seul, ce concept offre peu d'exploration.

### Concept B — « Le Sanctuaire à construire » (volière et parc)

- **Pitch :** un terrain vide au pied d'une falaise, que l'enfant transforme en sanctuaire : falaise pour le pèlerin, grange pour l'effraie, lac pour le balbuzard.
- **Mascotte :** **Brindille, un faucon crécerelle** bâtisseur.
- **Boucle :** les exercices rapportent des matériaux (branches, pierres, plumes) → construire des habitats → chaque habitat attire une espèce.
- **Méta :** la carte du sanctuaire se remplit et chaque habitat peut monter de niveau.
- **Forces :** très bonne personnalisation et sentiment de propriété. On peut y passer du temps hors exercices (créativité à la Toca Boca).
- **Faiblesses :** c'est la boucle « je travaille pour gagner des briques », donc une **motivation extrinsèque** et un risque que l'enfant veuille surtout construire. C'est plus lourd à produire (éditeur de terrain). Le lien entre les erreurs et le monde est faible.

### Concept C — « L'apprenti fauconnier »

- **Pitch :** l'enfant entraîne ses propres oiseaux pour des démonstrations de vol et des concours (précision, vitesse, endurance).
- **Mascotte :** **Maître Gerfaut**, vieux faucon gerfaut blanc, avec un fauconnier humain stylisé.
- **Boucle :** séance d'entraînement (exercices) → les statistiques de l'oiseau montent (vitesse = calcul mental, précision = dictée) → démonstration (le mini-jeu « course »).
- **Méta :** élevage de plusieurs oiseaux, matériel (gant, chaperon, longe), tournois.
- **Forces :** la vitesse et la précision de l'oiseau se lient naturellement aux bonnes réponses. Il y a une notion de **maîtrise** (« ton pèlerin est entraîné à 80 % »).
- **Faiblesses :** la fauconnerie, c'est la captivité et la chasse, ce qui peut gêner certains parents. Le concept pousse vers la compétition et le chrono. Les oiseaux nocturnes et les vautours y trouvent moins leur place.

### Concept D — « L'Atlas du naturaliste » (cartes à collectionner)

- **Pitch :** l'enfant est un jeune naturaliste qui remplit son carnet d'observation. Chaque animal découvert donne une carte avec une silhouette, l'envergure, la vitesse, le régime alimentaire et un fait étonnant.
- **Mascotte :** **Hulotte**, une chouette hulotte qui porte une sacoche de naturaliste.
- **Boucle :** exercices → « jumelles » qui se remplissent → observation d'un nouvel animal → carte.
- **Méta :** albums par famille (faucons, aigles, vautours, chouettes et hiboux, félins…), cartes « dorées » quand l'animal est maîtrisé, quiz sur ses propres cartes.
- **Forces :** l'enfant **adore collectionner et connaît déjà les noms**, et la carte est un vrai contenu éducatif. Le concept est **simple à produire** (gabarit de carte + données).
- **Faiblesses :** une collection seule peut devenir une course à la complétion. Le concept ne donne pas de sens aux erreurs. Le risque est de glisser vers des cartes aléatoires, qu'on s'interdit.

### Concept E — « Les biomes du monde » (exploration)

- **Pitch :** un tour du monde des rapaces : montagnes d'Europe (gypaète), forêt amazonienne (harpie), savane africaine (serpentaire), Andes (condor), Arctique (harfang, gerfaut), Philippines (aigle des singes), Grand Nord américain (pygargue à tête blanche).
- **Mascotte :** **Migra**, une jeune cigogne voyageuse (non rapace, ce qui la rend neutre) ou un milan noir migrateur.
- **Boucle :** carte du monde → choisir une étape → série de niveaux → « boss » du biome.
- **Méta :** carte qui se dévoile, passeport tamponné, faune locale (félins de chaque biome : jaguar en Amazonie, guépard en savane, panthère des neiges en Himalaya).
- **Forces :** une **structure de niveaux naturelle** et lisible (une carte avec un chemin, comme Candy Crush, Duolingo ou Kalulu), de la géographie en bonus, et une extension facile.
- **Faiblesses :** la progression est linéaire, donc la répétition est moins naturelle (« j'ai déjà fini ce biome »). C'est plus de contenu à produire au départ.

### Tableau comparatif

| Critère | A Soins | B Sanctuaire | C Fauconnier | D Atlas | E Biomes |
|---|---|---|---|---|---|
| Lien erreur → répétition | ★★★★★ | ★★ | ★★★ | ★★ | ★★★ |
| Adéquation à sa passion | ★★★★★ | ★★★★ | ★★★★ | ★★★★★ | ★★★★ |
| Motivation intrinsèque | ★★★★ | ★★ | ★★★ | ★★★★ | ★★★★ |
| Simplicité de production | ★★★★ | ★★ | ★★★ | ★★★★★ | ★★★ |
| Extension à d'autres matières | ★★★★ | ★★★ | ★★ | ★★★★ | ★★★★★ |
| Valeurs éthiques | ★★★★★ | ★★★★ | ★★★ | ★★★★★ | ★★★★★ |

### ✅ Recommandation : un hybride « Le Refuge des Rapaces »

On prend **A comme cœur**, **D comme méta-progression**, une touche de **B pour la personnalisation** et **E comme structure d'extension** :

- **Cœur (A) :** chaque séance, ce sont des oiseaux à soigner. Les erreurs remplissent l'**infirmerie**, et la répétition espacée sert à les guérir puis à les relâcher.
- **Collection (D) :** chaque oiseau relâché donne sa **carte d'Atlas** avec un vrai fait. Les félins et les autres animaux arrivent par les **« visiteurs du refuge »** et les biomes.
- **Personnalisation (B, en version légère) :** une **volière** que l'enfant décore (perchoirs, rochers, plantes) avec ses plumes. Elle n'a aucun effet sur l'apprentissage et reste un pur plaisir.
- **Structure (E) :** le refuge a des **pavillons**, un par matière : le **Pavillon des Nombres** (Calcul) et le **Pavillon des Mots** (Dictée). Plus tard, des **expéditions** vers des biomes amèneront les espèces exotiques et de nouvelles matières (Géographie, Sciences, Anglais…).

**Mascotte : Pip, la chevêche d'Athéna**, soigneuse en chef et narratrice. Personnages secondaires :
- **Gaston le Grand-duc**, gardien du Pavillon des Nombres, qui adore compter (« Hou-hou… 1, 2, 3 ! ») ;
- **Lili l'Effraie**, gardienne du Pavillon des Mots, qui a « l'oreille la plus fine du monde » (elle chasse dans le noir complet grâce à son ouïe), ce qui en fait la voix idéale pour la dictée.

---

## 3. Bestiaire à collectionner

### 3.1 Principe de déblocage (sans hasard)

Chaque animal a un **palier**. Les cartes ne s'obtiennent **jamais par tirage aléatoire** :

| Palier | Nom affiché | Comment on le débloque |
|---|---|---|
| 1 | 🪶 **Commun** (bronze) | Premiers niveaux, premières guérisons |
| 2 | 🪶🪶 **Peu commun** (argent) | Terminer un chapitre de niveaux (5 à 8 niveaux) |
| 3 | 🪶🪶🪶 **Rare** (or) | Obtenir 3 étoiles sur tout un chapitre, ou **relâcher** 10 oiseaux de l'infirmerie |
| 4 | 💎 **Légendaire** | Battre un boss de chapitre, ou décrocher un badge de maîtrise (exemple : « 100 % des retenues ») |
| — | 🌍 **Expédition** | Débloqué avec un biome (extension) |

- **L'enfant voit toujours la silhouette** de l'animal suivant et ce qu'il faut faire pour l'obtenir (« Termine le chapitre "Retenues" pour accueillir le Gypaète barbu »).
- **Choix de l'enfant :** quand plusieurs animaux du même palier sont disponibles, l'enfant **choisit** lequel accueillir parmi 2 ou 3 silhouettes. Cela donne de l'autonomie, une vraie surprise (on découvre la carte), et aucun hasard.
- **Carte dorée** : une fois l'animal obtenu, sa carte devient dorée quand l'enfant répond juste à 3 questions de quiz sur cet animal (« Quel est l'oiseau le plus rapide ? »), ce qui fait réviser l'Atlas.
- Chaque carte contient : nom français, nom scientifique (petit), silhouette SVG avec couleurs clés, **envergure** (barre comparée à la taille de l'enfant ou à ses bras écartés), poids, région (mini-carte), régime (icônes), **fait marquant** lu à voix haute, statut de conservation simplifié (🟢 pas menacé / 🟠 fragile / 🔴 en danger).

> Les chiffres ci-dessous sont des ordres de grandeur arrondis pour un enfant. Ils sont tirés de sources naturalistes (LPO, INPN/MNHN, Guinness, Wikipédia, études citées en § 9). Les mesures varient selon les individus et les sources : la carte affiche « environ » ou « jusqu'à ».

### 3.2 Rapaces d'Europe (30)

| # | Animal | Palier | Fait marquant (formulé pour un enfant) |
|---|---|---|---|
| 1 | **Faucon crécerelle** | Commun | Il fait du **« sur-place » en l'air** (le vol « en Saint-Esprit ») au-dessus des champs pour repérer les campagnols. |
| 2 | **Buse variable** | Commun | C'est le rapace qu'on voit le plus souvent en France, **posé sur un piquet au bord de la route**, à guetter les campagnols. |
| 3 | **Chouette hulotte** | Commun | C'est elle qui fait le fameux **« hou-hou-hou »** la nuit dans les bois. |
| 4 | **Chevêche d'Athéna** | Commun | Petite chouette de 22 cm, elle était le **symbole d'Athéna**, déesse de la sagesse. On la voit parfois en plein jour sur un poteau. |
| 5 | **Épervier d'Europe** | Commun | Ailes courtes pour **zigzaguer entre les haies**. La femelle est presque **deux fois plus lourde** que le mâle. |
| 6 | **Milan noir** | Commun | Il passe l'hiver **en Afrique** et revient en France au printemps. Il ramasse souvent des poissons morts. |
| 7 | **Effraie des clochers** | Peu commun | Elle peut **attraper une souris dans le noir complet** rien qu'à l'oreille : son visage en cœur sert d'antenne à sons, et ses oreilles ne sont pas à la même hauteur. |
| 8 | **Hibou moyen-duc** | Peu commun | Ses « oreilles » sont en fait des **plumes** (aigrettes). Ses vraies oreilles sont cachées sur les côtés de la tête. |
| 9 | **Faucon hobereau** | Peu commun | Il attrape des **libellules en plein vol** et les mange sans se poser. |
| 10 | **Milan royal** | Peu commun | Sa **queue rousse en forme de V** lui sert de gouvernail. Il peut tourner en planant pendant des heures. |
| 11 | **Bondrée apivore** | Peu commun | Elle **déterre les nids de guêpes** pour manger les larves. Des petites plumes dures comme des écailles protègent son visage des piqûres. |
| 12 | **Busard des roseaux** | Peu commun | Il vole tout bas au-dessus des roseaux, les **ailes relevées en V**, en se balançant. |
| 13 | **Busard Saint-Martin** | Peu commun | Le mâle est **gris clair** et la femelle **brune** : on croirait deux oiseaux différents ! |
| 14 | **Autour des palombes** | Rare | Le **« fantôme de la forêt »** : il fonce entre les arbres à toute vitesse. Les fauconniers l'utilisent depuis des siècles. |
| 15 | **Faucon pèlerin** | Rare | **L'animal le plus rapide du monde** : en piqué, il dépasse **300 km/h**, plus vite qu'un TGV. |
| 16 | **Circaète Jean-le-Blanc** | Rare | Il mange **surtout des serpents**, qu'il avale **la tête la première**. Il a une grosse tête ronde et des yeux jaunes de hibou. |
| 17 | **Balbuzard pêcheur** | Rare | Il plonge **pattes en avant** dans l'eau. Ses pieds ont des **picots** pour tenir le poisson glissant, qu'il porte tête en avant pour mieux voler. |
| 18 | **Aigle botté** | Rare | Le plus petit aigle d'Europe. Ses pattes sont couvertes de plumes **jusqu'aux doigts**, comme s'il portait des bottes. |
| 19 | **Grand-duc d'Europe** | Rare | L'un des **plus grands hiboux du monde** : jusqu'à environ **1,80 m d'envergure**, plus que les bras écartés d'un adulte. |
| 20 | **Faucon d'Éléonore** | Rare | Il fait ses petits **en automne** (le plus tard de tous les rapaces d'Europe), pour les nourrir avec les petits oiseaux qui migrent au-dessus de la Méditerranée. |
| 21 | **Vautour fauve** | Rare | **L'éboueur de la montagne** : il mange les animaux morts et évite les maladies. Avec ses 2,60 m d'envergure environ, il plane des heures sans battre des ailes. |
| 22 | **Vautour percnoptère** | Rare | En Afrique, il **lance des cailloux** avec son bec pour casser les œufs d'autruche : il utilise un outil ! |
| 23 | **Aigle royal** | Légendaire | Plus de **2 m d'envergure**. Il chasse les marmottes en montagne et peut voir un lapin à plus d'un kilomètre. |
| 24 | **Gypaète barbu** | Légendaire | Il mange **surtout des os** (environ 70 à 90 % de son repas). Il les lâche de haut sur les rochers pour les casser. Il se baigne dans de la **boue rouge** pour colorer ses plumes ! |
| 25 | **Vautour moine** | Légendaire | Le **plus grand rapace d'Europe** : son envergure approche **3 m**. |
| 26 | **Pygargue à queue blanche** | Légendaire | Le « grand aigle des mers » d'Europe, environ **2,40 m d'envergure**. Il pêche de gros poissons à la surface des lacs. |
| 27 | **Aigle de Bonelli** | Légendaire | **Très rare en France** : seulement quelques dizaines de couples, dans le Sud. |
| 28 | **Faucon gerfaut** | Légendaire | Le **plus grand faucon du monde**. Il vit dans l'Arctique et certains sont presque tout blancs. |
| 29 | **Harfang des neiges** | Légendaire | Chouette blanche de l'Arctique aux **pattes couvertes de plumes** comme des chaussons. L'été, il chasse en plein jour car le soleil ne se couche pas. |
| 30 | **Hibou petit-duc** | Peu commun | Pas plus grand qu'un merle, il chante « **tiou… tiou…** » toute la nuit d'été, comme un bip régulier. |

### 3.3 Rapaces exotiques (18)

| # | Animal | Palier | Fait marquant |
|---|---|---|---|
| 31 | **Pygargue à tête blanche** | Rare | Symbole des États-Unis. Le **plus grand nid d'oiseau jamais mesuré** était le sien : environ 2,9 m de large, 6 m de haut, et le poids d'une voiture (environ 2 tonnes) ! |
| 32 | **Serpentaire** (messager sagittaire) | Rare | Il chasse **à pied** dans la savane et tue les serpents à **coups de pied** : 5 fois son poids, en 15 millièmes de seconde ! |
| 33 | **Caracara huppé** | Peu commun | Un **cousin des faucons** qui marche beaucoup par terre et mange presque de tout, même des restes. |
| 34 | **Milan des marais** | Peu commun | Il ne mange presque que des **escargots d'eau**, qu'il sort de leur coquille avec son bec très crochu. |
| 35 | **Chevêche des terriers** | Peu commun | Elle vit **dans un terrier**. Les petits savent imiter le bruit d'un serpent à sonnette pour faire peur aux intrus. |
| 36 | **Chevêchette des saguaros** (chevêchette elfe) | Rare | Une des **plus petites chouettes du monde** (environ 40 g, le poids d'une petite souris), qui niche dans les trous de cactus géants. |
| 37 | **Fauconnet moineau** | Rare | Un des **plus petits rapaces du monde** : 15 cm, à peine le poids de deux moineaux. |
| 38 | **Pygargue vocifère** | Rare | Son cri sonore est appelé **« la voix de l'Afrique »**. Il pêche dans les lacs. |
| 39 | **Bateleur des savanes** | Rare | « Bateleur » veut dire **acrobate** : il fait des cabrioles en vol. Il a une **queue toute courte** et un visage rouge vif. |
| 40 | **Aigle de Verreaux** | Rare | Il mange **presque uniquement des damans**, des petits mammifères qui ressemblent à de grosses marmottes. |
| 41 | **Vautour pape** | Rare | Sa tête est **colorée** d'orange, de violet et de jaune, comme peinte ! Il vit en Amérique tropicale. |
| 42 | **Grand-duc de Blakiston** | Légendaire | L'un des **plus grands hiboux du monde**. Il **pêche des saumons** dans les rivières glacées de Russie et du Japon. |
| 43 | **Aigle couronné** | Légendaire | L'aigle le plus puissant d'Afrique : il **attrape des singes** dans les arbres de la forêt. |
| 44 | **Pygargue de Steller** | Légendaire | **L'aigle le plus lourd du monde** : une femelle peut peser **9 kg**. Il a un énorme bec jaune. |
| 45 | **Aigle des singes** (aigle des Philippines) | Légendaire | Il chasse **singes et écureuils volants**. C'est l'oiseau national des Philippines, et il est **en grand danger** : il ne pond qu'un œuf tous les deux ans. |
| 46 | **Harpie féroce** | Légendaire | Ses **serres arrière mesurent jusqu'à 12-13 cm**, plus longues que les griffes d'un ours ! Elle attrape des **singes et des paresseux** dans la forêt amazonienne. |
| 47 | **Condor des Andes** | Légendaire | **Le plus grand rapace du monde** : jusqu'à **3,30 m d'envergure**. Il peut planer **plus de 5 heures sans battre des ailes**. |
| 48 | **Caracara austral** | Rare | Très curieux et malin, il vit aux îles Malouines et **chipe parfois des objets** aux humains. |

### 3.4 Félins (12) — « Les visiteurs du refuge »

| Animal | Palier | Fait marquant |
|---|---|---|
| **Chat forestier** | Commun | Le chat sauvage de nos forêts : il ressemble à un gros chat tigré, avec une **queue épaisse à anneaux noirs** et un bout tout noir. |
| **Lynx boréal** | Peu commun | Le **plus grand félin d'Europe**, avec des **pinceaux de poils** au bout des oreilles. Il vit dans le Jura et les Vosges. |
| **Lynx pardelle** (lynx ibérique) | Rare | Il vit en Espagne et au Portugal et mange **surtout des lapins**. Il a failli disparaître. |
| **Chat des sables** | Rare | Il vit dans le désert. Des **poils sous les pattes** le protègent du sable brûlant, et il boit très rarement. |
| **Serval** | Peu commun | Il a les **plus grandes oreilles** des félins par rapport à sa tête. Il fait des bonds énormes pour attraper des rongeurs. |
| **Caracal** | Rare | Il **saute en l'air pour attraper des oiseaux** au vol. |
| **Ocelot** | Peu commun | Sa fourrure est couverte de taches qui forment des **chaînes**. Il chasse la nuit en Amérique. |
| **Puma** | Rare | Il détient le record de l'animal qui a **le plus de noms** différents (couguar, lion des montagnes…). |
| **Guépard** | Rare | **L'animal terrestre le plus rapide** : on a mesuré **93 km/h** chez un guépard sauvage. |
| **Panthère des neiges** | Légendaire | Sa **queue est presque aussi longue que son corps**. Elle s'en sert pour garder l'équilibre et s'enroule dedans comme dans une écharpe. |
| **Jaguar** | Légendaire | Le roi de l'Amazonie : il **nage très bien**, et sa morsure est si puissante qu'elle peut percer une carapace de tortue. |
| **Tigre** | Légendaire | Le **plus grand félin du monde**. Chaque tigre a des rayures **uniques**, comme une empreinte digitale. |

> On peut ajouter lion (le seul félin qui vit en groupe), léopard (il monte ses proies dans les arbres) et panthère nébuleuse (de très longues canines pour sa taille) dans une extension.

### 3.5 Autres animaux (bonus, 8)

| Animal | Palier | Fait marquant |
|---|---|---|
| **Renard roux** | Commun | En hiver, il entend une souris **sous la neige** et plonge tête la première pour l'attraper. |
| **Martin-pêcheur** | Peu commun | Il plonge comme une flèche bleue. Le nez du train japonais Shinkansen a été dessiné en copiant son bec ! |
| **Martinet noir** | Rare | Il peut rester **en vol pendant 10 mois** sans se poser : il mange et dort en volant. |
| **Grand corbeau** | Rare | Un des oiseaux **les plus intelligents** : il résout des énigmes et se souvient des visages. |
| **Loup gris** | Rare | Il vit en meute, une famille qui chasse ensemble. Chaque loup a un hurlement reconnaissable. |
| **Colibri** | Rare | Il bat des ailes si vite (plus de 50 fois par seconde) qu'on entend un bourdonnement, et il peut **voler en marche arrière**. |
| **Autruche** | Peu commun | Le **plus grand oiseau du monde** : elle ne vole pas mais court très vite. Son œuf est le plus gros de tous. |
| **Manchot empereur** | Rare | C'est le papa qui garde l'œuf **sur ses pattes**, au chaud sous un repli de peau, tout l'hiver antarctique. |

**Total : 48 rapaces + 12 félins + 8 bonus = 68 cartes.** Le MVP n'en contient que 20 (voir § 7).

> ⚠️ **Vérification :** avant la mise en production, il faut faire relire les fiches à partir de la LPO ou de l'INPN. Les chiffres fragiles sont signalés avec « environ » ou « jusqu'à » : la vitesse du pèlerin (la mesure de 389 km/h n'a jamais été confirmée, on écrit donc « plus de 300 km/h »), les serres de la harpie (de 8,6 à 13 cm selon les sources) et le pourcentage d'os chez le gypaète. Pour le martin-pêcheur et le Shinkansen, il s'agit de l'histoire racontée par l'ingénieur Eiji Nakatsu, très répandue mais non vérifiée ici : on peut retirer la carte en cas de doute.

---

## 4. Système de progression

### 4.1 Vue d'ensemble

```
 Exercice réussi ──► Plumes (monnaie)  ──► Décorer la volière, tenues de Pip
       │
       ├──────────► XP « Envol »       ──► Rang de soigneur (niveaux de joueur)
       │
       ├──────────► Étoiles (1 à 3)     ──► Ouvrir les chapitres et les paliers de l'Atlas
       │
       └──────────► Maîtrise par compétence ──► Badges, cartes dorées, boss
 Erreur ───────────► Oiseau à l'infirmerie ──► Soigné (répétition espacée) ──► Relâché = grosse récompense
```

Quatre ressources, **chacune liée à un type d'effort** :

| Ressource | Représente | Gagnée par | Sert à |
|---|---|---|---|
| **⭐ Étoiles** | La **maîtrise** d'un niveau | Précision (pas la vitesse) | Ouvrir les chapitres suivants et les cartes d'Atlas |
| **🪶 Plumes** | Le **travail fourni** | Chaque bonne réponse (+1), niveau fini (+5), oiseau relâché (+15) | Acheter des décors et des accessoires **cosmétiques**, à prix fixe et affiché |
| **✨ XP « Envol »** | La **quantité d'entraînement** dans la durée | Chaque réponse (+2 si juste, +1 si fausse mais corrigée ensuite) | Monter de rang de soigneur |
| **🩹 Oiseaux relâchés** | Les **erreurs vaincues** | Guérir un item de l'infirmerie (§ 5) | Badges, cartes rares, cinématique de relâcher |

> **Règle d'or :** on ne perd jamais de ressource. Une erreur ne retire rien : elle crée une mission.

### 4.2 Étoiles par niveau

Un niveau = une série de **8 à 12 questions** d'une même compétence.

| Étoiles | Condition |
|---|---|
| ⭐ | Niveau terminé (toutes les questions traitées, erreurs comprises) |
| ⭐⭐ | **80 %** de bonnes réponses au premier essai |
| ⭐⭐⭐ | **100 %**, **ou** 90 % au moins et toutes les erreurs du niveau corrigées dans le « Second essai » de fin de niveau |

- **Aucune condition de temps** pour les étoiles. La vitesse donne seulement un badge optionnel (« Éclair ») et accélère l'oiseau dans le mini-jeu de course.
- On peut **rejouer** un niveau pour améliorer ses étoiles. Le meilleur score est conservé.
- Pour ouvrir le chapitre suivant, il faut **⭐ sur tous les niveaux et ⭐⭐ sur au moins 70 % d'entre eux**. On évite ainsi d'avancer sur une base fragile sans bloquer l'enfant pour une étoile.

### 4.3 Rangs de soigneur (niveaux de joueur)

La courbe d'XP croît doucement : niveau *n* → *n + 1* coûte `50 + 25 × n` XP. Une séance de 15 minutes, c'est environ 80 à 120 XP, soit à peu près 1 niveau de joueur par séance au début et 1 tous les 3 ou 4 jours plus tard.

| Niveaux | Titre | Déblocage symbolique |
|---|---|---|
| 1-4 | Apprenti soigneur | Blouse de Pip |
| 5-9 | Soigneur | Gant de cuir |
| 10-14 | Soigneur confirmé | Jumelles (accès au quiz de l'Atlas) |
| 15-19 | Bagueur (il pose des bagues pour suivre les oiseaux) | Carte du monde (aperçu des biomes) |
| 20-29 | Vétérinaire de la faune | Infirmerie agrandie |
| 30-39 | Chef du refuge | Tour d'observation |
| 40+ | Gardien du ciel | Couronne de plumes de Pip |

### 4.4 Monnaie : les plumes 🪶

- **Pourquoi des plumes ?** On en trouve vraiment dans les volières (c'est la mue). C'est thématique et visuel, et la plume qui s'envole vers le compteur à chaque bonne réponse fait un retour immédiat parfait.
- **Gains :** bonne réponse +1, niveau terminé +5, chaque étoile +3, oiseau relâché +15, défi quotidien +10, boss +30.
- **Dépenses (uniquement cosmétiques, prix fixes et visibles) :**
  - décors de volière : perchoir (20), rocher (30), arbre mort (40), cascade (120), grange pour l'effraie (150), falaise (200) ;
  - tenues de Pip : chapeau de naturaliste, écharpe, lunettes ;
  - thèmes de couleur du clavier de dictée ;
  - fonds d'écran du refuge (jour, nuit étoilée, neige, automne).
- **Pas de bonus d'apprentissage à acheter** (pas de « joker » payant en plumes). L'aide est gratuite et toujours disponible.

### 4.5 Cartes à collectionner (Atlas)

- Elles se débloquent par les paliers décrits au § 3.1, sur un **chemin visible**. Exemple pour le chapitre « Additions avec retenue » : niveau 3 → Milan noir ; chapitre fini → choix entre Busard et Bondrée ; 3 étoiles partout → Faucon pèlerin.
- **Album par familles** : Faucons, Aigles, Buses et milans, Busards et éperviers, Vautours, Chouettes et hiboux, Rapaces exotiques, Félins, Visiteurs.
- **Carte dorée** : il faut répondre juste à 3 questions de quiz sur l'animal (sur 2 jours différents). Le jeu récompense alors la **connaissance** et pas seulement la possession.
- **Comparateur** : on pose deux cartes côte à côte pour comparer les envergures. Cela fait aussi un petit exercice de calcul caché (« De combien le condor est-il plus grand que l'aigle royal ? »).

### 4.6 Défis quotidiens (« Les tâches du refuge »)

Chaque jour, **3 petites tâches**, réalisables en 10 minutes au total :

1. **Une tâche de soin** : guérir au moins 2 oiseaux de l'infirmerie (révision des erreurs).
2. **Une tâche de découverte** : jouer un niveau nouveau ou en cours.
3. **Une tâche « au choix »** : un mini-jeu libre, l'Atlas ou la matière que l'enfant préfère.

- Récompense : 10 plumes par tâche, plus un **« sac de graines »** symbolique qui fait apparaître un petit oiseau du jardin (mésange, rouge-gorge) en visite dans la volière ce jour-là. C'est purement décoratif.
- **Les tâches ne disparaissent pas à minuit avec une menace.** Une tâche non faite est simplement remplacée le lendemain, sans message de perte.
- Si l'infirmerie est vide, la tâche de soin devient « nourrir les oiseaux de la volière » (un petit exercice de révision mixte).

### 4.7 Série de jours bienveillante : « Le nid de la semaine »

Au lieu d'une flamme qui s'éteint, chaque **jour joué ajoute une brindille au nid de la semaine** :

- **Objectif : 5 jours sur 7.** Le nid est complet avec 5 brindilles, on n'exige jamais 7 jours.
- **2 jours de repos sont donc toujours permis**, sans rien à acheter ni activer. Pip le dit : « Même les faucons se reposent ! »
- Nid complet = **un œuf** apparaît. Au bout de **4 nids complets** (environ un mois), l'œuf éclot et l'enfant reçoit un **poussin** de l'espèce de son choix parmi celles qu'il a déjà soignées. Le poussin grandit dans la volière au fil des semaines suivantes (duvet blanc → plumage d'adulte).
- **Un nid incomplet ne détruit rien.** L'œuf déjà obtenu reste et on recommence un nid lundi.
- Le compteur affiché est le **total de nids complétés**, qui ne fait que monter, et jamais « jours consécutifs ».
- Un « jour joué » = au moins **un niveau terminé ou 2 oiseaux soignés**, pas une simple ouverture de l'app (pas de récompense de connexion).

### 4.8 Trophées et badges

Les badges récompensent des **comportements d'apprentissage**, pas le temps passé. Il y en a trois familles :

**Maîtrise (compétences)**
- 🧮 *Maître des retenues* : 20 additions posées avec retenue réussies de suite.
- ➖ *As de l'emprunt* : 20 soustractions avec retenue réussies.
- 🔟 *Roi des compléments à 10 / à 100*.
- ✍️ *Plume d'or — Liste n* : tous les mots d'une liste Graphémo écrits sans faute 2 jours différents.
- 🎩 *Chasseur d'accents* : 30 choix d'accents corrects.
- 🔤 *Roi du pluriel*.

**Persévérance (rapport à l'erreur)**
- 🩹 *Premier relâcher* : guérir son premier oiseau.
- 🦅 *Grand libérateur* : 10, 50 puis 100 oiseaux relâchés.
- 🔁 *Revanche !* : réussir un item raté 3 fois auparavant.
- 🐢 *Patience* : finir un niveau difficile après 2 essais.

**Exploration et collection**
- 📖 *Naturaliste* : 10, 25 puis 50 cartes.
- ✨ *Expert* : 10 cartes dorées.
- 🏡 *Architecte* : 5 décors posés dans la volière.
- 🪺 *Nid douillet* : 4 nids de la semaine complétés.

Badge optionnel de vitesse : ⚡ *Éclair* (réussir 10 calculs mentaux en moins de 60 s). Il est **toujours facultatif**.

### 4.9 Personnalisation

- **Avatar de l'enfant** : un soigneur stylisé (formes géométriques) avec un choix de couleur de peau, cheveux, blouse, casquette, gant et sac. Tous les éléments de base sont gratuits, les accessoires s'achètent en plumes.
- **La volière** : une scène en vue de côté (fond, sol, falaise) avec des emplacements fixes (6 à 12) où poser des décors et choisir **quels oiseaux de l'Atlas y vivent** (jusqu'à 6). Les oiseaux y bougent par petites animations (lisser ses plumes, tourner la tête, s'envoler).
- **Le nom du refuge** : l'enfant le choisit au démarrage (avec l'aide du parent), par exemple « Le Refuge de [prénom] ».
- **Oiseau compagnon** : l'enfant choisit **son oiseau préféré**, qui l'accompagne dans les mini-jeux (il vole dans la course, il réagit aux réponses). Au début, le choix se fait parmi 4 espèces communes, puis parmi toute la collection.

### 4.10 Équilibrage et adaptation

- **Zone cible : 75 à 85 % de réussite.** Si l'enfant fait plus de 90 % sur 2 niveaux, on propose « Tu veux essayer plus dur ? ». En dessous de 60 %, le jeu propose automatiquement des items plus simples et ajoute des aides (sans le dire, ni afficher « niveau facile »).
- **Maîtrise par compétence** (de 0 à 100) : elle est calculée sur les 20 dernières réponses de la compétence, avec plus de poids pour les réponses récentes. C'est elle qui alimente le tableau de bord parent.
- **Nouveau contenu / révision** : environ 60 % de nouveau, 30 % de révision espacée et 10 % de « bonus » (quiz d'Atlas, défi).

---

## 5. Faire de la répétition des erreurs un jeu

### 5.1 Fondements

- **L'effet de test (« retrieval practice ») marche chez l'enfant.** Une étude de 2016 (Frontiers) montre que se remémorer aide à apprendre, quel que soit le niveau de lecture de l'enfant. Une synthèse dans *Nature Reviews Psychology* (Carpenter et Pan, 2022) confirme les bénéfices en classe.
- **La répétition espacée** (système de Leitner, années 1970) consiste à revoir l'item à des intervalles croissants. Une étude de 2025 en école primaire montre que la récupération active aide dans tous les cas et que l'**intervalle exact compte moins qu'on ne le pense**. On peut donc rester simple.
- **Kalulu** (programme Excello, S. Dehaene, C. Potier Watkins), application gratuite d'apprentissage de la lecture, repose sur ces mêmes principes des sciences cognitives : progression explicite, entraînement fréquent et retour immédiat.

### 5.2 « L'infirmerie » : la mécanique centrale

Chaque **item raté** (un calcul précis, un mot précis) devient un **oiseau blessé** qui arrive à l'infirmerie. Il porte un petit bandage et une étiquette avec l'item (« 47 + 38 » ou « beaucoup »).

Le parcours de guérison suit **4 boîtes de Leitner**, présentées comme 4 salles du refuge :

| Boîte | Salle | Quand l'item revient | Visuel de l'oiseau |
|---|---|---|---|
| 0 | 🚑 **Arrivée** | **Dans la même séance**, 2 à 4 questions plus tard (« rappel immédiat ») | Bandage, yeux fermés |
| 1 | 🛏️ **Soins** | Le **lendemain** (ou à la séance suivante) | Bandage, yeux ouverts |
| 2 | 🌿 **Convalescence** | **3 jours** plus tard | Petit bandage, l'oiseau bat des ailes |
| 3 | 🪺 **Volière d'envol** | **7 jours** plus tard | Plus de bandage, l'oiseau s'entraîne |
| ✔ | 🌄 **Relâcher !** | — | Cinématique d'envol, +15 plumes, compteur « oiseaux relâchés » |

- **Bonne réponse** : l'oiseau monte d'une salle. **Erreur** : il redescend d'une salle (pas jusqu'à 0), sans drame. Pip dit seulement « Il a encore besoin d'un peu de soins ».
- **L'oiseau ne s'aggrave jamais** avec le temps. Il dort au chaud en attendant. Pas de culpabilité.
- Le **relâcher** est le moment le plus spectaculaire du jeu : l'enfant **fait glisser l'oiseau** vers le ciel, celui-ci s'envole au-dessus d'un paysage et Pip lit le fait marquant de l'espèce. C'est la récompense la plus forte, et elle **n'existe que grâce aux erreurs**. L'erreur devient ainsi une **opportunité de récompense**.
- **L'espèce de l'oiseau blessé** est tirée parmi celles déjà débloquées dans l'Atlas, avec une préférence pour les espèces dont la carte n'est pas encore dorée. Ce n'est pas un tirage récompensé, juste une variété visuelle.
- **Plafond** : l'infirmerie compte au plus **12 lits** affichés. Au-delà, les items attendent « dans la salle d'attente » sans être montrés, pour ne pas décourager l'enfant. Les items les plus anciens passent en priorité.

### 5.3 Rappel immédiat dans la séance

Juste après une erreur :
1. Retour doux : la bonne réponse est **montrée et lue** (« 47 + 38 = 85 »).
2. Pour la dictée : **copie guidée** immédiate (l'enfant réécrit le mot en le voyant), puis le mot revient **caché** 2 à 4 questions plus tard.
3. Pour le calcul : la même opération revient 2 à 4 questions plus tard, **ou une opération « jumelle »** (même difficulté : 48 + 37) pour vérifier qu'il a compris et pas seulement mémorisé.
4. En fin de niveau, l'écran **« Second essai »** reprend tous les items ratés du niveau. S'il les réussit tous, la 3ᵉ étoile reste possible (§ 4.2).

### 5.4 Le mode « Revanche »

- C'est un bouton du Pavillon : **« Revanche ! »**, avec un oiseau qui fait les gros yeux, l'air malicieux.
- Il propose une série rapide des items **les plus souvent ratés** (de tous les temps), présentés comme des « défis de champion ».
- **Le score de Revanche** est le nombre d'items battus, et l'enfant voit sa liste de « vaincus » grandir.
- Un item raté **3 fois ou plus** puis réussi donne le badge *Revanche !* et une animation spéciale (l'oiseau fait un salto).

### 5.5 Les « boss » de chapitre : la Tempête

- À la fin de chaque chapitre, une **Tempête** menace le refuge. Il faut **mettre les oiseaux à l'abri** en répondant à une série de 15 questions qui **reprend en priorité les items ratés du chapitre** (60 %) et des items mixtes (40 %).
- Visuel : nuages qui s'éclaircissent à chaque bonne réponse, éclairs à chaque erreur (doux, sans son agressif). L'oiseau concerné se réfugie dans le nid.
- Il n'y a **pas d'échec possible**. Si la Tempête n'est pas complètement dissipée, elle revient « plus faible » la fois suivante (les nuages déjà dissipés restent dissipés). C'est la logique de **progression conservée**.
- Victoire : arc-en-ciel, carte légendaire ou choix parmi les cartes du palier, +30 plumes.

### 5.6 La « Ronde de soins » quotidienne

C'est la première activité proposée à l'ouverture de l'app : « Bonjour ! 3 oiseaux t'attendent à l'infirmerie. » Elle dure 1 à 3 minutes. C'est le **rituel de révision** qui fait passer la répétition espacée sans que l'enfant ait l'impression de « réviser ».

### 5.7 Autres idées pour rendre la répétition amusante

- **Le carnet de vol de l'oiseau** : chaque oiseau soigné garde la trace de l'item qui l'a blessé (« Le milan royal a été soigné grâce à "toujours" »). La fiche le rappelle, ce qui fait un ancrage émotionnel.
- **Les items vaincus deviennent des « trophées de plumes »** dans un mur de la volière : une plume par item relâché. On voit son effort.
- **Varier la présentation d'un même item** (même mot, autre exercice : dictée → lettre manquante → mots mêlés) pour répéter sans lasser.
- **Pip se trompe aussi parfois** (en mode « Pip fait une bêtise ») : l'enfant doit corriger Pip. Le rôle s'inverse, ce qui rend l'erreur normale et entraîne la vigilance orthographique.

---

## 6. Gameplay des deux premiers jeux

### 6.0 Structure commune

```
Accueil (refuge)
 ├─ 🚑 Ronde de soins (infirmerie)
 ├─ 🔢 Pavillon des Nombres (Calcul) ── carte des chapitres ── niveaux ── mini-jeu
 ├─ 🔤 Pavillon des Mots (Dictée)   ── listes de la semaine ── niveaux ── mini-jeu
 ├─ 📖 Atlas
 ├─ 🏡 Volière
 └─ 🔒 Espace parent (protégé)
```

- **Écran d'accueil** : vue du refuge en coupe, avec Pip au centre qui parle. Il y a quatre grosses zones tactiles : Infirmerie (avec une pastille indiquant le nombre d'oiseaux), Pavillon des Nombres, Pavillon des Mots, Volière. L'Atlas est accessible par un livre en bas. Le nid de la semaine est en haut à droite.
- **Carte d'un pavillon** : un chemin sinueux entre des arbres et des falaises (style « carte de progression ») avec des nœuds = niveaux. Chaque nœud montre ses étoiles. Un cadenas indique les niveaux non disponibles. L'oiseau compagnon est posé sur le niveau en cours.
- **Écran de fin de niveau** : étoiles, plumes gagnées (le compteur défile), oiseau soigné qui s'envole, et 3 boutons : **Rejouer** ↻, **Suivant** ▶, **Refuge** 🏠. Il n'y a **pas d'enchaînement automatique**.

### 6.1 Calcul — « Le Pavillon des Nombres »

#### Progression des chapitres (adaptée à son niveau, avec de la marge pour aller plus loin)

| Chapitre | Contenu | Remarques |
|---|---|---|
| 0. Échauffement | Compléments à 10, doubles, additions < 20 | Pour tester le niveau et se mettre en confiance |
| 1. Dizaines et unités | Décomposer 47 = 40 + 7 ; ajouter ou retirer 10 ; compléments à 100 par dizaines | |
| 2. Addition 2 chiffres sans retenue | 34 + 25 | Mental et posé |
| 3. Addition 2 chiffres avec retenue | 47 + 38 | **Son niveau actuel** |
| 4. Addition 3 chiffres (jusqu'à 1000) | 356 + 278, une ou deux retenues | Son niveau actuel |
| 5. Soustraction 2 chiffres | Sans puis avec retenue | Résultat toujours ≥ 0 (il ne connaît pas les nombres négatifs) |
| 6. Soustraction 3 chiffres | Avec retenues, y compris un zéro au milieu (403 − 158) | Son niveau actuel |
| 7. Calcul mental stratégique | 99 + 47 (= 100 + 47 − 1), 250 + 250, moitiés | Au-delà |
| 8. Tables de multiplication | ×2, ×5, ×10, puis ×3, ×4 | Programme CE1-CE2 |
| 9. Multiplication posée | 1 chiffre × 2 puis 3 chiffres | Au-delà |
| 10. Nombres jusqu'à 10 000 | Lire, comparer, ranger, additions à 4 chiffres | Au-delà |
| 11. Problèmes | Petits énoncés lus à voix haute (« Le faucon a vu 34 campagnols… ») | Lien avec la lecture |
| 12. Division (partage) | Partager équitablement, division par 2, 5, 10 | Plus tard |

Chaque chapitre contient 6 à 10 niveaux, puis un boss Tempête. Les opérations sont **générées par algorithme** avec des contraintes (nombre de retenues, présence de zéro, plage), ce qui donne une infinité de variantes. On stocke la « signature » de difficulté de chaque item pour l'infirmerie.

#### Mini-jeu 1 — « Le Piqué du pèlerin » (calcul mental rapide)

- **Écran :** en haut, le ciel avec le faucon pèlerin perché sur une falaise. Au centre, le calcul en très gros (« 47 + 10 = ? »). En bas, soit un **pavé numérique géant** (3 × 4 touches de 2 cm, avec effacer ⌫ et valider ✔), soit **3 bulles de réponses** au choix (mode facile).
- **Déroulé :** 10 calculs. À chaque bonne réponse, le faucon **pique** sur un nuage-cible et le fait éclater avec un « pouf » de plumes.
- **Vitesse :** il n'y a **pas de chrono visible par défaut**. En option, un mode « Éclair » affiche une jauge de vitesse : si on répond vite, le piqué est plus spectaculaire (trainée d'air, « 300 km/h ! »). Il n'y a jamais de temps limite.
- **Aides :** un bouton 💡 « coup de patte » propose une décomposition (« 47 + 38, c'est 47 + 30 + 8 »). Son utilisation est notée (la réponse vaut une ⭐⭐ maximum), mais elle n'est jamais pénalisée en plumes.

#### Mini-jeu 2 — « L'atelier des colonnes » (calcul posé avec retenues au doigt)

C'est **le mini-jeu le plus important** pour son niveau actuel.

- **Écran (portrait) :**
  ```
          ┌───┬───┬───┐
  retenues│ ° │ ° │   │   ← petites cases pour les retenues (cases fantômes)
          ├───┼───┼───┤
          │ 3 │ 5 │ 6 │
        + │ 2 │ 7 │ 8 │
          ├───┼───┼───┤
          │ ? │ ? │ ? │   ← cases résultat
          └───┴───┴───┘
      c      d     u      ← en-têtes de colonnes colorés (centaines/dizaines/unités)
  [ pavé numérique géant 0-9, ⌫, ✔ ]
  ```
- **Couleurs de colonnes** : unités / dizaines / centaines, avec des fonds légèrement teintés différents, pour un repère visuel stable (le même que dans le mini-jeu « Dizaines et unités »).
- **Ordre guidé** : la case active pulse. On commence par les **unités, à droite**. Une petite flèche ← rappelle le sens.
- **Gestion de la retenue au doigt :**
  - quand la somme d'une colonne est ≥ 10 (6 + 8 = 14), l'enfant tape « 4 » dans la case résultat ;
  - il doit ensuite **faire glisser** le « 1 » (une petite **plume dorée** marquée 1) vers la case retenue de la colonne de gauche. Il peut aussi toucher la case retenue puis taper 1 ;
  - la retenue s'affiche en petit, en haut de la colonne, comme dans son cahier.
  - **Soustraction** : on affiche la méthode **apprise en classe**, que le parent choisit dans les réglages : « par compensation » (on ajoute 10 en haut et 1 en bas, méthode traditionnelle française) ou « par emprunt / cassage » (on barre et on casse une dizaine). Il faut vérifier avec l'enseignant pour ne pas embrouiller l'enfant.
- **Trois modes de guidage** (progression automatique) :
  1. **Guidé** : chaque étape est dite à voix haute (« 6 plus 8 ? »), la case active clignote et la retenue est suggérée par un halo.
  2. **Semi-guidé** : la case active est montrée, sans voix ni halo de retenue.
  3. **Libre** : l'enfant remplit dans l'ordre qu'il veut et valide le tout. La correction se fait colonne par colonne.
- **Correction** : vérification **case par case** dès la saisie en mode guidé, et à la validation en mode libre. Une erreur dans une colonne **met en évidence cette colonne seule**, et Pip explique : « Regarde les unités : 6 + 8 = 14. On écrit 4 et on retient 1. »
- **Feedback** : à chaque colonne juste, une plume tombe dans la colonne. À la fin, le **résultat est lu à voix haute**.
- **Variante « Le Contrôleur »** : un calcul posé déjà rempli contient une erreur (souvent une retenue oubliée), et l'enfant doit toucher la case fausse. C'est très efficace contre l'oubli de retenue.

#### Mini-jeu 3 — « Le Nid mystère » (nombre manquant)

- **Écran** : un nid contient des œufs. L'opération est écrite avec un **œuf à la place d'un nombre** : `47 + 🥚 = 63` ou `🥚 − 25 = 40`.
- L'enfant tape le nombre et l'œuf **éclot** : un poussin de rapace en duvet (de l'espèce compagnon) sort en piaillant.
- **Progression** : d'abord l'œuf à la place du résultat, puis du second terme, puis du premier.
- **Variante « La balance »** : deux plateaux équilibrés (`30 + 🥚 = 50 − 5`). C'est une initiation à l'égalité, dans l'esprit de DragonBox.
- **Aide** : une droite numérique apparaît avec des « sauts de criquet » (de 47 à 50 = +3, de 50 à 63 = +13, total 16).

#### Mini-jeu 4 — « La Course du ciel » (course de rapaces)

- **Écran (paysage)** : défilement horizontal. L'oiseau compagnon vole de gauche à droite au-dessus d'un paysage. Il a un **adversaire fantôme**, qui est **sa propre meilleure course** (oiseau semi-transparent), jamais un autre enfant. Le calcul s'affiche en haut et les réponses sont 3 gros nuages-boutons en bas.
- **Mécanique** : chaque bonne réponse donne un **coup d'ailes** et fait accélérer l'oiseau. Une erreur ne fait **pas reculer** : l'oiseau plane (il ralentit un peu) et la bonne réponse s'affiche. **La vitesse dépend du nombre de bonnes réponses, pas du temps de réaction** en mode normal. Dans le mode « Éclair » optionnel, la rapidité compte aussi.
- **Fin** : ligne d'arrivée = un arbre perchoir. On voit « Tu as battu ton record ! » ou « Encore 2 coups d'ailes pour battre ton record ».
- **Variante chasse « Le Repas du milan »** : des poissons sautent hors de l'eau avec des nombres, et il faut toucher le poisson qui porte le bon résultat. Pas de violence explicite : le milan attrape le poisson et repart vers le nid.

#### Mini-jeu 5 — « Le Comptage des migrateurs » (numération)

- **Écran** : des oiseaux migrateurs passent en vol. On compte avec des **groupes** : 1 oiseau = unité, un V de 10 oiseaux = dizaine, un grand nuage de 100 = centaine. Il faut écrire le nombre, ou au contraire glisser des groupes pour former 347.
- C'est l'activité de **sens du nombre** qui soutient les retenues (« 10 unités = 1 dizaine », visualisé par 10 oiseaux qui se regroupent en V).
- C'est inspiré des comptages réels de migration (comme au col d'Organbidexka dans les Pyrénées), avec un fait réel à glisser dans l'Atlas.

#### Mini-jeu 6 (plus tard) — « Les tables du hibou »

Pour les tables de multiplication : rangées de perchoirs (3 perchoirs de 4 hiboux = 3 × 4). On fait le lien avec l'addition répétée, puis on automatise avec la répétition espacée.

### 6.2 Dictée — « Le Pavillon des Mots »

#### Organisation du contenu

- **Les listes Graphémo de l'école** (12 listes déjà apprises + une nouvelle chaque semaine) sont la colonne vertébrale. Chaque liste a deux niveaux (• et ••), comme à l'école.
- **L'espace parent** permet de **saisir la liste de la semaine** en 2 minutes (5 + 5 mots, plus la phrase de dictée), avec, en option, l'enregistrement de sa voix.
- Les items sont stockés avec : forme écrite, article ou forme (« un élève », « ils sont »), phrase d'exemple, catégorie de difficulté (lettre muette, accent, son complexe), numéro de liste et niveau.
- **Liste du jour** : la liste de la semaine en priorité, plus les mots de l'infirmerie, plus quelques mots des anciennes listes (révision espacée).
- **Bonus thématique** : une liste « Mots du refuge » (aile, bec, plume, serre, envergure, chouette, hibou, faucon, aigle, nid, œuf) pour le plaisir. Elle est facultative.

#### Le clavier géant personnalisé

Le clavier du système Android est **désactivé** (on ne focalise pas un `<input>` natif). On affiche un clavier dessiné en HTML.

- **Disposition AZERTY** (celle qu'il verra plus tard), en **minuscules**, police Andika.
- **Rangée spéciale toujours visible** en haut : `é è ê à ç ù â î ô û ë ï œ`, avec en option un réglage parent pour n'afficher que les lettres déjà étudiées (au début : `é è ê à ç`).
- Touches : **apostrophe ’**, **trait d'union -**, **espace** très large, **⌫ effacer** (grosse touche à droite), **⇧ majuscule** (pour la majuscule de début de phrase), **point .** et **point d'exclamation !** en mode phrase.
- **Taille** : en paysage sur un téléphone de 6", 11 touches par rangée font environ 60 à 64 dp chacune. C'est en dessous des 2 cm idéaux mais au-dessus des 48 dp minimum d'Android. On compense avec :
  - un **aperçu agrandi** de la lettre au-dessus du doigt pendant l'appui ;
  - une validation **au relâchement** (on peut glisser vers la bonne touche avant de lever le doigt) ;
  - un **son de touche** et une vibration légère ;
  - pas de répétition automatique sur appui long.
- **Appui long sur une voyelle** : affiche ses variantes accentuées (comme sur un vrai clavier), en plus de la rangée spéciale.
- **Mode « clavier réduit »** (débutant ou mots longs) : seules les lettres du mot plus 4 à 6 lettres pièges sont affichées, en grosses touches de 2 cm.
- **Thèmes** du clavier achetables en plumes (bois, ciel, neige), purement visuels.

#### Mini-jeu 1 — « Le Mot envolé » (dictée de mots)

- **Écran (paysage)** : à gauche, Lili l'Effraie et un **gros bouton 🔊** (réécouter, illimité) plus un bouton 🐢 (réécouter lentement). Au centre, des **cases-lettres** vides : leur nombre est affiché en mode aidé et masqué en mode expert. En bas, le clavier.
- **Déroulé** :
  1. Lili dit : « **beaucoup**… Il y a **beaucoup** d'oiseaux dans le ciel… **beaucoup**. » (mot, phrase d'exemple, mot).
  2. L'enfant tape. Les lettres apparaissent dans les cases.
  3. Il appuie sur ✔.
- **Correction lettre par lettre** (alignement par distance d'édition de Levenshtein entre la saisie et la bonne forme) :
  - ✅ lettres justes et bien placées : **fond vert** ;
  - 🔶 lettre fausse (substitution) : **fond ambre**, la bonne lettre apparaît au-dessus en petit ;
  - ➕ lettre manquante : une **case ambre vide avec un ▼** indique où elle manquait, avec la lettre dedans ;
  - ➖ lettre en trop : lettre **barrée** en gris clair ;
  - accent erroné (e/é) : la case est entourée d'un trait pointillé violet et Lili dit « Attention à l'accent ! ».
  - **Message adapté** : « Presque ! Il manquait juste une lettre muette à la fin. » On nomme le type d'erreur avec des mots d'enfant.
- **Après une erreur** : la méthode « **Regarde – Cache – Écris – Vérifie** » :
  1. le mot correct s'affiche en grand, avec les lettres difficiles en couleur (le « p » muet, les « eau ») ;
  2. après 3 secondes ou un toucher, le mot se cache et l'enfant le réécrit ;
  3. vérification. Le mot part ensuite à l'infirmerie (boîte 0, rappel dans la séance).
- **Récompense** : chaque mot juste au premier essai fait **voler l'oiseau d'une plume** vers le mot suivant. Une série de 5 lui fait faire un looping.

#### Mini-jeu 2 — « La Phrase du jour » (dictée de phrase)

- Ce sont les phrases de dictée de la classe (« Lila présente un exposé sur le tri devant toute la classe. ») et des phrases générées à partir des mots de la liste.
- **Déroulé** : la phrase est lue entière une fois, puis **groupe de mots par groupe de mots** (comme en classe), puis relue entière à la fin. Le bouton 🔊 répète le groupe en cours, et un second bouton relit toute la phrase.
- **Saisie** mot par mot dans une ligne, avec majuscule et ponctuation (le point final est rappelé par une icône).
- **Correction** : mot par mot (vert ou ambre), puis lettre par lettre dans le mot ambre quand l'enfant le touche. **Le score compte les mots justes** (« 9 mots justes sur 11 ») et non les fautes.
- **Accords** : si l'erreur porte sur un accord (« les élève »), le jeu dessine un **fil** entre « les » et « élèves » pour montrer le lien du pluriel.

#### Mini-jeu 3 — « La Lettre manquante »

- `beau_coup` → il manque une lettre, et l'enfant choisit parmi 3 ou 4 grosses tuiles (`c`, `k`, `q`, `cc`).
- On cible les **difficultés connues** : lettres muettes finales (peti_ → t), doubles consonnes, sons complexes (eau, au, o).
- Format court, rapide, idéal pour la Ronde de soins.

#### Mini-jeu 4 — « Le Chapeau des accents » (choix de l'accent)

- Un mot sans accent est affiché (« apres », « foret »), et une voyelle **clignote**. Au-dessus, 4 chapeaux à choisir : **´ (aigu)**, **` (grave)**, **^ (circonflexe)**, **sans accent**.
- L'enfant fait glisser le bon chapeau sur la lettre, et le mot est relu à voix haute.
- Le jeu est lié à la **liste 10 « Les accents »** (après, vélo, très, forêt, arrêt, même, voilà, pédaler, à côté de, château).
- Variante d'**écoute** : on entend « é » ou « è », et l'enfant touche le bon symbole. C'est un travail de discrimination auditive.

#### Mini-jeu 5 — « Les Mots mêlés du hibou »

- Une grille de **6 × 6 à 8 × 8** lettres (grosses, police Andika), où les mots de la liste sont cachés **uniquement horizontalement et verticalement** au début (pas de diagonale ni d'envers pour un enfant de 7 ans).
- **Le mot à trouver est dit à voix haute** (et non affiché) dans le mode « dictée », pour travailler la mémoire orthographique. En mode facile, le mot est affiché.
- L'enfant **fait glisser son doigt** sur les lettres. Un mot trouvé devient une plume colorée.

#### Mini-jeu 6 — « Remets la phrase en ordre »

- Les mots de la phrase sont sur des **étiquettes-plumes** mélangées, que l'enfant fait glisser sur un fil (la « branche ») dans le bon ordre.
- **Indices** : l'étiquette avec la majuscule a un petit soleil ☀ (début) et le point final est fixé à droite.
- Validation : la phrase est lue à voix haute. Si l'ordre est faux, les étiquettes mal placées remontent doucement.

#### Mini-jeu 7 — « La Volée au pluriel » (mise au pluriel et accords)

- Un oiseau est seul sur une branche avec la phrase « **Le faucon regarde la falaise.** » Quand l'enfant touche « ×2 », un deuxième faucon arrive : il faut écrire « **Les faucons regardent la falaise.** »
- **Interface** : la phrase est affichée avec les mots **modifiables** en surbrillance. L'enfant touche un mot pour le modifier (clavier) ou choisit parmi des propositions (`regarde` / `regardes` / `regardent`).
- Variante **« Relie les formes »** : on relie l'infinitif et la forme conjuguée (*être → ils sont*, *aller → ils vont*, *avoir → ils ont*) par des fils qu'on trace au doigt. Cela correspond à ce que l'enfant sait déjà faire (cf. contexte).

#### Mini-jeu 8 (bonus) — « Pip fait une dictée »

Pip a écrit une phrase avec 1 à 3 fautes, et l'enfant doit **toucher les mots fautifs** puis les corriger. Cela renverse les rôles, travaille la relecture et dédramatise l'erreur.

#### Niveaux de la dictée

Pour chaque liste, il y a une **progression interne** (5 niveaux, chacun donnant des étoiles) :

1. **Découverte** : écouter et voir les mots, avec les lettres difficiles colorées (pas d'évaluation).
2. **Lettre manquante** et **accents**.
3. **Mot envolé** avec clavier réduit.
4. **Mot envolé** avec clavier complet.
5. **Phrase du jour** (le boss de la liste).

Une liste est « maîtrisée » (badge *Plume d'or*) quand tous ses mots ont été écrits justes, **sans aide**, deux jours différents.

---

## 7. MVP et évolutions

### 7.1 Choix techniques (résumé, pour l'équipe technique)

- **PWA** : HTML, CSS et JavaScript (ou TypeScript avec un framework léger comme Preact ou Svelte), **service worker** qui met tout en cache (polices, SVG, sons), et manifeste pour l'installation sur l'écran d'accueil Android (via Chrome : « Ajouter à l'écran d'accueil »).
- **Stockage local** : IndexedDB (profil, progression, infirmerie, enregistrements audio du parent). **Export et import JSON** de la sauvegarde dans l'espace parent, pour ne rien perdre en changeant de téléphone.
- **Synthèse vocale** : Web Speech API, voix `fr-FR` locale, avec repli sur les enregistrements du parent.
- **Architecture modulaire « matière »** : chaque matière est un module qui fournit `chapitres`, `générateurs d'items`, `mini-jeux` et `fonction de correction`. Le moteur commun gère les étoiles, l'XP, les plumes, l'infirmerie (Leitner) et les badges. Ajouter une matière = ajouter un module.

### 7.2 MVP (version 1, ~ 4 à 6 semaines de travail pour un développeur seul le soir)

**Objectif :** valider que l'enfant **revient avec plaisir** et que la boucle « erreur → infirmerie → relâcher » fonctionne.

| Domaine | Contenu MVP |
|---|---|
| Profil | 1 seul profil, nom du refuge, choix de l'oiseau compagnon (4 espèces) |
| Calcul | **3 mini-jeux** : Piqué du pèlerin (mental), Atelier des colonnes (posé, addition et soustraction avec retenue), Nid mystère. **Chapitres 0 à 6** (son niveau, plus l'échauffement) |
| Dictée | **3 mini-jeux** : Mot envolé (avec correction lettre par lettre), Lettre manquante, Chapeau des accents. **Les 12 listes Graphémo** déjà apprises, plus la saisie d'une nouvelle liste par le parent |
| Clavier | Clavier AZERTY géant + rangée d'accents `é è ê à ç` |
| Infirmerie | Leitner 4 boîtes + rappel dans la séance + **relâcher animé** |
| Progression | Étoiles, plumes, XP et rangs (jusqu'au niveau 10) |
| Atlas | **20 cartes** (12 rapaces européens communs à rares, 4 légendaires, 4 félins), avec silhouettes SVG et faits lus à voix haute |
| Volière | 6 emplacements, 10 décors |
| Nid de la semaine | Oui (version simple : 5 jours sur 7 → œuf) |
| Espace parent | Protégé (appui long de 3 s + question pour adulte). Saisie des listes, enregistrement de la voix, réglages audio et animations, choix de la méthode de soustraction, **tableau simple des progrès** (compétences, mots ratés), export de la sauvegarde |
| Hors ligne | 100 %, test en mode avion |

**Hors MVP** : course du ciel, boss Tempête, mots mêlés, phrase en ordre, pluriel, défis quotidiens, badges, cartes dorées, poussin.

**Critères de réussite à observer pendant 2 semaines :**
- l'enfant demande à jouer, ou accepte volontiers, 4 jours sur 7 ou plus ;
- l'infirmerie se vide (les oiseaux sont relâchés) : la répétition fonctionne ;
- la note de dictée de la semaine en classe progresse sur les mots travaillés ;
- **aucun pleur ni frustration** liés au jeu (sinon, revoir la difficulté ou les retours).

### 7.3 Version 1.1 (+ 2 à 3 semaines)

- Mini-jeux : **Course du ciel**, **Phrase du jour**, **Remets en ordre**, **Mots mêlés**.
- **Boss Tempête** en fin de chapitre.
- **Défis quotidiens** (3 tâches) et **mode Revanche**.
- **Badges** (une quinzaine) et **cartes dorées** (quiz d'Atlas).
- Atlas porté à **40 cartes**.

### 7.4 Version 2 : élargissement

- **Calcul** : chapitres 7 à 12 (tables, multiplication posée, nombres jusqu'à 10 000, problèmes lus, partage).
- **Dictée** : Volée au pluriel, Relie les formes, Pip fait une dictée, dictées longues de fin de période.
- **Poussin** issu des nids de la semaine.
- **Atlas complet** (68 cartes), comparateur d'envergures.
- **Plusieurs profils** (frère ou sœur, ou un copain sur le même téléphone), chacun avec son refuge.
- **Mode parent enrichi** : courbe de maîtrise par compétence, « mots les plus difficiles », réglage du temps de jeu conseillé, export PDF ou impression des mots à revoir.

### 7.5 Version 3 : nouvelles matières (les « Expéditions »)

Chaque nouvelle matière est un **nouveau pavillon** ou une **expédition dans un biome**, avec sa propre faune à collectionner :

| Matière | Idée de mise en scène | Faune associée |
|---|---|---|
| **Lecture et compréhension** | Lili lit des « carnets de terrain » courts, suivis de questions | Chouettes du monde |
| **Conjugaison et grammaire** | « Le Nid des verbes » : trier les mots par nature (nom, verbe, adjectif) dans des nids | Passereaux |
| **Géographie** | Expéditions dans les biomes : placer l'animal sur la carte du monde, continents, océans | Rapaces et félins exotiques |
| **Sciences (Questionner le monde)** | Chaînes alimentaires, cycle de vie (œuf → poussin → adulte), migrations, pelotes de réjection | Tous |
| **Anglais** | « Le refuge international » : les noms d'animaux et les couleurs en anglais | Animaux d'Amérique du Nord |
| **Heure et mesures** | « L'horaire des repas du refuge » : lire l'heure, mesurer les envergures en cm et en m | — |
| **Logique et repérage** | Labyrinthe de vol, programmation simple (« avance, tourne ») de l'oiseau | — |

### 7.6 Évolutions possibles à plus long terme

- Mode **« dictée de l'enseignant »** : import d'une liste par QR code (toujours hors ligne : le QR contient le texte).
- Mode **coopératif parent-enfant** : le parent dicte en direct, et l'enfant écrit et corrige dans l'app.
- **Sorties réelles** : badge « J'ai vu un vrai rapace ! » que le parent valide après une balade, avec un carnet d'observation (date, lieu, espèce). C'est un lien formidable avec sa passion et la nature.
- **Sons réels** d'oiseaux (cris enregistrés), si l'on trouve des sources de licence compatible (voir § 8.5).

---

## 8. Direction artistique sans illustrateur

### 8.1 Parti pris : « papier découpé géométrique »

Le style s'inspire des illustrations en papier découpé et du design plat (flat design) : des **formes géométriques simples** (cercles, triangles, rectangles arrondis), des **aplats de couleur** sans dégradé, avec une légère ombre portée pour donner du relief. C'est :
- facile à produire en SVG à la main ou avec un outil gratuit (Inkscape, Figma gratuit, Excalidraw) ;
- léger (quelques Ko par image), parfait pour le hors-ligne ;
- facile à animer en CSS (rotation d'une aile, battement de paupière) ;
- cohérent même si les éléments sont faits par des personnes différentes.

### 8.2 Palette de couleurs

| Rôle | Couleur | Hex | Usage |
|---|---|---|---|
| Fond principal | Crème | `#FFF8EC` | Fond des écrans |
| Fond secondaire | Ciel pâle | `#E3F2FD` | Zones de jeu, ciel |
| Texte | Brun nuit | `#2B2118` | Texte, chiffres (contraste > 14:1 sur crème) |
| Calcul (Pavillon des Nombres) | Bleu ciel profond | `#2F6FB2` | Boutons, en-têtes |
| Dictée (Pavillon des Mots) | Vert forêt | `#3C7D4A` | Boutons, en-têtes |
| Réussite | Vert sauge | `#7BC47F` | Retour juste (+ ✔) |
| À revoir | Ambre doux | `#F2A541` | Retour « erreur » (+ ↻), jamais de rouge vif |
| Récompense | Or plume | `#E8B931` | Étoiles, plumes, badges |
| Plumage chaud | Roux milan | `#B5562B` | Oiseaux, décors |
| Plumage froid | Gris ardoise | `#6B7A8F` | Oiseaux, rochers |
| Nuit | Bleu nuit | `#1E2A4A` | Mode nuit, chouettes, fond de l'effraie |
| Accent | Violet bruyère | `#7E57C2` | Accents (dictée), éléments spéciaux |

Il faut vérifier les contrastes avec un outil WCAG (par exemple WebAIM Contrast Checker) au moment de l'intégration. Sur fond coloré, le texte reste brun nuit ou blanc selon le contraste.

### 8.3 Mascotte et oiseaux en SVG géométrique

- **Pip la chevêche** : un ovale brun (corps), un cercle (tête) sans cou, **deux grands yeux jaunes** (cercle jaune + pupille noire + reflet blanc), des sourcils blancs en arc, un petit bec triangulaire gris-vert et des taches blanches (petits cercles). On peut l'animer : clignement (scale Y de la paupière), tête penchée (rotation), petit saut.
- **Gabarit d'oiseau réutilisable** : un **SVG paramétrable** où chaque espèce est un jeu de couleurs plus quelques formes spécifiques :
  - silhouettes de base : *rapace diurne posé*, *rapace en vol* (vu de dessous, utile pour l'Atlas car c'est ainsi qu'on les identifie dans le ciel), *nocturne posé*, *vautour*, *échassier* (serpentaire) ;
  - variables : couleur du dos, du ventre, de la tête, motif (rayé, tacheté, uni), forme de queue (fourchue = milan, courte = bateleur, longue = autour), aigrettes (oui/non), couleur des yeux (jaune, orange, noir), couleur des pattes et du bec ;
  - un fichier JSON par espèce suffit, et un script génère le SVG.
  - On obtient ainsi **48 rapaces reconnaissables** à partir de 5 gabarits. C'est le point clé pour éviter un illustrateur.
- **Félins** : même principe (gabarit « félin assis » + motif : taches, rosettes, rayures, uni ; pinceaux aux oreilles ; longueur de la queue).
- **Silhouette noire** pour les animaux non encore débloqués : c'est le même SVG avec `fill: #2B2118`.

### 8.4 Emoji : utiles, mais embarqués

- Les emoji natifs varient selon le téléphone (Samsung ≠ Google), il faut donc **embarquer un jeu d'emoji en SVG** pour garantir le même rendu hors ligne :
  - **Noto Emoji (Google)** : licence Apache 2.0, très proche du rendu Android que l'enfant connaît ;
  - **Twemoji** : graphismes sous CC BY 4.0 (attribution à faire) ;
  - **OpenMoji** : CC BY-SA 4.0 (partage à l'identique obligatoire si on modifie les dessins). Le style « au trait » est sympa mais la licence est plus contraignante.
- Usage : **icônes d'interface** (🏠 🔊 ⭐ 🪶 🥚 🪺 🌄), **décors** (🌲 🪨 🌾 ☁️) et éléments de récompense. **Pas pour les espèces**, car il n'existe que 🦅 🦉 🐦 et 🦜 : un emoji ne distingue pas un milan d'une buse, ce qui frustrerait un enfant expert.
- Il faut ajouter un écran « Crédits » dans l'espace parent qui liste les attributions (Twemoji, polices, sons).

### 8.5 Sons

- **Effets d'interface** : packs **Kenney « Interface Sounds » et « UI Audio »** sous licence **CC0** (domaine public, sans attribution obligatoire) : clics, validations, « pop ».
- **Sons générés** : on peut aussi générer des « tink » et des jingles directement avec la **Web Audio API** (oscillateurs), soit zéro fichier et zéro licence. Des outils comme jsfxr ou ChipTone permettent de créer des sons de récompense et de les exporter.
- **Musique** : une ou deux boucles calmes (guitare, kalimba) issues de catalogues CC0. On peut aussi s'en passer au début.
- **Cris d'oiseaux réels** : la base **xeno-canto** propose des enregistrements sous diverses licences Creative Commons, **souvent « BY-NC-SA »**, compatibles avec une app gratuite et non commerciale, à condition de citer l'auteur. Il faut **vérifier la licence de chaque fichier** avant de l'intégrer.
- **Voix** : la synthèse vocale du système, ou la voix enregistrée du parent (l'enfant adore entendre son parent).

### 8.6 Polices

- **Andika** (SIL OFL 1.1) pour tout le texte de jeu.
- **Luciole** (CC BY 4.0) en alternative, ou pour les chiffres si l'on préfère son dessin.
- Fichiers `woff2` embarqués et mis en cache par le service worker.

### 8.7 Animation et effets à moindre coût

- **CSS** : `transform` et `opacity` uniquement (fluide sur un téléphone modeste), plus `@keyframes` pour le battement d'ailes (rotation de ± 20° des ailes autour de l'épaule).
- **Particules de plumes** : 10 à 20 petits SVG de plume animés en JavaScript (trajectoire en arc vers le compteur).
- **Confettis de récompense** : des plumes colorées plutôt que des confettis, pour rester dans le thème.
- **Parallaxe** légère dans la course du ciel : 3 plans (montagnes, collines, herbes).
- On peut tester **Lottie** plus tard, mais le CSS et le SVG suffisent largement pour le MVP.

### 8.8 Écrans clés (ambiance)

- **Refuge (accueil)** : un fond ciel dégradé en 3 bandes plates (jour, crépuscule ou nuit selon l'heure réelle : un petit plaisir), une colline verte, un bâtiment en bois (rectangle et triangle) avec trois portes colorées (Infirmerie, Nombres, Mots), la volière grillagée (motif SVG en losanges) à droite, et Pip sur un piquet au premier plan.
- **Infirmerie** : des petits lits (rectangles arrondis) avec des coussins, des oiseaux bandés (bandage = rectangle blanc avec une croix), une lumière douce et des étiquettes d'item sur chaque lit.
- **Relâcher** : un écran plein, avec un grand paysage (falaise, forêt ou lac selon l'espèce). L'oiseau s'envole en spirale avec une traînée de plumes, puis on voit la carte de l'Atlas et le fait lu à voix haute.

---

## 9. Sources

### UX et design pour enfants
- Nielsen Norman Group, *Physical Development and UX for Children* (cibles tactiles de 2 cm, gestes) : https://www.nngroup.com/articles/children-ux-physical-development/
- Google for Developers, *Building for kids — Designing engaging apps* (icônes plutôt que texte, retours après une erreur) : https://developers.google.com/building-for-kids/designing-engaging-apps
- Google for Developers, *Building for kids — Developing thoughtful content* : https://developers.google.com/building-for-kids/developing-thoughtful-content
- Google, *Assistant games — Lessons learned* (les enfants n'aiment pas les longs messages de synthèse vocale) : https://developers.google.com/assistant/games/guide/lessons-learned
- Smashing Magazine, *A Practical Guide To Designing For Children* (2024) : https://www.smashingmagazine.com/2024/02/practical-guide-design-children/
- UX Collective, *Children-first design* : https://uxdesign.cc/children-first-802bd12fe28c
- UserTesting, *UX for kids' products* : https://www.usertesting.com/blog/ux-for-kids

### Typographie
- Andika (SIL) — Wikipédia : https://en.wikipedia.org/wiki/Andika_(typeface)
- Andika — paquet CTAN (licence OFL 1.1) : https://www.ctan.org/pkg/andika
- Luciole — présentation (outilstice) : https://outilstice.com/police-luciole-ameliore-lecture-pour-malvoyants/
- Luciole — Korben : https://korben.info/luciole-police-caracteres-accessible-malvoyants.html

### Synthèse vocale hors ligne
- MDN, *Using the Web Speech API* : https://developer.mozilla.org/fr/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API
- Readium, *SpeechSynthesis in browsers and OSes* (voix hors ligne Android, limites WebView et Edge) : https://readium.org/speech/docs/WebSpeech.html
- *Web Speech recommended voices* : https://github.com/HadrienGardeur/web-speech-recommended-voices

### Jeux éducatifs de référence
- Kalulu, programme Excello (Collège de France) : https://www.college-de-france.fr/fr/actualites/programme-excello-recherche-et-education
- *La pédagogie Kalulu* (Potier Watkins et Dehaene) : https://onlit.org/wp-content/uploads/2024/12/La-pedagogie-Kalulu.pdf
- Khan Academy Kids (gratuit, sans pub, personnages Kodi, Ollo, Reya, Peck, Sandy) : https://learn.khanacademy.org/khan-academy-kids/
- Khan Academy, *The Best Early Learning Apps for Kids* : https://blog.khanacademy.org/?p=21481
- Duolingo ABC — App Store (sans pub ni achat intégré) : https://apps.apple.com/us/app/learn-to-read-duolingo-abc/id1440502568
- Screenwise, *Duolingo and gamification in learning apps* (pression des séries chez les jeunes enfants) : https://screenwiseapp.com/guides/duolingo-and-gamification-in-learning-apps
- DragonBox — Wikipédia : https://wikipedia.com/wiki/DragonBox
- *A design-based approach to playful algebra learning with DragonBox* (Montclair) : https://researchwith.montclair.edu/en/publications/a-design-based-approach-to-playful-algebra-learning-with-dragonbo/
- Hechinger Report, *Video games that work better than school* : https://hechingerreport.org/video-games-that-work-better-than-school/
- Lalilo, *Adaptive Learning in Lalilo* : https://intercom.help/lalilo/en/articles/6475389-adaptive-learning-in-lalilo
- Common Sense Education, avis sur Lalilo : https://commonsense.org/education/reviews/lalilo

### Éthique, dark patterns
- Radesky et al., *Prevalence and Characteristics of Manipulative Design in Mobile Applications Used by Children*, JAMA Netw Open 2022 : https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/
- Michigan Medicine, *Design tricks commonly used to monetize young children's app use* : https://www.michiganmedicine.org/health-lab/design-tricks-commonly-used-monetize-young-childrens-app-use
- Deceptive.design, résumé de l'étude : https://deceptive.design/articles/prevalence-and-characteristics-of-manipulative-design-in-mobile-applications-used-by-children
- *Playful but Persuasive: Deceptive Designs … in Popular Mobile Apps for Children* (arXiv, 2025) : https://arxiv.org/html/2512.17819
- Fairplay, *7 reasons to say no to Prodigy* : https://fairplayforkids.org/pf/prodigy/
- Axios, *Kids' online math game criticized by watchdogs* (plainte FTC 2021) : https://www.axios.com/2021/02/19/prodigy-math-game-ftc-complaint
- EdWeek, *Prodigy Is Target of Complaint to FTC* : https://www.edweek.org/technology/popular-interactive-math-game-prodigy-is-target-of-complaint-to-federal-trade-commission/2021/02
- ICO (Royaume-Uni), *Age appropriate design code — Nudge techniques* : https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/

### Apprentissage, répétition espacée
- Leitner system — Wikipédia : https://en.wikipedia.org/wiki/Leitner_system
- Carpenter & Pan, *The science of effective learning with spacing and retrieval practice*, Nature Reviews Psychology (2022) : https://www.nature.com/articles/s44159-022-00089-1
- Effets de la récupération chez l'enfant (Frontiers, 2016) : https://pmc.ncbi.nlm.nih.gov/articles/PMC4786565
- Récupération et espacement en école primaire (Frontiers, 2025) : https://pmc.ncbi.nlm.nih.gov/articles/PMC12372469/

### Faits naturalistes
- Guinness World Records, *Fastest bird (diving)* (faucon pèlerin) : https://guinnessworldrecords.com/world-records/70929-fastest-bird-diving
- Wikipédia, *List of birds by flight speed* (389 km/h non confirmé) : https://en.wikipedia.org/wiki/List_of_birds_by_flight_speed
- Guinness World Records, *Longest eagle talons* (harpie) : https://www.guinnessworldrecords.com/world-records/444930-longest-eagle-talons
- Wikipédia, *Harpy eagle* : https://en.wikipedia.com/wiki/Harpia
- Wikipédia, *Andean condor* : https://en.wikipedia.com/wiki/Vultur
- Guinness World Records, *Largest bird's nest* (pygargue à tête blanche) : https://www.guinnessworldrecords.com/world-records/largest-birds-nest
- FWC Floride, *Bald eagle* : https://myfwc.com/wildlifehabitats/profiles/birds/raptors-and-vultures/bald-eagle/
- Discover Wildlife, *Biggest bird nest in the world* : https://www.discoverwildlife.com/animal-facts/birds/biggest-bird-nest-in-the-world
- Royal Veterinary College, *Secretary birds can kick a snake to death in the blink of an eye* : https://rvc.ac.uk/research/research-centres-and-facilities/structure-and-motion/news/secretary-birds-can-kick-a-snake-to-death-in-the-blink-of-an-eye
- ScienceDaily (serpentaire, 2016) : https://sciencedaily.com/releases/2016/01/160125125827.htm
- Parc national de la Vanoise, fiche Gypaète barbu : https://www.vanoise-parcnational.fr/sites/vanoise-parcnational.fr/files/documents/downloads/gypaetevf.pdf
- Vulture Conservation Foundation, lignes directrices d'alimentation (part des os) : https://4vultures.org/wp-content/uploads/2021/06/VCF_EEP_Lignes-directrices-nourrir_V01.pdf
- INPN / MNHN, Cahiers d'habitat — Gypaète barbu : https://inpn.mnhn.fr/docs-web/docs/download/441085
- Wikipédia, *Eleonora's falcon* : https://en.wikipedia.org/wiki/Eleonora%27s_falcon
- Étude du régime des poussins du faucon d'Éléonore (2022) : https://pmc.ncbi.nlm.nih.gov/articles/PMC9254077
- National Geographic, *Vultures use tools* (percnoptère) : https://www.nationalgeographic.com/science/article/vultures-use-tools-ravens-use-vultures-ravens-are-tools
- Stanford Birds, *How Owls Hunt in the Dark* (effraie) : https://web.stanford.edu/group/stanfordbirds/text/essays/How_Owls_Hunt.html
- American Scientist, *How the Owl Tracks Its Prey* (Konishi) : https://www.americanscientist.org/node/2084
- DREAL Grand Est, fiche Bondrée apivore : https://www.grand-est.developpement-durable.gouv.fr/IMG/pdf/bondree_apivore_fiche_espece_cle57e172.pdf
- Vikidia, Bondrée apivore : https://fr.vikidia.org/wiki/Bondr%C3%A9e_apivore
- LPO Champagne-Ardenne, fiche Grand-duc : https://champagne-ardenne.lpo.fr/images/mediatheque/fichiers/Etudes/Les_observbatoires/oiseaux/fiches/Fiche_Grandduc.pdf
- LPO PACA, Grand-duc (Mont Ventoux) : https://paca.lpo.fr/images/mediatheque/fichiers/section_etudes/connaissance/observatoire_biodiversite_mont_ventoux/grand_duc.pdf
- LPO Occitanie, dépliant rapaces nocturnes : https://occitanie.lpo.fr/wp-content/uploads/2025/02/DEPLIANT-RAPACES-NOCTURNES_Web.pdf
- LPO Occitanie, cahier technique Circaète Jean-le-Blanc : https://occitanie.lpo.fr/wp-content/uploads/2024/08/cahier-technique-circaete-jean-le-blanc-lpo.pdf
- Wikipédia, *Steller's sea eagle* : https://wikipedia.com/wiki/Steller_sea_eagle
- Guinness World Records, *Largest eagle* : https://www.guinnessworldrecords.com/world-records/largest-eagle
- Vikidia, Aigle des singes : https://fr.vikidia.org/wiki/Aigle_des_singes
- BirdLife, fiche *Philippine eagle* : https://datazone.birdlife.org/species/factsheet/philippine-eagle-pithecophaga-jefferyi/text
- Vikidia, Fauconnet moineau : https://fr.vikidia.org/wiki/Fauconnet_moineau
- Wilson et al., *Locomotion dynamics of hunting in wild cheetahs*, Nature 2013 (93 km/h) : https://ui.adsabs.harvard.edu/abs/2013Natur.498..185W
- National Geographic, vitesse du guépard : https://www.nationalgeographic.com/animals/article/130612-cheetah-speed-hunting-big-cats-animal-science

### Ressources libres (DA, sons)
- OpenMoji, FAQ (licence CC BY-SA 4.0) : https://openmoji.org/faq
- Emojipedia, licences des jeux d'emoji : https://shop.emojipedia.org/pages/licenses
- Twemoji (licence des graphismes CC BY 4.0) : https://raw.githubusercontent.com/13rac1/twemoji-color-font/main/LICENSE.md
- Kenney, *Interface Sounds* (CC0) : https://kenney.nl/assets/interface-sounds
- Kenney, *UI Audio* (CC0) : https://kenney.nl/assets/ui-audio

> **Note de fiabilité :** quelques faits du bestiaire viennent de connaissances naturalistes générales et n'ont pas été revérifiés en ligne pendant cette recherche. Il faut les confirmer avant publication, via les fiches LPO, INPN ou oiseaux.net. Il s'agit notamment de la vue de l'aigle royal (« lapin à plus d'un kilomètre »), de la boue rouge du gypaète, du record de noms du puma, du martinet en vol 10 mois (Hedenström et al., 2016), de la chevêche des terriers qui imite le serpent à sonnette, du condor qui plane plus de 5 heures (Williams et al., PNAS 2020) et du martin-pêcheur et du Shinkansen.
