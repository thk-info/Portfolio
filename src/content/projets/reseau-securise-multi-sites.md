---
titre: Réseau sécurisé multi-sites
type: Projet réseau et cybersécurité
resume: Concevoir et sécuriser le réseau d'une entreprise qui a un siège à Lyon et une franchise.
date: 2026-12-15
periode: BUT 2, 2026 – 2027
statut: En cours
ordre: 4
outils: [OpenWrt, OPNsense, WireGuard, OpenVPN, Active Directory, Squid, syslog-ng, Ubuntu, Xen Orchestra]
competences: [administrer, securiser]
depot_github: https://github.com/thk-info/SAE3.Cyber.03-Concevoir-un-reseau-informatique-securise-multi-sites
reference_sae: SAÉ 3.Cyber.03
photo: ../../assets/projets/multi-sites/machines-xen-marge.webp
visuel_page: ../../assets/projets/multi-sites/machines-xen.webp
visuel_page_alt: "Xen Orchestra : la liste des 12 machines virtuelles du projet, toutes démarrées."
photo_alt: "Xen Orchestra : la liste des 12 machines virtuelles du projet, toutes démarrées."
disposition: cote
fondu: bords
points: [OpenWrt · OPNsense, WireGuard, OpenVPN + Active Directory, DMZ · Bastion]
brouillon: false
---

## Contexte et objectif

Une entreprise a un siège à Lyon et une franchise. Les deux sites doivent communiquer, les employés en déplacement doivent joindre le siège, et deux services restent ouverts sur Internet : un site web et un Nextcloud. Le réseau tourne sur 12 machines virtuelles, dans Xen Orchestra.

L'objectif : donner à chaque réseau son niveau de confiance. Un pirate qui prend le contrôle du site web ne doit atteindre ni les PC ni les serveurs internes.

## Architecture et fonctionnement

![Topologie du réseau : le siège de Lyon avec sa DMZ, son LAN Serveurs, son réseau d'administration et son LAN Utilisateurs, relié à la franchise F01 par un tunnel WireGuard.](../../assets/projets/multi-sites/topologie.png)

- **Au siège** : un pare-feu OpenWrt sépare le LAN Utilisateurs, le LAN Serveurs, la DMZ et le réseau d'administration.
- **À la franchise** : un pare-feu OPNsense sépare les PC du réseau de la caméra et de l'imprimante.
- **Entre les deux sites** : un tunnel WireGuard chiffre les échanges.
- **Pour les employés en déplacement** : OpenVPN, avec leur compte Active Directory vérifié en LDAPS.

## Réalisation technique

### Mon rôle

**[À compléter : seul ou en équipe, et la partie que tu as portée]**

### Ce qui est en place

- **Filtrage** : des zones et des règles par réseau, et la publication du site web et de Nextcloud depuis la DMZ.
- **Services** : DHCP avec relais, DNS, NTP, proxy Squid et journaux centralisés avec syslog-ng.
- **Administration** : un bastion sur un réseau à part, et une seconde carte réseau sur chaque serveur.
- **Documentation** : une documentation technique de 41 pages, un manuel de reconstruction de 26 pages et un cahier de 60 tests.

## Bilan

### Ce qui reste à corriger

J'ai relevé les configurations des machines le 15 décembre 2026 et je les ai comparées à la documentation. Cette relecture a fait ressortir des écarts, que le dépôt liste un par un :

- une règle temporaire ouvre encore l'administration du pare-feu du siège depuis l'extérieur ;
- ce pare-feu accepte encore les mots de passe en SSH, alors que la cible est la clé seule ;
- la traduction d'adresses prévue entre la franchise et le siège reste à configurer.
