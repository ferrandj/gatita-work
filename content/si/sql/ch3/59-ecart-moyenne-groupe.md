---
id: sql-59
title: 59. Écart à la moyenne du groupe
summary: Comparer chaque ligne à la moyenne de son groupe avec AVG(…) OVER (PARTITION BY …).
---

::: cours Cours
`AVG(x) OVER (PARTITION BY groupe)` met **la moyenne du groupe sur chaque ligne**, sans regrouper : on peut alors calculer l’**écart** de chaque ligne.

```
SELECT nom, service, salaire,
  salaire - AVG(salaire) OVER (PARTITION BY service) AS ecart
FROM employes;
```

C’est l’équivalent, plus court, d’une sous-requête corrélée (leçon 44).
:::

::: sql sql-59-e1
base: boutique
niveau: 1
== question
Affiche le nom, le service, le salaire des employés et la **moyenne des salaires de leur service** (arrondie à 2).
== solution
SELECT nom, service, salaire, ROUND(AVG(salaire) OVER (PARTITION BY service), 2) FROM employes;
== indice
AVG(salaire) OVER (PARTITION BY service)
== explication
La moyenne du service est répétée sur chaque ligne.
:::

::: sql sql-59-e2
base: boutique
niveau: 2
== question
Affiche le nom, le service et l’**écart** entre le salaire et la moyenne du service (arrondi à 2).
== solution
SELECT nom, service, ROUND(salaire - AVG(salaire) OVER (PARTITION BY service), 2) FROM employes;
== explication
Positif = au-dessus de la moyenne du service.
:::

::: sql sql-59-e3
base: boutique
niveau: 3
== question
Affiche le nom, la catégorie et le prix des produits **plus chers que la moyenne de leur catégorie**.
== solution
WITH p AS (SELECT nom, categorie, prix, AVG(prix) OVER (PARTITION BY categorie) AS moy FROM produits) SELECT nom, categorie, prix FROM p WHERE prix > moy;
== explication
On ne filtre pas une fonction fenêtre dans WHERE : CTE d’abord.
:::
