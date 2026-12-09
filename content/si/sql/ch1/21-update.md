---
id: sql-21
title: 21. Modifier des lignes avec UPDATE
summary: Changer des valeurs avec UPDATE … SET … WHERE (sans oublier le WHERE !).
---

::: cours Cours
```
UPDATE etudiants SET ville = 'Lyon' WHERE id = 4;
```

- `SET` : la ou les colonnes à changer (`SET a = 1, b = 2`) ;
- `WHERE` : **quelles lignes**. **Sans WHERE, toutes les lignes sont modifiées !**
- On peut calculer : `SET moyenne = moyenne + 1`.
:::

::: sql sql-21-e1
base: ecole
niveau: 1
== question
L’étudiant n° **4** déménage à **Lyon** : mets à jour sa ville.
== solution
UPDATE etudiants SET ville = 'Lyon' WHERE id = 4;
== verification
SELECT id, ville FROM etudiants ORDER BY id;
== indice
UPDATE etudiants SET ville = '…' WHERE id = …;
== explication
WHERE id = 4 cible une seule ligne.
:::

::: sql sql-21-e2
base: ecole
niveau: 2
== question
Le coefficient de tous les cours de la filière **INFO** augmente de **1**.
== solution
UPDATE cours SET coefficient = coefficient + 1 WHERE filiere = 'INFO';
== verification
SELECT id, coefficient FROM cours ORDER BY id;
== explication
On calcule à partir de l’ancienne valeur.
:::

::: sql sql-21-e3
base: ecole
niveau: 2
== question
L’étudiant n° **11** rejoint la filière **LANG** et obtient **11,5** de moyenne (une seule requête).
== solution
UPDATE etudiants SET filiere = 'LANG', moyenne = 11.5 WHERE id = 11;
== verification
SELECT id, filiere, moyenne FROM etudiants ORDER BY id;
== explication
Deux colonnes dans le SET, séparées par une virgule.
:::
