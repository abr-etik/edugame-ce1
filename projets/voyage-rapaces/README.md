# Le Grand Voyage des Rapaces 🦅

Jeu éducatif pour un enfant de CE1 : **calcul** (mental et posé) et **dictée** (listes Graphémo), sur le thème des rapaces et des animaux du monde. Application web installable (PWA) qui fonctionne **hors connexion**, sans compte ni abonnement.

## Installer sur un téléphone Android

1. Ouvrir dans **Chrome** : https://abr-etik.github.io/edugame-voyage-rapaces/projets/voyage-rapaces/
2. Menu ⋮ › **Ajouter à l'écran d'accueil** (ou « Installer l'application »).
3. Pour la voix hors connexion : Paramètres Android › Système › Langue et saisie › Synthèse vocale › moteur Google › ⚙️ › Installer les données vocales › **Français (France)**.

Après la première ouverture, tout fonctionne sans Internet.

## Espace parent

Sur l'écran d'accueil, **appui long (1,5 s) sur la roue dentée ⚙️**, puis répondre à une multiplication.

Dans l'espace parent, on peut :
- choisir la liste de la semaine ;
- choisir la méthode de soustraction posée (compensation ou emprunt) ;
- ouvrir des chapitres de calcul ;
- suivre les progrès ;
- remplacer une phrase de dictée ou ajouter une liste ;
- exporter ou importer la sauvegarde.

## Principes pédagogiques

- Séances courtes, pas de chronomètre.
- **Répétition après erreur.** Un mot raté revient dans la séance. Il devient ensuite un « animal à retrouver », qui revient les jours suivants (répétition espacée).
- Correction lettre par lettre, puis « Regarde, cache, écris ».
- Cahier des charges du jeu : [`docs/cahier-des-charges.md`](docs/cahier-des-charges.md). Les connaissances générales (programme, pédagogie, game design) sont dans [`ressources/`](../../ressources/).

## Technique

HTML, CSS et JavaScript (modules ES), sans étape de compilation. Les données restent dans le `localStorage` du téléphone.

Après toute modification d'un fichier, régénérer le service worker :

```bash
python3 tools/build_sw.py
```

Toutes les commandes se lancent depuis ce dossier (`projets/voyage-rapaces/`). Si l'on modifie les listes (`ressources/donnees/`, `tools/phrases_exemples.txt` ou `tools/dictees.txt`), lancer aussi cette commande avant :

```bash
python3 tools/build_data.py
```

Crédits : listes de mots Graphémo CE1-CE2 (MDI 2023), thème 1. Polices Andika et Playwrite France Moderne (licence SIL OFL).
