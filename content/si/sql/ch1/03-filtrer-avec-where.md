---
id: sql-03
title: 3. Filtrer avec WHERE
summary: Garder seulement les lignes qui respectent une condition (=, >, <, >=, <=, <>).
---

::: cours Cours
`WHERE` agit comme un **tamis** : seules les lignes qui respectent la condition sont gardées.

```
SELECT * FROM etudiants WHERE age > 21;
```

| Opérateur | Sens |
|---|---|
| `=` | égal |
| `>` / `<` | strictement plus grand / plus petit |
| `>=` / `<=` | plus grand ou égal / plus petit ou égal |
| `<>` ou `!=` | différent |

Un nombre s’écrit **sans guillemets**.
:::

::: sql sql-03-e1
base: ecole
niveau: 1
== question
Affiche toutes les colonnes des étudiants dont la **moyenne** est **strictement supérieure à 12**.
== solution
SELECT * FROM etudiants WHERE moyenne > 12;
== indice
WHERE moyenne > …
== explication
`>` est strict : une moyenne de 12 exactement n’est pas gardée.
:::

::: sql sql-03-e2
base: ecole
niveau: 1
== question
Affiche le prénom, le nom et l’âge des étudiants de **20 ans ou moins**.
== solution
SELECT prenom, nom, age FROM etudiants WHERE age <= 20;
== explication
`<=` garde aussi ceux qui ont exactement 20 ans.
:::

::: sql sql-03-e3
base: ecole
niveau: 1
== question
Affiche les cours dont le **coefficient est différent de 3**.
== solution
SELECT * FROM cours WHERE coefficient <> 3;
== explication
`<>` (ou `!=`) veut dire « différent de ».
:::

::: sql sql-03-e4
base: ecole
niveau: 1
== question
Affiche les notes (toutes les colonnes) **inférieures à 10**.
== solution
SELECT * FROM notes WHERE note < 10;
== explication
Deux notes sous la moyenne.
:::
