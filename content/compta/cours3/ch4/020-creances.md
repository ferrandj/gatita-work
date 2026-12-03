---
id: compta-c3-ch4-l2
title: Déprécier les créances
summary: Créances douteuses, litigieuses, irrécouvrables ; dépréciation sur le HT ; 416, 491, 654 ; rentrées sur créances amorties et abandon de créance.
---

::: cours Douteuse, litigieuse ou irrécouvrable ?
ref: 67 | Chap. 4 · Section 3. I. Principe | une créance est douteuse lorsque son recouvrement est incertain
À l’inventaire, on compare la **valeur nominale** de chaque créance à sa **valeur probable de recouvrement** :

- **douteuse** : le recouvrement est incertain à cause des **difficultés financières** du client ;
- **litigieuse** : le client **conteste** la créance ;
- **irrécouvrable** : le client est **insolvable** (liquidation…), on ne récupérera rien de plus.

Les créances douteuses ou litigieuses passent de **411** à **416 Clients douteux** (seulement la première fois), puis on les
**déprécie** (débit **68174** / crédit **491**). La dépréciation se calcule sur le **HT** restant dû, car la TVA collectée
sera récupérée si la créance est perdue.
:::

::: classe compta-c3-ch4-l2-e1
ref: 67 | Chap. 4 · Section 3. I. Principe | une créance devient irrécouvrable lorsque le débiteur est insolvable
niveau: 1
== question
Classe chaque créance.
== categories
Douteuse
Litigieuse
Irrécouvrable
== elements
Le client traverse de graves difficultés de trésorerie = Douteuse
Le client conteste la qualité de la livraison et refuse de payer = Litigieuse
Le client est en liquidation judiciaire et totalement insolvable = Irrécouvrable
Le client est en redressement, on espère récupérer 60 % = Douteuse
== explication
Définitions p. 67 : difficultés financières → douteuse ; contestation → litigieuse ; insolvabilité → irrécouvrable.
:::

::: calcul compta-c3-ch4-l2-e2
ref: 68 | Chap. 4 · Section 3. Application no 16 | Les provisions doivent être calculées sur les créances HT
niveau: 2
== question
**Application no 16 — BOURDON.** Client DUPUY : créance de 7 560 € TTC (TVA 20 %), on pense perdre 30 %. Client MERCIER :
3 600 € TTC, on espère récupérer 60 %. Calcule :
== reponses
Créance HT de DUPUY = 6 300 €
Dépréciation DUPUY = 1 890 €
Créance HT de MERCIER = 3 000 €
Dépréciation MERCIER = 1 200 €
== explication
7 560 / 1,2 = 6 300 × 30 % = 1 890 ; 3 600 / 1,2 = 3 000 ; on espère 60 %, donc on risque de perdre 40 % = 1 200 (p. 68).
Attention aux formulations : « perdre x % » ou « récupérer x % ».
:::

::: calcul compta-c3-ch4-l2-e3
ref: 68 | Chap. 4 · Section 3. Application no 16 | État des créances douteuses et irrécouvrables au 31/12/N
niveau: 3
== question
**BOURDON, client DUVAL.** Créance de 9 000 € TTC, dépréciée de 3 750 € fin N−1, aucun règlement en N ; il faut porter la
dépréciation à 60 %. Calcule :
== reponses
Créance HT = 7 500 €
Dépréciation nécessaire = 4 500 €
Dotation complémentaire = 750 €
== explication
9 000 / 1,2 = 7 500 × 60 % = 4 500 ; 4 500 − 3 750 = 750 de dotation (p. 68).
:::

::: ecriture compta-c3-ch4-l2-e4
ref: 68 | Chap. 4 · Section 3. Application no 16 | Selon inventaire : DUPUY
niveau: 2
== question
**BOURDON (suite).** Les créances de DUPUY (7 560 € TTC) et MERCIER (3 600 € TTC) deviennent douteuses pour la première fois.
Total des dotations de l’exercice (DUVAL + DUPUY + MERCIER) : 3 840 €. Passe le reclassement puis la dotation.
== solution
# 31/12/N · Selon inventaire : DUPUY + MERCIER
416 | Clients douteux | 11 160 |
411 | Clients | | 11 160
# 31/12/N · Selon inventaire
68174 | Dotations aux dépréciations des créances | 3 840 |
491/4911 | Dépréciations des comptes de clients | | 3 840
== explication
On reclasse le **TTC** (7 560 + 3 600) ; DUVAL, déjà en 416 depuis N−1, ne bouge pas. Dotations 750 + 1 890 + 1 200 =
3 840 (p. 68).
:::

::: cours La créance devient irrécouvrable
ref: 68 | Chap. 4 · Section 3. Application no 16 | Pertes sur créances irrécouvrables
Quand la perte est **définitive** :

- débit **654** Pertes sur créances irrécouvrables (le **HT**) ;
- débit **44571** TVA collectée (on **récupère** la TVA facturée mais jamais encaissée) ;
- crédit **416** (ou **411** si la créance n’avait jamais été douteuse) pour le **TTC** restant dû.

Et l’ancienne dépréciation, devenue sans objet, est **reprise** (débit 491 / crédit **78174**).
:::

::: ecriture compta-c3-ch4-l2-e5
ref: 68 | Chap. 4 · Section 3. Application no 16 | Reprises sur dépréciations des créances
voir: devoir:2 | Devoir 3 · Dossier 5, clients douteux (non corrigé ici) | Comptabilisez les écritures relatives aux clients MARA et OPALE
niveau: 3
== question
**BOURDON (fin).** MORIN (en 416, dépréciée de 2 400 € fin N−1) a réglé 3 000 € « pour solde » sur 9 600 € TTC. DUBOIS
(en 411, jamais déprécié) est en liquidation : 7 080 € TTC perdus. TVA 20 %. Passe la reprise et la perte.
== solution
# 31/12/N · Reprise (MORIN)
491/4911 | Dépréciations des comptes clients | 2 400 |
78174 | Reprises sur dépréciations des créances | | 2 400
# 31/12/N · Créances irrécouvrables
654 | Pertes sur créances irrécouvrables | 11 400 |
44571 | TVA collectée | 2 280 |
416 | Clients douteux | | 6 600
411 | Clients | | 7 080
== explication
MORIN : reste 6 600 TTC = 5 500 HT + 1 100 TVA ; DUBOIS : 5 900 HT + 1 180 TVA. Perte 11 400, TVA 2 280 (p. 68).
:::

::: ecriture compta-c3-ch4-l2-e6
ref: 69 | Chap. 4 · Section 3. Application no 17 | Rentrées sur créances amorties
niveau: 2
== question
**Application no 17 — BEALIEU.** Une créance de 4 800 € TTC, passée en perte fin N−1, a finalement été réglée en partie
(1 800 €) en N ; le comptable avait mis l’encaissement en 471 Compte d’attente. Passe la régularisation du 31/12/N.
== solution
# 31/12/N · Pour régularisation
471 | Compte d’attente | 1 800 |
7583 | Rentrées sur créances amorties | | 1 500
44571 | TVA collectée | | 300
== explication
Le règlement contient de la TVA, récupérée l’an dernier : il faut la reverser (1 800 / 1,2 = 1 500 HT) (p. 69).
:::

::: ecriture compta-c3-ch4-l2-e7
ref: 70 | Chap. 4 · Section 3. Application no 18 | Libéralités reçues
niveau: 3
== question
**Application no 18 — DURAND.** Un fournisseur abandonne sa créance de 1 200 € TTC (marchandises 1 000 € HT, TVA 20 %) pour
aider DURAND ; DURAND lui adresse la facture correspondante (n° 154). Passe l’écriture chez DURAND.
== solution
# 31/05/N · Facture n° 154
401 | Fournisseurs | 1 200 |
7582 | Libéralités reçues | | 1 000
44571 | TVA collectée | | 200
== explication
Chez le fournisseur qui abandonne : débit 654 1 000 + 44566 200 / crédit 411 1 200 (p. 70). Un abandon commercialement
justifié est déductible.
:::
