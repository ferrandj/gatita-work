---
id: sql-29
title: 29. Des conditions dans le SELECT : CASE WHEN
summary: Calculer une valeur selon des conditions (mention, tranche, catégorie).
---

::: cours Cours
```
SELECT prenom,
  CASE
    WHEN moyenne >= 16 THEN 'Très bien'
    WHEN moyenne >= 14 THEN 'Bien'
    WHEN moyenne >= 10 THEN 'Admis'
    ELSE 'Ajourné'
  END AS resultat
FROM etudiants;
```

Les `WHEN` sont lus **dans l’ordre** : le premier vrai l’emporte. Sans `ELSE`, c’est NULL.
:::

::: sql sql-29-e1
base: ecole
niveau: 1
== question
Affiche le prénom et **« Admis »** si la moyenne est **≥ 10**, sinon **« Ajourné »** (l’étudiant sans moyenne est « Ajourné »).
== solution
SELECT prenom, CASE WHEN moyenne >= 10 THEN 'Admis' ELSE 'Ajourné' END FROM etudiants;
== indice
CASE WHEN moyenne >= 10 THEN 'Admis' ELSE 'Ajourné' END
== explication
NULL >= 10 n’est pas vrai : on passe au ELSE.
:::

::: sql sql-29-e2
base: ecole
niveau: 2
== question
Affiche le prénom, la moyenne et la **mention** : « Très bien » (≥ 16), « Bien » (≥ 14), « Assez bien » (≥ 12), « Passable » (≥ 10), sinon « Aucune ».
== solution
SELECT prenom, moyenne, CASE WHEN moyenne >= 16 THEN 'Très bien' WHEN moyenne >= 14 THEN 'Bien' WHEN moyenne >= 12 THEN 'Assez bien' WHEN moyenne >= 10 THEN 'Passable' ELSE 'Aucune' END FROM etudiants;
== explication
On teste du plus haut au plus bas.
:::

::: sql sql-29-e3
base: ecole
niveau: 3
== question
Compte les étudiants **par tranche d’âge** : « moins de 21 » et « 21 et plus » (deux colonnes : tranche, nombre).
== solution
SELECT CASE WHEN age < 21 THEN 'moins de 21' ELSE '21 et plus' END AS tranche, COUNT(*) FROM etudiants GROUP BY tranche;
== explication
On regroupe sur la colonne calculée par CASE.
:::
