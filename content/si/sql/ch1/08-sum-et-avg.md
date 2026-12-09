---
id: sql-08
title: 8. Additionner et faire la moyenne : SUM et AVG
summary: Calculer un total (SUM) ou une moyenne (AVG), arrondir avec ROUND.
---

::: cours Cours
- `SUM(colonne)` : la **somme** ;
- `AVG(colonne)` : la **moyenne** (les NULL sont ignorés) ;
- `ROUND(valeur, 2)` : arrondit à 2 décimales.

On peut calculer dans la fonction : `SUM(quantite * prix_unitaire)`.

```
SELECT SUM(stock) FROM produits;
```
:::

::: sql sql-08-e1
base: boutique
niveau: 1
== question
Quel est le **stock total** de tous les produits ?
== solution
SELECT SUM(stock) FROM produits;
== indice
SELECT SUM(…) FROM produits;
== explication
On additionne la colonne stock.
:::

::: sql sql-08-e2
base: boutique
niveau: 2
== question
Quel est le **prix moyen** des produits, **arrondi à 2 décimales** ?
== solution
SELECT ROUND(AVG(prix), 2) FROM produits;
== explication
AVG fait la moyenne, ROUND l’arrondit : 95,79 €.
:::

::: sql sql-08-e3
base: boutique
niveau: 2
== question
Quel est le **montant total** des lignes de commande (quantité × prix unitaire) ?
== solution
SELECT ROUND(SUM(quantite * prix_unitaire), 2) FROM lignes;
== indice
SUM(quantite * prix_unitaire)
== explication
On multiplie dans la fonction, puis on additionne. Arrondis à 2 décimales.
:::

::: sql sql-08-e4
base: boutique
niveau: 3
== question
Quelle est la **valeur du stock** de la catégorie **Informatique** (prix × stock), arrondie à 2 décimales ?
== solution
SELECT ROUND(SUM(prix * stock), 2) FROM produits WHERE categorie = 'Informatique';
== explication
WHERE d’abord, puis SUM.
:::
