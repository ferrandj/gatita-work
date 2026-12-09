---
id: sql-34
title: 34. Médiane, quartiles et percentiles
summary: Situer une valeur dans une distribution : NTILE, PERCENT_RANK, médiane.
---

::: cours Cours
Pour décrire une distribution, on cherche la **médiane** (la moitié est au-dessous) et les **quartiles** :

- en SQL standard : `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)` (PostgreSQL…) ;
- dans l’appli (SQLite) : `median(x)` donne la médiane ;
- `NTILE(4) OVER (ORDER BY x)` répartit les lignes en **4 quartiles** (1 à 4) ;
- `PERCENT_RANK() OVER (ORDER BY x)` donne la position entre 0 (le plus bas) et 1 (le plus haut).
:::

::: sql sql-34-e1
base: ecole
niveau: 1
== question
Quelle est la **médiane** des moyennes des étudiants ?
== solution
SELECT median(moyenne) FROM etudiants;
== indice
SELECT median(moyenne) FROM etudiants;
== explication
median ignore les NULL : médiane de 10 valeurs = moyenne des 5e et 6e = 12,5.
:::

::: sql sql-34-e2
base: ecole
niveau: 2
== question
Affiche le prénom, la moyenne et le **quartile** (1 = le quart le plus faible) de chaque étudiant qui a une moyenne.
== solution
SELECT prenom, moyenne, NTILE(4) OVER (ORDER BY moyenne) FROM etudiants WHERE moyenne IS NOT NULL;
== explication
NTILE(4) découpe en 4 groupes de taille presque égale.
:::

::: sql sql-34-e3
base: ecole
niveau: 3
== question
Affiche le prénom, la moyenne et le **rang en pourcentage** (PERCENT_RANK, arrondi à 2 décimales) des étudiants qui ont une moyenne.
== solution
SELECT prenom, moyenne, ROUND(PERCENT_RANK() OVER (ORDER BY moyenne), 2) FROM etudiants WHERE moyenne IS NOT NULL;
== explication
0 pour la plus faible moyenne, 1 pour la plus forte.
:::
