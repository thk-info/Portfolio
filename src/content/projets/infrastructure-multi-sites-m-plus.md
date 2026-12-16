---
titre: Infrastructure multi-sites pour l'entreprise m+
type: Projet réseau
resume: Il fallait concevoir un nouveau réseau pour le siège et pour une agence distante.
date: 2026-05-01
periode: BUT 1, mai 2026
statut: Terminé
ordre: 2
outils: [GNS3, Cisco IOS, Debian, Ubuntu, Alpine]
competences: [administrer, securiser]
depot_github: https://github.com/thk-info/SAE2.01-Construire-un-reseau-informatique-pour-une-petite-structure
reference_sae: SAÉ 2.01 / SAE21
photo: ../../assets/projets/mplus/infrastructure-mplus.webp
photo_alt: Ordinateur portable ouvert sur un logiciel de simulation réseau qui affiche une topologie de routeurs, de switchs et de postes.
disposition: superpose
points: [VLSM · 9 VLANs, NAT/PAT, DHCP / DNS / NTP, ACL]
brouillon: false
---

## Contexte et objectif

m+ est une entreprise fictive de commerce en ligne. Son réseau ne suit plus la croissance : trop centralisé, peu sécurisé, difficile à faire évoluer. Il fallait concevoir un nouveau réseau pour le siège et pour une agence distante.

## Architecture et fonctionnement

![Topologie GNS3 de l'infrastructure m+ : le siège à gauche et l'agence à droite, reliés par leurs routeurs.](../../assets/projets/mplus/topologie.png)

## Réalisation technique

### Mon rôle

J'ai conçu l'architecture, configuré les équipements et les serveurs, et rédigé la documentation technique. **[À préciser : seul ou en équipe, et combien de personnes]**

### Ce que j'ai réalisé

- **Conception** : choix du matériel (Cisco Catalyst 9300, ISR 4331, serveurs Dell), budget estimé entre 75 000 et 85 000 € HT, planning en 4 phases.
- **Adressage** : plan VLSM pour le siège (10.0.129.0/24) et l'agence (10.1.129.0/24), avec un VLAN par service : 9 au siège, 5 à l'agence.
- **Configuration** : 2 routeurs, 4 switchs de distribution et 3 switchs d'accès ; routage inter-VLAN, NAT/PAT vers Internet, lien entre les deux sites.
- **Services sous Linux** : DHCP (Kea), DNS (Bind9), NTP (Chrony), FTP (vsftpd) et SFTP, TFTP pour sauvegarder les configurations, serveur web en DMZ.
- **Sécurité** : matrice des flux, ACL étendues, administration uniquement en SSH.

## Bilan

### Les difficultés

**[À compléter : un ou deux problèmes que tu as rencontrés, par exemple une ACL qui bloquait trop, un service DHCP qui ne distribuait pas d'adresses à l'agence, et comment tu les as résolus]**

### Le résultat

Une infrastructure fonctionnelle, testée sous GNS3, et une documentation de 72 pages assez précise pour qu'un autre technicien reprenne le réseau en cas de panne.
