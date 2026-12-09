---
id: sql-11
title: 11. Moyenne par groupe
summary: Combiner GROUP BY avec AVG, SUM, MIN, MAX, et trier les groupes.
---

::: cours Cours
Tous les agrégats marchent par groupe :

```
SELECT filiere, ROUND(AVG(moyenne), 2) FROM etudiants GROUP BY filiere;
```

On peut trier les groupes avec `ORDER BY` (sur la colonne ou sur l’agrégat), et filtrer les **lignes** avant le regroupement avec `WHERE`.
:::

::: sql sql-11-e1
base: ecole
niveau: 1
== question
Affiche chaque **filière** et la **moyenne des moyennes** de ses étudiants, arrondie à 2 décimales (seulement les étudiants qui ont une filière).
== solution
SELECT filiere, ROUND(AVG(moyenne), 2) FROM etudiants WHERE filiere IS NOT NULL GROUP BY filiere;
== indice
WHERE filiere IS NOT NULL GROUP BY filiere
== explication
WHERE écarte l’étudiant sans filière avant le regroupement.
:::

::: sql sql-11-e2
base: ecole
ordonne: oui
niveau: 2
== question
Affiche chaque **ville** avec l’**âge moyen** de ses étudiants (arrondi à 1 décimale), de l’âge moyen le plus élevé au plus bas.
== solution
SELECT ville, ROUND(AVG(age), 1) FROM etudiants GROUP BY ville ORDER BY AVG(age) DESC;
== explication
On peut trier sur l’agrégat.
:::

::: sql sql-11-e3
base: ecole
niveau: 2
== question
Pour chaque **cours_id**, affiche la note **minimale** et la note **maximale** (trois colonnes : cours_id, min, max).
== solution
SELECT cours_id, MIN(note), MAX(note) FROM notes GROUP BY cours_id;
== explication
Plusieurs agrégats par groupe.
:::
