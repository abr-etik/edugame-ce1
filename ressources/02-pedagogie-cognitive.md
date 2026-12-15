# 02 — Pédagogie et sciences cognitives : cahier des charges pour les jeux de calcul et de dictée

> Document destiné au développeur de l'application Android (hors ligne, gratuite) pour un garçon de 7 ans en CE1, passionné de rapaces (voir `00-contexte-enfant.md`).
> Objectif du parent : **la répétition, surtout après une erreur, pour créer des automatismes, sans lassitude.**
> Rédigé en décembre 2026 à partir de recherches web (sources en section 9). Les niveaux de preuve sont indiqués : **[solide]** = nombreuses études convergentes, **[modéré]** = quelques études ou études sur d'autres âges, **[choix de conception]** = décision raisonnée, pas une donnée de recherche.

---

## Sommaire

1. Principes clés, résumés et sourcés
2. Algorithme de répétition espacée (calcul et orthographe) — structures de données et pseudo-code
3. Traitement de l'erreur
4. Difficulté adaptative
5. Durée et structure d'une session, rythme quotidien
6. Mécanismes de jeu : ce qui aide, ce qui nuit, et le chronomètre
7. Rôle du parent
8. Spécificités de la dictée sur écran
9. Sources

---

## 1. Principes clés, résumés et sourcés

### 1.1 Les 4 piliers de l'apprentissage (Stanislas Dehaene) [solide]

Dehaene (Collège de France, président du Conseil scientifique de l'Éducation nationale, CSEN) résume ce qui fait apprendre le cerveau en quatre piliers :

| Pilier | Ce que ça veut dire | Traduction dans l'appli |
|---|---|---|
| **Attention** | On n'apprend que ce sur quoi on se concentre ; l'attention est sélective et s'épuise. | Écran épuré pendant la question ; aucune animation qui bouge pendant que l'enfant réfléchit ; sessions courtes. |
| **Engagement actif** | « Un organisme passif n'apprend pas » : l'enfant doit produire une réponse, faire une prédiction. | Toujours faire **produire** (taper le mot, taper le résultat), pas seulement choisir ou regarder. |
| **Retour sur erreur** | L'erreur est un signal qui fait apprendre, à condition d'avoir un retour **rapide**, **précis** et **bienveillant** (pas une sanction). | Feedback immédiat après chaque réponse, montrant la bonne réponse et la partie fautive. Jamais de punition. |
| **Consolidation** | Ce qui est appris passe du traitement conscient et lent à l'automatisme ; le sommeil consolide. | Répétition espacée sur plusieurs jours ; une session par jour vaut mieux qu'une longue session par semaine. |

### 1.2 L'effet de test (« retrieval practice ») [solide]

Se **rappeler** activement une information la mémorise mieux que la relire. Karpicke, Blunt et Smith (2016) l'ont montré chez des enfants d'école élémentaire, et l'effet ne dépendait pas du niveau de lecture ni de la vitesse de traitement de l'enfant.
→ **Chaque item doit être une question à laquelle l'enfant répond de mémoire.** Montrer le mot puis le faire recopier immédiatement n'est pas un rappel : c'est une étape de correction (voir section 3), pas d'entraînement.

### 1.3 La répétition espacée et le réapprentissage successif [solide]

- Espacer les révisions dans le temps est bien plus efficace que les masser. Dans les travaux de Rawson et Dunlosky sur le « réapprentissage successif » (*successive relearning*), retrouver un item correctement **une fois dans chacune de 3 sessions espacées** donne bien plus de rétention à une semaine (68 %) que le retrouver **3 fois dans une même session** (26 %).
- Le critère « 3 réussites » dans la session initiale aide un peu au début, mais l'avantage disparaît après quelques sessions espacées : les rendements de la répétition dans une même session sont décroissants.
- Les algorithmes classiques : **boîtes de Leitner** (cartes qui avancent de boîte en boîte quand on réussit, reviennent au début quand on échoue) et **SM-2** (SuperMemo : intervalles 1 jour, 6 jours, puis multiplication par un « facteur de facilité » ≥ 1,3 ; un échec remet l'intervalle à 1 jour).
- Attention : je n'ai trouvé **aucun essai contrôlé du système de Leitner en tant que tel chez l'enfant** ; ce qui est solide, ce sont les effets de l'espacement et du rappel, et leur combinaison. Leitner est retenu ici parce qu'il est **simple, lisible pour l'enfant et le parent** (on « voit » les boîtes) [choix de conception].

### 1.4 L'entrelacement (« interleaving ») [modéré]

Mélanger des types de problèmes différents dans une même session (au lieu de faire 20 additions puis 20 soustractions) oblige à **choisir la stratégie**, ce qui améliore la rétention. Rohrer et al. : 72 % vs 38 % au test différé (2014) ; essai randomisé sur 54 classes de 5e américaines (2020). Preuves surtout chez des élèves plus âgés ; chez l'enfant jeune, Taylor et Rohrer (2010) vont dans le même sens.
→ **Mélanger** additions, soustractions, compléments ; mélanger les mots de plusieurs listes. Mais **pas** pendant la phase de découverte d'une notion nouvelle (voir charge cognitive).

### 1.5 Le feedback correctif et l'apprentissage par l'erreur [modéré à solide]

- Une erreur **suivie d'un feedback correctif** n'est pas néfaste et peut même aider (Metcalfe, 2017). L'« effet d'hypercorrection » (les erreurs commises avec assurance sont mieux corrigées) a été observé jusqu'au CE2, mais les données chez l'enfant sont moins nettes que chez l'adulte.
- Les enfants d'école élémentaire **surestiment** la justesse de leurs réponses passées : il faut donc rendre l'erreur **visible et explicite**, sinon elle n'est pas « enregistrée ».
- Les erreurs non corrigées peuvent revenir : d'où la **réintroduction** de l'item raté plus tard dans la session et le lendemain.

### 1.6 Orthographe : un cas particulier de l'erreur [modéré]

- **Voir une forme mal orthographiée crée une trace mémoire de cette forme erronée** (Brown, 1988 : l'exposition à des fautes diminue ensuite la justesse orthographique, l'exposition à la forme correcte l'augmente).
→ Conséquences fortes : **jamais de QCM « trouve la bonne orthographe » parmi des formes fautives** ; l'erreur de l'enfant est montrée **brièvement**, pour comparaison, puis **effacée** au profit de la forme correcte, que l'enfant recopie.
- La **mémoire orthographique** enregistre l'identité des lettres et leur ordre. Eduscol : la **copie** seule, sans enseignement explicite de la façon de mémoriser, ne suffit pas ; mais une copie active (confronter sa représentation à la norme) peut être une vraie tâche d'apprentissage (Perez, Giraudo, Tricot, 2012).
- La routine **« Regarder – Cacher – Écrire – Comparer »** (*Cover-Copy-Compare*) combine modèle, réponse de mémoire et auto-correction immédiate ; elle est efficace chez une majorité d'élèves dans des études à petits effectifs, et appréciée des enfants. Un essai sur 79 élèves de CE2 n'a pas montré d'avantage sur d'autres méthodes : c'est une bonne routine, pas une baguette magique.
- **Écrire à la main** aide davantage la mémorisation des lettres et de l'orthographe que taper au clavier chez l'enfant tout-venant (études sur l'écriture vs la frappe, dont une étude espagnole de 2025 sur la dictée de mots entraînés). → L'appli **complète** le papier, ne le remplace pas (section 8).

### 1.7 Fluence en calcul [modéré]

- Le but des « faits numériques » (compléments à 10, doubles, petites additions/soustractions, plus tard tables) est qu'ils soient **récupérés en mémoire** et non recalculés, pour libérer la mémoire de travail pour les calculs posés à retenue.
- Fuchs et al. (2013, essai randomisé, élèves de CP à risque) : 5 minutes de **pratique rapide** de faits par séance de 30 min, pendant 16 semaines, a donné de meilleurs résultats en arithmétique et en calcul à 2 chiffres que la pratique non rapide. Les effets s'estompent au suivi à 2 ans : il faut **entretenir**.
- Débat sur la pression temporelle : Boaler soutient que les tests chronométrés stressent et bloquent la mémoire de travail ; une étude de 2024 ne trouve pas que les exercices de fluence minutés aggravent l'anxiété. Consensus pratique : la fluence compte ; **la vitesse se mesure, elle ne doit pas menacer** (voir 6.3).

### 1.8 Charge cognitive (Sweller) [solide chez l'adulte, modéré chez l'enfant]

La mémoire de travail est très limitée, surtout à 7 ans. Il faut supprimer la charge « parasite » :
- **Pas d'attention partagée** : la consigne, l'image et la zone de réponse sont regroupées au même endroit.
- **Pas de redondance** : ne pas lire à voix haute un texte que l'enfant doit aussi lire, sauf pour la consigne courte.
- **Exemples résolus** pour une notion nouvelle (ex. : soustraction avec retenue montrée pas à pas), puis estompage progressif.
- Une seule nouveauté à la fois (pas un nouveau type de calcul ET une nouvelle interface le même jour).

### 1.9 Attention à 7 ans [modéré]

Pas de durée « officielle » consensuelle. Les études en laboratoire montrent qu'entre 5 et 7 ans, la performance se **dégrade avec le temps passé sur la tâche** (temps de réaction qui s'allongent), avec une stabilisation vers 8-9 ans. Les tâches d'attention pour enfants durent 5 à 15 minutes. → Sessions de **10 à 15 minutes**, en blocs de 3-5 minutes (section 5).

### 1.10 Motivation : intrinsèque, extrinsèque, autodétermination [solide]

- **Effet de surjustification** (Lepper, Greene, Nisbett, 1973) : des enfants qui aimaient dessiner et à qui on a **promis** une récompense pour dessiner ont ensuite moins dessiné spontanément. La méta-analyse de Deci, Koestner et Ryan (1999) : les récompenses **tangibles et attendues** minent davantage la motivation intrinsèque chez l'enfant ; les retours **informatifs** sur la compétence ne la minent pas.
- **Théorie de l'autodétermination** (Ryan & Deci) : trois besoins — **autonomie** (choix réels), **compétence** (défi atteignable, progrès visible), **lien social** (relation, partage). Les études en jeu éducatif montrent que l'autonomie et la compétence perçues prédisent l'engagement (« flow »).
- **Louer l'effort, pas l'intelligence** (Mueller & Dweck, 1998) : les enfants félicités pour être « intelligents » choisissent ensuite des tâches plus faciles et persévèrent moins après un échec. (Effets parfois plus faibles dans les réplications, mais aucun risque à appliquer.)

### 1.11 Ce que disent les études sur les applis éducatives [modéré]

- **Kalulu** (Potier Watkins & Dehaene, équipe du CSEN) : essai randomisé sur 40 classes (1 092 enfants) de grande section ; une version « lettres » et une version « nombres » appariées, 10 semaines chacune. Avantage mesuré après l'intervention et aux évaluations nationales de début de CP. Une étude antérieure (ELAN) montrait un gain de fluence et compréhension au CP. → Un jeu sur tablette **bien conçu, court et régulier** peut avoir un effet causal.
- **GraphoGame** : méta-analyse de 19 études → **pas d'effet global** sur la lecture de mots (g ≈ −0,02) ; effets très variables ; le seul modérateur significatif est **la présence d'un adulte qui accompagne**. Essai britannique (EEF) : pas d'effet sur lecture ni orthographe. → L'appli seule ne suffit pas ; **le parent compte**.
- **Lalilo** : essai randomisé français en cours (2024-2025, 3 000 élèves) ; je n'ai pas trouvé de résultats publiés.
- Méta-analyses générales des logiciels de lecture : effets **petits** (d ≈ 0,16). → Attentes réalistes : l'appli est un **outil d'entraînement** et de répétition, en complément de l'école et du papier.
- **Elargir** : je n'ai pas trouvé d'évaluation publiée accessible.

### 1.12 Écrans à 6-8 ans [solide sur le principe, chiffres indicatifs]

- Commission française « Enfants et écrans » (rapport remis le 30 avril 2024) : pas d'écran avant 3 ans, fortement déconseillé avant 6 ans ; après 6 ans, **usage modéré, accompagné, choisi**, et pas de téléphone personnel avant 11 ans. Les contenus doivent être éducatifs et de qualité.
- Santé publique France (Enabee 2022) : les 6-8 ans passent en moyenne **1 h 53 par jour** devant les écrans ; risques documentés sur sommeil, sédentarité, vue.
- Radesky et al. (JAMA Network Open, 2022) : **4 applis sur 5** utilisées par de jeunes enfants contiennent des **designs manipulateurs** (pression temporelle fabriquée, pression « affective » d'un personnage, navigation qui empêche de quitter, incitation à l'achat ou à la pub).
→ L'appli doit **plafonner** son propre temps d'usage, ne **jamais** retenir l'enfant, et ne pas s'utiliser au coucher (section 5).

---

## 2. Algorithme de répétition espacée

### 2.1 Vue d'ensemble

Deux niveaux de répétition :

1. **Intra-session** (minutes) : un item raté revient **plus loin dans la même session** jusqu'à ce qu'il soit réussi (mini-espacement croissant).
2. **Inter-sessions** (jours) : boîtes de Leitner avec intervalles en jours, adaptés à un enfant (intervalles plus courts qu'un adulte au début, plafond raisonnable).

Le moteur est **générique** (matière = plugin) pour accueillir d'autres matières plus tard.

### 2.2 Les boîtes (thème « nid → envol »)

| Boîte | Nom affiché (thème rapaces) | Intervalle avant prochaine révision | Signification |
|---|---|---|---|
| 0 | Œuf | même session | Item nouveau, jamais réussi |
| 1 | Poussin | 1 jour | Réussi une fois |
| 2 | Duvet | 2 jours | |
| 3 | Plumes | 4 jours | |
| 4 | Premier vol | 7 jours | |
| 5 | Chasseur | 14 jours | |
| 6 | Maître du ciel | 30 jours | **Maîtrisé** |
| 6+ | (entretien) | 60 jours, puis 90 | Vérification d'entretien |

Justification : courbe proche de SM-2 (1, puis ~×2) mais **sans facteur de facilité individuel** au départ (trop peu de données par item pour un enfant, et besoin de lisibilité). On peut ajouter plus tard un facteur de facilité par item (voir 2.8). Un **décalage aléatoire de ±15 %** (« fuzz ») évite que 30 mots reviennent tous le même jour [choix de conception].

### 2.3 Structures de données (Kotlin)

```kotlin
enum class Subject { MATH, SPELLING /* plus tard : CONJUGAISON, LECTURE, ... */ }

/** Un "item" = l'unité qui est répétée. */
data class Item(
    val id: String,              // ex. "math:add:7+8", "spell:g6:aujourd'hui"
    val subject: Subject,
    val skillTag: String,        // ex. "add_1d_1d_cross10", "list06_level2", "lettre_muette"
    val payload: String,         // JSON propre à la matière (voir 2.6 / 2.7)
    val sourceListId: String?,   // liste de mots hebdomadaire, null pour le calcul
    val difficultyLevel: Int     // 1..N, pour la difficulté adaptative (section 4)
)

/** État d'apprentissage d'un item pour l'enfant. */
data class ItemState(
    val itemId: String,
    val subject: Subject,             // copié de l'Item, pratique pour l'algorithme
    var box: Int = 0,                 // 0..6 (6 = maîtrisé)
    var dueDate: LocalDate? = null,   // null = jamais vu
    var introducedOn: LocalDate? = null,
    var lastSeen: Instant? = null,
    var totalSeen: Int = 0,
    var totalCorrect: Int = 0,
    var lapses: Int = 0,              // nb de fois où un item déjà >= boîte 3 a été oublié
    var consecutiveCorrect: Int = 0,
    var lastResponseMs: Long? = null, // temps de réponse (calcul : fluence)
    var medianResponseMs: Long? = null,
    var ease: Double = 2.0,           // réservé à l'évolution vers SM-2 (2.8)
    var isLeech: Boolean = false,     // "item coriace" (2.5)
    var lastErrorPattern: String? = null // ex. "é->e", "oubli_retenue"
)

/** Une tentative, conservée pour le tableau de bord parent. */
data class Attempt(
    val itemId: String,
    val sessionId: String,
    val timestamp: Instant,
    val answer: String,
    val correct: Boolean,
    val grade: Grade,                 // voir ci-dessous
    val responseMs: Long,
    val attemptIndexInSession: Int,   // 1er essai, 2e essai...
    val errorPattern: String?
)

enum class Grade { CORRECT_FLUENT, CORRECT_SLOW, NEAR_MISS, WRONG, GAVE_UP }
```

- `CORRECT_FLUENT` : juste et rapide (calcul : sous le seuil de fluence ; orthographe : juste du premier coup sans réécoute supplémentaire).
- `CORRECT_SLOW` : juste mais lent (calcul) ou après réécoute(s).
- `NEAR_MISS` : « presque » — orthographe : une seule erreur d'accent ou une lettre ; calcul : erreur de ±1 sur un fait (souvent erreur de comptage). Traité comme **une erreur** pour l'algorithme, mais avec un message plus doux.
- `WRONG` / `GAVE_UP` : erreur ou « je ne sais pas » (bouton toujours disponible — dire « je ne sais pas » est **valorisé**, pas puni).

### 2.4 Mise à jour après une réponse (inter-sessions)

Règle appliquée **une seule fois par item et par session**, sur le **premier essai** de la session (les essais de rattrapage intra-session ne font pas monter de boîte, sinon l'enfant « réussit » simplement parce qu'il vient de voir la réponse).

```kotlin
val INTERVAL_DAYS = intArrayOf(0, 1, 2, 4, 7, 14, 30)   // index = boîte
val MAINTENANCE_DAYS = intArrayOf(60, 90)

fun updateAfterFirstAttempt(s: ItemState, g: Grade, today: LocalDate) {
    s.totalSeen++
    when (g) {
        Grade.CORRECT_FLUENT -> {
            s.totalCorrect++; s.consecutiveCorrect++
            s.box = minOf(s.box + 1, 6)
        }
        Grade.CORRECT_SLOW -> {
            // Calcul : juste mais pas automatisé -> on avance moins vite.
            s.totalCorrect++; s.consecutiveCorrect++
            s.box = if (s.subject == MATH && s.box >= 3) s.box /* reste */ else minOf(s.box + 1, 6)
        }
        Grade.NEAR_MISS, Grade.WRONG, Grade.GAVE_UP -> {
            s.consecutiveCorrect = 0
            if (s.box >= 3) s.lapses++
            // Rétrogradation douce : on ne renvoie pas tout au début un item bien connu.
            s.box = when {
                s.box <= 2 -> 1      // retour "Poussin" : revu demain
                s.box <= 4 -> 1
                else       -> 2      // un item "Chasseur/Maître" oublié revient dans 2 jours
            }
            if (s.lapses >= 3 || recentFailures(s) >= 4) s.isLeech = true
        }
    }
    val days = if (s.box == 6 && wasAlreadyMastered(s)) nextMaintenance(s) else INTERVAL_DAYS[s.box]
    s.dueDate = today.plusDays(fuzz(days))   // fuzz : ±15 %, jamais < 1 jour si days >= 1
}
```

Notes :
- Un item raté est **toujours** revu **le lendemain** (boîte 1), en plus de sa réintroduction dans la session même. C'est le cœur de la demande du parent.
- Rétrogradation **douce** (pas de retour à l'œuf pour un mot connu depuis des semaines) : plus juste cognitivement (un oubli ponctuel ≠ ignorance) et moins décourageant visuellement [choix de conception, cohérent avec le « relearning » d'Anki/SM-2 qui ne repart pas de zéro].
- **Oubli** : si l'enfant n'utilise pas l'appli pendant N jours, les items échus s'accumulent. Ne **jamais** tout présenter d'un coup : plafonner les révisions par session (2.9) et prioriser les plus en retard relativement à leur intervalle (`retard / intervalle`). Ne pas rétrograder automatiquement les items non revus : c'est la révision elle-même qui dira s'ils sont oubliés.

### 2.5 Répétition intra-session (réintroduction de l'item raté)

Objectif : un item raté doit être **réussi au moins une fois de mémoire avant la fin de la session**, après un délai (pas immédiatement — sinon c'est de la copie à court terme).

```kotlin
/** File de session : liste ordonnée d'items à présenter. */
class SessionQueue(private val queue: MutableList<QueuedItem>) {

    data class QueuedItem(val itemId: String, var retryCount: Int = 0)

    // Positions de réinsertion croissantes ("expanding retrieval") : 3, puis 6 items plus loin.
    private val REINSERT_GAPS = intArrayOf(3, 6)
    private val MAX_RETRIES_IN_SESSION = 2

    fun onAnswered(current: QueuedItem, grade: Grade) {
        val failed = grade in setOf(Grade.NEAR_MISS, Grade.WRONG, Grade.GAVE_UP)
        if (failed && current.retryCount < MAX_RETRIES_IN_SESSION) {
            val gap = REINSERT_GAPS[current.retryCount]
            current.retryCount++
            insertAtOrEnd(current, gap)          // 3 items plus loin, puis 6
        }
        // Si l'item rejoué est réussi : il sort de la file (sera revu demain, boîte 1).
        // Si encore raté après 2 retours : il sort aussi -> pas d'acharnement,
        //   il est marqué "à revoir avec le parent" s'il devient coriace.
    }
}
```

- Si la session est trop courte pour placer le gap, l'item est mis **en fin de session**, avant le dernier item « facile de clôture ».
- **Maximum 2 retours** dans la même session (soit 3 présentations) : au-delà, la répétition massée rapporte peu (Rawson & Dunlosky) et l'enfant se frustre. L'item revient demain.
- Pas plus de **3 items en « rattrapage »** en attente simultanément, sinon la session devient une suite d'échecs : si ce seuil est atteint, l'algorithme intercale des items connus (voir section 4).

**Items coriaces (« leeches »)** : `isLeech = true` si ≥ 3 oublis après maîtrise partielle, ou ≥ 4 échecs récents. Effet :
- l'item passe en **mode étude** : présentation guidée (mot découpé, partie difficile colorée, phrase-indice, ou pour le calcul : stratégie montrée — « 8 + 7 = 8 + 2 + 5 ») avant la question ;
- il est signalé dans le tableau de bord parent (« à travailler sur papier ») ;
- il est **retiré temporairement** si l'enfant le rate encore 2 jours de suite, pour éviter l'association négative ; il revient 3 jours plus tard.

### 2.6 Spécificités calcul

**Deux natures d'items** :

1. **Faits numériques** (à automatiser, mémoire) : chaque fait est un item.
   - Compléments à 10, à 20, dizaines jusqu'à 100 (« 30 + ? = 100 ») ;
   - Doubles et moitiés (6+6, 15+15, moitié de 40) ;
   - Additions et soustractions à 1 chiffre avec et sans passage de la dizaine (7+8, 15−7) ;
   - Plus tard : +10/−10/+100, tables ×2, ×5, ×10 (programme de CE1), ×3, ×4 (aller au-delà).
   - **Fait et inverses groupés en famille** : 7+8, 8+7, 15−8, 15−7 forment une « famille » ; l'état est stocké par fait, mais une famille est introduite ensemble (stratégie de récupération commune).
2. **Procédures** (à fiabiliser) : additions et soustractions posées ou en ligne à 2-3 chiffres, avec retenue. Ici l'item est un **type de problème** (`skillTag`) et chaque présentation **génère** une instance nouvelle (on ne mémorise pas « 347 − 168 », on automatise la procédure).
   - Exemples de `skillTag` : `add_2d_2d_nocarry`, `add_2d_2d_carry`, `add_3d_3d_carry1`, `sub_2d_2d_borrow`, `sub_3d_3d_borrow_tens`, `sub_3d_3d_borrow_zero` (ex. 403 − 178, très difficile), `add_mental_compl100`.

```kotlin
// payload JSON pour un fait
{ "kind": "fact", "a": 7, "op": "+", "b": 8, "answer": 15, "family": "7_8_15" }
// payload JSON pour une procédure
{ "kind": "procedure", "generator": "sub_3d_3d_borrow_tens", "minA": 200, "maxA": 999 }
```

**Critère de maîtrise d'un fait** : boîte 6 **et** temps de réponse médian sur les 3 dernières réussites **< seuil de fluence**. Seuil de départ proposé : **3 secondes** pour un fait à 1 chiffre (temps de réponse mesuré après la fin de l'affichage, sans compter la saisie : retrancher un temps de frappe estimé par chiffre, calibré sur l'enfant lors d'une mini-épreuve « tape le nombre que tu vois »). Le seuil est personnalisé : `seuil = max(3000 ms, 1,5 × temps de frappe médian de l'enfant + 1500 ms)` [choix de conception ; l'idée — récupération directe < ~3 s — est courante dans la littérature sur la fluence, mais le chiffre exact varie selon les études].

**Critère de maîtrise d'une procédure** : 5 instances générées réussies sur des **sessions différentes** (pas le même jour), dont les 3 dernières consécutives, sans aide.

**Typage des erreurs (calcul)** — pour un feedback ciblé et pour le parent :

| Code | Détection | Exemple |
|---|---|---|
| `off_by_one` | réponse = attendu ± 1 | 7 + 8 = 14 (erreur de comptage) |
| `forgot_carry` | réponse = calcul sans retenue | 47 + 38 = 75 |
| `smaller_from_larger` | chiffre par chiffre, « plus grand moins plus petit » | 52 − 37 = 25 |
| `wrong_op` | réponse = résultat de l'autre opération | 15 − 7 = 22 |
| `place_value` | chiffres corrects mais décalés | 300 + 40 + 5 = 3405 |
| `other` | — | — |

### 2.7 Spécificités orthographe

**Item = un mot** (ou une forme : « ils sont », « à côté de ») d'une liste Graphémo, niveau • ou ••. Plus tard : **item = phrase de dictée** (voir 8.6).

```kotlin
// payload JSON pour un mot
{
  "kind": "word",
  "display": "aujourd'hui",
  "accepted": ["aujourd'hui"],          // formes acceptées (apostrophes normalisées)
  "article": null,                       // ou "un", "la", "l'" : voir 8.5
  "audioWord": "audio/aujourdhui.ogg",   // enregistrement parent (optionnel)
  "sentence": "Aujourd'hui, le faucon chasse dans le champ.",
  "hardParts": [[0, 3, "au"], [6, 7, "'"], [8, 11, "hui"]], // segments difficiles [début, fin, étiquette]
  "graphemes": ["au","j","ou","r","d","'","h","ui"],
  "listId": "graphemo-06", "level": 2,
  "rule": "lettre_d"
}
```

- `hardParts` : saisis (ou validés) par le parent ; pré-calcul automatique possible (lettres muettes finales, doubles consonnes, accents, « h », graphies rares de sons comme « ph », « eau », « œ »). Sert à la mise en valeur lors de la correction (section 3).

**Critère de maîtrise d'un mot** : boîte 6 = réussi sans aide, premier essai, sur **au moins 5 jours différents** sur ~2 mois. Un mot est « **acquis pour la dictée de la semaine** » dès la boîte 3 (réussi à 3 jours différents) : afficher les deux notions au parent.

**Cas des homophones grammaticaux** (« à/a », « son/sa », « ils sont / ils ont ») : ils ne se mémorisent pas comme des mots isolés. Les dicter **dans une phrase courte** (« Il va **à** l'école. ») et accepter la réponse uniquement dans ce contexte.

### 2.8 Évolution possible vers SM-2 [optionnel]

Après ~2 mois de données, remplacer les intervalles fixes au-delà de la boîte 3 par `intervalle = intervalle_précédent × ease`, avec `ease` mis à jour selon SM-2 (`ease += 0.1 − (5 − q)(0.08 + (5 − q)·0.02)`, plancher 1,3), `q` dérivé de `Grade` (CORRECT_FLUENT = 5, CORRECT_SLOW = 4, NEAR_MISS = 2, WRONG = 1, GAVE_UP = 0). **Plafonner l'intervalle à 90 jours** (programme scolaire annuel). Ne pas le faire tant que les intervalles fixes fonctionnent : la simplicité est un atout.

### 2.9 Construction d'une session (sélection des items)

```kotlin
fun buildSession(subject: Subject, today: LocalDate, profile: Profile): List<QueuedItem> {
    val N_TOTAL     = profile.itemsPerSession          // 20 (orthographe) / 25-30 (calcul), voir section 5
    val MAX_NEW     = if (subject == SPELLING) 3 else 2 // 3 nouveaux mots ou 2 nouveaux faits/familles max
    val MAX_REVIEWS = (N_TOTAL * 0.7).toInt()

    val due = states.filter { it.dueDate != null && it.dueDate <= today && !it.isLeechPaused }
                    .sortedByDescending { overdueRatio(it, today) }   // les plus en retard d'abord
                    .take(MAX_REVIEWS)
    val failedYesterday = due.filter { it.box == 1 }                  // toujours inclus
    val newItems = pickNewItems(subject, MAX_NEW, profile)           // priorité : liste de la semaine (parent)
    val warmup   = pickMastered(2)                                    // 2 items faciles pour démarrer
    val closing  = pickMastered(1)                                    // 1 item facile pour finir sur une réussite
    val filler   = pickNearLevel(N_TOTAL - (warmup + due + newItems + closing).size)

    // Ordre : échauffement -> [nouveaux en "étude" puis entrelacés avec révisions] -> clôture
    return warmup + interleave(newItems, due + filler) + closing
}
```

- **Entrelacement** : ne jamais présenter deux fois de suite le même `skillTag` (calcul) ou deux mots de la même règle (orthographe), sauf pendant l'introduction d'un nouvel item.
- **Introduction d'un nouvel item** (boîte 0) : présentation d'étude (voir section 3.3), puis rappel 2-3 items plus tard, puis encore une fois en fin de session. S'il est réussi au rappel différé → boîte 1.
- **Plafond de révisions** : si plus de `MAX_REVIEWS` items sont échus (retour de vacances), ne pas introduire de nouveaux items ce jour-là et étaler le retard sur plusieurs jours.
- **Semaine type orthographe** : la liste de la semaine (5 + 5 mots) est introduite sur 3-4 jours (3 nouveaux/jour max), les listes précédentes sont révisées selon l'algorithme. La veille de la dictée en classe, proposer (si le parent a saisi la date) une session « répétition générale » avec tous les mots de la liste.

---

## 3. Traitement de l'erreur

### 3.1 Principes

1. **Feedback immédiat** après chaque réponse (Dehaene : plus le retour est proche de l'erreur, plus il est efficace). Pas de feedback différé en fin de session pour les erreurs.
2. **Feedback informatif, pas évaluatif** : il dit **quoi** et **comment corriger**, pas « tu es nul » ni « faux ! ». Ton neutre et chaleureux.
3. **Montrer la bonne réponse systématiquement** après une erreur (sinon l'erreur risque d'être consolidée).
4. **Rendre l'enfant actif dans la correction** (recopier, refaire), pas seulement regarder.
5. **Pas de punition** : pas de perte de points, de vies, de plumes, pas de son « buzz » agressif, pas d'écran rouge plein.
6. **Valoriser l'effort et la stratégie**, pas le talent (« Tu as trouvé la retenue, bravo ! » plutôt que « Tu es un génie »).

### 3.2 Combien d'essais ?

| Matière | Essais immédiats | Ensuite |
|---|---|---|
| **Fait numérique** | **1 essai.** Si faux : on montre la réponse + stratégie, l'enfant **retape** la bonne réponse (copie active), puis l'item revient 3 puis 6 items plus loin. | Revu demain (boîte 1). |
| **Procédure (calcul posé)** | **2 essais.** 1er faux : indice ciblé sur l'erreur détectée (« Regarde les unités : 7 + 8, ça dépasse 10… »). 2e faux : correction pas à pas animée, l'enfant refait la dernière étape. | Nouvelle instance du même type 3 items plus loin. |
| **Mot (orthographe)** | **1 essai** pour l'algorithme, puis **correction active** (voir 3.3). Option : si `NEAR_MISS` (une seule lettre/accent), proposer « Regarde bien et corrige ! » en laissant l'enfant corriger lui-même **sa** réponse une fois (auto-correction, très efficace d'après les études *Cover-Copy-Compare*) — compté comme erreur pour l'algorithme mais vécu comme une réussite. | Revient 3 puis 6 items plus loin ; demain (boîte 1). |

Pourquoi 1 seul essai pour les faits et les mots ? Laisser deviner plusieurs fois **renforce des formes fausses** (orthographe, cf. Brown 1988) et transforme la question en loterie. On préfère : erreur → correction claire → rappel différé.

### 3.3 Le cycle de correction en orthographe (« Regarde – Écoute – Cache – Écris – Compare »)

Après une erreur sur un mot :

1. **Comparer (2 secondes max)** : la réponse de l'enfant s'affiche **au-dessus**, en gris clair, avec les lettres justes en noir et la zone fautive soulignée en pointillés (pas en rouge vif). Exemple : `aujourdui` → la zone manquante `h` est marquée par un emplacement vide souligné.
2. **Effacer l'erreur** : la forme fautive disparaît en fondu (ne pas la laisser à l'écran — effet d'exposition aux fautes).
3. **Montrer le modèle** : le mot correct en grand, en **police scolaire lisible** (type script/cursive scolaire, au choix du parent), avec la **partie difficile mise en valeur** (couleur + léger agrandissement, toujours la même couleur pour une même catégorie : ex. orange = lettre muette, violet = accent, vert = lettre doublée, bleu = graphie rare d'un son). Le mot est **réécouté** automatiquement une fois (bouton haut-parleur pour réécouter à volonté), éventuellement **syllabe par syllabe** (`au-jour-d'hui`).
4. **Explication très courte** (une phrase, lue par la synthèse vocale) liée à `hardParts`/`rule` : « Dans *aujourd'hui*, il y a un *h* qu'on n'entend pas. »
5. **Recopier en regardant** : l'enfant tape le mot **avec le modèle visible**. Cela fixe la forme correcte (copie active).
6. **Cacher et réécrire** : le modèle se cache (animation « le faucon pose son aile dessus »), l'enfant retape **de mémoire**. Si juste → « Bravo, tu l'as réparé ! » ; si faux → on remontre le modèle et on passe (pas plus de 2 cycles).
7. L'item est **réinséré** 3 items plus loin (rappel différé dans la session).

### 3.4 Le cycle de correction en calcul

1. Montrer la réponse juste **et** l'opération complète (« 7 + 8 = **15** »).
2. **Une stratégie visuelle en une image** adaptée à l'erreur détectée :
   - `off_by_one` / passage de la dizaine : « 8 + 7 = 8 + **2** + 5 = 10 + 5 » avec une barre de 10 cases (cadre à dix) qui se remplit ;
   - `forgot_carry` : animation de la retenue qui « monte » dans la colonne des dizaines (petite plume qui vole) ;
   - `smaller_from_larger` : « 2 − 7, on ne peut pas : on casse une dizaine » avec matériel visuel (barres de dix et cubes) ;
   - `wrong_op` : le signe clignote doucement.
3. L'enfant **retape** la bonne réponse (ou refait la colonne fautive).
4. Réinsertion 3 puis 6 items plus loin, avec une instance **analogue** (procédures) ou le **même fait** (faits).

### 3.5 Éviter la frustration et la peur de l'échec

- **Taux de réussite visé ~80-85 %** (section 4) : l'erreur reste minoritaire.
- **Détection de frustration** : 3 erreurs consécutives, ou 2 abandons « je ne sais pas » consécutifs, ou taux < 60 % sur les 10 derniers items → l'algorithme insère **2 items maîtrisés** (« succès garantis »), baisse d'un cran la difficulté, et un message d'encouragement court. 5 erreurs sur les 8 derniers items → proposer gentiment une pause (« Le faucon va se reposer un peu, tu reviens plus tard ? ») sans bloquer.
- **Messages variés** (banque de ~30 phrases) pour éviter la répétition mécanique ; ton du « compagnon » (un jeune rapace qui apprend aussi) : « Moi aussi je me trompe quand j'apprends à chasser ! »
- **Normaliser l'erreur** : expliquer au démarrage (et dans le tutoriel) que « se tromper, c'est comme ça que le cerveau apprend ». Une jauge « erreurs réparées » qui **monte** quand l'enfant corrige une erreur : l'erreur réparée devient une petite victoire.
- **Aucune perte de progression visible** à cause d'une erreur : l'item redescend de boîte en interne, mais l'écran ne montre pas d'oiseau qui « perd ses plumes ». On montre plutôt « Ce mot revient demain pour s'entraîner ».
- **Finir chaque session sur une réussite** (item de clôture facile).
- **Bouton « Je ne sais pas »** toujours présent : il évite les réponses au hasard et n'est jamais pénalisé plus qu'une erreur.

---

## 4. Difficulté adaptative

### 4.1 Zone proximale et taux de réussite cible

- Vygotski : apprendre dans la **zone proximale**, ce que l'enfant réussit avec un peu d'effort ou d'aide.
- Wilson et al. (2019, *Nature Communications*, « The Eighty Five Percent Rule ») : pour des tâches simples à réponse juste/fausse, un taux d'erreur d'environ **15 %** (≈ 85 % de réussite) maximise la vitesse d'apprentissage dans leurs modèles. Les auteurs eux-mêmes mettent en garde contre une généralisation aveugle. → Pour un enfant de 7 ans, viser **80-85 %** sur l'ensemble de la session, avec une borne basse de sécurité émotionnelle (jamais < 70 % sur une fenêtre de 10).

### 4.2 Deux leviers distincts

1. **Ce qui est révisé** est décidé par la répétition espacée (section 2) — on ne touche pas aux révisions échues.
2. **Ce qui est nouveau / le niveau de difficulté** des items « de remplissage » et des nouveaux items est décidé par l'adaptation de difficulté.

### 4.3 Algorithme de niveau

Chaque matière a une **échelle de niveaux** (`difficultyLevel`). Calcul (proposition, à affiner avec le parent) :

| Niveau | Contenu |
|---|---|
| 1 | Compléments à 10, doubles jusqu'à 10, +1/−1, +10/−10 |
| 2 | Additions/soustractions à 1 chiffre avec passage de la dizaine (faits jusqu'à 20) |
| 3 | 2 chiffres + 1 chiffre, sans puis avec retenue ; compléments à la dizaine supérieure |
| 4 | 2 chiffres + 2 chiffres avec retenue ; dizaines entières jusqu'à 100 ; compléments à 100 (dizaines) |
| 5 | Soustractions 2 chiffres avec retenue |
| 6 | Additions 3 chiffres avec retenues (≤ 1000) |
| 7 | Soustractions 3 chiffres avec retenues, y compris avec zéro (403 − 178) |
| 8 | (au-delà) Tables ×2, ×5, ×10, puis ×3, ×4 ; calcul mental +9/+11, +99 |
| 9 | (au-delà) Multiplication posée 2 chiffres × 1 chiffre ; problèmes à une étape |

Orthographe : niveau = liste (1 → 12 → …) × niveau Graphémo (• puis ••), puis **mots en phrase**, puis **phrase de dictée complète**.

```kotlin
class DifficultyController(var level: Int) {
    private val window = ArrayDeque<Boolean>()   // 10 dernières réponses (1er essai) hors échauffement
    private var itemsSinceChange = 0

    fun record(correct: Boolean) {
        window.addLast(correct); if (window.size > 10) window.removeFirst()
        itemsSinceChange++
        if (window.size < 10 || itemsSinceChange < 8) return   // hystérésis : pas de yo-yo
        val rate = window.count { it } / 10.0
        when {
            rate >= 0.90 -> { level++; reset() }      // trop facile -> on monte
            rate < 0.70  -> { level = maxOf(1, level - 1); reset() } // trop dur -> on descend
            // 0.70..0.90 : zone cible, on ne bouge pas
        }
    }
    private fun reset() { itemsSinceChange = 0; window.clear() }
}
```

- **Montée** : seulement si ≥ 90 % sur 10 items **et** que les faits/procédures du niveau courant sont au moins en boîte 3 (pas de montée sur un coup de chance). La montée est **célébrée** (« Nouveau territoire de chasse débloqué ! »).
- **Descente** : **silencieuse** (jamais affichée comme une rétrogradation). Elle se traduit par plus d'items de consolidation et des aides (exemple résolu, cadre à dix).
- **Mélange cible dans une session** : ~70 % d'items connus/révisions (réussite attendue ~90 %), ~30 % d'items nouveaux ou au niveau supérieur (réussite attendue ~60-70 %) → global ~80-85 %.
- **Échafaudage avant de descendre** : sur une procédure difficile, proposer d'abord une aide (ex. calcul posé avec colonnes guidées, retenue pré-dessinée) puis la retirer progressivement (estompage, cf. charge cognitive).
- **Test de positionnement** au premier lancement (5 minutes, présenté comme un « vol de reconnaissance », sans note) pour fixer le niveau de départ : additions avec retenue et soustractions en centaines → départ probable niveau 5-6 en calcul, mais **faits numériques à vérifier dès le niveau 1** (beaucoup d'enfants calculent juste mais lentement, en comptant).

---

## 5. Durée et structure d'une session, rythme quotidien

### 5.1 Recommandation

| Paramètre | Valeur recommandée | Justification |
|---|---|---|
| Durée d'une session | **10 minutes** (calcul **ou** dictée), max **15 min** | Attention soutenue limitée à 7 ans, baisse avec le temps passé ; Fuchs : 5 min de pratique de faits suffisent dans une séance. |
| Nombre d'items | **Calcul** : 25-30 faits ou ~12-15 si procédures posées. **Orthographe** : **15-20 mots** (dont 3 nouveaux max). | Un mot dicté + correction ≈ 20-40 s. |
| Sessions par jour | **1 de chaque matière** au plus (soit ~20 min d'écran éducatif par jour), idéalement à des moments différents | Espacement ; limiter le temps d'écran total (moyenne nationale des 6-8 ans déjà ~1 h 53/jour). |
| Jours par semaine | **5** (2 jours sans appli, ou « jours papier ») | Régularité > intensité ; consolidation par le sommeil. |
| Moment | Après le goûter ou avant les devoirs ; **jamais dans l'heure avant le coucher** | Écrans et sommeil. |

### 5.2 Structure type d'une session (10 min)

```
[0:00] Accueil (≤ 15 s) : le rapace compagnon, objectif du jour en 1 phrase
       ("Aujourd'hui : 3 nouveaux mots et 12 révisions").
       Choix offert (autonomie) : "Tu veux commencer par la chasse aux mots
       ou le vol des nombres ?" / choix du décor, du rapace qui accompagne.
[0:15] Échauffement : 2 items maîtrisés (réussite quasi certaine).
[0:45] Bloc 1 (~3 min) : révisions échues (dont les ratés d'hier) + 1er nouvel item en mode étude.
[3:45] Micro-pause (10-20 s) : animation courte non interactive (le faucon plane, la
       chouette se pose) + bilan "X mots réparés". Pas d'obligation de toucher l'écran.
[4:00] Bloc 2 (~3 min) : entrelacement révisions / nouveaux / réinsertions des ratés.
[7:00] Micro-pause.
[7:15] Bloc 3 (~2 min) : rattrapage des items ratés de la session + item de clôture facile.
[9:30] Bilan (≤ 30 s) : progrès concrets ("2 nouveaux mots sont devenus Poussins,
       5 mots ont pris leur envol"), la carte rapace débloquée si un palier est atteint,
       puis FIN claire : "À demain !". Pas de "encore une partie ?" automatique.
```

- **Arrêt au plafond** : une fois la session faite, l'appli propose des activités **hors écran** (« Va dessiner ton rapace préféré », « Écris 3 mots du jour sur ton cahier »). Un **mode libre** (rejouer sans algorithme) peut exister mais est **plafonné** par le parent (ex. 10 min de plus/jour) et ne débloque pas de récompenses.
- **Interruption** : la session peut être quittée à tout moment sans pénalité ; les réponses données sont conservées.
- **Pauses longues** : si l'enfant ne touche pas l'écran pendant 60 s, mettre en pause (pas de chrono qui tourne, pas de rappel sonore insistant).

---

## 6. Mécanismes de jeu : le juste dosage

### 6.1 Ce qui aide

| Mécanisme | Pourquoi | Mise en œuvre « rapaces » |
|---|---|---|
| **Progression visible de la maîtrise** | Compétence (SDT) ; rend l'apprentissage tangible. | Chaque mot/fait est un œuf → poussin → … → « Maître du ciel ». Une **volière** montre les oiseaux nés de tes mots. Une **carte du territoire** (calcul) dont les zones s'ouvrent par niveau. |
| **Récompenses liées à la maîtrise, prévisibles** | Récompense **informative** sur la compétence, ne mine pas la motivation intrinsèque. | **Encyclopédie des rapaces** : chaque nouveau palier de maîtrise (ex. 10 mots en boîte 4) débloque **une fiche rapace déterminée à l'avance** (faucon pèlerin : vitesse, envergure, cri, photo/illustration). L'enfant **voit** quelle fiche il débloque ensuite. Exploite sa passion (il en cite plus de 20). |
| **Récompenses inattendues et verbales** | Les récompenses inattendues ne produisent pas l'effet de surjustification. | De temps en temps, un « Tiens, un épervier est venu te voir ! » après un bel effort (pas aléatoire en contrepartie d'un achat, pas promis). |
| **Choix réels** | Autonomie (SDT). | Choix du rapace compagnon, de l'ordre des activités, du décor ; choix entre 2 « missions » équivalentes. |
| **Défis personnels** | Compétence, sans comparaison sociale. | « Bats ton record de mots réparés », « Mission : faire naître 3 poussins aujourd'hui ». |
| **Lien social** | Relatedness (SDT) ; rôle de l'adulte (GraphoGame). | Bouton « Montrer à papa/maman » : écran de fierté à partager ; le parent peut laisser un message vocal ou un autocollant. |
| **Feedback sonore/visuel doux** | Renforce sans distraire. | Cri de rapace bref pour une réussite, son neutre pour une erreur. |
| **Narration légère** | Engagement. | Un jeune rapace qui apprend à chasser (« chasser les mots », « calculer la distance du vol ») ; chapitres liés aux listes. |
| **Points d'effort** | Valoriser l'effort, pas le talent (Dweck). | « Plumes » gagnées par item **tenté** et par **erreur réparée**, pas seulement par réussite. Les plumes servent à personnaliser le nid (cosmétique uniquement). |

### 6.2 Ce qui nuit (à proscrire)

| À proscrire | Raison | Alternative |
|---|---|---|
| **Récompenses aléatoires type loot box / roue de la fortune / coffre surprise** | Renforcement à ratio variable, mécanisme proche du jeu d'argent ; l'attention se déplace vers le tirage. | Récompenses **déterministes**, annoncées, liées à la maîtrise. |
| **Chrono à rebours stressant / compte à rebours affiché** | Pression, charge cognitive, anxiété possible ; pousse au hasard. | Mesure silencieuse du temps (6.3). |
| **Vies, perte de points, punition, écran « GAME OVER »** | Peur de l'échec ; l'erreur devient à éviter plutôt qu'à exploiter. | Erreurs « réparées » qui rapportent. |
| **Séries (streaks) qui se cassent** (« Tu as perdu ta série de 12 jours ! ») | Pression, culpabilité, jeu par obligation. | Compteur **hebdomadaire** non punitif (« 4 jours d'entraînement cette semaine »), objectif 5/7 ; jours de repos prévus. |
| **Classements / comparaison sociale** | Un seul enfant ; et la comparaison mine la motivation des moins forts. | Comparaison avec soi-même. |
| **Dark patterns** (Radesky 2022) : personnage qui pleure si on part, boutons « quitter » cachés, « encore une partie » automatique, pubs, achats | Manipulation au détriment de l'enfant. | Bouton **Quitter** toujours visible ; fin de session claire ; aucune pub ni achat (appli gratuite et hors ligne). |
| **Notifications agressives** | Sollicitation, temps d'écran, conflit familial. | **Aucune notification** à l'enfant. Option parent : un rappel discret à heure fixe, désactivé par défaut. |
| **Récompenses promises pour chaque bonne réponse** (« 10 pièces par mot juste ») | Surjustification ; incite à éviter les items difficiles. | Points d'effort, paliers de maîtrise. |
| **Animations longues et sons pendant la réflexion** | Charge cognitive, attention détournée. | Animations **entre** les items, jamais pendant. Durée < 2 s sauf micro-pauses. |
| **Boutique / monnaie complexe** | Détourne vers l'économie du jeu. | Personnalisation cosmétique simple. |

### 6.3 Le chronomètre pour la fluence en calcul : **oui, mais invisible et bienveillant**

**Décision** :
- **Orthographe : pas de chrono du tout.** La vitesse de frappe n'est pas l'objectif.
- **Calcul — mode normal** : **temps de réponse mesuré silencieusement**, jamais affiché pendant la question. Il sert à (a) distinguer `CORRECT_FLUENT` / `CORRECT_SLOW` pour l'algorithme, (b) montrer au parent l'automatisation.
- **Calcul — mode « Défi du faucon pèlerin »** (optionnel, choisi par l'enfant, débloqué seulement quand ≥ 80 % des faits d'un niveau sont en boîte 4+) :
  - porte **uniquement sur des faits déjà maîtrisés** (on chronomètre l'automatisation, pas l'apprentissage) ;
  - durée **1 minute**, l'enfant fait le plus de faits possible ; **pas de compte à rebours visible**, juste un faucon qui traverse lentement le ciel (le temps est « montré » sans chiffres stressants) ;
  - **comparaison uniquement avec son propre record** ; un mauvais score n'est jamais commenté négativement (« Le vent était fort aujourd'hui ! ») ;
  - une erreur ne coûte rien ; le chrono ne se rallonge ni ne se raccourcit ;
  - limité à **1-2 défis par jour**.
- Cohérent avec Fuchs (la pratique rapide de faits aide) et avec les critiques de Boaler (éviter la menace et l'anxiété) : la vitesse est **une conséquence de la maîtrise**, mesurée et fêtée, pas exigée.

---

## 7. Rôle du parent

### 7.1 Accès

Espace parent protégé (code à 4 chiffres ou question « Combien font 37 × 6 ? » — pas un simple appui long, que l'enfant découvrira). Toutes les données restent **sur l'appareil** (hors ligne) ; export/import en fichier JSON pour sauvegarde.

### 7.2 Tableau de bord

| Bloc | Contenu | Utilité |
|---|---|---|
| **Cette semaine** | Jours d'entraînement, minutes par jour (barres), nombre d'items, taux de réussite au 1er essai | Régularité, temps d'écran |
| **Liste de mots en cours** | Pour chacun des 10 mots : état (œuf → maître), nb d'erreurs, dernière erreur saisie (« *aujourdui* ») | Préparer la dictée du vendredi |
| **Mots à revoir** | Items coriaces (`isLeech`) et mots ratés ≥ 2 fois cette semaine, avec **le type d'erreur** (lettre muette, accent, son mal transcrit, homophone) | **Travailler sur papier** ces mots-là |
| **Faits numériques** | Grille (ex. tableau d'addition 0-10 × 0-10) colorée : non vu / en cours / juste mais lent / automatisé | Voir d'un coup d'œil ce qui est automatisé |
| **Procédures** | Taux par type (`sub_3d_3d_borrow_zero`…) + erreurs typiques (« oublie la retenue : 6 fois ») | Savoir quoi réexpliquer |
| **Progression longue** | Courbe du nombre d'items maîtrisés au fil des semaines | Motivation du parent, recul |
| **Alertes douces** | « Taux de réussite < 70 % trois jours de suite : la difficulté a été baissée » ; « Plus de 20 révisions en retard » | Intervenir si besoin |

Afficher **peu de chiffres** et des **actions suggérées** (« À faire ce soir sur papier : écrire *beaucoup*, *aujourd'hui*, *monsieur* »).

### 7.3 Ajout d'une nouvelle liste chaque semaine

Écran « Nouvelle liste » (doit prendre < 3 minutes) :

1. Numéro / thème de la liste (ex. « 13 — La lettre l »), date de la dictée en classe (optionnelle).
2. Saisie des mots niveau • puis •• (champ par mot, avec l'article si la liste l'indique : « un élève »).
3. Pour chaque mot, l'appli **propose** automatiquement les parties difficiles (lettres muettes finales, accents, doubles consonnes, *h*, *ph*, *œ*, *eau*…) ; le parent valide ou corrige d'un appui sur les lettres.
4. **Test de prononciation** : bouton ▶ pour écouter la synthèse vocale ; si elle prononce mal (homographes, noms propres, liaisons), bouton 🎤 pour **enregistrer sa propre voix** (fichier local).
5. Phrase-exemple optionnelle (proposée à partir d'un modèle sur le thème des rapaces, modifiable) : « Le faucon vole **beaucoup** au-dessus de la forêt. »
6. Option : saisie des **phrases de dictée** de la semaine (comme celles du contexte) pour le mode « dictée de phrases ».
7. Option : réglage du niveau visé (• seul, ou • et ••).

Pré-charger les **12 listes déjà apprises** (fichier `00-contexte-enfant.md`) dans l'état « à vérifier » : elles seront testées et classées par l'algorithme lors des premières sessions (positionnement), sans tout réintroduire comme nouveau.

### 7.4 Réglages parent

Durée de session (5/10/15 min), nombre de nouveaux items par jour, niveau de départ en calcul, voix (TTS / voix enregistrée), clavier (lettres seules ou accents en accès direct), police, activation du défi chrono, plafond du mode libre, rappels.

### 7.5 Le parent, facteur d'efficacité

La méta-analyse GraphoGame montre que **l'accompagnement par un adulte** est le seul facteur qui module l'effet. Conseils à afficher dans l'appli (1 par semaine) : s'asseoir à côté de lui de temps en temps, commenter les progrès (« Tu te souviens, tu ne savais pas *beaucoup* lundi ! »), faire écrire à la main les mots à revoir, parler des rapaces débloqués.

---

## 8. Spécificités de la dictée sur écran

### 8.1 Synthèse vocale française hors ligne (Android)

- API standard `android.speech.tts.TextToSpeech` avec `Locale.FRANCE` :
  - au démarrage, vérifier `isLanguageAvailable(Locale.FRANCE)` ; si les données manquent, lancer `TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA` (nécessite une connexion **une seule fois**) ou guider le parent : *Paramètres → Accessibilité / Système → Synthèse vocale → moteur Google (Speech Services by Google) → installer les données vocales « Français (France) »* (chemin variable selon les appareils) ;
  - choisir une voix hors ligne : parcourir `tts.voices` et prendre une voix `locale == fr_FR` avec `!isNetworkConnectionRequired` ;
  - débit **0,8 à 0,9** (`setSpeechRate`), ton normal ;
  - générer à l'avance des fichiers audio (`synthesizeToFile`) pour chaque mot/phrase lors de l'ajout de la liste → latence nulle et cache durable.
- L'API **ML Kit GenAI Text-to-Speech** (fr-FR) existe mais n'est disponible que sur certains appareils récents : ne pas en dépendre.
- **Voix enregistrée par le parent** : option recommandée pour les mots mal prononcés et pour le côté affectif. Stocker en `.ogg`/`.m4a` local.
- Pièges : homographes (« les poules **couvent** » / « un **couvent** »), liaisons, « plus » ([ply]/[plys]), mots avec apostrophe, « ils/elles sont » (dicter « ils sont » et préciser à l'écran si besoin). Toujours **faire écouter au parent** avant validation.
- **Comment dicter un mot** : 1) le mot seul, 2) une phrase-contexte (« *beaucoup* : le faucon chasse beaucoup »), 3) le mot seul à nouveau. Bouton **Réécouter** illimité (le nombre de réécoutes est enregistré : > 2 réécoutes = `CORRECT_SLOW`, information pour le parent, pas une pénalité visible). Bouton **Lentement** (syllabé).

### 8.2 Clavier adapté

**Clavier intégré à l'appli** (pas le clavier système : pas d'autocorrection, pas de suggestions qui donneraient la réponse, pas d'émojis, pas de dictée vocale).

- Disposition **AZERTY** (celle qu'il retrouvera à l'école et sur ordinateur), touches **grandes** (≥ 48 dp), **minuscules affichées** (il écrit en minuscules à l'école).
- **Rangée de lettres spéciales toujours visible** au-dessus : `é è ê à ù ç â î ô œ ë ï` + `'` (apostrophe) + `-` (trait d'union) + **espace** large. Alternative possible : appui long sur `e` → `é è ê ë` (comme les claviers usuels), mais pour un enfant de 7 ans la **rangée visible** est plus simple et rend l'accent **visible comme un choix** (bon pour l'apprentissage, la liste 10 porte sur les accents). Réglage parent pour passer à l'appui long plus tard.
- Pas de majuscule automatique ; bouton majuscule disponible pour les phrases (début de phrase, noms propres « Tao », « Lila »).
- Retour arrière, **validation explicite** par un gros bouton « ✓ » (pas de validation automatique).
- Retour sonore/visuel discret à chaque appui ; pas de prévisualisation agrandie qui gêne.

### 8.3 Saisie lettre par lettre ou mot entier ?

**Recommandation : saisie du mot entier, puis validation.**
- Le rappel de la **forme complète** est ce qu'on veut entraîner (mémoire orthographique = lettres + ordre) ; corriger lettre par lettre en direct revient à guider l'enfant pas à pas et annule l'effet de test, et chaque lettre fausse affichée est une exposition à une forme fautive.
- **Exception — mode « découverte »** (boîte 0, premier contact avec un mot, ou item coriace) : saisie guidée avec des **cases** (une par lettre, le nombre de lettres visible) et correction immédiate de chaque lettre (la lettre fausse **n'apparaît pas**, la case tremble légèrement, l'enfant réessaie ; au 2e échec, la bonne lettre s'affiche en couleur). C'est un échafaudage, retiré dès que le mot passe en boîte 1.
- Option intermédiaire (niveau 2 d'aide) : afficher le **nombre de lettres** sans les cases, ou les **lettres sûres** (phonétiquement transparentes) et ne demander que la **partie difficile** (« au_ourd'_ui »). Utile pour les items coriaces.

### 8.4 Tolérance aux erreurs de saisie

Normaliser avant comparaison :
- espaces en début/fin et espaces multiples ignorés ;
- apostrophes `’` `'` `ʼ` équivalentes ; tirets `‐ – -` équivalents ;
- **majuscule** en début de mot ignorée pour les mots isolés (comptée dans les phrases, mais message distinct : « N'oublie pas la majuscule ! » et ce n'est pas compté comme erreur d'orthographe lexicale) ;
- `œ` et `oe` : accepter `oe` en **NEAR_MISS** au début (« On écrit le o et le e collés : œ »), puis exiger `œ` quand le mot est en boîte ≥ 3 (sœur est dans la liste 12).

**Ne pas tolérer** (ce sont des erreurs d'orthographe à travailler) : accents manquants ou faux (→ `NEAR_MISS` si c'est la seule erreur, message ciblé « Il manque un accent »), lettres muettes, doubles consonnes, homophones.

**Erreurs de frappe probables** (lettre voisine sur le clavier, ex. `beaucoup` → `beaucoip`, et le mot est en boîte ≥ 4) : afficher « Vérifie ton mot avant de valider ? » **avant** de corriger, une seule fois — l'enfant peut se relire et corriger (auto-correction). Ne pas le faire pour les mots en boîte < 4 (on ne sait pas distinguer faute de frappe et faute d'orthographe).

**Calcul de l'écart** : distance de Levenshtein + alignement lettre à lettre pour localiser la zone fautive et la classer (`accent`, `lettre_muette`, `double_consonne`, `graphie_son` [ex. *o/au/eau*], `homophone`, `inversion`, `omission`). Classement stocké dans `errorPattern` pour le parent et le feedback.

**Articles** (« un élève », « la maîtresse ») : dicter avec l'article, demander d'écrire **le nom avec son article** (les listes Graphémo les incluent ; l'accord et l'élision « l'école » sont des apprentissages). Si l'enfant écrit le nom juste mais oublie l'article : `NEAR_MISS` avec message « Et le petit mot devant ? ». Réglage parent pour désactiver.

### 8.5 Du mot à la phrase de dictée

Progression : mot isolé → mot dans une phrase à trou (la phrase est écrite, l'enfant tape le mot dicté) → **phrase complète** (comme les dictées de classe). Pour les phrases :
- dicter la phrase entière, puis groupe de mots par groupe de mots (2-4 mots), puis relire en entier ;
- corriger **par mot** (vert = juste, souligné = à revoir), avec l'algorithme appliqué à chaque **mot de la liste** et à chaque **point de grammaire** (accord pluriel « les élèves regardent ») comme items séparés ;
- **relecture guidée** avant validation (« Vérifie : les mots au pluriel ont-ils leur *s* ? Le verbe avec *ils* finit-il par *-nt* ? ») — l'enfant sait mettre au pluriel (contexte), c'est l'occasion d'entraîner la vigilance orthographique.

### 8.6 L'écriture manuscrite reste complémentaire (indispensable)

- La recherche montre un avantage de l'**écriture à la main** sur la frappe pour mémoriser lettres et orthographe chez l'enfant tout-venant (trace motrice supplémentaire) ; la dictée en classe est **manuscrite**.
- L'appli est l'outil de **répétition espacée et de diagnostic** (quels mots, quand) ; le **papier** est l'outil de **consolidation motrice** et de transfert.
- Concrètement :
  - après chaque session, l'appli affiche 2-3 « **mots à écrire sur le cahier** » (ceux ratés aujourd'hui), avec la consigne *Regarde – Cache – Écris – Vérifie* ;
  - un mode « **dictée papier** » : l'appli dicte (TTS) les mots ou la phrase, l'enfant écrit sur papier, puis l'appli montre la correction et l'enfant (ou le parent) coche juste/faux pour chaque mot → l'algorithme est mis à jour comme pour une saisie clavier. Ce mode est idéal la veille de la dictée en classe ;
  - le parent voit dans le tableau de bord les mots à faire écrire.
- Option ultérieure : saisie au doigt/stylet avec reconnaissance d'écriture hors ligne (ML Kit Digital Ink Recognition propose le français, modèle téléchargeable une fois) — à évaluer : la reconnaissance d'écriture d'enfant est imparfaite et une erreur de reconnaissance comptée comme faute serait très frustrante. Ne pas en faire la v1.

---

## 9. Sources

### Piliers de l'apprentissage, CSEN, Kalulu
- Dehaene, *Fondements cognitifs des apprentissages scolaires*, Collège de France, cours n°3 : https://www.college-de-france.fr/media/stanislas-dehaene/UPL8196986955284719122_Cours_3_Fondements_cognitifs_des_apprentissages_scolaires.pdf
- Les quatre piliers de l'apprentissage (synthèse circonscription Lyon) : https://meyzieu-decines.circo.ac-lyon.fr/spip/IMG/pdf/les_quatre_piliers_de_l_apprentissage_stanislas_dehaene.pdf
- Les 4 piliers (académie de Normandie) : https://prim27.ac-normandie.fr/IMG/pdf/les-4-piliers-de-lapprentissage.pdf
- Fiche sciences cognitives, Université de Lorraine : https://sup.univ-lorraine.fr/files/2025/06/fs_sciences_cognitives.pdf
- Wooclap, Les 4 piliers de l'apprentissage par S. Dehaene : https://www.wooclap.com/fr/blog/les-4-piliers-de-lapprentissage-par-stanislas-dehaene/
- Potier Watkins, résumé e-FRAN (Kalulu) : https://e-fran.education.gouv.fr/wp-content/uploads/2023/03/POTIER_WATKINS_Cassandra_resume.pdf
- Potier Watkins & Dehaene (2024), *Journal of Experimental Education*, Kalulu Phonics : https://informahealthcare.com/doi/abs/10.1080/00220973.2023.2173129 (DOI 10.1080/00220973.2023.2173129)
- Potier Watkins, Dehaene et al., résultats ELAN : https://www.unicog.org/publications/Potier%20Watkins%20Dehaene%20Elan%20results%20JLCE-D-19-00001.pdf
- La pédagogie Kalulu : https://onlit.org/wp-content/uploads/2024/12/La-pedagogie-Kalulu.pdf
- Note du CSEN (2022, expérimentation randomisée « Bien Joué ») : https://www.csen.education.gouv.fr/wp-content/uploads/2025/11/5e065b01-2d3c-443a-bd65-bdf9bd96d035-NoteCSEN202207v2.pdf

### Effet de test, espacement, Leitner / SM-2
- Karpicke, Blunt & Smith (2016), retrieval practice chez l'enfant : https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4786565/
- Frontiers in Psychology (2016) : https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.00350/full
- Franzoi et al. (2025), retrieval et espacement à l'école primaire : https://www.frontiersin.org/articles/10.3389/fpsyg.2025.1632206/full
- Successive relearning (Rawson, Dunlosky) : https://journals.sagepub.com/doi/full/10.1177/09637214221100484
- Guide Dunlosky et al., successive relearning : https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf
- Rawson et al. : https://link.springer.com/10.3758/s13421-016-0606-y et https://link.springer.com/article/10.3758/s13423-013-0434-z
- Retrievalpractice.org, successive relearning : https://www.retrievalpractice.org/archive/2018/successive-relearning
- Algorithme SM-2 (SuperMemo, miroir) : https://www.gwern.net/docs/www/www.supermemo.com/89c4aa4e8e1fada3b52b9f6ceccda5a327f56037.html
- FAQ Anki sur l'algorithme : https://docs.ankiweb.net/ar/faqs/what-spaced-repetition-algorithm

### Entrelacement
- Rohrer et al. (2014), Psychonomic Bulletin & Review : https://link.springer.com/article/10.3758/s13423-014-0588-3
- Rohrer et al. (2020), essai randomisé (IES/WWC) : https://ies.ed.gov/ncee/wwc/Study/88770
- Rohrer (2019) : https://www.gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf

### Erreur, feedback, hypercorrection
- Metcalfe, apprendre de ses erreurs : https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415
- Hypercorrection : https://en.wikipedia.org/wiki/Hypercorrection_(psychology)
- Learning from Errors (Wesleyan) : https://wesleyan.edu/ofcd/resources/OFCD%20Resource%20Docs/Learning%20from%20Errors.pdf

### Difficulté optimale
- Wilson et al. (2019), The Eighty Five Percent Rule, *Nature Communications* : https://pmc.ncbi.nlm.nih.gov/articles/PMC6831579
- Université d'Arizona, communiqué : https://news.arizona.edu/news/learning-optimized-when-we-fail-15-time

### Orthographe
- Eduscol, copie et mémoire orthographique : https://eduscol.education.fr/document/14224/download
- Guide « Pour enseigner la lecture et l'écriture au CP » (Eduscol) : https://eduscol.education.fr/media/1508/download
- Eduscol, Lecture-écriture CE1 : https://cache.media.eduscol.education.fr/file/Cycle_2/17/5/Livre_Lecture-ecriture_2019_CE1_web_1173175.pdf
- Brown (1988) et effet d'exposition aux fautes (chapitre Springer) : https://rd.springer.com/chapter/10.1007/978-94-017-3054-9_9
- Mémoire des orthographes erronées : https://dx.doi.org/10.3758/s13421-015-0551-1
- Cover-Copy-Compare, revue : https://pmc.ncbi.nlm.nih.gov/articles/PMC6743511
- CCC, comparaison de stratégies : https://core.ac.uk/works/44712214
- CCC, essai CE2 (Syracuse) : https://surface.syr.edu/etd/1287
- Écriture manuscrite vs frappe (Perea et al.) : https://www.uv.es/mperea/HandwritingJECP.pdf
- Étude 2025, Reading and Writing : https://link.springer.com/article/10.1007/s11145-025-10703-2
- Cerni et al. (2025), Learning & Instruction : https://iris.unife.it/retrieve/6df1edf0-ab98-4533-aa72-8b9758e68344/2025_Cerni_et_al_Learning%26amp%3bInstruction.pdf
- Longcamp et al., écriture et reconnaissance des lettres : https://pmc.ncbi.nlm.nih.gov/articles/PMC4710970

### Calcul et fluence
- Fuchs et al. (2013), pratique rapide vs non rapide au CP : https://pmc.ncbi.nlm.nih.gov/articles/PMC3779611
- Bailey, Fuchs et al. (2018), suivi : https://www.gwern.net/doc/psychology/2018-bailey.pdf
- Number Rockets (Blueprints) : https://www.blueprintsprograms.org/programs/829999999/number-rockets/
- KQED MindShift, débat sur les exercices chronométrés : https://www.kqed.org/mindshift/61712/do-math-drills-help-children-learn
- Education Week (2024), chrono et anxiété : https://www.edweek.org/teaching-learning/do-timed-tasks-really-worsen-math-anxiety/2024/08
- Stanford (Boaler) : https://news.stanford.edu/stories/2015/01/math-learning-boaler-012915

### Charge cognitive, attention
- Cognitive Load Theory (TEA, Texas) : https://tea.texas.gov/texas-educators/certification/educator-testing/cognitive-load-theory.pdf
- Kalyuga, Chandler & Sweller (1999) : https://tecfa.unige.ch/tecfa/teaching/methodo/Kalyuga99.pdf
- Castro-Alonso et al. (2020) : https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870
- Quantifying attention span across the lifespan (2023) : https://www.frontiersin.org/articles/10.3389/fcogn.2023.1207428
- Attention soutenue chez l'enfant : https://pmc.ncbi.nlm.nih.gov/articles/PMC3508142 et https://pmc.ncbi.nlm.nih.gov/articles/PMC10432573

### Motivation
- Lepper, Greene & Nisbett (1973) : https://typeset.io/pdf/undermining-children-s-intrinsic-interest-with-extrinsic-3qn44yqiou.pdf
- Deci, Koestner & Ryan (1999), méta-analyse : https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf
- Effet de surjustification : https://en.wikipedia.org/wiki/Overjustification_effect
- Autodétermination et apprentissage par le jeu (Tampere PlayLab) : https://blogs.tuni.fi/playlab/game-research-highlights/self-determination-theory-in-game-based-learning/
- SDT et jeux éducatifs : https://link.springer.com/article/10.1007/s10212-023-00734-0
- Mueller & Dweck (1998) : https://www.columbia.edu/cu/psychology/courses/3615/Readings/Mueller_Dweck.pdf

### Applis éducatives
- McTigue et al., méta-analyse GraphoGame : https://www.frontiersin.org/articles/10.3389/feduc.2020.00132
- NFER/EEF, évaluation GraphoGame Rime : https://www.nfer.ac.uk/media/idlhbicn/graphogame_rime_evaluation_report_and_executive_summary.pdf
- GraphoGame, PeerJ : https://peerj.com/articles/15499
- Lalilo, publications de recherche : https://ressources.lalilo.com/Publications+de+recherche+Lalilo.pdf
- Lalilo, présentation L. Gelin (essai randomisé 2024-2025) : https://ia-edu.lis-lab.fr/doc/diapos/IA-EDU%20-%20Lucile%20Gelin%20-%2030.06.25.pdf

### Écrans, design manipulateur, récompenses aléatoires
- Vie-publique, rapport de la commission écrans (avril 2024) : https://www.vie-publique.fr/en-bref/293980-exposition-des-enfants-aux-ecrans-29-propositions-remises-lelysee
- Rapport complet : https://www.vie-publique.fr/files/rapport/pdf/293978.pdf
- Santé publique France, temps d'écran des 3-11 ans (Enabee) : https://www.santepubliquefrance.fr/presse/2025/temps-d-ecran-des-enfants-de-3-a-11-ans-un-usage-precoce-quotidien-et-marque-par-les-inegalites-sociales
- Ministère, enfants et écrans : https://solidarites.gouv.fr/enfants-et-ecrans-des-risques-sanitaires-reels-un-accompagnement-necessaire
- Radesky et al. (2022), designs manipulateurs dans les applis pour enfants : https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/
- Loot boxes et ratio variable : https://link.springer.com/10.1038/s41598-022-21222-3 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6599795 ; https://lboro.ac.uk/news-events/news/2022/november/loot-box-report-emotional-financial-harm-children/

### Android, synthèse vocale
- Android Developers Blog, introduction à TextToSpeech (installation des données de langue) : https://android-developers.googleblog.com/2009/09/introduction-to-text-to-speech-in.html
- ML Kit GenAI Text-to-Speech : https://developers.google.com/ml-kit/genai/text-to-speech/android
- Speech Services by Google (téléchargement des voix hors ligne) : https://9to5google.com/2021/11/09/speech-services-by-google-reaches-10-billion-play-store-downloads/

---

### Limites de ce document
- Pas d'essai contrôlé trouvé sur le système de Leitner chez l'enfant : les intervalles proposés sont un **choix de conception** fondé sur la recherche générale (espacement, réapprentissage successif, SM-2). À ajuster avec les données réelles de l'enfant (le tableau de bord permettra de voir si les mots en boîte 4-5 sont bien retenus).
- La « règle des 85 % » vient de modèles de tâches simples ; 80-85 % est une cible raisonnable, pas une loi.
- Le seuil de fluence (3 s) et les durées de session sont des recommandations pratiques, à moduler selon l'enfant.
- Les études sur les applis montrent des effets petits et dépendants du contexte : l'**accompagnement du parent** et le **papier** restent essentiels.
