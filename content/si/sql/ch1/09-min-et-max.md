---
id: sql-09
title: 9. Plus petit et plus grand : MIN et MAX
summary: Trouver la valeur minimale ou maximale d’une colonne (nombres, textes, dates).
---

::: cours Cours
`MIN(colonne)` et `MAX(colonne)` donnent la plus petite et la plus grande valeur. Ils marchent aussi sur les **dates** (au format AAAA-MM-JJ) et les **textes** (ordre alphabétique).

```
SELECT MIN(prix), MAX(prix) FROM produits;
```
:::

::: sql sql-09-e1
base: boutique
niveau: 1
== question
Affiche le **prix le plus bas** et le **prix le plus haut** des produits (deux colonnes, dans cet ordre).
== solution
SELECT MIN(prix), MAX(prix) FROM produits;
== indice
SELECT MIN(…), MAX(…) FROM …
== explication
Deux agrégats dans le même SELECT.
:::

::: sql sql-09-e2
base: boutique
niveau: 1
== question
Quelle est la date de la **première commande** ?
== solution
SELECT MIN(date_commande) FROM commandes;
== explication
Au format AAAA-MM-JJ, la plus petite date est la plus ancienne.
:::

::: sql sql-09-e3
base: boutique
niveau: 1
== question
Quel est le **plus gros stock** de la catégorie **Papeterie** ?
== solution
SELECT MAX(stock) FROM produits WHERE categorie = 'Papeterie';
== explication
WHERE puis MAX.
:::

::: sql sql-09-e4
base: boutique
niveau: 2
== question
Affiche le nom et le prix du **produit le plus cher** (toutes les informations sur une ligne : nom, prix).
== solution
SELECT nom, prix FROM produits ORDER BY prix DESC LIMIT 1;
== explication
Pour afficher **la ligne** du maximum, on trie et on garde la première (ou une sous-requête : leçon 27).
:::
