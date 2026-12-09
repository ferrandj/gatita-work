---
id: sql-06
title: 6. Limiter le résultat avec LIMIT
summary: Garder les N premières lignes (top N), et sauter des lignes avec OFFSET.
---

::: cours Cours
`LIMIT n` garde les **n premières lignes** ; il se met **à la fin**. Avec `ORDER BY`, on obtient un « top n ».

```
SELECT prenom, moyenne FROM etudiants ORDER BY moyenne DESC LIMIT 3;
```

`OFFSET k` saute les k premières lignes (pour afficher la « page suivante »). Selon les logiciels, on écrit aussi `TOP n` (Access, SQL Server) ou `FETCH FIRST n ROWS ONLY`.
:::

::: sql sql-06-e1
base: ecole
ordonne: oui
niveau: 1
== question
Affiche le prénom, le nom et la moyenne des **3 meilleurs** étudiants.
== solution
SELECT prenom, nom, moyenne FROM etudiants ORDER BY moyenne DESC LIMIT 3;
== indice
ORDER BY … DESC LIMIT 3
== explication
On trie d’abord (DESC), puis on garde 3 lignes.
:::

::: sql sql-06-e2
base: ecole
ordonne: oui
niveau: 1
== question
Affiche le prénom, le nom et l’âge des **2 étudiants les plus jeunes** (à âge égal, par nom).
== solution
SELECT prenom, nom, age FROM etudiants ORDER BY age, nom LIMIT 2;
== explication
Tri croissant puis LIMIT 2.
:::

::: sql sql-06-e3
base: ecole
ordonne: oui
niveau: 3
== question
Affiche le prénom, le nom et la moyenne des étudiants classés **4e et 5e** à la moyenne.
== solution
SELECT prenom, nom, moyenne FROM etudiants ORDER BY moyenne DESC LIMIT 2 OFFSET 3;
== explication
`OFFSET 3` saute les 3 premiers, `LIMIT 2` en garde 2.
:::
