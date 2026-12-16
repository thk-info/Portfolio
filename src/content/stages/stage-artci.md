---
titre: Stagiaire en informatique, ARTCI
type: Stage en entreprise
resume: "Un mois à la DSI de l'ARTCI, à Abidjan : j'ai développé l'application CheckCI, participé à la supervision du réseau et assuré du support informatique."
periode: 6 juillet – 5 août 2026
lieu: Abidjan, Côte d'Ivoire
structure: "ARTCI, Direction des Systèmes d'Information, Service Digital et Web"
outils: [Flask, PostgreSQL, SQLAlchemy, Bootstrap, Chart.js, Tesseract.js, Zabbix, Grafana, Kaspersky]
photo: ../../assets/stage/artci-batiment.webp
photo_alt: Façade du siège de l'ARTCI à Abidjan, avec l'enseigne sur le toit et une allée pavée bordée de pelouse.
captures: false   # captures de CheckCI (barre d'adresse retirée) dans src/assets/stage/
projet_lie: checkci
brouillon: false
---

## Contexte

L'ARTCI est l'Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire. J'ai fait mon stage à sa Direction des Systèmes d'Information (DSI), au Service Digital et Web.

## Mes missions

- développement de **CheckCI**, une application web de gestion des visiteurs ;
- mise à jour de la supervision du réseau avec Zabbix et Grafana ;
- support informatique de premier niveau et maintenance du parc (imprimantes) ;
- contrôle de l'antivirus Kaspersky sur les postes ;
- logistique technique des formations et des réunions internes.

### Développement de CheckCI

L'accueil de l'ARTCI enregistrait les visiteurs sur un cahier papier. J'ai développé CheckCI pour le remplacer : enregistrement des visiteurs, gestion des badges, suivi des visites et tableau de bord en temps réel. L'application compte 9 modules et 4 rôles d'utilisateur.

L'agent d'accueil photographie la pièce d'identité depuis le navigateur, puis Tesseract.js pré-remplit le formulaire. L'image ne part jamais sur le serveur.

Côté sécurité, j'ai mis en place le hachage des mots de passe, le verrouillage du compte après 5 échecs, la protection CSRF et les en-têtes HTTP de sécurité.

### Supervision du réseau

Avec un groupe de la DSI, j'ai mis à jour Zabbix, l'outil qui surveille les équipements et les serveurs de l'ARTCI, sans interrompre la supervision en place. Nous l'avons ensuite couplé à Grafana pour obtenir des tableaux de bord plus lisibles.

### Support de premier niveau et maintenance

J'ai assuré le support informatique de premier niveau. J'ai vérifié les imprimantes du parc et diagnostiqué les pannes signalées.

### Logistique des événements internes

Pour les formations et les réunions des autres directions, j'installais le matériel : connexion Wi-Fi, vidéoprojecteur et multiprises.

### Contrôle de l'antivirus

J'ai contrôlé la présence et la mise à jour de l'antivirus Kaspersky sur les postes de travail.

## Bilan

### Ce que j'y ai appris

J'ai appris à structurer une application Flask de taille réelle et à appliquer les bonnes pratiques de sécurité web. J'ai aussi découvert la supervision d'infrastructure, peu abordée en cours. L'équipe de la DSI m'a formé à la sécurisation des systèmes et à WordPress et Joomla.

### Les difficultés

Sur CheckCI, j'ai repris plusieurs fois le modèle de données pour qu'un même badge ne soit pas attribué à deux visiteurs en même temps. Zabbix m'a demandé un temps d'adaptation : je découvrais l'outil.
