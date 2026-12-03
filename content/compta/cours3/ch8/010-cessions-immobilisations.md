---
id: compta-c3-ch8-l1
title: Céder une immobilisation
summary: Flux de cession (462, 757, TVA), sortie d’actif (657), dotation complémentaire jusqu’au jour de la cession, reprise de dépréciation, mise au rebut.
---

::: cours Deux écritures : le flux, puis la sortie d’actif
ref: 118 | Chap. 8 · Section 1. I. A. La règle générale | Valeurs comptables des immobilisations incorporelles et corporelles cédées
1. **Le flux de cession** (le jour de la vente) : débit **462** Créances sur cessions d’immobilisations (jamais 411) ou
   512 si comptant / crédit **757** Produits des cessions (prix **HT**) et **44571** si la cession est soumise à la TVA.
2. **La sortie d’actif** (au plus tard à l’inventaire) : on solde l’immobilisation (crédit **2…**, valeur d’entrée) et
   ses amortissements (débit **28…**) ; la différence, la **VNC**, va au débit de **657** Valeurs comptables des éléments
   d’actif cédés.

**Résultat de cession = 757 − 657** (pas de compte spécial). Les dépréciations devenues sans objet sont **reprises**
(7816) : elles ne changent pas la VNC. Les frais de cession vont en charges (HT).

Pour une immobilisation financière : **767** et **667** à la place de 757 et 657.
:::

::: ecriture compta-c3-ch8-l1-e1
ref: 123 | Chap. 8 · Section 2. Application no 35 | Créances sur cessions d’immobilisations
niveau: 2
== question
**Application no 35 — DUPONT.** Le 20/03/N, cession pour 50 000 € (payables le 30/03, par virement) d’un fonds commercial
acheté 55 000 €, déprécié de 7 000 €. Pas de TVA. Passe la cession, l’encaissement, la sortie d’actif et la reprise.
== solution
# 20/03/N · Cession
462 | Créances sur cessions d’immobilisations | 50 000 |
757 | Produits des cessions d’éléments d’actif | | 50 000
# 30/03/N · Virement reçu
512 | Banques | 50 000 |
462 | Créances sur cessions d’immobilisations | | 50 000
# 31/12/N · Sortie d’actif
657 | Valeurs comptables des éléments d’actif cédés | 55 000 |
207 | Fonds commercial | | 55 000
# 31/12/N · Dépréciation sans objet
2907/290 | Dépréciation du fonds commercial | 7 000 |
7816 | Reprises sur dépréciations des immobilisations incorporelles et corporelles | | 7 000
== explication
Bien non amortissable : VNC = valeur d’entrée. Moins-value de cession 50 000 − 55 000 = −5 000, compensée en partie par la
reprise de 7 000 (p. 123).
:::

::: ecriture compta-c3-ch8-l1-e2
ref: 124 | Chap. 8 · Section 2. Application no 36 | Un terrain à bâtir a été vendu le 08/10/N
niveau: 1
== question
**Application no 36.** Terrain à bâtir acheté 140 000 € HT, vendu le 08/10/N 180 000 € HT (TVA 20 %) à un marchand de biens,
payé par chèque le jour même. Passe la cession et la sortie d’actif.
== solution
# 08/10/N · Cession
512 | Banques | 216 000 |
757 | Produits des cessions d’éléments d’actif | | 180 000
44571 | TVA collectée | | 36 000
# 08/10/N · Sortie d’actif
657 | Valeurs comptables des éléments d’actif cédés | 140 000 |
211 | Terrains | | 140 000
== explication
Plus-value : 180 000 − 140 000 = 40 000 (p. 124).
:::

::: cours Un bien amortissable : amortir jusqu’au jour de la cession
ref: 125 | Chap. 8 · Section 3. I. C. Détermination de la VNC | L’amortissement doit donc être pratiqué jusqu’à ce jour-là
Avant la sortie d’actif, on passe une **dotation complémentaire** du 1er jour de l’exercice jusqu’à la **cession** :

- **linéaire** : en jours (360) ;
- **décroissant** ou **croissant** : taux prévu pour l’année de cession, au prorata ;
- **unités d’œuvre** : unités produites depuis le début de l’année ;
- **dégressif fiscal** : jusqu’à la fin du mois **précédant** la cession (en mois).

Puis : **cumul des amortissements = anciens + complément** ; **VNC = valeur d’entrée − cumul** (débit 657).

Un bien **totalement amorti** : pas de complément ; sa VNC est nulle (ou égale à sa valeur résiduelle).
:::

::: calcul compta-c3-ch8-l1-e3
ref: 129 | Chap. 8 · Section 3. Application no 40 | Dotation complémentaire (14 000 × 20 % × 135/360)
niveau: 2
== question
**Application no 40.** Véhicule utilitaire de 14 000 € HT mis en service le 01/10/N−3, linéaire sur 5 ans, cédé le 15/05/N
pour 5 000 € HT. Calcule :
== reponses
Dotation complémentaire N = 1 050 €
Amortissements cumulés à la cession = 7 350 €
VNC = 6 650 €
Résultat de cession = -1 650 €
== explication
Du 01/01 au 15/05 : 135 jours → 14 000 × 20 % × 135/360 = 1 050. Avant N : 2,25 ans × 2 800 = 6 300 ; cumul 7 350 ;
VNC 14 000 − 7 350 = 6 650 ; 5 000 − 6 650 = −1 650 (p. 129).
:::

::: ecriture compta-c3-ch8-l1-e4
ref: 129 | Chap. 8 · Section 3. Application no 40 | Amortissements cumulés jusqu’au jour de la cession
niveau: 2
== question
**Application no 40 (suite).** Passe la cession (chèque reçu le 15/05/N, TVA 20 %), puis au 31/12/N la dotation complémentaire
(1 050 €) et la sortie d’actif (compte 2182).
== solution
# 15/05/N · Cession
512 | Banques | 6 000 |
757 | Produits des cessions d’éléments d’actif | | 5 000
44571 | TVA collectée | | 1 000
# 31/12/N · Dotation complémentaire
6811 | Dotations aux amortissements des immobilisations incorporelles et corporelles | 1 050 |
28182 | Amortissements du matériel de transport | | 1 050
# 31/12/N · Sortie d’actif
28182 | Amortissements du matériel de transport | 7 350 |
657 | Valeurs comptables des éléments d’actif cédés | 6 650 |
2182 | Matériel de transport | | 14 000
== explication
Écritures p. 129. Le compte 28182 est soldé : 6 300 + 1 050 − 7 350 = 0.
:::

::: calcul compta-c3-ch8-l1-e5
ref: 130 | Chap. 8 · Section 3. Application no 41 | Dotation complémentaire (30 000 × 20 % × 8/12)
niveau: 2
== question
**Application no 41.** Machine-outil de 30 000 € HT mise en service le 01/01/N−2, amortie en décroissant (30 %, 25 %, 20 %,
15 %, 10 %), cédée le 01/09/N pour 11 000 € HT. Calcule :
== reponses
Dotation complémentaire N = 4 000 €
Amortissements cumulés = 20 500 €
VNC = 9 500 €
Résultat de cession = 1 500 €
== explication
Taux de l’année N (20 %) sur 8 mois : 30 000 × 20 % × 8/12 = 4 000 ; avant : 30 000 × 55 % = 16 500 ; cumul 20 500 ;
VNC 9 500 ; 11 000 − 9 500 = +1 500 (p. 130).
:::

::: calcul compta-c3-ch8-l1-e6
ref: 132 | Chap. 8 · Section 3. Application no 42 | Dotation complémentaire (40 000 × 3 240/60 000)
niveau: 2
== question
**Application no 42.** Machine de 40 000 € HT, amortie selon les pièces fabriquées (60 000 prévues ; 15 000 en N−2 et
15 000 en N−1), cédée le 15/05/N pour 19 000 € HT après 3 240 pièces fabriquées en N. Calcule :
== reponses
Dotation complémentaire N = 2 160 €
Amortissements cumulés = 22 160 €
VNC = 17 840 €
== explication
40 000 × 3 240 / 60 000 = 2 160 ; 40 000 × 30 000 / 60 000 = 20 000 ; cumul 22 160 ; VNC 17 840 (p. 132). Plus-value
19 000 − 17 840 = 1 160.
:::

::: calcul compta-c3-ch8-l1-e7
ref: 133 | Chap. 8 · Section 3. Application no 43 | Dotation complémentaire (45 933,34 × 35 % × 2/12)
niveau: 3
== question
**Application no 43.** Matériel industriel de 80 000 € HT acheté le 26/09/N−2, dégressif sur 5 ans (coefficient 1,75), cédé le
12/03/N pour 32 000 € HT. Calcule (au centime) :
== reponses
Annuité N−2 = 9 333,33 € ±0,01
Annuité N−1 = 24 733,33 € ±0,01
Dotation complémentaire N = 2 679,45 € ±0,01
VNC à la cession = 43 253,89 € ±0,01
== explication
Taux 35 %. N−2 : septembre à décembre, 4 mois → 80 000 × 35 % × 4/12. N−1 : 70 666,67 × 35 %. N : jusqu’à la fin du mois
précédant la cession, 2 mois → 45 933,34 × 35 % × 2/12. Cumul 36 746,11 ; VNC 80 000 − 36 746,11 (p. 133).
:::

::: ecriture compta-c3-ch8-l1-e8
ref: 128 | Chap. 8 · Section 3. Application no 39 | Ce qui correspond à la valeur résiduelle estimée au départ
niveau: 2
== question
**Application no 39.** Machine-outil de 14 000 € HT, valeur résiduelle 10 %, totalement amortie au 31/12/N−1 ; cédée le 15/09/N
900 € HT (TVA 20 %, chèque). Passe la cession et la sortie d’actif.
== solution
# 15/09/N · Cession
512 | Banques | 1 080 |
757 | Produits des cessions d’éléments d’actif | | 900
44571 | TVA collectée | | 180
# 31/12/N · Sortie d’actif
28154 | Amortissements du matériel industriel | 12 600 |
657 | Valeurs comptables des éléments d’actif cédés | 1 400 |
2154 | Matériel industriel | | 14 000
== explication
Seule la base (14 000 − 1 400) a été amortie : la VNC est la valeur résiduelle 1 400 (p. 128).
:::

::: calcul compta-c3-ch8-l1-e9
ref: 135 | Chap. 8 · Section 3. Application no 44 | Dotation complémentaire (12 800 × 12/39 × 5/12)
niveau: 3
== question
**Application no 44.** Machine-outil de 20 000 € HT (01/04/N−2, linéaire 5 ans) dépréciée : fin N−1, amortissements cumulés
6 882 €, valeur actuelle 12 800 €, dépréciation 318 €. Elle est cédée le 01/06/N pour 10 000 € HT. Calcule (à l’euro) :
== reponses
Dotation complémentaire N = 1 641 € ±0,5
Amortissements cumulés = 8 523 €
VNC = 11 477 €
Reprise de dépréciation = 318 €
== explication
La base est devenue 12 800, à amortir sur les 39 mois restants : 12 800 × 5/39 ≈ 1 641 ; cumul 6 882 + 1 641 = 8 523 ;
VNC 20 000 − 8 523 = 11 477. La dépréciation (318) est reprise en 7816 (p. 135).
:::

::: ecriture compta-c3-ch8-l1-e10
ref: 140 | Chap. 8 · Section 3. Application no 48 | Cumul des dotations jusqu’à la mise au rebut
niveau: 3
== question
**Application no 48 — mise au rebut.** Matériel de 12 000 € HT (compte 2183), mis en service le 01/08/N−3, linéaire 5 ans, mis
au rebut le 20/02/N (5 800 € d’amortissements avant N). Passe la dotation complémentaire (12 000 × 20 % × 50/360) et la sortie
d’actif.
== solution
# 31/12/N · Dotation complémentaire
6811 | Dotations aux amortissements des immobilisations incorporelles et corporelles | 333,33 |
28183 | Amortissements du matériel de bureau et informatique | | 333,33
# 31/12/N · Sortie d’actif
28183 | Amortissements du matériel de bureau et informatique | 6 133,33 |
657 | Valeurs comptables des éléments d’actif cédés | 5 866,67 |
2183 | Matériel de bureau et informatique | | 12 000
== explication
Pas de flux de cession (rien n’est vendu) : la VNC est une perte (p. 140). Un bien déjà totalement amorti se sortirait
simplement par débit 28 / crédit 2.
:::

::: calcul compta-c3-ch8-l1-e11
ref: 137 | Chap. 8 · Section 3. Application no 45 | Complément de déduction de TVA théorique
niveau: 3
== question
**Application no 45 — reprise d’un véhicule de tourisme.** Acheté 10 200 € TTC (TVA non déduite) en N−3, amorti 6 800 €, repris
par un négociant en N pour 3 400 € HT (TVA collectée 680 €). Calcule :
== reponses
TVA non déduite à l’achat = 1 700 €
Complément de déduction = 340 €
VNC (657) = 3 060 €
== explication
10 200 / 1,2 × 0,2 = 1 700, diminuée d’un cinquième par année entamée depuis l’acquisition (4) → 340, sous le plafond de 680.
657 = 10 200 − 6 800 − 340 = 3 060 (p. 137).
:::

::: cours Dans les documents de synthèse
ref: 155 | Chap. 8 · Section 5. I. Au niveau du compte de résultat | Le résultat comptable d’une cession d’immobilisation non amortissable
- **Compte de résultat** : 657 et 757 (avec les dotations complémentaires 6811 et les reprises 7816) ; 667 et 767 pour
  les titres.
- **Bilan** : le bien cédé, ses amortissements et ses dépréciations disparaissent.
- **Annexe** : la valeur brute du bien cédé va dans la colonne **diminutions** du tableau des immobilisations, ses
  amortissements dans celle du tableau des amortissements.
:::
