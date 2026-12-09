---
id: sql-27
title: 27. Les sous-requêtes
summary: Utiliser le résultat d’une requête dans une autre (comparer à la moyenne, au maximum…).
---

::: cours Cours
Une **sous-requête** est une requête entre parenthèses, utilisée dans une autre :

```
SELECT prenom, moyenne FROM etudiants
WHERE moyenne > (SELECT AVG(moyenne) FROM etudiants);
```

Une sous-requête qui renvoie **une seule valeur** peut se comparer avec `=`, `>`, `<`… On peut aussi en mettre une dans le `SELECT` ou dans le `FROM`.
:::

::: sql sql-27-e1
base: ecole
niveau: 1
== question
Affiche le prénom et la moyenne des étudiants dont la moyenne est **supérieure à la moyenne générale**.
== solution
SELECT prenom, moyenne FROM etudiants WHERE moyenne > (SELECT AVG(moyenne) FROM etudiants);
== indice
WHERE moyenne > (SELECT AVG(moyenne) FROM etudiants)
== explication
La sous-requête calcule la moyenne générale (12,8).
:::

::: sql sql-27-e2
base: ecole
niveau: 2
== question
Affiche le prénom et le nom de l’étudiant (ou des étudiants) qui a **la meilleure moyenne**.
== solution
SELECT prenom, nom FROM etudiants WHERE moyenne = (SELECT MAX(moyenne) FROM etudiants);
== explication
Avec une sous-requête, on obtient tous les ex aequo (LIMIT 1 n’en donnerait qu’un).
:::

::: sql sql-27-e3
base: ecole
niveau: 3
== question
Affiche le prénom, l’âge et l’**écart** entre l’âge de chaque étudiant et l’**âge moyen**, arrondi à 1 décimale.
== solution
SELECT prenom, age, ROUND(age - (SELECT AVG(age) FROM etudiants), 1) FROM etudiants;
== explication
Une sous-requête dans le SELECT.
:::
