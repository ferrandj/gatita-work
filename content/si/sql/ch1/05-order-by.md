---
id: sql-05
title: 5. Trier avec ORDER BY
summary: Trier les lignes par ordre croissant (ASC) ou décroissant (DESC), sur une ou plusieurs colonnes.
---

::: cours Cours
`ORDER BY` trie le résultat ; il se place **après** `WHERE`.

```
SELECT prenom, nom, moyenne FROM etudiants ORDER BY moyenne DESC;
```

- `ASC` : croissant (par défaut) ; `DESC` : décroissant.
- Plusieurs colonnes : `ORDER BY ville, nom` trie par ville, puis par nom dans chaque ville.
:::

::: sql sql-05-e1
base: ecole
ordonne: oui
niveau: 1
== question
Affiche le prénom, le nom et l’âge des étudiants, du **plus jeune au plus âgé**.
== solution
SELECT prenom, nom, age FROM etudiants ORDER BY age, nom;
== indice
ORDER BY age, nom
== explication
Croissant par défaut. Pour départager les mêmes âges, on trie ensuite par nom : fais pareil.
:::

::: sql sql-05-e2
base: ecole
ordonne: oui
niveau: 2
== question
Affiche le prénom, le nom et la moyenne des étudiants qui ont une moyenne, de la **meilleure à la moins bonne**.
== solution
SELECT prenom, nom, moyenne FROM etudiants WHERE moyenne IS NOT NULL ORDER BY moyenne DESC;
== explication
`DESC` pour décroissant. On écarte l’étudiant sans moyenne (`IS NOT NULL`, leçon 16).
:::

::: sql sql-05-e3
base: ecole
ordonne: oui
niveau: 2
== question
Affiche la ville, le nom et le prénom des étudiants, triés **par ville**, puis **par nom** (ordre alphabétique).
== solution
SELECT ville, nom, prenom FROM etudiants ORDER BY ville, nom;
== explication
Deux critères de tri : le second départage les égalités du premier.
:::

::: ordre sql-05-e4
niveau: 2
== question
Remets dans l’ordre : les étudiants de Paris, triés par nom.
== ordre
SELECT
nom
FROM
etudiants
WHERE ville = 'Paris'
ORDER BY nom
;
== explication
L’ordre des clauses : SELECT, FROM, WHERE, ORDER BY.
:::
