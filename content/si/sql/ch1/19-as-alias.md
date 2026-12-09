---
id: sql-19
title: 19. Renommer avec AS
summary: Donner un nom lisible à une colonne calculée ou à une table (alias).
---

::: cours Cours
`AS` donne un **alias** (un nom) :

```
SELECT prenom AS "Prénom", moyenne * 5 AS sur_100 FROM etudiants;
SELECT e.nom FROM etudiants AS e;
```

- pour une **colonne calculée**, c’est indispensable pour la lire ;
- pour une **table**, l’alias raccourcit les jointures (leçon 25).

L’appli compare les **valeurs** du résultat : un alias différent du corrigé est accepté.
:::

::: sql sql-19-e1
base: ecole
niveau: 1
== question
Affiche le **nom** et la **moyenne sur 100** (moyenne × 5) des étudiants, en appelant la deuxième colonne `sur_100`.
== solution
SELECT nom, moyenne * 5 AS sur_100 FROM etudiants;
== indice
moyenne * 5 AS sur_100
== explication
Un calcul dans le SELECT, nommé avec AS.
:::

::: sql sql-19-e2
base: ecole
niveau: 1
== question
Affiche le **nombre d’étudiants** sous le nom `nb_etudiants`.
== solution
SELECT COUNT(*) AS nb_etudiants FROM etudiants;
== explication
Un alias sur un agrégat.
:::

::: sql sql-19-e3
base: ecole
niveau: 2
== question
Avec l’alias `e` pour la table etudiants, affiche `e.prenom` et `e.ville` des étudiants de plus de 22 ans.
== solution
SELECT e.prenom, e.ville FROM etudiants AS e WHERE e.age > 22;
== explication
L’alias de table sert de préfixe.
:::
