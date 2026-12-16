---
titre: Reverse engineering d'une télécommande 433 MHz
type: Projet de transmission radio
resume: "L'objectif : comprendre le signal, puis le reproduire avec notre propre émetteur pour commander le récepteur."
date: 2026-12-03
periode: BUT 2, rendu le 3 décembre 2026
statut: Terminé
cadre: en binôme
ordre: 1
image: ../../assets/projets/radio-433mhz-schema-chaine.png
image_alt: "Schéma de la chaîne : télécommande EV1527, réception par l'ADALM Pluto, décodage GNU Radio, trame 0xE6CFC, encodeur, émission par le Pluto, récepteur KR1204B, relais commandé."
outils: [ADALM Pluto, GNU Radio 3.10, Python (NumPy, SciPy), Git]
competences: [connecter, programmer]
depot_github: https://github.com/thk-info/SAE3.01-Mettre-en-oeuvre-une-chaine-de-transmissions
reference_sae: SAÉ 3.01
photo: ../../assets/projets/radio-433mhz-banc.webp
photo_alt: "Banc de test radio : un écran affiche GNU Radio et le spectre du signal, relié à une radio logicielle ADALM-Pluto à deux antennes ; à droite, une main tient la télécommande 433 MHz."
disposition: cote
points: ["OOK · 433,92 MHz", Trame EV1527, Replay]
brouillon: false
---

## Contexte et objectif

Une télécommande domotique à 4 boutons commande un récepteur à relais par radio, à 433,92 MHz. Aucune documentation n'est fournie. L'objectif : comprendre le signal, puis le reproduire avec notre propre émetteur pour commander le récepteur.

## Architecture et fonctionnement

![Schéma de la chaîne : télécommande EV1527, réception par l'ADALM Pluto, décodage GNU Radio, trame 0xE6CFC, encodeur, émission par le Pluto, récepteur KR1204B, relais commandé.](../../assets/projets/radio-433mhz-schema-chaine.png)

## Réalisation technique

### Mon rôle

Projet mené en binôme. J'ai participé à toutes les étapes : le banc de mesure, le code Python, les schémas GNU Radio et la rédaction du rapport. **[À préciser : la partie que tu as portée en priorité, réception/décodage ou encodage/émission]**

### Ce que j'ai réalisé

- Mise en service d'une radio logicielle ADALM Pluto avec GNU Radio.
- Capture du signal et identification de la modulation (OOK) et du protocole (EV1527).
- Décodage de la trame : 24 bits, dont 20 bits d'adresse (0xE6CFC) et 4 bits pour le bouton pressé.
- Écriture d'un encodeur en Python qui reconstruit la trame, puis émission avec le Pluto.
- Replay : réémission directe de la capture d'origine.
- Suivi de tout le code et des notes avec Git.

## Bilan

### Les difficultés

- *La télécommande n'était pas captée au début.* Sa fréquence dérivait et le Pluto produit une raie parasite au centre du spectre. J'ai décalé la fréquence de réception de 250 kHz et choisi une démodulation qui tolère la dérive.
- *Le signal saturait.* Avec un gain de 70 dB, le récepteur écrêtait. Je l'ai ramené autour de 48 dB.
- *Des brouilleurs occupaient la bande.* Je les ai écartés grâce à la durée de leurs impulsions, cinq fois plus courte que celle de la télécommande.
- *Le Pluto refusait d'émettre la capture.* Sa cadence minimale d'émission est trop haute. J'ai suréchantillonné la capture par 10 avant de la rejouer.

### Le résultat

Les quatre étapes sont validées sur le vrai récepteur : la trame reconstruite et la capture rejouée font toutes les deux commuter le relais. Le projet démontre aussi une faille concrète : une télécommande à code fixe et non chiffrée se copie en quelques minutes. Les systèmes sensibles doivent utiliser un code tournant ou du chiffrement.
