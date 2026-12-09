---
id: sql-15
title: 15. Un intervalle avec BETWEEN
summary: Tester qu’une valeur est comprise entre deux bornes (incluses), aussi pour les dates.
---

::: cours Cours
`colonne BETWEEN a AND b` équivaut à `colonne >= a AND colonne <= b` : les **deux bornes sont incluses**.

```
SELECT * FROM etudiants WHERE age BETWEEN 20 AND 22;
SELECT * FROM etudiants WHERE date_inscription BETWEEN '2023-01-01' AND '2023-12-31';
```
:::

::: sql sql-15-e1
base: ecole
niveau: 1
== question
Affiche le prénom, le nom et l’âge des étudiants qui ont **entre 20 et 22 ans** (inclus).
== solution
SELECT prenom, nom, age FROM etudiants WHERE age BETWEEN 20 AND 22;
== indice
WHERE age BETWEEN … AND …
== explication
Les bornes 20 et 22 sont incluses.
:::

::: sql sql-15-e2
base: ecole
niveau: 1
== question
Affiche le prénom, le nom et la moyenne des étudiants dont la moyenne est **entre 10 et 14**.
== solution
SELECT prenom, nom, moyenne FROM etudiants WHERE moyenne BETWEEN 10 AND 14;
== explication
BETWEEN marche avec des décimales.
:::

::: sql sql-15-e3
base: ecole
niveau: 2
== question
Affiche le prénom, le nom et la date d’inscription des étudiants inscrits **en 2023**.
== solution
SELECT prenom, nom, date_inscription FROM etudiants WHERE date_inscription BETWEEN '2023-01-01' AND '2023-12-31';
== explication
Les dates au format AAAA-MM-JJ se comparent comme du texte.
:::
