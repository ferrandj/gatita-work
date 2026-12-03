---
id: compta-c1-ch6-l3
title: Passer les écritures au journal (SA IMPRIMA)
summary: La méthode, et les 12 opérations d’octobre de la SA IMPRIMA, une par une.
---

::: cours La méthode, en 4 questions
ref: 108 | Chap. 6 · Section 2. Exercice 3 SA Imprima (remarques) | L’enregistrement d’un achat ou d’une vente se fait toujours en deux temps
voir: ap:29 | Livret · Application 5, question 4 (Beaulivres) | même si le paiement est effectué
voir: corrige:4 | Corrigé du devoir 1 · Question 11 | 0,5 point par date
Pour chaque opération :

1. **Quels éléments du patrimoine** (ou quelles charges / quels produits) sont touchés ? → les **comptes**.
2. Pour chacun : **emploi** (ou diminution de ressource) → **débit** ; **ressource** (ou diminution d’emploi) →
   **crédit**.
3. Quel **montant** ?
4. Vérifier : **total débit = total crédit**.

Règles du cours pour les achats et les ventes :

- l’enregistrement se fait **toujours en deux temps** : d’abord l’**acte** d’achat ou de vente (pièce : la
  **facture**), puis le **paiement** (sa propre pièce : chèque, pièce de caisse…) ;
- la contrepartie d’un achat (y compris d’une immobilisation) ou d’une vente passe **toujours par un compte de classe
  4** (401, 404, 411), **même si le paiement est comptant** ; jamais directement par la classe 5 ;
- on utilise les comptes **collectifs** 401 et 411, même si les clients sont nommés.

| Opération | Débit | Crédit |
|---|---|---|
| achat de biens ou services | 60x, 61x, 62x… (charge) | 401 Fournisseurs |
| achat d’immobilisation | 2xx | 404 Fournisseurs d’immobilisations |
| vente | 411 Clients | 70x (produit) |
| paiement d’un fournisseur | 401 ou 404 | 512 Banques ou 531 Caisse |
| encaissement d’un client | 512 ou 531 | 411 Clients |
:::

::: ecriture compta-c1-ch6-l3-e1
ref: 124 | Corrigé · Exercice 3 SA Imprima (1) | Apport initial, création société
niveau: 1
== question
**(1) 01/10.** Création de la SA IMPRIMA : les apports en numéraire, 50 000 €, sont déposés à la banque de l’Ouest.
== solution
# 01/10 · Apport initial, création de la société
512 | Banques | 50 000 |
101 | Capital | | 50 000
== explication
L’argent entre en banque (emploi → débit 512) ; il vient des actionnaires : le capital (ressource → crédit 101).
Corrigé p. 124.
:::

::: ecriture compta-c1-ch6-l3-e2
ref: 124 | Corrigé · Exercice 3 SA Imprima (1) | Acquisition bâtiment, acte notarié n° 1
niveau: 2
== question
**(2) 02/10.** Acquisition d’un bâtiment pour installer le matériel (acte notarié n° 1), payé au comptant par chèque
n° 543678 : 35 000 €. Passe les écritures (n’oublie pas la règle des deux temps).
== solution
# 02/10 · Acquisition bâtiment, acte notarié n° 1
213 | Constructions | 35 000 |
404 | Fournisseurs d’immobilisations | | 35 000
# 02/10 · Paiement bâtiment, chèque n° 543678
404 | Fournisseurs d’immobilisations | 35 000 |
512 | Banques | | 35 000
== indice
Même payé comptant, l’achat passe d’abord par un compte de tiers (classe 4). Un bâtiment est une construction (213).
== explication
Corrigé p. 124 : écriture 2 (l’acte d’achat, pièce = acte notarié) puis 2b (le paiement, pièce = chèque). Le 404 est
crédité puis débité : il est soldé.
:::

::: ecriture compta-c1-ch6-l3-e3
ref: 124 | Corrigé · Exercice 3 SA Imprima (1) | Achat de MP, facture A10.001
niveau: 2
== question
**(3) 02/10.** Achat de papier (matière première de l’imprimerie) pour 1 000 € (facture A10.001), réglé par chèque
n° 543679.
== solution
# 02/10 · Achat de MP, facture A10.001
601 | Achats stockés – Matières premières | 1 000 |
401 | Fournisseurs | | 1 000
# 02/10 · Paiement facture A10.001, chèque n° 543679
401 | Fournisseurs | 1 000 |
512 | Banques | | 1 000
== explication
Pour une imprimerie, le papier est **transformé** : c’est une matière première (601), pas une marchandise (607). Achat
de biens → 401 (et non 404). Corrigé p. 124.
:::

::: ecriture compta-c1-ch6-l3-e4
ref: 124 | Corrigé · Exercice 3 SA Imprima (1) | Achat matériel, facture I10.001
niveau: 1
== question
**(4) 03/10.** Acquisition de matériel d’imprimerie auprès du fournisseur MARONI (facture I10.001), payable fin octobre :
39 000 €.
== solution
# 03/10 · Achat matériel, facture I10.001
215 | Installations techniques, matériels et outillages industriels | 39 000 |
404 | Fournisseurs d’immobilisations | | 39 000
== explication
Le matériel industriel est une immobilisation corporelle (215) ; la dette va au 404. Pas d’écriture de paiement : il
n’a pas encore eu lieu (le 30/10). Corrigé p. 124.
:::

::: ecriture compta-c1-ch6-l3-e5
ref: 124 | Corrigé · Exercice 3 SA Imprima (1) | Vente PF, facture V10.001
niveau: 2
== question
**(5) 08/10.** Impression de cartes de visite pour un client (facture V10.001), réglées en espèces : 98 € (pièce de
caisse PC10.001).
== solution
# 08/10 · Vente PF, facture V10.001
411 | Clients | 98 |
701 | Ventes de produits finis | | 98
# 08/10 · Encaissement facture V10.001, PC10.001
531/53 | Caisse | 98 |
411 | Clients | | 98
== explication
Les cartes imprimées sont des **produits finis** (701). Même payée comptant, la vente passe par le 411, puis
l’encaissement en espèces crédite le 411 et débite la caisse (531 ; le corrigé écrit 53). Corrigé p. 124.
:::

::: ecriture compta-c1-ch6-l3-e6
ref: 124 | Corrigé · Exercice 3 SA Imprima (1) | Achat fournitures, facture A10.002
niveau: 2
== question
**(6) 10/10.** Achat de petites fournitures de bureau non stockées (facture A10.002), payées en espèces (pièce de caisse
PC10.002) : 58 €.
== solution
# 10/10 · Achat fournitures, facture A10.002
606 | Achats non stockés de matières et fournitures | 58 |
401 | Fournisseurs | | 58
# 10/10 · Paiement facture A10.002, PC10.002
401 | Fournisseurs | 58 |
531/53 | Caisse | | 58
== explication
Fournitures **non stockées** → 606. Corrigé p. 124.
:::

::: ecriture compta-c1-ch6-l3-e7
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Vente PF, facture V10.002
niveau: 1
== question
**(7) 12/10.** Facturation au client CHAUSEY de l’impression d’un livre de photos sous-marines : 5 100 € (facture
V10.002).
== solution
# 12/10 · Vente PF, facture V10.002
411 | Clients | 5 100 |
701 | Ventes de produits finis | | 5 100
== explication
Vente à crédit : une seule écriture pour l’instant (le paiement viendra le 17/10, en partie). Corrigé p. 125.
:::

::: ecriture compta-c1-ch6-l3-e8
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Encaissement facture V10.003, chèque n° 456987
niveau: 2
== question
**(8) 16/10.** Impression de documents publicitaires facturés 920 € (facture V10.003), réglés au comptant par chèque
n° 456987.
== solution
# 16/10 · Vente PF, facture V10.003
411 | Clients | 920 |
701 | Ventes de produits finis | | 920
# 16/10 · Encaissement facture V10.003, chèque n° 456987
512 | Banques | 920 |
411 | Clients | | 920
== explication
Deux temps, comme toujours : la facture, puis l’encaissement. Corrigé p. 125.
:::

::: ecriture compta-c1-ch6-l3-e9
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Vente PF, facture V10.004
niveau: 1
== question
**(9) 16/10.** Facturation aux éditions KERGUELEN de l’impression d’un ouvrage sur les mouettes rieuses : 3 750 €
(facture V10.004).
== solution
# 16/10 · Vente PF, facture V10.004
411 | Clients | 3 750 |
701 | Ventes de produits finis | | 3 750
== explication
Corrigé p. 125.
:::

::: ecriture compta-c1-ch6-l3-e10
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Encaissement partiel facture V10.002
niveau: 1
== question
**(10) 17/10.** Réception et remise à l’encaissement d’un chèque de CHAUSEY : 1 500 € (chèque n° 326587).
== solution
# 17/10 · Encaissement partiel facture V10.002, chèque n° 326587
512 | Banques | 1 500 |
411 | Clients | | 1 500
== explication
CHAUSEY ne paie qu’une partie de sa facture de 5 100 € : il reste 3 600 € dus. Corrigé p. 125.
:::

::: ecriture compta-c1-ch6-l3-e11
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Emprunt bancaire, avis n° 1
niveau: 1
== question
**(11) 25/10.** La société contracte un emprunt de 20 000 € auprès de la banque de l’Ouest (avis de virement n° 1).
== solution
# 25/10 · Emprunt bancaire, avis n° 1
512 | Banques | 20 000 |
164 | Emprunts auprès des établissements de crédit | | 20 000
== explication
L’argent entre (débit 512) ; il vient d’une dette à long terme envers la banque (crédit 164). Corrigé p. 125.
:::

::: ecriture compta-c1-ch6-l3-e12
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Paiement facture I10.001
niveau: 1
== question
**(12) 30/10.** Paiement du montant dû au fournisseur MARONI (matériel du 03/10, 39 000 €), chèque n° 543680.
== solution
# 30/10 · Paiement facture I10.001, chèque n° 543680
404 | Fournisseurs d’immobilisations | 39 000 |
512 | Banques | | 39 000
== explication
Corrigé p. 125. Petite coquille du corrigé : il indique le chèque n° 543679, déjà utilisé le 02/10 ; l’énoncé (p. 107)
donne le n° **543680**. Total du journal d’octobre : **232 502 €** au débit comme au crédit.
:::

::: calcul compta-c1-ch6-l3-e13
ref: 125 | Corrigé · Exercice 3 SA Imprima (1) | Totaux
niveau: 2
== question
Additionne tous les montants débités dans le journal d’octobre de la SA IMPRIMA (écritures 1 à 12, y compris 2b, 3b,
5b, 6b, 8b).
== reponses
Total des débits du journal = 232 502 €
Total des crédits du journal = 232 502 €
== explication
50 000 + 35 000 + 35 000 + 1 000 + 1 000 + 39 000 + 98 + 98 + 58 + 58 + 5 100 + 920 + 920 + 3 750 + 1 500 + 20 000 +
39 000 = 232 502. Partie double : les crédits font forcément le même total.
:::
