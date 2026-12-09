---
id: sql-10
title: 10. Regrouper avec GROUP BY
summary: Calculer un agrégat par groupe : nombre d’étudiants par ville, par filière…
---

::: cours Cours
`GROUP BY colonne` fait **un groupe par valeur** de la colonne ; l’agrégat (COUNT, SUM…) est calculé dans chaque groupe.

```
SELECT ville, COUNT(*) FROM etudiants GROUP BY ville;
```

Règle : dans le SELECT, toute colonne qui n’est **pas dans un agrégat** doit être dans le **GROUP BY**.
:::

::: sql sql-10-e1
base: ecole
niveau: 1
== question
Affiche chaque **ville** et le **nombre d’étudiants** qui y habitent.
== solution
SELECT ville, COUNT(*) FROM etudiants GROUP BY ville;
== indice
… GROUP BY ville
== explication
Un groupe par ville, COUNT(*) dans chaque groupe.
:::

::: sql sql-10-e2
base: ecole
niveau: 1
== question
Affiche chaque **filière** et son nombre d’étudiants (la ligne vide compte l’étudiant sans filière).
== solution
SELECT filiere, COUNT(*) FROM etudiants GROUP BY filiere;
== explication
Les NULL forment un groupe à part.
:::

::: sql sql-10-e3
base: ecole
ordonne: oui
niveau: 2
== question
Affiche chaque **cours** (son id, `cours_id`) et le **nombre de notes** saisies, triés par cours_id.
== solution
SELECT cours_id, COUNT(*) FROM notes GROUP BY cours_id ORDER BY cours_id;
== explication
GROUP BY puis ORDER BY.
:::

::: trous sql-10-e4
niveau: 1
== question
Complète la requête : nombre d’étudiants par ville.
== texte
SELECT ville, {0} FROM etudiants {1} ville;
== reponses
COUNT(*)
GROUP BY
== intrus
ORDER BY
SUM(ville)
WHERE
== explication
Agrégat dans le SELECT, colonne de regroupement dans GROUP BY.
:::
