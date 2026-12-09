---
id: sql-07
title: 7. Compter avec COUNT
summary: Compter des lignes (COUNT(*)) ou des valeurs renseignées (COUNT(colonne)).
---

::: cours Cours
`COUNT` est une **fonction d’agrégat** : elle résume plusieurs lignes en une seule valeur.

- `COUNT(*)` compte les **lignes** ;
- `COUNT(colonne)` compte les valeurs **non vides** (les NULL sont ignorés).

```
SELECT COUNT(*) FROM etudiants WHERE ville = 'Paris';
```
:::

::: sql sql-07-e1
base: ecole
niveau: 1
== question
Combien y a-t-il d’étudiants ? (une seule colonne)
== solution
SELECT COUNT(*) FROM etudiants;
== indice
SELECT COUNT(*) FROM …
== explication
11 lignes dans la table.
:::

::: sql sql-07-e2
base: ecole
niveau: 1
== question
Combien d’étudiants habitent à **Lyon** ?
== solution
SELECT COUNT(*) FROM etudiants WHERE ville = 'Lyon';
== explication
Le WHERE filtre avant de compter.
:::

::: sql sql-07-e3
base: ecole
niveau: 2
== question
Combien d’étudiants ont une **adresse email renseignée** ?
== solution
SELECT COUNT(email) FROM etudiants;
== explication
`COUNT(email)` ignore les NULL : 9 sur 11.
:::

::: qcm sql-07-e4
niveau: 2
== question
La table compte 11 étudiants, dont 5 sans téléphone. Que renvoie `SELECT COUNT(telephone) FROM etudiants;` ?
== choix
- [ ] 11
- [ ] 5
- [x] 6
== explication
COUNT(colonne) ne compte que les valeurs renseignées : 11 − 5 = 6.
:::
