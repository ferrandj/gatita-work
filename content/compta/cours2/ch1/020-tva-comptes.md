---
id: compta-c2-ch1-l2
title: Enregistrer la TVA et la déclarer
summary: 44571, 44566, 44562 ; le HT en classe 6 et 7, le TTC chez le client et le fournisseur ; la déclaration mensuelle.
---

::: cours Les comptes de TVA
ref: 16 | Chap. 1 · Section 1. IV. A. Au fur et à mesure des transactions | elle ne doit figurer ni dans les comptes
La TVA étant neutre, elle ne va **jamais** en classe 6 ou 7 : achats et ventes s’enregistrent **HT**. Elle va en
**classe 4** :

| Compte | Ce que c’est | Côté |
|---|---|---|
| **44571** TVA collectée | une **dette** envers l’État (sur les ventes) | crédit |
| **44566** TVA sur autres biens et services | une **créance** (sur les achats, frais…) | débit |
| **44562** TVA sur immobilisations | une **créance** (sur les achats d’immobilisations) | débit |
| **44551** TVA à décaisser | ce qu’on doit au titre du mois | crédit |
| **44567** Crédit de TVA à reporter | ce que l’État nous doit | débit |

Astuces : 445**7**1 → ventes (classe **7**) ; 4456**6** → charges (classe **6**) ; 4456**2** → immobilisations
(classe **2**) ; 445**5**1 → à payer (classe **5**, la banque).

Le client (411) et le fournisseur (401, 404) sont toujours enregistrés **TTC**.
:::

::: ecriture compta-c2-ch1-l2-e1
ref: 17 | Chap. 1 · Section 1. Application no 3 | La créance client s’enregistre TTC
niveau: 1
== question
**Application no 3.** 15/03 : vente de produits finis pour 5 000 € HT au client MUROL (facture n° 03), TVA 20 %.
== solution
# 15/03 · Vente PF, facture n° 03, MUROL
411 | Clients | 6 000 |
701 | Ventes de produits finis | | 5 000
44571/4457 | TVA collectée | | 1 000
== explication
« La créance client s’enregistre TTC, le produit de la vente s’enregistre HT. » La TVA collectée (1 000) est une dette
envers l’État.
:::

::: ecriture compta-c2-ch1-l2-e2
ref: 17 | Chap. 1 · Section 1. Application no 3 | La dette fournisseur s’enregistre TTC
niveau: 1
== question
**Application no 3.** 19/03 : achat de matières premières pour 1 000 € HT au fournisseur KAOLIN (facture n° 12), TVA 20 %.
== solution
# 19/03 · Achat de MP, facture n° 12, KAOLIN
601 | Achats stockés – Matières premières | 1 000 |
44566 | TVA sur autres biens et services | 200 |
401 | Fournisseurs | | 1 200
== explication
La charge est HT, la TVA déductible au 44566, la dette fournisseur TTC.
:::

::: ecriture compta-c2-ch1-l2-e3
ref: 17 | Chap. 1 · Section 1. Application no 3 | L’immobilisation s’enregistre HT
niveau: 2
== question
**Application no 3.** 23/03 : achat de matériel de bureau pour 2 000 € HT chez BUREAUTOP SA (facture n° 102), TVA 20 %.
== solution
# 23/03 · Achat de matériel, facture n° 102, BUREAUTOP SA
2183/218 | Matériel de bureau | 2 000 |
44562 | TVA sur immobilisations | 400 |
404 | Fournisseurs d’immobilisations | | 2 400
== explication
Pour une **immobilisation**, la TVA déductible va au **44562** (le 2 rappelle la classe 2), et la dette au 404.
:::

::: cours La déclaration de TVA
ref: 18 | Chap. 1 · Section 1. IV. B. 2. L’approche comptable | revient à solder les comptes
En régime **réel normal**, la déclaration (imprimé **CA3**) est **mensuelle** (trimestrielle si la TVA annuelle ne dépasse
pas 4 000 €), en euros arrondis, envoyée avec le paiement entre le 15 et le 24 du mois suivant.

En comptabilité, deux écritures :

1. **fin de mois** : on **solde** les comptes de TVA (débit 44571, crédit 44566 et 44562) et on fait apparaître le
   montant dû au crédit du **44551** (ou un crédit de TVA au débit du **44567**) ;
2. **mois suivant** : le **paiement** (débit 44551, crédit 512).

Les centimes d’écart avec la déclaration (arrondie) vont en 758 (en faveur de l’entreprise) ou 658 (en faveur du
Trésor).
:::

::: ecriture compta-c2-ch1-l2-e4
ref: 19 | Chap. 1 · Section 1. Application no 3 suite | L’écriture de déclaration de TVA solde les comptes de TVA
niveau: 2
== question
**Application no 3 (suite).** Fin mars, les comptes de TVA montrent : 44571 TVA collectée 1 000 (créditeur) ; 44562 TVA
sur immobilisations 400 (débiteur) ; 44566 TVA sur ABS 200 (débiteur). Passe l’écriture de déclaration du 31/03.
== solution
# 31/03 · Déclaration de TVA, mars
44571/4457 | TVA collectée | 1 000 |
44562 | TVA sur immobilisations | | 400
44566 | TVA sur autres biens et services | | 200
44551/4455 | TVA à décaisser | | 400
== explication
On solde chaque compte de TVA par le côté opposé ; la différence (1 000 − 600 = 400) est la TVA à décaisser. Le
paiement suivra le 20/04 : débit 44551, crédit 512.
:::

::: ecriture compta-c2-ch1-l2-e5
ref: 173 | Corrigé · Exercice 1 Détermination de la TVA du mois | C’est un crédit de TVA, qui sera reporté sur le mois suivant
niveau: 2
== question
**Exercice 1 du cours.** Fin octobre : 44562 TVA sur immobilisations 1 588 (D) ; 44566 TVA sur ABS 2 392 (D) ; 44571 TVA
collectée 3 650 (C). Enregistre la déclaration.
== solution
# 31/10 · Déclaration de TVA, octobre
44571/4457 | TVA collectée | 3 650 |
44567 | Crédit de TVA à reporter | 330 |
44562 | TVA sur immobilisations | | 1 588
44566 | TVA sur autres biens et services | | 2 392
== explication
3 650 − (1 588 + 2 392) = −330 : la déductible dépasse la collectée → **crédit de TVA** de 330, au débit du 44567 (une
créance sur l’État), déduit le mois suivant. Corrigé p. 173.
:::

::: ecriture compta-c2-ch1-l2-e6
ref: 174 | Corrigé · Exercice 2 TVA avec crédit antérieur | TVA due = 7 840 – (2 352 + 588 + 330) = 4 570
niveau: 3
== question
**Exercice 2 du cours.** Fin novembre : 44562 588 (D) ; 44566 2 352 (D) ; 44567 crédit de TVA à reporter 330 (D) ; 44571
7 840 (C). Enregistre la déclaration puis le paiement par chèque du 20/12.
== solution
# 30/11 · Déclaration de TVA, novembre
44571/4457 | TVA collectée | 7 840 |
44567 | Crédit de TVA à reporter | | 330
44562 | TVA sur immobilisations | | 588
44566 | TVA sur autres biens et services | | 2 352
44551/4455 | TVA à décaisser | | 4 570
# 20/12 · Paiement de la TVA de novembre
44551/4455 | TVA à décaisser | 4 570 |
512 | Banques | | 4 570
== explication
Le crédit d’octobre (330) est utilisé : on **solde** le 44567 par le crédit. TVA due = 7 840 − 2 352 − 588 − 330 =
4 570. Le corrigé (p. 174) date l’écriture du « 31/10/N » : c’est une coquille, la déclaration de novembre se passe fin
novembre.
:::

::: calcul compta-c2-ch1-l2-e7
ref: 175 | Corrigé · Exercice 3 TVA avec déclaration | TVA due = 38 540 – (35 200 + 3 540 + 776) = – 976
niveau: 3
== question
**Exercice 3 du cours — déclaration d’août.** Ventes de marchandises 197 500 € HT ; avoir pour retours de clients
4 800 € HT ; achats de marchandises 176 000 € HT ; achat d’un chariot élévateur 17 700 € HT ; crédit de TVA de juillet
776 €. TVA 20 %. Calcule :
== reponses
TVA collectée = 38 540 €
TVA déductible sur autres biens et services = 35 200 €
TVA déductible sur immobilisations = 3 540 €
Crédit de TVA à reporter (août) = 976 €
== explication
Collectée : 0,20 × (197 500 − 4 800) = 38 540 (l’avoir diminue la base). Déductible : 35 200 + 3 540 (le chariot est
une immobilisation → 44562). 38 540 − 35 200 − 3 540 − 776 = −976 → crédit de 976 € reporté sur septembre. Corrigé
p. 175.
:::
