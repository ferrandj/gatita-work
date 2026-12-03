---
id: compta-c2-ch8-l1
title: Acheter et vendre en devises
summary: Convertir au cours du jour de la facture ; au règlement, gain (756) ou perte (656) de change.
---

::: cours Convertir, puis constater l’écart au règlement
ref: 166 | Chap. 8 · Les opérations courantes en devises | doivent être converties en euros
voir: devoir:3 | Devoir 2 · Dossier 2, devises (à faire toi-même, non corrigé ici) | Les opérations en devises étrangères
voir: ap2:21 | Livret 13 à 24 · Opérations en devises (pour aller plus loin) | achat comptant par virement bancaire
Une opération en monnaie étrangère est enregistrée **en euros**, au **cours du jour de l’opération** (la facture).

Au **règlement**, le cours a souvent changé : la différence est un **gain** ou une **perte de change** :

- opérations commerciales : **756** Gains de change sur créances et dettes commerciales / **656** Pertes de change ;
- opérations financières (emprunts) : **766** / **666**.

Côté TVA, rien de nouveau : acquisitions intracommunautaires et importations → TVA autoliquidée (due et déductible) ;
livraisons intracommunautaires et exportations → exonérées.

Truc : pour une **créance** (vente), la devise qui **monte** fait **gagner** ; pour une **dette** (achat), la devise
qui **monte** fait **perdre**.
:::

::: classe compta-c2-ch8-l1-e1
ref: 170 | Chap. 8 · Section 2. Application no 37 | Comptabilisation des règlements
niveau: 2
== question
Gain ou perte de change au règlement ?
== categories
Gain de change
Perte de change
== elements
Vente en dollars ; le dollar a monté entre la facture et le paiement = Gain de change
Vente en dollars ; le dollar a baissé = Perte de change
Achat en dollars ; le dollar a monté = Perte de change
Achat en dollars ; le dollar a baissé = Gain de change
== explication
Une créance en devise vaut plus d’euros si la devise monte ; une dette en devise coûte plus d’euros si la devise monte
(p. 170).
:::

::: ecriture compta-c2-ch8-l1-e2
ref: 169 | Chap. 8 · Section 2. Application no 37 | Facture n° 7654 (2 000 × 1,5790)
niveau: 2
== question
**Application no 37 (1).** Le 02/09, SAULIEU vend des marchandises à un client bulgare : 2 000 LEV (1 LEV = 1,5790 €),
livraison intracommunautaire exonérée.
== solution
# 02/09 · Facture n° 7654
411 | Clients | 3 158 |
707 | Ventes de marchandises | | 3 158
== explication
2 000 × 1,5790 = 3 158 € ; pas de TVA (livraison intracommunautaire) (p. 169).
:::

::: ecriture compta-c2-ch8-l1-e3
ref: 170 | Chap. 8 · Section 2. Application no 37 | Gains de change (3 190 – 3 158)
niveau: 3
== question
**Application no 37 (1’).** Le 30/09, le client bulgare paie les 2 000 LEV par virement ; 1 LEV = 1,5950 €.
== solution
# 30/09 · Virement reçu, facture n° 7654
512 | Banques | 3 190 |
411 | Clients | | 3 158
756 | Gains de change sur créances et dettes commerciales | | 32
== explication
On solde la créance à sa valeur d’origine (3 158) ; on reçoit 2 000 × 1,5950 = 3 190 ; gain 32 (p. 170).
:::

::: ecriture compta-c2-ch8-l1-e4
ref: 170 | Chap. 8 · Section 2. Application no 37 | Pertes de change (2 233,00 – 2 039,80)
niveau: 3
== question
**Application no 37 (2’).** La dette envers le fournisseur bulgare, enregistrée 2 039,80 € (1 400 LEV à 1,4570), est
payée le 30/09 par virement à 1,5950 €.
== solution
# 30/09 · Virement, facture n° 5241
401 | Fournisseurs | 2 039,80 |
656 | Pertes de change sur créances et dettes commerciales | 193,20 |
512 | Banques | | 2 233
== explication
1 400 × 1,5950 = 2 233 € payés pour une dette de 2 039,80 : perte 193,20 (p. 170).
:::

::: ecriture compta-c2-ch8-l1-e5
ref: 170 | Chap. 8 · Section 2. Application no 37 | Pertes de change (1 985,50 – 1 896,96)
niveau: 3
== question
**Application no 37 (6’).** La vente au client américain de 1 900 $ (enregistrée 1 985,50 € au cours de 1,0450) est
payée le 31/10 au cours de 0,9984 €.
== solution
# 31/10 · Virement reçu, facture n° 358
512 | Banques | 1 896,96 |
656 | Pertes de change sur créances et dettes commerciales | 88,54 |
411 | Clients | | 1 985,50
== explication
1 900 × 0,9984 = 1 896,96 ; perte 88,54 (p. 170). Le calcul entre crochets du cours écrit 84,54 : coquille, c’est bien
88,54.
:::

::: ecriture compta-c2-ch8-l1-e6
ref: 169 | Chap. 8 · Section 2. Application no 37 | Facture n° 451 (10 000 × 1,0520)
niveau: 3
== question
**Application no 37 (7).** Le 27/09, achat d’un matériel industriel à un fournisseur américain : 10 000 $ (1 USD = 1,0520 €),
importation : TVA autoliquidée à 20 %.
== solution
# 27/09 · Facture n° 451
2154/215 | Matériel industriel | 10 520 |
44562 | TVA sur immobilisations | 2 104 |
404 | Fournisseurs d’immobilisations | | 10 520
4452 | TVA due (importation) | | 2 104
== explication
10 000 × 1,0520 = 10 520 ; TVA à la fois due (4452x) et déductible (44562) (p. 169). Payé le 31/10 à 0,9984 : 9 984 €,
gain de change 536 (756).
:::

::: calcul compta-c2-ch8-l1-e7
ref: 171 | Chap. 8 · Section 2. Application no 38 | souscrit un emprunt d’un montant de 30 000
niveau: 3
== question
**Application no 38.** Emprunt de 30 000 $ reçu le 01/01/N (1 USD = 0,9830 €), amortissements constants sur 3 ans à 8 %.
Première annuité : 12 400 $ (10 000 de capital + 2 400 d’intérêts), payée au cours de 1,0122 €. Calcule :
== reponses
Emprunt enregistré le 01/01/N = 29 490 €
Somme payée pour la 1re annuité = 12 551,28 €
Intérêts en euros = 2 429,28 €
Capital remboursé, à sa valeur d’origine = 9 830 €
Perte de change = 292 €
== explication
30 000 × 0,9830 = 29 490 ; 12 400 × 1,0122 = 12 551,28 ; intérêts 2 400 × 1,0122 = 2 429,28 ; capital 10 000 × 0,9830 =
9 830 ; perte (1,0122 − 0,9830) × 10 000 = 292 → 666 (financière). Coquilles du cours p. 171 : l’emprunt est crédité au
« 164 Clients » (lire 164 Emprunts), et le cours annoncé est 1,01 € alors que les calculs utilisent 1,0122.
:::
