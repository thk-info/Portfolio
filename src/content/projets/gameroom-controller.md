---
titre: GameRoom Controller
type: Projet de développement et objet connecté
resume: Automatiser la gestion du temps de jeu dans une salle de jeux vidéo, du démarrage de la session au blocage du poste.
date: 2026-12-15
periode: BUT 2, 2026 – 2027
statut: En cours, conception terminée
cadre: projet individuel
ordre: 5
outils: [Java, Arduino, MySQL, TCP/IP, UML (PlantUML)]
competences: [programmer, connecter]
depot_github: https://github.com/thk-info/GameRoom-Controller
reference_sae: SAÉ 33
photo: ../../assets/projets/gameroom/gameroom-controller-marge.webp
visuel_page: ../../assets/projets/gameroom/gameroom-controller.webp
visuel_page_alt: "Illustration de GameRoom Controller : l'application de l'employé, la carte Arduino, la base MySQL et le poste du joueur sont reliés au serveur Java."
photo_alt: "Illustration de GameRoom Controller : l'application de l'employé, la carte Arduino, la base MySQL et le poste du joueur sont reliés au serveur Java."
disposition: cote
fondu: bords
points: [En cours, Java · Arduino, MySQL, TCP/IP]
captures:
  - { image: ../../assets/projets/gameroom/maquette-client.webp, alt: "Maquette de la fenêtre principale : un tableau liste quatre postes avec leur état, le joueur, le temps restant et les boutons Démarrer, Prolonger et Arrêter.", legende: Maquette de l'application de l'employé }
brouillon: false
---

## Contexte et objectif

Dans une salle de jeux, l'employé note à la main les heures de début et surveille les fins de session. Il en oublie, des joueurs dépassent leur temps sans payer, et personne ne garde de trace exploitable.

L'objectif : l'employé démarre une session depuis une application, un Arduino décompte le temps de chaque poste, le joueur reçoit une alerte 5 minutes avant la fin, puis le poste se bloque. La base de données garde l'historique.

## Architecture et fonctionnement

![Architecture de GameRoom Controller : le client de l'employé démarre la session auprès du serveur Java, l'Arduino décompte le temps, l'agent du poste affiche l'alerte puis bloque l'écran, et MySQL garde l'historique.](../../assets/projets/gameroom/architecture.webp)

- **Client Java Swing** : l'interface de l'employé et du gérant.
- **Serveur Java** : il applique les règles et accède seul à la base de données.
- **Arduino UNO et shield Ethernet** : le décompte du temps et le relais des ordres vers les postes.
- **Agent Java** : l'écran de blocage, le compteur et l'alerte sur chaque poste de jeu.
- **MySQL** : les employés, les postes, les sessions et le journal des événements.

Le serveur ne parle pas directement aux postes : ses commandes passent par l'Arduino.

## Réalisation technique

### Ce qui est fait

- Analyse des besoins et cas d'utilisation.
- Dossier d'analyse et de conception de 68 pages, avec 11 diagrammes UML et les maquettes.
- Protocole d'échange sur TCP, avec ses messages et ses codes d'erreur.
- Script SQL de la base : 6 tables avec leurs contraintes, testé sur MariaDB.

### Ce qui reste à faire

- Trouver le shield Ethernet et vérifier le matériel.
- Développer le serveur, le client, l'agent et le programme de l'Arduino.
- Tester l'ensemble.

## Bilan

### Les limites connues

- Un utilisateur averti pourra contourner l'écran de blocage, car c'est une simple application.
- Les échanges sur le réseau ne seront pas chiffrés.
- Un seul Arduino gérera tous les postes.
