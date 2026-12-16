# Portfolio — Himad Touré

Site statique fait avec [Astro](https://astro.build), publié sur GitHub Pages :
**https://thk-info.github.io/Portfolio/**

## Lancer le site en local

Il faut [Node.js](https://nodejs.org) 22.23 ou plus récent.

```powershell
npm install        # une seule fois
npm run dev        # site sur http://localhost:4321/Portfolio/
```

Pour tester la version finale : `npm run build` puis `npm run preview`.
Pour vérifier les liens : `npm run build` puis `npm run check-links`.

## Où se trouve quoi

| Je veux modifier… | Fichier |
| --- | --- |
| Les textes de l'accueil | `src/data/accueil.yaml` |
| « À propos » | `src/data/a-propos.yaml` |
| Le parcours (formation, emplois, à venir) | `src/data/parcours.yaml` |
| La page d'un stage | `src/content/stages/<nom>.md` |
| Les compétences et outils | `src/data/competences.yaml` |
| La phrase de « Autres réalisations » | `src/data/autres-realisations.yaml` |
| Le projet professionnel | `src/data/projet-professionnel.yaml` |
| Le texte de la page Contact | `src/data/contact.yaml` |
| E-mail, LinkedIn, téléphone, CV | `src/data/coordonnees.yaml` |
| Le menu et le pied de page | `src/data/site.yaml` |
| Les petits textes des pages Projets et Homelab, le bandeau Homelab | `src/data/pages.yaml` |
| Un projet | `src/content/projets/<nom>.md` |
| Une entrée du homelab | `src/content/homelab/<nom>.md` |
| Couleurs, polices, espacements | `src/styles/tokens.css` (un seul fichier) |
| La photo de « À propos » | `src/assets/photos/` (nom dans `a-propos.yaml`, clé `photo`) |
| Images des projets, du stage, du homelab | `src/assets/projets/`, `src/assets/stage/`, `src/assets/homelab/` |

## Modifier un texte

1. Ouvrir le fichier `.yaml` de la page (tableau ci-dessus).
2. Changer le texte entre les guillemets. `**mot**` met en gras, `[texte](https://lien)` crée un lien.
3. Enregistrer : avec `npm run dev`, la page se met à jour toute seule.

Si un texte contient `:` ou commence par un caractère spécial, gardez-le entre guillemets `"…"`.

### Les passages à compléter

Tout passage écrit entre crochets avec **à compléter**, **à préciser**, **à confirmer**, **à vérifier** ou **à faire**
(par exemple `**\[À compléter : …\]**`) **n'est jamais affiché**. Il est retiré à la compilation et listé dans le terminal :

```
[portfolio] Masqué (projets/checkci.md) : [À préciser : seul ou avec d'autres stagiaires]
```

Pour publier l'information : remplacez le crochet par le vrai texte. Une section de projet qui ne contient
que des marqueurs (par exemple « Les difficultés ») disparaît de la page tant qu'elle n'est pas remplie.

## Ajouter un projet

Créer un fichier dans `src/content/projets/`, par exemple `src/content/projets/opendata-musees.md`.
Le nom du fichier devient l'adresse de la page : `/projets/opendata-musees`.

```markdown
---
titre: Analyse de la fréquentation d'un musée
type: Projet de données                 # affiché au-dessus du titre (écrire « Projet », pas « SAÉ »)
resume: Une phrase pour la carte du projet.
date: 2025-12-01                        # sert au tri
periode: BUT 1, décembre 2025           # date affichée dans la fiche
statut: Terminé                         # ou « En cours »
cadre: en équipe                        # facultatif
ordre: 6                                # position dans la liste (1 = en premier)
image: ../../assets/projets/opendata.png   # facultatif, image dans src/assets/projets/
image_alt: Description de l'image pour les lecteurs d'écran
outils: [Python, pandas, matplotlib]
competences: [programmer]               # administrer, connecter, programmer, securiser
depot_github: https://github.com/thk-info/opendata-frequentation-musees
reference_sae: SAÉ 1.05                 # affiché seulement dans la fiche
brouillon: false                        # true = la page n'est pas publiée

# Présentation sur la page Projets :
photo: ../../assets/projets/ma-photo.webp  # photo sur fond sombre (facultative)
photo_alt: Description de la photo
disposition: cote                       # cote = texte à côté ; superpose = texte posé sur la zone vide de la photo
points: [VLSM · 9 VLANs, NAT/PAT]       # points clés affichés en mono
autre: false                            # true = listé sur « Autres réalisations » au lieu de Projets
# Liens en plus du dépôt GitHub, dans la partie « Ressources »
ressources:
  - { texte: Documentation (PDF), url: https://… }
---

## Contexte et objectif

…

## Architecture et fonctionnement

![Schéma de l'architecture](../../assets/projets/mon-schema.png)

## Réalisation technique

### Mon rôle

…

### Ce que j'ai réalisé

- …

## Bilan

### Les difficultés

…

### Le résultat

…
```

- Le compteur en bas de la page Projets se calcule tout seul (projets publiés, sans les brouillons).
- Les parties `##` sont **numérotées automatiquement** (01 Le projet en un regard, 02, 03…).
  Une partie vide disparaît et la numérotation se décale. N'écrivez que les parties utiles.
- Les schémas sont affichés dans un cadre clair, sans filtre : gardez leur fond blanc.
- La partie **Ressources** apparaît dès que `depot_github` ou `ressources` est rempli.
- Pour relier un projet depuis la page Compétences, ajouter `lien: <nom-du-fichier>` dans `competences.yaml`.

## Ajouter une entrée au homelab

Même principe, dans `src/content/homelab/`. Le fichier `exemple.md` sert de modèle : copiez-le,
renommez-le, remplissez l'en-tête et passez `brouillon` à `false`. Tant qu'aucune entrée n'est publiée,
la page Homelab affiche « Bientôt ».

## La photo de l'accueil

Déposer une photo détourée (fond transparent, de la tête à la taille) dans
`public/images/moi-detoure.png`. Tant qu'elle n'existe pas, un emplacement en pointillés est affiché.
Les textes de l'accueil (nom, titre, fiche de disponibilité) sont dans le bloc `hero:` de `src/data/accueil.yaml`.

Images de décor (bloc `decor:`) : `antenne: true/false` affiche ou masque l'antenne derrière « TOURÉ » ;
`switch: true/false` fait de même pour le switch à gauche de « HIMAD » (fichier `public/images/accueil-switch.webp`).

## Le parcours

`disposition: centree` (câble au centre, étapes alternées) ou `disposition: fil` (fil sobre, dates à gauche).
Dans `src/data/parcours.yaml`, chaque étape est un « port » sur le câble. Ajoutez un élément dans
`formation`, `experiences` ou `a_venir` (dessiné en pointillés). `actuel: true` allume la LED de l'étape en cours.

## Ajouter un stage

Créer `src/content/stages/<nom>.md` (modèle : `stage-artci.md`). La page s'affiche à `/parcours/<nom>` ;
dans `parcours.yaml`, ajouter `stage: <nom>` à l'étape : son résumé et le lien « Voir le stage >> » apparaissent.
`captures: true` affiche les captures listées dans `parcours.yaml` (`page_stage.captures`), si les fichiers
sont dans `src/assets/stage/`. Vérifiez qu'aucune capture ne montre d'adresse IP ou d'information interne.

## Autres réalisations

La page se remplit toute seule : un projet dont l'en-tête contient `autre: true` y apparaît dès qu'il est publié.
Tant qu'il n'y en a aucun, la phrase de `autres-realisations.yaml` est affichée.

## Options de mise en page (version 4)

| Réglage | Fichier | Valeurs |
| --- | --- | --- |
| Section Bienvenue de l'accueil | `src/data/accueil.yaml` → `bienvenue.disposition` | `colonnes` (active) ou `centree` |
| Page Compétences | `src/data/competences.yaml` → `disposition` | `editorial` (active) ou `bandeau` |
| Parcours | `src/data/parcours.yaml` → `disposition` | `centree` (active) ou `fil` |

## Mes dessins (page À propos)

1. Déposer les images dans `ressource/dessins/` (à côté du dossier `Portfolio`).
2. Lancer `npm run dessins` : les images sont converties en WebP dans `src/assets/dessins/`.
3. La galerie « Mes dessins » apparaît toute seule. Tant que le dossier est vide, elle reste masquée.

## Captures d'écran d'un projet

Dans l'en-tête du projet : `captures:` (image, alt, légende), affichées dans un cadre d'écran,
et `visuel_page:` pour une image en tête de la page du projet seulement (la page Projets garde `photo`).
Vérifiez avant tout ajout qu'aucune capture ne montre d'adresse IP ou d'information interne.

## Le globe de l'accueil

Le globe lit `public/globe/terre.json` (contours des terres, Natural Earth 1:110m, domaine public).
Ce fichier est déjà dans le dépôt ; pour le régénérer : `npm run terre` (utilise `world-atlas` et `topojson-client`,
installés en dépendances de développement). La vitesse se règle dans `src/components/Bienvenue.astro` (`<Globe duree={24} />`).

## Couleurs

Un seul accent : `--accent: #dcf33e` dans `src/styles/tokens.css` (texte noir sur un fond de cette couleur).

## Le CV

Déposer le PDF dans `public/cv/CV_Himad_Toure.pdf` (le chemin est réglé dans `coordonnees.yaml`).
Tant que ce fichier n'existe pas, les boutons « Télécharger mon CV » sont masqués.

## Afficher le téléphone

Dans `src/data/coordonnees.yaml`, passer `afficher_telephone` à `true`.

## Déployer

Le déploiement est automatique : à chaque `git push` sur la branche `main`, GitHub Actions
(`.github/workflows/deploy.yml`) compile le site, vérifie les liens et le publie.

Une seule fois, sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

```powershell
git add .
git commit -m "Mise à jour du contenu"
git push
```

Si le dépôt change de nom, modifier `base` dans `astro.config.mjs`.

## Droits

© 2026 Himad Touré. Tous droits réservés.
