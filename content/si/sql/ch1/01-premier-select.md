---
id: sql-01
title: 1. Votre premier SELECT
summary: Afficher toute une table avec SELECT * FROM.
---

::: cours Cours
Une requête **SELECT** lit des données ; elle ne modifie rien.

```
SELECT * FROM etudiants;
```

- `SELECT` : ce qu’on veut afficher ; `*` veut dire « toutes les colonnes ».
- `FROM` : la table où chercher.
- Le `;` termine la requête.

Clique sur « voir les tables » au-dessus de la zone de saisie pour connaître les tables et leurs colonnes.
:::

::: sql sql-01-e1
base: ecole
niveau: 1
== question
Affiche toutes les colonnes de la table **etudiants**.
== solution
SELECT * FROM etudiants;
== indice
SELECT * FROM le_nom_de_la_table;
== explication
`SELECT *` prend toutes les colonnes, `FROM etudiants` la table.
:::

::: sql sql-01-e2
base: ecole
niveau: 1
== question
Affiche toutes les colonnes de la table **filieres**.
== solution
SELECT * FROM filieres;
== explication
Même requête, autre table : 4 filières.
:::

::: sql sql-01-e3
base: ecole
niveau: 1
== question
Affiche tout le contenu de la table **cours**.
== solution
SELECT * FROM cours;
== explication
6 cours, avec leur filière et leur coefficient.
:::

::: ordre sql-01-e4
niveau: 1
== question
Remets la requête dans l’ordre pour afficher toute la table notes.
== ordre
SELECT
*
FROM
notes
;
== intrus
WHERE
== explication
L’ordre est toujours SELECT … FROM … ;
:::
