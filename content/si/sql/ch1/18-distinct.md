---
id: sql-18
title: 18. Supprimer les doublons avec DISTINCT
summary: Afficher chaque valeur une seule fois, compter les valeurs différentes.
---

::: cours Cours
`SELECT DISTINCT` supprime les **lignes en double** du résultat.

```
SELECT DISTINCT ville FROM etudiants;
SELECT COUNT(DISTINCT ville) FROM etudiants;
```

Avec plusieurs colonnes, c’est la **combinaison** qui doit être unique.
:::

::: sql sql-18-e1
base: ecole
niveau: 1
== question
Affiche la liste des **villes** des étudiants, **sans doublon**.
== solution
SELECT DISTINCT ville FROM etudiants;
== indice
SELECT DISTINCT …
== explication
Chaque ville une seule fois.
:::

::: sql sql-18-e2
base: ecole
niveau: 1
== question
Combien de **villes différentes** ?
== solution
SELECT COUNT(DISTINCT ville) FROM etudiants;
== explication
COUNT(DISTINCT …) compte les valeurs différentes : 5.
:::

::: sql sql-18-e3
base: ecole
niveau: 2
== question
Affiche les **couples ville / filière** différents (deux colonnes), pour les étudiants qui ont une filière.
== solution
SELECT DISTINCT ville, filiere FROM etudiants WHERE filiere IS NOT NULL;
== explication
DISTINCT porte sur la combinaison des deux colonnes.
:::
