---
titre: CheckCI, application de gestion des visiteurs
type: Projet de développement
resume: Il fallait un outil pour enregistrer les visiteurs et suivre leurs badges.
date: 2026-08-31
periode: stage, 6 juillet – 5 août 2026, Abidjan
statut: Terminé
cadre: stage
ordre: 3
outils: [Flask, PostgreSQL, SQLAlchemy, Flask-Login, Bootstrap, Chart.js, Tesseract.js]
competences: [programmer, securiser]
depot_github: ""
photo: ../../assets/stage/artci-batiment.webp
photo_alt: "Façade du siège de l'ARTCI à Abidjan, où l'application a été développée."
disposition: cote
points: [Flask, OCR, PostgreSQL]
visuel_page: ../../assets/stage/artci-batiment.webp
visuel_page_alt: Façade du siège de l'ARTCI à Abidjan, avec l'enseigne sur le toit et une allée pavée bordée de pelouse.
captures: []   # captures retirées en attendant l'autorisation écrite de l'ARTCI
brouillon: false
---

## Contexte et objectif

À l'ARTCI, comme dans la plupart des entreprises ivoiriennes, l'accueil enregistrait les visiteurs sur un cahier papier. Ce registre posait plusieurs problèmes : une traçabilité peu fiable (cahier perdu, mal rempli ou illisible), aucune vue en temps réel sur les personnes présentes, des badges suivis sans méthode et aucune statistique de fréquentation.

Les objectifs du projet :

- digitaliser tout le parcours du visiteur : enregistrement, badge, suivi, départ ;
- sécuriser l'accès à l'application selon le rôle de chaque employé ;
- donner une vue en temps réel de l'affluence sur un tableau de bord ;
- gérer plusieurs sites (agences, filiales), en vue d'une offre SaaS pour plusieurs entreprises.

## Architecture et fonctionnement

**Côté serveur** : Python et Flask, organisé en blueprints. SQLAlchemy modélise les visiteurs, les employés, les badges et les visites dans une base PostgreSQL. Flask-Migrate versionne le schéma, Flask-Login gère l'authentification et les sessions.

**Côté navigateur** : HTML, CSS et JavaScript natif, sans framework lourd, pour garder l'application légère. Bootstrap 5 assure la mise en page, Chart.js les graphiques du tableau de bord, et Tesseract.js la lecture des pièces d'identité.

## Réalisation technique

### Mon rôle

J'ai conçu et développé l'application pendant mon stage à la Direction des Systèmes d'Information de l'ARTCI, au Service Digital et Web.

### Les 9 modules

- **Authentification et employés** : 4 rôles (Super Admin, Administrateur, Agent d'accueil, Responsable Sécurité) ;
- **Visiteurs** : création et recherche instantanée des fiches ;
- **Badges** : suivi de chaque badge (libre, occupé, perdu) ;
- **Visites** : arrivée, départ et calcul de la durée ;
- **Tableau de bord** : visiteurs du jour, présents, badges disponibles, graphiques ;
- **Recherche** : un moteur de recherche transverse (AJAX) ;
- **Notifications** : des alertes ciblées selon le rôle ;
- **Journal d'audit** : connexions et modifications, avec la date, l'auteur et l'adresse IP ;
- **Multi-site** : chaque site a ses employés, ses badges et ses visiteurs, sur une seule plateforme.

### La lecture des pièces d'identité

L'agent d'accueil photographie la pièce du visiteur depuis le navigateur. Tesseract.js lit l'image et pré-remplit le formulaire. Le traitement reste sur le poste : aucune image n'est envoyée ni stockée sur le serveur, ce qui limite les risques pour les données personnelles.

### La sécurité

- mots de passe hachés (Werkzeug) ;
- compte verrouillé après 5 échecs de connexion, contre les attaques par force brute ;
- permissions configurables pour chaque rôle ;
- protection CSRF sur tous les formulaires (Flask-WTF) ;
- en-têtes HTTP de sécurité : Content-Security-Policy, X-Frame-Options, HSTS ;
- journalisation des actions sensibles.

## Bilan

### Les difficultés

- **Les badges** : un même badge ne devait jamais partir avec deux visiteurs en même temps. J'ai repris plusieurs fois le modèle de données et la vérification côté serveur.
- **L'OCR** : pour charger Tesseract.js depuis un CDN, j'ai dû ajuster la Content-Security-Policy sans affaiblir la sécurité de l'application.
- **Les permissions** : je voulais des droits réglables par rôle, pas codés en dur. Il a fallu repenser la structure de la base.

### Le résultat

CheckCI est aujourd'hui un MVP fonctionnel de 9 modules. Pour l'ARTCI, il remplace un processus entièrement manuel : l'accueil gagne du temps, l'application trace les entrées et les sorties, et elle facilite la gestion du parc de badges. L'architecture multi-site prépare une évolution vers une offre SaaS.
