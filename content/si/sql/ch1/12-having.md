---
id: sql-12
title: 12. Filtrer les groupes avec HAVING
summary: HAVING filtre après le regroupement (sur un agrégat), WHERE avant.
---

::: cours Cours
- `WHERE` filtre les **lignes**, **avant** le regroupement ;
- `HAVING` filtre les **groupes**, **après** : c’est là qu’on met une condition sur `COUNT`, `AVG`…

```
SELECT ville, COUNT(*) FROM etudiants GROUP BY ville HAVING COUNT(*) >= 3;
```

Ordre : SELECT, FROM, WHERE, GROUP BY, **HAVING**, ORDER BY, LIMIT.
:::

::: sql sql-12-e1
base: ecole
niveau: 1
== question
Affiche les **villes** qui ont **au moins 3 étudiants**, avec leur nombre.
== solution
SELECT ville, COUNT(*) FROM etudiants GROUP BY ville HAVING COUNT(*) >= 3;
== indice
… GROUP BY ville HAVING COUNT(*) >= 3
== explication
La condition porte sur COUNT : elle va dans HAVING.
:::

::: sql sql-12-e2
base: ecole
niveau: 2
== question
Affiche les **filières** dont la moyenne des moyennes est **supérieure à 12**, avec cette moyenne arrondie à 2 décimales.
== solution
SELECT filiere, ROUND(AVG(moyenne), 2) FROM etudiants GROUP BY filiere HAVING AVG(moyenne) > 12;
== explication
Seules GEA (14,67) et INFO (12,25) passent.
:::

::: sql sql-12-e3
base: ecole
niveau: 3
== question
Parmi les étudiants de **plus de 19 ans**, affiche les villes qui en comptent **au moins 2**, avec leur nombre.
== solution
SELECT ville, COUNT(*) FROM etudiants WHERE age > 19 GROUP BY ville HAVING COUNT(*) >= 2;
== explication
WHERE (sur les lignes) puis HAVING (sur les groupes).
:::

::: qcm sql-12-e4
niveau: 1
== question
Où mettre la condition `COUNT(*) > 2` ?
== choix
- [ ] Dans WHERE
- [x] Dans HAVING
- [ ] Dans ORDER BY
== explication
Une condition sur un agrégat se met dans HAVING ; WHERE est évalué avant le calcul des groupes.
:::
