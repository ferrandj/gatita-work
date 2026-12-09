---
id: sql-13
title: 13. Rechercher un motif avec LIKE
summary: Chercher un texte qui commence, finit ou contient : % (plusieurs caractères) et _ (un caractère).
---

::: cours Cours
`LIKE` compare avec un **motif** :

- `%` : n’importe quelle suite de caractères (même vide) ;
- `_` : exactement un caractère.

```
SELECT nom FROM etudiants WHERE nom LIKE 'M%';      -- commence par M
SELECT nom FROM etudiants WHERE email LIKE '%@ecole.fr';  -- finit par @ecole.fr
```

`NOT LIKE` pour l’inverse. (Dans Access, on écrit `*` et `?` : l’appli les accepte aussi.)
:::

::: sql sql-13-e1
base: ecole
niveau: 1
== question
Affiche le prénom et le nom des étudiants dont le **nom commence par M**.
== solution
SELECT prenom, nom FROM etudiants WHERE nom LIKE 'M%';
== indice
WHERE nom LIKE 'M%'
== explication
'M%' : M suivi de n’importe quoi.
:::

::: sql sql-13-e2
base: ecole
niveau: 2
== question
Affiche le prénom et le nom des étudiants dont le **prénom contient la lettre « y »** (minuscule).
== solution
SELECT prenom, nom FROM etudiants WHERE prenom LIKE '%y%';
== explication
'%y%' : y n’importe où.
:::

::: sql sql-13-e3
base: ecole
niveau: 3
== question
Affiche le prénom des étudiants dont le **prénom fait exactement 4 lettres**.
== solution
SELECT prenom FROM etudiants WHERE prenom LIKE '____';
== explication
Quatre `_`, un par caractère : Hugo, Théo et Adam (Léa n’en a que 3).
:::

::: sql sql-13-e4
base: ecole
niveau: 2
== question
Affiche les intitulés de cours qui **ne contiennent pas** la lettre « o ».
== solution
SELECT intitule FROM cours WHERE intitule NOT LIKE '%o%';
== explication
NOT LIKE garde le contraire.
:::
