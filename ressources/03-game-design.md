# 03 — Game design pour enfants : bonnes pratiques et recettes

Ce document s'adresse à toute personne ou tout agent qui conçoit un jeu éducatif pour un enfant de 6 à 9 ans. Il ne décrit **aucun jeu en particulier**. Il rassemble les règles et les recettes qui rendent un jeu **ludique et attirant**, sans sacrifier l'apprentissage.

Il s'appuie sur trois sources :
- la recherche en game design et en psychologie de l'apprentissage (sources en fin de document) ;
- l'analyse d'un jeu de calcul réussi, [Mathisse](https://github.com/cosmith/mathisse) ;
- l'échec de notre première version du « Voyage des Rapaces », jugée trop scolaire.

**Mode d'emploi pour un agent :**
1. Lire les 12 règles d'or (§1). Elles priment sur tout le reste.
2. Concevoir avec les sections 2 à 15.
3. Avant de livrer, passer la **grille de revue** (§17), et refuser de livrer si une case essentielle n'est pas cochée.
4. Pour la pédagogie (répétition espacée, gestion des erreurs, programme), consulter aussi `01-programme-ce1.md` et `02-pedagogie-cognitive.md`.

---

## 1. Les 12 règles d'or

1. **Le geste de jeu EST l'exercice.** On ne fait pas une épreuve scolaire puis on « récompense » par du jeu. La compétence à apprendre doit être l'action même qui fait avancer le jeu : taper le résultat fait éclater la bulle. C'est l'« intégration intrinsèque ».
2. **Un geste simple, une réponse immédiate.** Une action = un toucher, ou deux ou trois au plus. Pas de bouton « Valider » quand on peut vérifier tout seul.
3. **Chaque réussite est une petite fête** : image, son, mouvement et récompense, en même temps, en moins d'une demi-seconde.
4. **L'erreur coûte presque rien et ne fait pas la leçon.** Un signal doux, puis l'élément raté revient plus tard. Pas d'écran de correction long, pas de texte d'explication pendant l'action.
5. **Montrer avant de tester.** Un élément nouveau est d'abord présenté avec sa réponse. L'enfant réussit du premier coup, puis le retrouve caché.
6. **Zéro lecture obligatoire pour jouer.** On comprend en voyant : icônes, démonstration, animation. Le texte est un bonus.
7. **Des parties courtes, et peu nombreuses.** On s'arrête quand l'enfant en veut encore, et il a envie de revenir demain.
8. **La difficulté s'ajuste toute seule**, pour un taux de réussite d'environ 75 à 85 %, sans que l'enfant voie de « niveau d'échec ».
9. **Des récompenses concrètes, qui se voient et se gardent** : un personnage à habiller, quelque chose à construire, une collection. Les points abstraits ne suffisent pas.
10. **Un monde vivant et soigné, pas « bébé ».** À 7 ans, l'enfant veut se sentir grand. La qualité visuelle et sonore compte autant que les règles.
11. **Aucun piège pour retenir l'enfant** : pas de culpabilisation, pas de hasard payant, pas de série qu'on « perd ». On laisse partir sereinement.
12. **On mesure et on ajuste avec de vraies parties.** Les réglages du jeu viennent de l'observation de l'enfant, pas des intuitions de départ.

---

## 2. Connaître le joueur (6-9 ans)

| Trait | Ce que ça implique |
|---|---|
| Lecteur débutant : il déchiffre, lentement | Rien d'important ne doit dépendre de la lecture. Phrases de 3 à 6 mots si besoin, icônes partout |
| Motricité fine en progrès | Grandes cibles, gestes simples. Le glisser long et précis est difficile (§10) |
| Attention : quelques minutes d'effort soutenu | Parties de 1 à 3 minutes, effort en petites vagues |
| Il veut se sentir **compétent et grand** | Pas de mascotte pour tout-petits ni de ton gnangnan. On parle de « défi », de « record », d'« expert » |
| Il aime **collectionner, classer, compléter** | Albums, séries à compléter, objets rares |
| Sensible à la **justice** et aux règles claires | Les règles ne changent pas en douce. Un échec doit sembler mérité, jamais injuste |
| Il commence à planifier et à suivre plusieurs buts | Un but immédiat (cette bulle), un but de partie (combo, record) et un but de long terme (construire, compléter) |
| Passions fortes, avec un savoir d'expert (dinosaures, rapaces, voitures…) | Respecter l'exactitude : les vrais noms, les vraies couleurs, les vraies silhouettes. L'enfant repère les erreurs |
| Il veut choisir | Offrir 2 ou 3 choix qui comptent (monde, personnage, ordre des activités), pas 20 |

Ne pas viser « 4-10 ans » : ce qui plaît à 4 ans ennuie à 8 ans. Concevoir pour **un âge précis**, et laisser la difficulté s'adapter au niveau.

---

## 3. La structure du jeu : trois boucles imbriquées

| Boucle | Durée | Contenu | Question à se poser |
|---|---|---|---|
| **Action** | 1 à 10 secondes | Un défi, un geste, une réponse, une récompense | Le geste est-il agréable à répéter 50 fois, même sans les points ? |
| **Partie** | 1 à 3 minutes | Une suite d'actions, un rythme qui monte, un bilan | Y a-t-il un début, une montée et une fin satisfaisante ? |
| **Méta** | Jours, semaines | Collection, construction, carte de progression, personnage | Qu'est-ce que l'enfant voit grandir de jour en jour ? |

**Recettes :**
- **Tester le geste « à nu ».** Il doit déjà être agréable sans score ni décor : il réagit tout de suite, rebondit, sonne bien. Sinon, aucun habillage ne le sauvera.
- **Un seul geste principal par jeu**, avec 1 ou 2 variations au plus. La variété vient des mondes, des contenus et du rythme, pas de nouvelles règles à chaque écran.
- **La boucle méta se nourrit de la boucle action.** Chaque bonne réponse rapporte un peu, chaque maîtrise rapporte beaucoup. L'enfant doit voir le lien.
- **Accueil → jouer en 2 touchers au plus.** La navigation est plate. Le reste (collection, construction, réglages) est à côté, jamais sur le chemin.

### L'intégration intrinsèque

Dans *Zombie Division* (Habgood et Ainsworth), le geste de combat est la division elle-même. Avec un temps de jeu fixe, les enfants y ont plus appris que dans une version où le jeu et les maths étaient séparés. En temps libre, ils y ont joué **7 fois plus longtemps**.

Pour un nouveau jeu, se demander : « Quelle action du jeu oblige à utiliser la compétence visée, sans quiz posé à côté ? ».

| Compétence | Mauvais (quiz en sucre) | Bon (le geste est la compétence) |
|---|---|---|
| Calcul | Répondre à une question pour débloquer une animation | Taper le résultat pour faire éclater la bulle |
| Orthographe d'un son | QCM « comment s'écrit… », puis une étoile | Un mot monte avec un trou, on touche la bonne graphie (o / au / eau) pour le compléter |
| Ordre des mots | Exercice de phrase, puis une récompense | Attraper les mots dans l'ordre pour faire avancer un train ou un vol d'oiseaux |

Attention aux **éléments qui distraient**. Les animations, sons et zones à toucher qui coupent l'activité sans rapport avec l'apprentissage nuisent à l'engagement (Hirsh-Pasek et coll.). Les effets doivent **célébrer l'action apprise**, pas l'interrompre.

---

## 4. Le « game feel » : recettes de réactivité et de plaisir

Le « juice », c'est donner plus de retour que l'action n'en exige strictement, pour que chaque geste semble important.

**Délais :**
- Réaction visuelle au toucher en **moins de 50 ms** ; réagir dès le doigt posé, pas au relâchement.
- Son de confirmation **sur chaque toucher utile**.
- Célébration d'une réussite : **150 à 500 ms**. Plus long, elle gêne l'enchaînement.

**Recettes pour une réussite :**
- **Éclatement :** l'objet grossit (+10 %) pendant 60 ms, puis éclate en 10 à 30 particules aux couleurs du monde.
- **Squash and stretch :** les objets et le personnage s'écrasent et s'étirent un peu. Rien ne bouge en ligne droite à vitesse constante. Utiliser des courbes avec rebond (*ease-out-back*).
- **Récompense qui voyage :** la pièce gagnée **vole** de l'endroit de la réussite jusqu'au compteur, et le compteur « tique » avec un petit son à l'arrivée. L'enfant voit d'où vient son gain.
- **Le personnage réagit :** saut, sourire, petite danse, avec des variantes.
- **Sons variés :** 3 variantes ou plus par son fréquent, avec une hauteur légèrement aléatoire (±10 %), pour ne jamais lasser. Une suite de réussites peut faire monter la note, comme une gamme.
- **Combo :** après 3 réussites d'affilée, un compteur bien visible (« ×3 ») qui grossit à chaque palier, avec un son plus brillant et un petit bonus.
- **Moments forts :** maîtrise d'un élément, record ou déblocage. Un arrêt sur image de 100 à 200 ms, une fanfare, des confettis, un message court en gros (« 7 × 8 maîtrisé ! »).
- **Vibration courte** (20 à 60 ms) **synchronisée** avec l'image et le son, désactivable.

**Recettes d'ambiance :**
- **Le décor vit tout le temps** : nuages, poissons, feuilles, clignements d'yeux. Ce mouvement doit rester lent et en arrière-plan, pour ne jamais concurrencer la zone de jeu.
- **Transitions** de 0,2 à 0,4 s (fondu et léger zoom). Jamais d'écran blanc ni de chargement visible.
- **Les boutons ont du volume** : un rebord épais qui s'enfonce à l'appui, puis un rebond au relâchement.

**Garde-fous :**
- Le « juice » ne doit pas cacher l'information. Le défi en cours et la réponse tapée restent toujours lisibles.
- Doser selon l'importance : petit effet pour une réussite ordinaire, grand effet pour un moment rare. Si tout explose, plus rien ne compte.
- Pas de flashs violents. Éviter les clignotements rapides de grande surface (confort, épilepsie).

---

## 5. L'erreur et l'échec

L'erreur fait partie du jeu. Elle informe sans punir, et l'élément raté devient une occasion de rejouer.

| Faire | Ne pas faire |
|---|---|
| Signal doux et bref : petit son grave, léger tremblement de la réponse, vibration courte | Buzzer agressif, écran rouge, « FAUX ! », personnage triste ou qui pleure |
| Laisser l'élément raté revenir **3 à 5 défis plus tard**, puis les jours suivants (répétition espacée) | Arrêter le jeu pour faire la leçon pendant l'action |
| Montrer la bonne réponse brièvement (1 à 2 s), de façon visuelle, sans phrase | Long texte d'explication pendant la partie |
| Garder les explications pour **après** la partie, ou pour un mode calme à part, et seulement si l'erreur se répète | Corriger dans le détail à chaque erreur : c'est cela qui rend le jeu scolaire |
| Perdre un combo, c'est la seule « sanction » | Perdre des points, des objets ou des vies durement gagnés |
| Bilan de fin : « À revoir, ils reviendront bientôt », avec au plus 6 à 8 éléments et leur bonne réponse | Liste de 15 erreurs en rouge |

**Échec de partie :**
- Il n'y a pas de « Game Over » : une partie se termine par le temps, jamais par l'échec.
- Si l'enfant rate beaucoup, le jeu **ralentit tout seul**, réintroduit des éléments connus et remontre les nouveaux avec leur réponse.

Le retour sur erreur doit rester **simple pour un enfant**. Les explications grammaticales (« le participe passé s'accorde… ») sont mal comprises par les jeunes lecteurs. Mieux vaut un indice visuel (souligner, colorer, montrer) que du métalangage.

---

## 6. Difficulté et adaptation

- **Cible :** environ **75 à 85 % de réussite**. Au-dessous, l'enfant décroche. Au-dessus de 95 %, il s'ennuie et n'apprend plus.
- **Le niveau monte doucement et descend vite.** Exemples de pas : +0,03 pour une réponse rapide, +0,015 pour une juste, −0,04 pour une erreur, −0,1 pour un élément raté.
- **Ce qu'on fait varier :** vitesse, nombre d'éléments à l'écran, pause entre deux défis, part de nouveautés.
- **On garde le niveau d'une partie à l'autre**, et la suivante redémarre un cran en dessous pour s'échauffer.
- **Les premiers défis d'une partie sont faciles**, pour que l'enfant réussisse tout de suite.
- **Pas plus de 6 éléments nouveaux par partie.** Les nouveautés sont mélangées aux éléments connus, à peu près 1 nouveau pour 3 connus.
- **Le temps de réponse est un signal.** Rapide = bien su, lent = fragile. L'enfant ne doit pas avoir à s'auto-évaluer.
- **Ne jamais montrer un « niveau 1 » humiliant.** Montrer ce qui est maîtrisé et ce qui reste à conquérir.
- **Déblocages :** le contenu suivant s'ouvre quand environ 80 % du contenu en cours est connu. La carte montre ce qui vient, en grisé et attirant.
- **Limiter la pression.** Ne jamais mettre trop d'éléments en même temps à l'écran. Dans Mathisse, à 8 ans, 3 bulles simultanées produisaient des fautes de frappe en cascade : on est passé à 2 au plus.

---

## 7. Prise en main sans texte

- **La première partie commence en 2 touchers**, sans tutoriel bloquant.
- **Enseigner par la situation** : introduire, développer, surprendre, conclure (démarche de Nintendo).
  1. La mécanique nouvelle apparaît seule, sans danger.
  2. Elle se répète.
  3. Elle se combine avec une autre.
  4. Puis elle revient avec une variation.
- **Démontrer plutôt qu'expliquer :**
  - une main animée montre le geste une fois ;
  - le bon bouton pulse doucement si rien ne se passe pendant 5 à 8 s ;
  - le premier défi est presque impossible à rater.
- **Une seule chose nouvelle à la fois.**
- **Consignes vocales courtes**, si une voix existe : une phrase de moins de 3 s, qu'on peut faire répéter.
- **Le premier contenu nouveau s'affiche avec sa réponse**, par exemple une étiquette « Nouveau ! » et la réponse visible. L'enfant comprend la règle en réussissant.

---

## 8. Récompenses et progression

### Principes de motivation
- **Le jeu doit nourrir trois besoins** (théorie de l'autodétermination) :
  - **compétence** : je progresse, je maîtrise ;
  - **autonomie** : je choisis ;
  - **lien** : avec un personnage, un parent, un compagnon.
- **Les quatre ressorts du plaisir d'apprendre** (Malone et Lepper) : **défi**, **curiosité** (ce qui est caché, la suite), **contrôle** (mes choix ont un effet), **imaginaire** (un monde, un rôle). L'imaginaire est d'autant plus efficace qu'il est lié au contenu.
- **Attention à l'effet de surjustification.** Des récompenses matérielles annoncées à l'avance, pour une activité déjà intéressante, peuvent en réduire l'intérêt une fois les récompenses supprimées. Pour l'éviter :
  - récompenser la **compétence** (maîtrise, progrès), pas la simple présence ;
  - ajouter des surprises qu'on n'attendait pas ;
  - faire en sorte que le cœur du jeu reste agréable en soi (règle 1).

### Recettes
- **Deux monnaies, deux usages, deux rythmes :**
  - une monnaie fréquente (1 par bonne réponse) pour des achats immédiats : objets, couleurs ;
  - une monnaie rare, liée à la **maîtrise**, pour des projets longs : construire, faire grandir, compléter.
  - Pas plus de deux, sinon on ne sait plus ce qui sert à quoi.
- **Des prix étagés :** le premier objet s'achète dès la première partie, les plus beaux demandent des semaines ou des mois. La rareté est affichée (commun, rare, épique, légendaire), mais sans hasard.
- **Essayer avant d'acheter :** toucher un objet le pose sur le personnage. On fait naître l'envie, on ne la force pas.
- **Le personnage porte ses objets pendant le jeu.** L'identité est visible là où l'enfant passe son temps. Un compagnon qui le suit est un objectif très fort.
- **Construction visible :**
  - la prochaine étape s'affiche « en fantôme » (hologramme, pointillés) avec le nombre qui manque ;
  - quand on la construit, elle tombe en place avec de la poussière et des confettis ;
  - on peut toucher et faire tourner ce qu'on a construit.
- **Carte de progression** (chemin, carte du monde, arbre) :
  - chaque thème est une étape avec 3 étoiles (commencé, solide, maîtrisé) ;
  - un repère « Tu es ici » ;
  - un trésor ou une surprise au bout.
- **Collection à compléter :** albums et séries, avec une case vide qui montre la silhouette de ce qui manque. Partir **déjà un peu avancé**, avec 1 ou 2 cases offertes : on persiste mieux quand on n'est pas à zéro.
- **Pas de hasard payant.** On sait toujours ce qu'on achète. Une surprise ne peut être qu'un cadeau gratuit et rare.
- **Pas d'inflation :** chaque nouvelle récompense doit avoir un usage. Arrivé au bout, prévoir la suite (nouvelle île, nouvelle collection) ou l'annoncer.
- **Bilan de fin de partie en 3 chiffres au plus**, par exemple : nombre de réussites, pièces gagnées (dont bonus), briques. Ajouter ensuite une seule ligne forte, comme « Nouvelle table débloquée ! » ou « 3 mots maîtrisés ».

---

## 9. Durée, rythme et retour du lendemain

- **Des parties de 1 à 3 minutes.** Un enfant de 7 ans a besoin d'un objectif court qui se termine bien.
- **Limite quotidienne douce :** par exemple 2 à 3 parties par jour, puis « À demain ! ».
  - Les zones calmes restent ouvertes : collection, construction, personnage.
  - Le parent peut offrir une partie de plus.
  - La rareté donne envie de revenir et protège de la lassitude.
- **Pas de série qui se « casse ».** Pas de compteur de jours qui retombe à zéro ni de message culpabilisant. On peut montrer les jours joués de la semaine (points colorés) sans pénaliser un oubli.
- **Reprise :** une partie interrompue (appel, appli fermée) reprend là où elle était, sans compter une partie de plus.
- **Pause toujours disponible.** L'appli se met en pause dès qu'on la quitte, et un bouton « Continuer » attend le retour.
- **Finir sur une note positive :** la dernière minute est un peu plus facile, puis une célébration de fin.
- **Pas de chronomètre stressant affiché en permanence.** Une barre de temps discrète suffit, et le compte à rebours n'apparaît qu'aux 10 dernières secondes.

---

## 10. Interface tactile

- **Cibles d'au moins 2 × 2 cm** (environ 88 px sur un téléphone courant), soit 4 fois la recommandation pour un adulte. Les touches de saisie font environ 15 % de la largeur de l'écran.
- **Réagir à l'appui**, pas au relâchement : l'enfant garde souvent le doigt posé en attendant une réaction.
- **Gestes conseillés :** toucher, glisser court, maintenir.
- **Gestes à éviter :** pincer, glisser long et précis, gestes à plusieurs doigts, double-toucher.
- **Tolérer l'imprécision :**
  - zone de toucher plus grande que le dessin ;
  - un glissé qui « dérape » reste valide ;
  - un doigt posé par erreur ne déclenche rien de grave.
- **Rien d'important dans les coins du bas**, où reposent les paumes et les poignets.
- **Jamais de sortie accidentelle :**
  - le geste retour ne quitte pas l'appli, et pendant une partie il ne fait rien ;
  - « Quitter la partie » demande une confirmation ;
  - les réglages sont derrière une barrière parentale.
- **Zone de jeu en haut, zone de saisie en bas**, à portée de pouce.
- **Typographie :** police ronde et très lisible (Andika, Fredoka, Nunito), 24 px au minimum pour le texte de jeu et 40 à 72 px pour les nombres et mots à lire. Bon contraste.
- **Icônes plutôt que texte**, avec un libellé court en plus si besoin.
- **Saisie :**
  - claviers et pavés sur mesure, jamais le clavier du système ;
  - seulement les touches utiles ;
  - vérification automatique quand c'est possible, ce qui évite un bouton OK.

---

## 11. Son et musique

- **Le son confirme chaque action utile** : toucher, réussite, erreur, gain, achat.
- **Une palette sonore cohérente par monde** : un éclatement « eau » sous la mer, « cristal » sur la banquise…
- **Musique :**
  - en boucle douce, une par monde et une pour le menu ;
  - **plus basse que les effets**, et elle baisse automatiquement quand un effet joue ;
  - des boucles sans coupure audible.
- **Sons d'erreur doux et graves**, jamais stridents.
- **Les effets fréquents ont des variantes**, pour ne pas lasser (§4).
- **Un seul bouton pour couper le son**, bien visible et mémorisé. Le jeu reste compréhensible sans son, grâce au visuel.
- **Voix :**
  - **Une voix de synthèse peu naturelle nuit au plaisir.** Préférer des enregistrements (parent, comédien) ou des fichiers audio générés à l'avance avec une voix de qualité, vérifiés à l'oreille.
  - Si le contenu change chaque semaine, prévoir l'enregistrement rapide par le parent.
  - Phrases parlées courtes, jamais de monologue.
- **Tous les sons peuvent être synthétisés par script** : clochettes FM, cordes pincées, marimba, bruits filtrés. Ça évite les problèmes de droits et garantit l'unité du jeu.

---

## 12. Univers, personnages, esthétique

- **Un monde où l'on a envie d'être** : lumière chaude, couleurs saturées mais harmonieuses, formes arrondies, profondeur (3D ou 2D en couches avec parallaxe).
- **Qualité « vrai jeu » :** l'enfant compare avec les jeux qu'il connaît. Des formes plates et des émojis font « appli scolaire » ou « jeu pour bébé ».
- **Un personnage qui appartient à l'enfant :**
  - il le personnalise ;
  - il est vivant : il respire, cligne des yeux, regarde autour de lui ;
  - il réagit à ses réussites ;
  - il est présent pendant le jeu, sans le gêner.
- **Respecter les passions et le savoir de l'enfant :**
  - un enfant passionné par un sujet veut des représentations **reconnaissables et justes** : silhouette, couleurs, proportions, noms exacts ;
  - on peut styliser (formes simplifiées, yeux plus expressifs), mais pas au point de rendre l'animal générique ou mièvre ;
  - les faits affichés sont vérifiés.
- **Plusieurs mondes au choix**, qui changent le décor et les sons, mais pas les règles. L'enfant choisit où jouer, c'est l'autonomie sans complexité.
- **Le ton :** complice et énergique (« Super ! », « 5 d'affilée ! »). Jamais infantilisant, jamais moralisateur.
- **Lisibilité d'abord :**
  - le défi en cours est toujours l'élément le plus contrasté de l'écran ;
  - le décor est plus doux, plus flou ou plus sombre.

---

## 13. Texte, lecture, consignes

- **Moins de 10 mots à l'écran pendant une partie**, hors contenu à apprendre.
- Les textes nécessaires sont courts, au présent, à la 2e personne : « Choisis ton monde », « Encore 2 parties aujourd'hui ».
- **Le contenu à apprendre est le seul texte à lire vraiment** : mots, phrases, nombres. Il est grand, bien espacé, dans une police adaptée à l'âge.
- **Pas de bulles de dialogue à lire pour avancer.** Si un guide parle, c'est court et facultatif.

---

## 14. Éthique : ce qu'on s'interdit

Des études sur les applis pour jeunes enfants trouvent des procédés manipulateurs dans la grande majorité d'entre elles (Radesky et coll., 2022). Un jeu pour notre enfant **n'en contient aucun** :

- pas de publicité, d'achat intégré ni de lien vers l'extérieur hors de l'espace parent ;
- pas de hasard payant ou « presque gagné » (coffres, roues) ;
- pas de culpabilisation (« Ton ami est triste si tu pars ») ;
- pas de série perdue ni de compte à rebours qui presse de revenir ;
- pas de notifications qui rappellent l'enfant ;
- pas de récompense qui s'**accumule si on reste plus longtemps** au-delà de la limite du jour ;
- pas de faux choix (gros bouton « Oui », petit « non » caché) ;
- les données restent sur l'appareil. Pas de compte, pas de pistage, pas de données personnelles envoyées.

On utilise au contraire des **incitations positives** : suggérer une pause, féliciter l'arrêt (« À demain ! »), sauvegarder automatiquement.

---

## 15. L'espace parent

- **Barrière simple :** une question d'adulte (une multiplication, un appui long) avant d'entrer.
- **Ce que le parent doit pouvoir faire :**
  - voir le temps joué et ce qui est su ou fragile ;
  - offrir une partie de plus ;
  - choisir le contenu de la semaine ;
  - enregistrer sa voix si besoin ;
  - exporter et restaurer la progression.
- **Un journal des parties exportable** : chaque défi, sa réponse, son temps, le niveau de difficulté. C'est l'outil de réglage n°1 (§16).
- **Plusieurs joueurs** possibles, chacun avec sa progression.

---

## 16. Mesurer, tester, itérer

- **Enregistrer chaque action en jeu** : défi, réponse, temps de réponse, réussi ou raté, nombre d'éléments à l'écran, niveau. Exporter ce journal régulièrement et l'analyser :
  - quel taux de réussite ?
  - à quel moment les erreurs s'accumulent-elles ?
  - les parties sont-elles finies ou abandonnées ?
  - quels éléments ne progressent pas ?
- **Observer l'enfant jouer**, sans l'aider :
  - noter où il hésite, ce qu'il touche « pour voir », ce qui le fait sourire, quand il soupire ;
  - **ne pas lui demander de commenter à voix haute** : c'est peu fiable avant 8-9 ans ;
  - le faire jouer à deux (un parent ou un autre enfant), ou lui demander de raconter après ;
  - on peut aussi utiliser des cartes visage (😀 😐 😟) plutôt que des questions ouvertes.
- **Méfiance envers la politesse :** l'enfant dit souvent ce qui fera plaisir à l'adulte. Les signaux fiables sont **ce qu'il fait** :
  - redemande-t-il une partie ?
  - y retourne-t-il seul ?
  - en parle-t-il ?
- **Changer une seule chose à la fois**, et noter pourquoi dans l'historique.
- **Des versions petites et fréquentes.** Mathisse a connu une dizaine de réglages en deux semaines, tous guidés par les parties réelles. Exemples :
  - vitesse réduite pour les 8 ans ;
  - durée passée de 5 minutes à 5 × 30 s, puis à 2 × 1 min 30 ;
  - bouton OK supprimé.

---

## 17. Grille de revue avant livraison

Cocher chaque case. Les cases ★ sont bloquantes.

**Cœur du jeu**
- [ ] ★ Le geste principal est l'exercice lui-même (§3).
- [ ] ★ Une action demande 1 à 3 touchers, et la vérification est automatique quand c'est possible.
- [ ] ★ Le geste est agréable sans score ni décor (testé).
- [ ] Une seule règle principale par jeu, comprise sans lire.

**Retours et erreurs**
- [ ] ★ Réaction en moins de 50 ms dès l'appui, avec un son à chaque action utile.
- [ ] ★ Réussite : particules, son varié, récompense qui vole, personnage qui réagit.
- [ ] ★ Erreur : signal doux, pas de texte d'explication pendant l'action, l'élément revient plus tard.
- [ ] Les nouveautés sont montrées avec leur réponse avant d'être testées.
- [ ] Le bilan de fin tient en 3 chiffres et 1 ligne forte. La liste « À revoir » compte 8 éléments au plus.

**Difficulté et rythme**
- [ ] ★ Adaptation automatique vers 75 à 85 % de réussite, avec un échauffement en début de partie.
- [ ] ★ Parties de 3 minutes au plus, avec une fin par le temps et non par l'échec.
- [ ] Au plus 6 nouveautés par partie, mélangées à des éléments connus.
- [ ] Limite quotidienne douce, reprise d'une partie interrompue, pause automatique.

**Récompenses**
- [ ] ★ Au moins une récompense concrète qui se voit et se garde (personnage, construction, collection).
- [ ] Monnaie fréquente pour l'immédiat, monnaie rare liée à la maîtrise pour le long terme.
- [ ] Carte de progression visible, sur laquelle on voit ce qui vient.
- [ ] Aucun hasard payant, aucune récompense pour la seule durée de jeu.

**Interface et esthétique**
- [ ] ★ Cibles de 2 × 2 cm au moins, rien d'important dans les coins du bas, le geste retour ne fait pas quitter.
- [ ] ★ Moins de 10 mots à l'écran pendant une partie (hors contenu).
- [ ] ★ Rendu soigné, vivant, pas « bébé ». Sujets de passion représentés de façon exacte.
- [ ] Musique par monde, plus basse que les effets. Son coupable en un toucher.
- [ ] Voix agréable (enregistrée ou générée à l'avance et vérifiée), ou pas de voix.

**Éthique et parents**
- [ ] ★ Rien de la liste du §14.
- [ ] Espace parent derrière une barrière, avec journal exportable et sauvegarde.

**Mesure**
- [ ] Journal de chaque action en place, et première séance d'observation prévue.

---

## 18. Les erreurs de notre première version, à ne pas reproduire

| Erreur | Règle enfreinte |
|---|---|
| Écrire un mot au clavier puis valider, comme une dictée sur un cahier | 1, 2 |
| Écran de correction lettre par lettre, puis « Regarde, cache, écris » après chaque erreur | 4 |
| Guide qui parle dans des bulles de texte, consignes à lire | 6 |
| Séries de 10 à 15 questions, pause conseillée au bout de 15 minutes | 7 |
| Aucune adaptation de la difficulté pendant la partie | 8 |
| Récompenses abstraites (plumes, jumelles), animaux en SVG plats | 9, 10 |
| Voix de synthèse du téléphone au centre de l'activité | §11 |
| Navigation profonde (chapitres, niveaux, 5 étapes par liste) | §3 (2 touchers pour jouer) |

---

## Sources

**Intégration du jeu et de l'apprentissage**
- Habgood, M. P. J. et Ainsworth, S. (2011). *Motivating children to learn effectively: exploring the value of intrinsic integration in educational games.* Journal of the Learning Sciences, 20(2). [Dépôt de Sheffield Hallam](https://shura.shu.ac.uk/3556). Résultat discuté par [Cutting et Iacovides (2022)](https://eprints.whiterose.ac.uk/189921/1/LearningByDoingCuttingAndIacovides090822.pdf), qui proposent une explication par l'attention.
- Hirsh-Pasek, K. et coll. (2015). *Putting Education in « Educational » Apps: Lessons From the Science of Learning.* [Association for Psychological Science](https://www.psychologicalscience.org/publications/educational-apps.html). Applications de cette grille : [PMC8916741](https://pmc.ncbi.nlm.nih.gov/articles/PMC8916741).

**Motivation**
- Malone, T. et Lepper, M. (1987). *Making Learning Fun* : défi, curiosité, contrôle, imaginaire. Résumé de Malone : [What makes things fun to learn](https://ntnu.no/wiki/download/attachments/112986425/What_makes_things_fun_to_learn.pdf?api=v2).
- Ryan, Rigby et Przybylski (2006). *The Motivational Pull of Video Games: A Self-Determination Theory Approach.* [Motivation and Emotion](https://www.doi.org/10.1007/S11031-006-9051-8).
- Deci, Koestner et Ryan (1999). Méta-analyse sur les récompenses extrinsèques et la motivation intrinsèque. [PDF](https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf). Pour le débat : [Wikipedia, effet de surjustification](https://wikipedia.com/wiki/Overjustification).
- Nunes et Drèze (2006). *The Endowed Progress Effect* (progression offerte au départ). [PDF](https://msbfile03.usc.edu/digitalmeasures/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf).

**Game feel**
- Synthèse sur le « juice » : [Hicks et coll., arXiv 2011.09201](https://arxiv.org/pdf/2011.09201) ; [Game feel (Wikipedia)](https://Www.wikipedia.org/wiki/Game_feel).
- Nijman (Vlambeer), *The Art of Screenshake* (2013) : arrêt sur image de 10 à 20 ms, effets de caméra. Résumé : [infovore.org](https://infovore.org/tag/feel/).
- Retours par vibration : [University of Waterloo, Juicy Haptic Design](https://uwaterloo.ca/haptic-experience-lab/projects/juicy-haptic-design-vibrotactile-embellishments-can-improve).

**Interface pour enfants**
- Nielsen Norman Group, *Children's UX: physical development* (cibles de 2 × 2 cm, glisser long difficile). [Article](https://www.nngroup.com/articles/children-ux-physical-development/).
- Google, *Designing engaging apps* (Building for kids). [Page](https://developers.google.com/building-for-kids/designing-engaging-apps).
- Sesame Workshop (2012). *Best Practices: Designing Touch Tablet Experiences for Preschoolers* (réagir à l'appui, éviter les coins du bas, retours encourageants). [Joan Ganz Cooney Center](https://joanganzcooneycenter.org/?p=19607).
- Fisher, C. (2014). *Designing Games for Children*, chapitre 11 « Early Elementary Kids (Ages 6–8) ». [Routledge](https://www.routledge.com/products/9780415729178).

**Prise en main**
- Démarche de Nintendo en quatre temps (kishōtenketsu) : [MCV](https://www.mcvuk.com/development/video-nintendos-level-design-secrets-in-four-steps) ; tutoriels intégrés au jeu : [Game Developer](https://gamedeveloper.com/design/methods-of-creating-invisible-tutorials).

**Difficulté**
- Zone de 65 à 85 % de réussite visée par un jeu éducatif adaptatif : [arXiv 2008.12937](https://arxiv.org/pdf/2008.12937) et références citées. Math Garden vise environ 75 %.

**Retour sur erreur**
- Benton et coll. (2023). Les retours détaillés sont mal compris par les jeunes lecteurs en difficulté. [UCL Discovery](https://discovery.ucl.ac.uk/id/eprint/10168485/1/Brit%20J%20Educational%20Tech%20-%202023%20-%20Benton%20-%20Exploring%20how%20children%20with%20reading%20difficulties%20respond%20to%20instructional.pdf).

**Éthique**
- Radesky, J. et coll. (2022). *Prevalence and Characteristics of Manipulative Design in Mobile Applications Used by Children.* JAMA Network Open. [PMC9206186](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/).
- ICO (Royaume-Uni), *Age Appropriate Design Code*, standard 13 « Nudge techniques ». [ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/).
- Toca Boca : jouets numériques sans gagnant ni perdant, le jeu libre comme apprentissage. [FAQ Toca Boca](https://tocaboca.helpshift.com/hc/en/16-other-toca-boca-apps/faq/28-a-digital-toy-or-a-game---what-is-the-difference).

**Tests avec des enfants**
- Méthodes d'évaluation avec des enfants (penser à voix haute peu fiable chez les petits, jeu à deux, cartes-images) : [arXiv 1212.0647](https://arxiv.org/pdf/1212.0647) ; [UCLan](https://clok.uclan.ac.uk/14915).

**Cas pratique**
- Mathisse, jeu de calcul pour enfants : [github.com/cosmith/mathisse](https://github.com/cosmith/mathisse) (code lu en décembre 2026).

*Note :* certaines pages n'ont pas pu être ouvertes depuis l'environnement de travail (Google, NN/g, Game Developer). Leurs recommandations sont reprises de résumés concordants, et les chiffres clés (cibles de 2 cm, réaction à l'appui) apparaissent dans plusieurs sources indépendantes.
