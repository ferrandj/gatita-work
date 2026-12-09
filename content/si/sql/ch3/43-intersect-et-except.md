---
id: sql-43
title: 43. Ce qui est commun, ce qui manque : INTERSECT et EXCEPT
summary: Comparer deux résultats : lignes communes (INTERSECT) ou présentes dans le premier seulement (EXCEPT).
---

::: cours Cours
Comme `UNION`, ces opérateurs combinent deux requêtes de mêmes colonnes :

- `INTERSECT` : les lignes présentes **dans les deux** ;
- `EXCEPT` (ou `MINUS` dans Oracle) : les lignes du **premier** résultat **absentes du second**.

```
SELECT client_id FROM commandes WHERE date_commande < '2025-01-01'
INTERSECT
SELECT client_id FROM commandes WHERE date_commande >= '2025-01-01';
```
:::

::: sql sql-43-e1
base: boutique
niveau: 1
== question
Affiche les **client_id** des clients qui ont commandé **en 2024 et en 2025**.
== solution
SELECT client_id FROM commandes WHERE date_commande < '2025-01-01' INTERSECT SELECT client_id FROM commandes WHERE date_commande >= '2025-01-01';
== indice
… INTERSECT …
== explication
INTERSECT garde les id communs aux deux années.
:::

::: sql sql-43-e2
base: boutique
niveau: 2
== question
Affiche les **id des clients** qui **n’ont jamais commandé** (avec EXCEPT).
== solution
SELECT id FROM clients EXCEPT SELECT client_id FROM commandes;
== explication
Tous les clients, moins ceux qui ont commandé : le client 10.
:::

::: sql sql-43-e3
base: boutique
niveau: 3
== question
Affiche les **id des produits** **pas vendus depuis le 1er avril 2025** (avec EXCEPT et une jointure sur commandes).
== solution
SELECT id FROM produits EXCEPT SELECT l.produit_id FROM lignes l JOIN commandes c ON c.id = l.commande_id WHERE c.date_commande >= '2025-04-01';
== explication
Le second SELECT liste les produits vendus depuis avril 2025.
:::
