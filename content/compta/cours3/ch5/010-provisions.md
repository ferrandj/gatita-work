---
id: compta-c3-ch5-l1
title: Les provisions pour risques et charges
summary: Un passif probable au montant incertain ; comptes 15, 6815 / 7815 ; litiges, garanties, pertes de change ; écarts de conversion 476 / 477.
---

::: cours Un passif probable, mais incertain
ref: 71 | Chap. 5 · Section 1. Principes | une provision pour risques et charges est un passif dont l’échéance ou le montant
Une **provision pour risques et charges** constate un **accroissement probable du passif** : à la clôture, un événement
survenu ou en cours risque de provoquer une **sortie de ressources** au profit d’un **tiers**, **sans contrepartie**, mais
son **montant** ou son **échéance** ne sont pas fixés précisément (sinon ce serait une dette).

Exemples : **litiges** en cours, **garanties** données aux clients, **pertes de change** latentes, restructurations,
amendes probables.

Pas de provision pour des travaux qu’un tiers fera en échange d’un paiement : il y a une **contrepartie**.
:::

::: classe compta-c3-ch5-l1-e1
ref: 73 | Chap. 5 · Section 1. Les comptes proposés par le PCG | Provisions pour garanties données aux clients
niveau: 2
== question
Quel compte de provision ?
== categories
1511 Litiges
1512 Garanties clients
1514 Amendes et pénalités
1515 Pertes de change
== elements
Un salarié a saisi les prud’hommes = 1511 Litiges
Les produits vendus sont garantis 1 an = 1512 Garanties clients
Un contrôle fiscal laisse prévoir un redressement = 1514 Amendes et pénalités
Une créance en dollars a perdu de la valeur à la clôture = 1515 Pertes de change
Un client nous attaque en justice = 1511 Litiges
== explication
Liste des subdivisions du compte 151 (p. 73).
:::

::: cours Doter, utiliser, reprendre
ref: 72 | Chap. 5 · Section 1. Les comptes proposés par le PCG | Dotations aux provisions pour risques et charges d’exploitation
| Opération | Dotation | Reprise |
|---|---|---|
| d’exploitation | **6815** | **7815** |
| financière | 6865 | 7865 |
| exceptionnelle | 6875 | 7875 |

La provision s’inscrit au crédit d’un compte **15** (passif). Quand la charge réelle arrive, on l’enregistre normalement
(641, 6226…), et à l’inventaire suivant la provision, devenue **sans objet**, est **reprise** en totalité.
:::

::: ecriture compta-c3-ch5-l1-e2
ref: 74 | Chap. 5 · Section 2. Application no 19 | l’entreprise PRADEAU a constaté qu’un litige avec un salarié
niveau: 1
== question
**Application no 19 — PRADEAU.** Fin N−1, un litige avec un salarié est en cours ; l’indemnité est estimée à 5 000 €.
Passe l’écriture du 31/12/N−1.
== solution
# 31/12/N−1 · Selon inventaire
6815 | Dotations aux provisions pour risques et charges d’exploitation | 5 000 |
1511 | Provisions pour litiges | | 5 000
== explication
Litige avec un salarié : opération d’exploitation (p. 74).
:::

::: ecriture compta-c3-ch5-l1-e3
ref: 74 | Chap. 5 · Section 2. Application no 19 | Selon inventaire (provision sans objet)
niveau: 2
== question
**PRADEAU (suite).** En N, le conseil de prud’hommes condamne l’entreprise à verser 3 000 € (payés par chèque) ; l’avocat
a coûté 1 000 € HT (déjà enregistré). Passe le paiement de l’indemnité puis la régularisation du 31/12/N.
== solution
# Courant N · Selon décision de justice
648 | Autres charges de personnel | 3 000 |
512 | Banques | | 3 000
# 31/12/N · Selon inventaire (provision sans objet)
1511 | Provisions pour litiges | 5 000 |
7815 | Reprises sur provisions pour risques et charges d’exploitation | | 5 000
== explication
Les charges réelles s’enregistrent normalement ; la provision est reprise **en totalité** (p. 74).
:::

::: ecriture compta-c3-ch5-l1-e4
ref: 75 | Chap. 5 · Section 2. Application no 20 | Selon inventaire (700 000 × 5 %)
niveau: 2
== question
**Application no 20 — BRASSARD.** Garantie d’un an estimée à 5 % du chiffre d’affaires. CA N : 600 000 € (provision
constituée fin N) ; CA N+1 : 700 000 €. Passe les écritures du 31/12/N+1.
== solution
# 31/12/N+1 · Selon inventaire (provision sans objet)
1512 | Provisions pour garanties données aux clients | 30 000 |
7815 | Reprises sur provisions pour risques et charges d’exploitation | | 30 000
# 31/12/N+1 · Selon inventaire (700 000 × 5 %)
6815 | Dotations aux provisions pour risques et charges d’exploitation | 35 000 |
1512 | Provisions pour garanties données aux clients | | 35 000
== explication
La garantie de N est épuisée (29 000 € de travaux, comptés en charges) : on reprend 30 000, puis on provisionne celle des
ventes de N+1 (p. 75).
:::

::: cours Les créances et dettes en devises à la clôture
ref: 76 | Chap. 5 · Section 2. III. Cas des provisions pour pertes de change | Différences de conversion – Actif
À la clôture, les créances et dettes en devises sont **reconverties** au dernier cours. L’écart n’est pas encore réalisé :
il va dans un compte transitoire.

| Effet | Écriture |
|---|---|
| créance ↓ ou dette ↑ (**perte latente**) | débit **476** Différences de conversion – Actif |
| créance ↑ ou dette ↓ (**gain latent**) | crédit **477** Différences de conversion – Passif |

Seule la **perte latente** est provisionnée (prudence) : débit **6815** (créances, dettes) ou **6865** (emprunts, prêts) /
crédit **1515**. Le gain latent ne touche pas le résultat.

Au **01/01**, on **contre-passe** l’écart de conversion. Au règlement, on constate la perte (656, 666) ou le gain (756, 766)
réel, et on reprend la provision.

Conversion : cours « 1 EUR = x devises » → **diviser** ; cours « 1 devise = x EUR » → **multiplier**.
:::

::: calcul compta-c3-ch5-l1-e5
ref: 76 | Chap. 5 · Section 2. Application no 21 | On souhaite convertir 1 000 dollars en euros
niveau: 1
== question
**Application no 21.** Convertis 1 000 USD en euros (au centime).
== reponses
Si 1 EUR = 1,25652 USD = 795,85 € ±0,01
Si 1 USD = 0,795851 EUR = 795,85 € ±0,01
== explication
1 000 / 1,25652 = 795,85 ; 1 000 × 0,795851 = 795,85 (p. 76).
:::

::: ecriture compta-c3-ch5-l1-e6
ref: 79 | Chap. 5 · Section 2. Application no 23 | 10 000 × 0,88320 = 8 832
niveau: 2
== question
**Application no 23 — JOUVE.** Vente de 10 000 USD le 15/11/N à 0,95620 € (créance 9 562 €). Le 31/12/N, 1 USD = 0,88320 €.
Passe les écritures d’inventaire.
== solution
# 31/12/N · Selon inventaire
476 | Différences de conversion – Actif | 730 |
411 | Clients | | 730
# 31/12/N · Selon inventaire
6815 | Dotations aux provisions pour risques et charges d’exploitation | 730 |
1515 | Provisions pour pertes de change | | 730
== explication
Créance à la clôture : 8 832 ; elle a perdu 730 → perte latente, donc écart actif et provision (p. 79).
:::

::: ecriture compta-c3-ch5-l1-e7
ref: 79 | Chap. 5 · Section 2. Application no 23 | Pertes de change « exploitation »
niveau: 3
== question
**JOUVE (suite).** Le 01/01/N+1, on contre-passe l’écart. Le 31/01/N+1, le client paie 10 000 USD à 0,91350 €. Passe
la contre-passation, l’encaissement, puis la reprise de la provision de 730 €.
== solution
# 01/01/N+1 · Contre-passation
411 | Clients | 730 |
476 | Différences de conversion – Actif | | 730
# 31/01/N+1 · Virement reçu
512 | Banques | 9 135 |
656 | Pertes de change « exploitation » | 427 |
411 | Clients | | 9 562
# 31/12/N+1 · Provision sans objet
1515 | Provisions pour pertes de change | 730 |
7815 | Reprises sur provisions pour risques et charges d’exploitation | | 730
== explication
La créance redevient 9 562 ; on encaisse 9 135 → perte **réelle** 427 (p. 79-80). La provision est reprise au plus
tard au 31/12/N+1.
:::

::: ecriture compta-c3-ch5-l1-e8
ref: 81 | Chap. 5 · Section 2. Application no 23 suite | Différences de conversion – Actif
niveau: 3
== question
**JOUVE, achat en yens.** Dette fournisseur de 3 000 000 JPY comptabilisée 25 785 € (100 JPY = 0,8595 €). Au 31/12/N,
100 JPY = 0,8792 €. Passe les écritures d’inventaire.
== solution
# 31/12/N · Selon inventaire
476 | Différences de conversion – Actif | 591 |
401 | Fournisseurs | | 591
# 31/12/N · Selon inventaire
6815 | Dotations aux provisions pour risques et charges d’exploitation | 591 |
1515 | Provisions pour pertes de change | | 591
== explication
30 000 × 0,8792 = 26 376 : la dette **augmente** de 591 → perte latente (p. 80-81).
:::

::: ecriture compta-c3-ch5-l1-e9
ref: 82 | Chap. 5 · Section 2. Application no 23 suite | Gains de change « exploitation »
niveau: 2
== question
**JOUVE, achat en yens (suite).** Le 15/01/N+1, l’écart de 591 € ayant été contre-passé, on paie le fournisseur par virement
à 100 JPY = 0,8164 €. Passe le paiement.
== solution
# 15/01/N+1 · Ordre de virement
401 | Fournisseurs | 25 785 |
512 | Banques | | 24 492
756 | Gains de change « exploitation » | | 1 293
== explication
30 000 × 0,8164 = 24 492 : on paie moins que la dette d’origine → gain réel 1 293 (p. 82). La provision de 591 sera
reprise (1515 / 7815).
:::

::: ecriture compta-c3-ch5-l1-e10
ref: 77 | Chap. 5 · Section 2. Application no 22 | Selon inventaire (15 936,25 × 6 % × 4/12)
niveau: 3
== question
**Application no 22 — HERIOT.** Emprunt de 20 000 CAD reçu le 01/09/N à 1 EUR = 1,250 CAD (16 000 €), taux 6 %. Au
31/12/N, 1 EUR = 1,255 CAD. Passe l’écart de conversion et les intérêts courus (4 mois, sur la dette reconvertie).
== solution
# 31/12/N · Selon inventaire
164 | Emprunts | 63,75 |
477 | Différences de conversion – Passif | | 63,75
# 31/12/N · Intérêts courus
661 | Charges d’intérêts | 318,73 |
1688 | Intérêts courus | | 318,73
== explication
20 000 / 1,255 = 15 936,25 : la dette **diminue** → gain latent, écart passif, **pas de provision**. Intérêts : 15 936,25 ×
6 % × 4/12 = 318,73 (p. 77).
:::

::: cours Au bilan et dans l’annexe
ref: 84 | Chap. 5 · Section 3. II. Au niveau du bilan | Les provisions pour risques et charges s’inscrivent au passif
- Les **dépréciations** s’inscrivent à l’**actif**, en diminution des actifs (colonne « amortissements et dépréciations »).
- Les **provisions pour risques et charges** ont leur rubrique au **passif**, entre capitaux propres et dettes.
- Les **provisions réglementées** (amortissements dérogatoires…) vont dans les **capitaux propres**.
- Les écarts de conversion : dernière ligne de l’actif (476) et du passif (477).
- L’annexe contient le **tableau des dépréciations** et le **tableau des provisions** (début + dotations − reprises = fin).
:::

::: calcul compta-c3-ch5-l1-e11
ref: 85 | Chap. 5 · Section 3. Application no 24 | Clients et comptes rattachés
niveau: 3
== question
**Application no 24 — DELORD.** Balance après inventaire : 411 Clients 21 528 ; 416 Clients douteux 9 568 ; 491 Dépréciations
3 200 ; 370 Stocks 25 000 ; 3970 Dépréciations 2 000. Calcule les montants du bilan :
== reponses
Clients — brut = 31 096 €
Clients — net = 27 896 €
Stocks de marchandises — net = 23 000 €
== explication
21 528 + 9 568 = 31 096 − 3 200 = 27 896 ; 25 000 − 2 000 = 23 000 (p. 85).
:::

::: classe compta-c3-ch5-l1-e12
ref: 84 | Chap. 5 · Section 3. II. Au niveau du bilan | Les provisions réglementées s’inscrivent au passif sous la rubrique
niveau: 2
== question
Où s’inscrivent ces comptes au bilan ?
== categories
Actif, en diminution d’un actif
Passif, capitaux propres
Passif, provisions
Dernière ligne de l’actif
== elements
3970 Dépréciations des stocks de marchandises = Actif, en diminution d’un actif
145 Amortissements dérogatoires = Passif, capitaux propres
1511 Provisions pour litiges = Passif, provisions
476 Différences de conversion – Actif = Dernière ligne de l’actif
491 Dépréciations des comptes clients = Actif, en diminution d’un actif
1515 Provisions pour pertes de change = Passif, provisions
== explication
p. 84-85 : dépréciations en diminution des actifs ; provisions réglementées en capitaux propres ; provisions pour risques et
charges dans leur propre rubrique ; écarts de conversion en dernière ligne.
:::
