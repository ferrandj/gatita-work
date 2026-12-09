---
id: sql-04
title: 4. WHERE avec du texte
summary: Comparer avec un texte entre apostrophes ; combiner avec AND, OR, NOT.
---

::: cours Cours
Un **texte** s’écrit entre **apostrophes** : `'Paris'`. La comparaison respecte les majuscules et les accents.

```
SELECT prenom, nom FROM etudiants WHERE ville = 'Paris';
```

On combine les conditions :

- `AND` : les deux conditions doivent être vraies ;
- `OR` : au moins une ;
- `NOT` : le contraire. Avec `AND` et `OR` ensemble, mets des **parenthèses**.
:::

::: sql sql-04-e1
base: ecole
niveau: 1
== question
Affiche le prénom et le nom des étudiants qui habitent à **Lyon**.
== solution
SELECT prenom, nom FROM etudiants WHERE ville = 'Lyon';
== indice
WHERE ville = '…'
== explication
Le texte entre apostrophes : `'Lyon'`.
:::

::: sql sql-04-e2
base: ecole
niveau: 2
== question
Affiche toutes les colonnes des étudiants de la filière **INFO** qui ont **plus de 12** de moyenne.
== solution
SELECT * FROM etudiants WHERE filiere = 'INFO' AND moyenne > 12;
== explication
`AND` : les deux conditions à la fois.
:::

::: sql sql-04-e3
base: ecole
niveau: 2
== question
Affiche le prénom, le nom et la ville des étudiants qui habitent à **Paris ou à Lille**.
== solution
SELECT prenom, nom, ville FROM etudiants WHERE ville = 'Paris' OR ville = 'Lille';
== explication
`OR` : l’une ou l’autre. (La leçon 14 montre `IN`, plus court.)
:::

::: sql sql-04-e4
base: ecole
niveau: 3
== question
Affiche le prénom et le nom des étudiants de **Lyon** dont la filière est **GEA ou INFO**.
== solution
SELECT prenom, nom FROM etudiants WHERE ville = 'Lyon' AND (filiere = 'GEA' OR filiere = 'INFO');
== indice
Mets le OR entre parenthèses.
== explication
Sans parenthèses, `AND` passe avant `OR` : on obtiendrait aussi des étudiants INFO d’autres villes.
:::
