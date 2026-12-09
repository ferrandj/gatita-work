---
id: sql-44
title: 44. Les sous-requêtes corrélées
summary: Une sous-requête qui dépend de la ligne en cours : comparer chaque ligne à son groupe, EXISTS.
---

::: cours Cours
Une sous-requête **corrélée** utilise une colonne de la requête principale : elle est recalculée **pour chaque ligne**.

```
SELECT e.prenom, e.moyenne, e.filiere
FROM etudiants e
WHERE e.moyenne > (SELECT AVG(x.moyenne) FROM etudiants x WHERE x.filiere = e.filiere);
```

Ici, chaque étudiant est comparé à la moyenne **de sa propre filière**. `EXISTS (SELECT 1 FROM … WHERE … = e.id)` est un autre usage classique.
:::

::: sql sql-44-e1
base: ecole
niveau: 1
== question
Affiche le prénom, la filière et la moyenne des étudiants **au-dessus de la moyenne de leur filière**.
== solution
SELECT e.prenom, e.filiere, e.moyenne FROM etudiants e WHERE e.moyenne > (SELECT AVG(x.moyenne) FROM etudiants x WHERE x.filiere = e.filiere);
== indice
WHERE x.filiere = e.filiere
== explication
La sous-requête dépend de e.filiere.
:::

::: sql sql-44-e2
base: ecole
niveau: 2
== question
Avec EXISTS, affiche le prénom des étudiants qui ont **au moins une note inférieure à 10**.
== solution
SELECT e.prenom FROM etudiants e WHERE EXISTS (SELECT 1 FROM notes n WHERE n.etudiant_id = e.id AND n.note < 10);
== explication
EXISTS est vrai dès qu’une ligne existe.
:::

::: sql sql-44-e3
base: ecole
niveau: 3
== question
Affiche pour chaque étudiant (prénom) sa **meilleure note**, calculée par une sous-requête corrélée dans le SELECT (NULL s’il n’en a pas).
== solution
SELECT e.prenom, (SELECT MAX(n.note) FROM notes n WHERE n.etudiant_id = e.id) FROM etudiants e;
== explication
Une sous-requête corrélée dans le SELECT.
:::
