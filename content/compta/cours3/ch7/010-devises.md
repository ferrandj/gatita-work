---
id: compta-c3-ch7-l1
title: Les opérations en devises à l’inventaire
summary: Les deux expressions du cours, gain ou perte de change réalisé (656/756, 666/766), écarts de conversion 4761/4762/4771/4772, emprunt en devises, liquidités.
---

::: cours Deux façons d’écrire un cours
ref: 98 | Chap. 7 · Section 2. I. B. Les deux expressions du cours | Le cours de l’euro exprimé en monnaie étrangère
- **1 € = x devises** (cours publié par la Banque de France) → montant en € = devises **÷** x ;
- **1 devise = x €** → montant en € = devises **×** x.

Un élément entre dans le patrimoine **au cours du jour de l’opération**. Les **immobilisations** gardent leur valeur
d’entrée ; les **créances et dettes** sont reconverties à la clôture ; les **liquidités** aussi, mais l’écart va
directement en résultat.
:::

::: calcul compta-c3-ch7-l1-e1
ref: 105 | Chap. 7 · Section 3. Application no 28 | Calcul direct de la perte de change pour vérification
niveau: 2
== question
**Application no 28 — ODENSE.** Vente intracommunautaire de 50 000 DKK le 28/02 (1 € = 7,4630 DKK), réglée le 28/07
(1 € = 7,5640 DKK). Calcule (au centime) :
== reponses
Créance à la vente = 6 699,72 € ±0,01
Encaissement = 6 610,26 € ±0,01
Perte de change = 89,46 € ±0,01
== explication
50 000 / 7,4630 = 6 699,72 ; 50 000 / 7,5640 = 6 610,26 ; écart 89,46 (p. 105). Il faut plus de couronnes pour 1 € : la
couronne a baissé, la créance vaut moins.
:::

::: ecriture compta-c3-ch7-l1-e2
ref: 104 | Chap. 7 · Section 3. Application no 27 | Le 01/04, vente de produits finis au client DONALD
niveau: 1
== question
**Application no 27.** Vente à l’export de 10 000 USD le 01/04 (1 USD = 0,71100 €), encaissée le 30/09 (1 USD = 0,87470 €).
Passe la vente puis l’encaissement.
== solution
# 01/04 · Vente (export, sans TVA)
411 | Clients | 7 110 |
701 | Ventes de produits finis | | 7 110
# 30/09 · Encaissement
512 | Banques | 8 747 |
411 | Clients | | 7 110
756 | Gains de change | | 1 637
== explication
Créance et règlement dans le même exercice : pas d’écart de conversion, juste un gain réalisé 10 000 × (0,8747 − 0,711)
(p. 104). Créance commerciale → 756 / 656.
:::

::: ecriture compta-c3-ch7-l1-e3
ref: 106 | Chap. 7 · Section 3. Application no 29 | TVA due sur importation
niveau: 2
== question
**Application no 29 — BERGEN.** Achat de matières premières pour 100 000 NOK le 02/05 (1 € = 8,2345 NOK), TVA 20 % à
l’importation ; paiement le 30/09 (1 € = 8,3999 NOK). Passe l’achat (avec la TVA d’importation) et le paiement.
== solution
# 02/05 · Achat
601 | Achats de matières premières | 12 144,03 |
401 | Fournisseurs | | 12 144,03
44566 | TVA déductible sur autres biens et services | 2 428,81 |
4452 | TVA due sur importation | | 2 428,81
# 30/09 · Paiement
401 | Fournisseurs | 12 144,03 |
512 | Banques | | 11 904,90
756 | Gains de change | | 239,13
== explication
100 000 / 8,2345 = 12 144,03 ; on paie 100 000 / 8,3999 = 11 904,90 : moins que la dette → gain (p. 106).
:::

::: ecriture compta-c3-ch7-l1-e4
ref: 107 | Chap. 7 · Section 3. Application no 31 | Gain de change = 100 000 (0,80 – 0,76) = 4 000 €
niveau: 3
== question
**Application no 31.** Emprunt de 100 000 USD le 01/03 (1 USD = 0,80 €), remboursé en une fois le 01/09 avec 3 000 USD
d’intérêts (1 USD = 0,76 €). Passe l’encaissement de l’emprunt puis le remboursement.
== solution
# 01/03 · Emprunt
512 | Banques | 80 000 |
164 | Emprunts auprès des établissements de crédit | | 80 000
# 01/09 · Remboursement
164 | Emprunts auprès des établissements de crédit | 80 000 |
661 | Charges d’intérêts | 2 280 |
512 | Banques | | 78 280
766 | Gains de change | | 4 000
== explication
103 000 × 0,76 = 78 280 ; intérêts 3 000 × 0,76 = 2 280 ; gain 100 000 × (0,80 − 0,76) = 4 000. Emprunt : opération
**financière** → 766 / 666 (p. 107).
:::

::: cours Fin d’exercice : les écarts de conversion
ref: 101 | Chap. 7 · Section 2. III. A. Comptabilisation | Diminution des créances
Si la créance ou la dette est encore là au 31/12, on la reconvertit au cours de clôture :

| | Créance | Dette |
|---|---|---|
| perte latente (débit **476**) | **4761** Diminution des créances | **4762** Augmentation des dettes |
| gain latent (crédit **477**) | **4771** Augmentation des créances | **4772** Diminution des dettes |

Perte latente → **provision** 1515 (6815 commerciale, 6865 financière). Le 01/01 → **contre-passation** de l’écart. Au
règlement → gain ou perte **réel** par rapport à la valeur d’**origine**, et **reprise** de la provision.
:::

::: ecriture compta-c3-ch7-l1-e5
ref: 108 | Chap. 7 · Section 4. Application no 32 | Perte latente [50 000 × (0,7160 – 0,7065)]
niveau: 2
== question
**Application no 32 — LAVAL.** Vente de 50 000 CAD le 04/09/N (1 CAD = 0,7160 €), réglée le 15/03/N+1. Au 31/12/N,
1 CAD = 0,7065 €. Passe les écritures du 31/12/N.
== solution
# 31/12/N · Perte latente
4761/476 | DCA – Diminution des créances | 475 |
411 | Clients | | 475
# 31/12/N · Provision
6815 | Dotations aux provisions pour risques et charges d’exploitation | 475 |
1515 | Provisions pour pertes de change | | 475
== explication
50 000 × (0,7160 − 0,7065) = 475 (p. 108). Au bilan : clients 35 325, provision 475, écart de conversion actif 475.
:::

::: ecriture compta-c3-ch7-l1-e6
ref: 108 | Chap. 7 · Section 4. Application no 32 | Contre-passation de la différence de conversion
niveau: 3
== question
**LAVAL (suite).** Contre-passe l’écart le 01/01/N+1, puis enregistre le règlement du 15/03/N+1 (1 CAD = 0,7000 €) et la reprise
de la provision.
== solution
# 01/01/N+1 · Contre-passation
411 | Clients | 475 |
4761/476 | DCA – Diminution des créances | | 475
# 15/03/N+1 · Règlement
512 | Banques | 35 000 |
656 | Pertes de change | 800 |
411 | Clients | | 35 800
# 15/03/N+1 · Reprise
1515 | Provisions pour pertes de change | 475 |
7815 | Reprises sur provisions pour risques et charges d’exploitation | | 475
== explication
La perte réelle se calcule sur la valeur d’origine : 50 000 × (0,7160 − 0,7000) = 800 (p. 108).
:::

::: ecriture compta-c3-ch7-l1-e7
ref: 109 | Chap. 7 · Section 4. Application no 33 | DCP – Diminution de dettes
niveau: 3
== question
**Application no 33 — SATO.** Dette fournisseur de 30 000 USD le 15/11/N, comptabilisée à 1 € = 0,9200 USD (32 608,70 €). Au
31/12/N, 1 € = 0,9500 USD ; paiement le 15/06/N+1 à 1 € = 0,9100 USD (après contre-passation). Passe l’écart du 31/12/N et le
paiement.
== solution
# 31/12/N · Gain latent
401 | Fournisseurs | 1 029,75 |
4772/477 | DCP – Diminution des dettes | | 1 029,75
# 15/06/N+1 · Paiement
401 | Fournisseurs | 32 608,70 |
656 | Pertes de change | 358,33 |
512 | Banques | | 32 967,03
== explication
30 000 / 0,95 = 31 578,95 : la dette a diminué de 1 029,75 → gain latent, **pas de provision**. Au paiement : 30 000 / 0,91 =
32 967,03 → perte réelle 358,33 (p. 109).
:::

::: calcul compta-c3-ch7-l1-e8
ref: 111 | Chap. 7 · Section 4. Application no 34 | Intérêts en progression arithmétique
niveau: 3
== question
**Application no 34 — EKU.** Emprunt de 800 000 DOM le 01/03/N (1 DOM = 2 €) à 6 %, remboursable par quarts le 28/02 de
chaque année. Au 31/12/N, 1 DOM = 2,1 €. Calcule :
== reponses
Emprunt à l’origine = 1 600 000 €
Intérêts courus en DOM (10 mois) = 40 000
Intérêts courus en € = 84 000 €
Perte latente sur l’emprunt = 80 000 €
== explication
800 000 × 2 = 1 600 000 ; 48 000 × 10/12 = 40 000 DOM × 2,1 = 84 000 ; 800 000 × (2,1 − 2) = 80 000 (p. 111-112).
:::

::: ecriture compta-c3-ch7-l1-e9
ref: 112 | Chap. 7 · Section 4. Application no 34 | Perte latente [800 000 × (2,1 – 2,0)]
niveau: 3
== question
**EKU (suite).** Passe les trois écritures du 31/12/N : intérêts courus (84 000 €), écart de conversion et provision.
== solution
# 31/12/N · Intérêts courus
661 | Charges d’intérêts | 84 000 |
16884/1688 | Intérêts courus sur emprunts | | 84 000
# 31/12/N · Perte latente
476/4762 | Différences de conversion – Actif | 80 000 |
164 | Emprunts auprès des établissements de crédit | | 80 000
# 31/12/N · Provision
6865 | Dotations aux provisions pour risques et charges financiers | 80 000 |
1515 | Provisions pour pertes de change | | 80 000
== explication
Emprunt : provision **financière** (6865) (p. 112). Poste « emprunts » au bilan : 1 680 000 + 84 000 = 1 764 000.
:::

::: ecriture compta-c3-ch7-l1-e10
ref: 113 | Chap. 7 · Section 4. Application no 34 | Première annuité
niveau: 3
== question
**EKU (suite).** Le 28/02/N+1 (1 DOM = 2,15 €), on paie la 1re annuité : 48 000 DOM d’intérêts + 200 000 DOM de capital
(intérêts courus et écart déjà contre-passés). Passe le paiement.
== solution
# 28/02/N+1 · Première annuité
661 | Charges d’intérêts | 103 200 |
164 | Emprunts auprès des établissements de crédit | 400 000 |
666 | Pertes de change | 30 000 |
512 | Banques | | 533 200
== explication
Intérêts 48 000 × 2,15 ; capital à sa valeur d’origine 200 000 × 2 ; on paie 248 000 × 2,15 = 533 200 ; perte 200 000 ×
0,15 = 30 000 (p. 113).
:::

::: ecriture compta-c3-ch7-l1-e11
ref: 115 | Chap. 7 · Section 5. Application no 34 suite | Exemple concernant des liquidités
niveau: 2
== question
**EKU, liquidités.** Au 31/12/N (1 DOM = 2,10 €), EKU a 10 000 DOM en banque (achetés à 2,05) et 500 DOM en caisse (achetés à
2,20). Passe les écritures.
== solution
# 31/12/N · Avoirs en banque
512 | Banques | 500 |
766 | Gains de change | | 500
# 31/12/N · Caisse
666 | Pertes de change | 50 |
53/531 | Caisse | | 50
== explication
Pour les **liquidités**, pas d’écart de conversion : le gain (10 000 × 0,05) et la perte (500 × 0,10) vont directement en
résultat financier (p. 115).
:::

::: qcm compta-c3-ch7-l1-e12
ref: 116 | Chap. 7 · Section 6. Les aspects fiscaux | la provision pour pertes de change n’est pas déductible
niveau: 2
== question
Sur le plan fiscal, que se passe-t-il pour les écarts de conversion et la provision pour pertes de change ?
== choix
- [x] Les écarts latents sont imposés ou déduits ; la provision est réintégrée, sa reprise n’est pas imposable
- [ ] Rien : fiscalité et comptabilité coïncident
- [ ] La provision est déductible, les écarts latents sont ignorés
- [ ] Seuls les gains latents sont imposés, la provision est déductible
== explication
Les écarts de conversion comptent dans le résultat fiscal, corrigé hors comptabilité ; la provision n’est donc pas
déductible, et sa reprise n’est pas imposable (p. 116).
:::
