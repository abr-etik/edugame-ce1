# Projet CE1 — jeux éducatifs

Applications éducatives pour un enfant de CE1, avec les connaissances qui servent à les concevoir.

## Organisation

```
ressources/          Savoirs communs à tous les projets
  00-contexte-enfant.md       Ce que l'enfant sait, ses listes et dictées de classe
  01-programme-ce1.md         Programme officiel et progressions (calcul, orthographe)
  02-pedagogie-cognitive.md   Mémorisation, répétition espacée, gestion des erreurs
  03-game-design.md           Bonnes pratiques et recettes de game design pour enfants
  04-analyse-mathisse.md      Analyse du jeu de calcul Mathisse, modèle choisi par le parent
  05-fautes-plausibles.md     Typologie des erreurs (Catach) et fabrication de fautes plausibles
  donnees/                    Données réutilisables (listes Graphémo, thème 1)

projets/             Une application par dossier, chacune autonome
  voyage-rapaces/             Le Grand Voyage des Rapaces : calcul et dictée
  mots-en-vol/                Mots en vol : orthographe des mots de la semaine
```

Chaque projet a son propre `README.md` (installation, fonctionnement) et son dossier `docs/` (cahier des charges).

## Projets

| Projet | Matières | Lien |
|---|---|---|
| [Le Grand Voyage des Rapaces](projets/voyage-rapaces/) | Calcul, dictée | https://abr-etik.github.io/edugame-ce1/projets/voyage-rapaces/ |
| [Mots en vol](projets/mots-en-vol/) | Orthographe | https://abr-etik.github.io/edugame-ce1/projets/mots-en-vol/ |

## Ajouter un projet

1. Créer `projets/<nom>/` avec son propre `index.html`. Tous les chemins doivent être relatifs.
2. S'il fonctionne hors ligne, nommer ses caches avec un préfixe propre au projet. Le Voyage des Rapaces utilise `voyage-`. Tous les projets partagent la même adresse : un service worker ne doit effacer que ses propres caches. La même règle vaut pour les clés `localStorage`.
3. Lire les données communes dans `ressources/donnees/`, et ajouter le projet à la page d'accueil `index.html` et au tableau ci-dessus.
