---
id: sql-31
title: 31. Numéroter les lignes : ROW_NUMBER
summary: Les fonctions fenêtre : ROW_NUMBER, RANK, DENSE_RANK avec OVER (PARTITION BY … ORDER BY …).
---

::: cours Cours
Une **fonction fenêtre** calcule une valeur pour chaque ligne **sans regrouper** les lignes :

```
SELECT prenom, moyenne,
  ROW_NUMBER() OVER (ORDER BY moyenne DESC) AS rang
FROM etudiants;
```

- `ROW_NUMBER()` : 1, 2, 3… sans ex aequo ; `RANK()` : ex aequo avec trous (1, 1, 3) ; `DENSE_RANK()` : sans trou (1, 1, 2) ;
- `PARTITION BY` recommence le calcul **dans chaque groupe** : `OVER (PARTITION BY filiere ORDER BY moyenne DESC)`.
:::

::: sql sql-31-e1
base: ecole
niveau: 1
== question
Affiche le prénom, la moyenne et le **rang** de chaque étudiant qui a une moyenne (1 = meilleure moyenne), avec ROW_NUMBER.
== solution
SELECT prenom, moyenne, ROW_NUMBER() OVER (ORDER BY moyenne DESC) FROM etudiants WHERE moyenne IS NOT NULL;
== indice
ROW_NUMBER() OVER (ORDER BY moyenne DESC)
== explication
OVER (ORDER BY …) définit l’ordre de numérotation.
:::

::: sql sql-31-e2
base: ecole
niveau: 2
== question
Affiche la filière, le prénom, la moyenne et le **rang dans la filière** (1 = meilleur de sa filière), pour les étudiants qui ont une filière.
== solution
SELECT filiere, prenom, moyenne, ROW_NUMBER() OVER (PARTITION BY filiere ORDER BY moyenne DESC) FROM etudiants WHERE filiere IS NOT NULL;
== explication
PARTITION BY recommence à 1 dans chaque filière.
:::

::: sql sql-31-e3
base: ecole
niveau: 3
== question
Affiche le **meilleur étudiant de chaque filière** (filière, prénom, moyenne).
== solution
WITH r AS (SELECT filiere, prenom, moyenne, ROW_NUMBER() OVER (PARTITION BY filiere ORDER BY moyenne DESC) AS rang FROM etudiants WHERE filiere IS NOT NULL) SELECT filiere, prenom, moyenne FROM r WHERE rang = 1;
== explication
On ne peut pas filtrer une fonction fenêtre dans WHERE : on passe par une CTE.
:::

::: sql sql-31-e4
base: ecole
niveau: 2
== question
Affiche le cours_id, la note et le **rang avec ex aequo** (RANK) de chaque note au sein de son cours (meilleure note = 1).
== solution
SELECT cours_id, note, RANK() OVER (PARTITION BY cours_id ORDER BY note DESC) FROM notes;
== explication
RANK donne le même rang aux ex aequo.
:::
