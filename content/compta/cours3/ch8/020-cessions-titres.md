---
id: compta-c3-ch8-l2
title: Céder des titres
summary: Valeur d’entrée des titres cédés (PEPS ou coût moyen), titres de participation et immobilisés (667 / 767), TIAP et VMP (résultat net), reprise des dépréciations.
---

::: cours Quelle valeur d’entrée pour les titres cédés ?
ref: 141 | Chap. 8 · Section 4. I. A. Les dispositions du droit comptable | coût d’achat moyen pondéré
La valeur comptable des titres cédés est leur **valeur d’entrée brute** (on ne tient pas compte de la dépréciation, reprise
à part). Si on vend une partie de titres achetés à des prix différents :

- **coût moyen pondéré** ;
- ou **PEPS** (les titres conservés sont les derniers entrés).

Le fisc impose le PEPS (sauf pour les titres de participation, où il laisse le choix). La cession de titres n’est **pas
soumise à la TVA** ; les frais bancaires vont en **627** (TVA déductible sur les frais).
:::

::: calcul compta-c3-ch8-l2-e1
ref: 142 | Chap. 8 · Section 4. I. C. Exemple | Calcul du prix moyen pondéré
niveau: 1
== question
**Application no 49.** Titres X : 1 000 achetés à 10 €, 1 500 à 11 €, 2 500 à 12 €. On en cède 500. Valeur d’entrée des
titres cédés :
== reponses
Méthode PEPS = 5 000 €
Prix moyen pondéré = 11,30 €
Méthode du coût moyen = 5 650 €
== explication
PEPS : les 500 premiers à 10 €. Coût moyen : 56 500 / 5 000 = 11,30 × 500 = 5 650 (p. 142).
:::

::: cours Titres de participation et titres immobilisés
ref: 143 | Chap. 8 · Section 4. II. A. Schéma de comptabilisation | Charges sur cession d’éléments financiers
Même logique que pour une immobilisation corporelle, au niveau **financier** :

1. flux : débit 512 (ou 462) / crédit **767** Produits sur cession d’éléments financiers (prix de cession) ;
2. sortie : débit **667** Charges sur cession d’éléments financiers / crédit 261 ou 271 (valeur d’entrée) ;
3. reprise de la dépréciation : débit 2961 / 2971 / crédit **7866**.
:::

::: ecriture compta-c3-ch8-l2-e2
ref: 144 | Chap. 8 · Section 4. Application no 50 | Selon avis de crédit n° AC00024124
niveau: 2
== question
**Application no 50 — BELMONT.** Vente de 700 actions BMG (titres de participation) à 75 € : frais 787,50 € + TVA 157,50 €, net
crédité 51 555 €. Les 800 titres détenus valaient en moyenne 72,50 €. Passe l’avis de crédit puis la sortie d’actif.
== solution
# 14/03/N · Avis de crédit
512 | Banques | 51 555 |
627 | Services bancaires | 787,50 |
44566 | TVA sur autres biens et services | 157,50 |
767 | Produits sur cession d’éléments financiers | | 52 500
# 31/12/N · Sortie d’actif (700 × 72,50)
667 | Charges sur cession d’éléments financiers | 50 750 |
261 | Titres de participation | | 50 750
== explication
(200 × 70 + 200 × 72 + 400 × 74) / 800 = 72,50 (p. 144). Les 100 titres restants (2 % du capital) ne sont plus une
participation : reclassement 271 / 261 pour 7 250.
:::

::: ecriture compta-c3-ch8-l2-e3
ref: 146 | Chap. 8 · Section 4. Application no 50 suite | Sortie d’actif [(900 × 11) + (300 × 12)]
niveau: 3
== question
**BELMONT, titres STORAX (271).** 900 achetés à 11 € puis 700 à 12 € ; dépréciation fin N−1 : 3 100 €. On en vend 1 200 (PEPS).
Fin N, cours moyen 9 €. Passe la sortie d’actif et l’ajustement de la dépréciation.
== solution
# 31/12/N · Sortie d’actif
667 | Charges sur cession d’éléments financiers | 13 500 |
271 | Titres immobilisés (droit de propriété) | | 13 500
# 31/12/N · Selon inventaire
2971 | Dépréciations des titres immobilisés (droit de propriété) | 1 900 |
78662 | Reprises sur dépréciations des éléments financiers | | 1 900
== explication
PEPS : 900 × 11 + 300 × 12 = 13 500. Restent 400 titres à 12 € : dépréciation nécessaire (12 − 9) × 400 = 1 200 → reprise
3 100 − 1 200 = 1 900 (p. 146).
:::

::: cours TIAP et VMP : on n’enregistre que le résultat net
ref: 146 | Chap. 8 · Section 4. III. A. Schéma de comptabilisation | un seul de ces comptes est mouvementé
Pour les **TIAP** (273) et les **VMP** (50…), un **seul** compte de résultat est utilisé, selon le sens du résultat :

- **plus-value** → **767** (le solde créditeur = gain net) ;
- **moins-value** → **667** (le solde débiteur = perte nette).

Il faut donc **calculer le résultat avant** d’écrire. Pour les VMP, on crédite directement le compte 50… de la valeur
d’entrée dans la même écriture (règlement différé : **465** Créances sur cessions de VMP). La dépréciation éventuelle est
reprise en **78665**.
:::

::: ecriture compta-c3-ch8-l2-e4
ref: 151 | Chap. 8 · Section 4. Application no 52 | Charges nettes sur cessions de VMP
niveau: 2
== question
**Application no 52 — FLORENTIN.** Vente de 100 actions EXOTEX (VMP achetées 300 €) à 270 € : frais 405 € + TVA 81 €, net crédité
26 514 €. Ces titres étaient dépréciés de 30 € chacun. Passe l’avis de crédit puis la reprise.
== solution
# 05/05/N · Avis de crédit
512 | Banques | 26 514 |
627 | Services bancaires | 405 |
44566 | TVA sur autres biens et services | 81 |
667 | Charges nettes sur cessions de VMP | 3 000 |
503 | Actions | | 30 000
# 31/12/N · Dépréciation sans objet
5903/590 | Dépréciations des VMP (actions) | 3 000 |
78665 | Reprises sur dépréciations des VMP | | 3 000
== explication
Perte nette (300 − 270) × 100 = 3 000 directement en 667 ; la reprise de 3 000 la compense (p. 151).
:::

::: ecriture compta-c3-ch8-l2-e5
ref: 152 | Chap. 8 · Section 4. Application no 52 suite | Plus-value de cession = 30 000 – 28 040 = 1 960
voir: devoir:2 | Devoir 3 · Dossier 3, cession de titres (non corrigé ici) | Comptabilisez les acquisitions, l’encaissement des coupons et la cession
niveau: 3
== question
**FLORENTIN, actions SIPROSA (VMP, PEPS).** 80 achetées à 280 € puis 40 à 282 € ; on en vend 100 à 300 € le 04/07/N : frais
450 € + TVA 90 €, net 29 460 € viré le 07/07. Passe l’écriture du 04/07 (règlement différé).
== solution
# 04/07/N · Avis d’opération
465 | Créances sur cessions de VMP | 29 460 |
627 | Services bancaires | 450 |
44566 | TVA sur autres biens et services | 90 |
503 | Actions | | 28 040
767 | Produits nets sur cessions de VMP | | 1 960
== explication
PEPS : 80 × 280 + 20 × 282 = 28 040 ; plus-value 30 000 − 28 040 = 1 960 (p. 152). Le 07/07 : 512 / 465 pour 29 460 (le
cours écrit 29 461,80 à cet endroit, c’est une coquille : on encaisse le net de l’avis).
:::

::: calcul compta-c3-ch8-l2-e6
ref: 147 | Chap. 8 · Section 4. Application no 51 | Le résultat de la cession est une perte
niveau: 2
== question
**Application no 51 — PAULHAN.** TIAP : 80 actions CGIP achetées 620 € vendues 610 € ; 250 actions ACCOR achetées 40,75 € vendues
42 €. Calcule les résultats de cession.
== reponses
Résultat sur CGIP = -800 €
Résultat sur ACCOR = 312,50 €
== explication
80 × (610 − 620) = −800 → solde débiteur du 667 ; 10 500 − 10 187,50 = 312,50 → solde créditeur du 767 (p. 147-149).
:::

::: classe compta-c3-ch8-l2-e7
ref: 155 | Chap. 8 · Section 5. I. Au niveau du compte de résultat | Au niveau des produits
niveau: 2
== question
Où apparaît chaque compte au compte de résultat ?
== categories
Exploitation
Financier
== elements
657 Valeurs comptables des éléments d’actif cédés = Exploitation
757 Produits des cessions d’éléments d’actif = Exploitation
667 Charges sur cession d’éléments financiers = Financier
767 Produits sur cession d’éléments financiers = Financier
6811 Dotation complémentaire aux amortissements = Exploitation
78665 Reprises sur dépréciations des VMP = Financier
== explication
Tableau p. 155.
:::
