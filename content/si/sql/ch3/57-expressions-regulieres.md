---
id: sql-57
title: 57. Valider un format : expressions régulières
summary: Vérifier un email ou un téléphone avec REGEXP.
---

::: cours Cours
Une **expression régulière** décrit un format :

| Motif | Sens |
|---|---|
| `^` / `$` | début / fin du texte |
| `[0-9]` ou `\d` | un chiffre |
| `[a-z]` | une lettre minuscule |
| `+` / `*` / `{2}` | une fois ou plus / zéro fois ou plus / exactement 2 fois |
| `\.` | un vrai point |

Dans l’appli : `colonne REGEXP 'motif'`. (PostgreSQL : `colonne ~ 'motif'` ; MySQL : `REGEXP`.)

```
SELECT email FROM clients WHERE email REGEXP '^[a-z.]+@[a-z]+\.[a-z]{2,}$';
```
:::

::: sql sql-57-e1
base: boutique
niveau: 1
== question
Affiche les emails **valides** des clients avec le motif `^[a-z.]+@[a-z]+\.[a-z]{2,}$`.
== solution
SELECT email FROM clients WHERE email REGEXP '^[a-z.]+@[a-z]+\.[a-z]{2,}$';
== indice
WHERE email REGEXP '…'
== explication
Le motif exige des lettres, un @, un domaine, un point et au moins 2 lettres.
:::

::: sql sql-57-e2
base: boutique
niveau: 2
== question
Affiche le prénom et l’email des clients dont l’email est **renseigné mais invalide** (même motif).
== solution
SELECT prenom, email FROM clients WHERE email IS NOT NULL AND NOT email REGEXP '^[a-z.]+@[a-z]+\.[a-z]{2,}$';
== explication
NOT … REGEXP, et IS NOT NULL pour écarter les vides.
:::

::: sql sql-57-e3
base: boutique
niveau: 3
== question
Affiche le prénom et le téléphone des clients dont le téléphone **respecte le format « 06 12 34 56 78 »** (5 groupes de 2 chiffres séparés par une espace, commençant par 06 ou 07).
== solution
SELECT prenom, telephone FROM clients WHERE telephone REGEXP '^0[67]( [0-9]{2}){4}$';
== explication
0[67] puis 4 fois « espace + 2 chiffres ».
:::
