---
id: sql-53
title: 53. Comparer d’une année sur l’autre
summary: Comparer un mois à celui de l’année précédente : croissance en % (year over year).
---

::: cours Cours
La comparaison **d’une année sur l’autre** (« year over year ») élimine les effets de saison : on compare mars 2025 à **mars 2024**, pas à février 2025.

```
WITH m AS (SELECT strftime('%Y', date_commande) AS annee, strftime('%m', date_commande) AS mois, COUNT(*) AS n FROM commandes GROUP BY annee, mois)
SELECT a.mois, a.n AS n_2024, b.n AS n_2025 FROM m a JOIN m b ON a.mois = b.mois AND b.annee = '2025' AND a.annee = '2024';
```

Croissance = (nouveau − ancien) / ancien × 100. `LAG(…) OVER (PARTITION BY mois ORDER BY annee)` marche aussi.
:::

::: sql sql-53-e1
base: boutique
niveau: 1
== question
Affiche le **chiffre d’affaires par année** (année, CA arrondi à 2).
== solution
SELECT strftime('%Y', c.date_commande) AS annee, ROUND(SUM(l.quantite * l.prix_unitaire), 2) FROM commandes c JOIN lignes l ON l.commande_id = c.id GROUP BY annee;
== indice
GROUP BY strftime('%Y', c.date_commande)
== explication
Jointure puis regroupement par année.
:::

::: sql sql-53-e2
base: boutique
niveau: 3
== question
Affiche la **croissance du CA entre 2024 et 2025** en %, arrondie à 1 décimale (une valeur).
== solution
WITH a AS (SELECT strftime('%Y', c.date_commande) AS annee, SUM(l.quantite * l.prix_unitaire) AS ca FROM commandes c JOIN lignes l ON l.commande_id = c.id GROUP BY annee) SELECT ROUND(100.0 * ((SELECT ca FROM a WHERE annee = '2025') - (SELECT ca FROM a WHERE annee = '2024')) / (SELECT ca FROM a WHERE annee = '2024'), 1);
== explication
(CA 2025 − CA 2024) / CA 2024 × 100.
:::

::: sql sql-53-e3
base: boutique
niveau: 3
== question
Pour les **mois** où il y a eu des commandes **en 2024 et en 2025**, affiche le mois (01 à 12), le nombre de commandes en 2024 et en 2025.
== solution
WITH m AS (SELECT strftime('%Y', date_commande) AS annee, strftime('%m', date_commande) AS mois, COUNT(*) AS n FROM commandes GROUP BY annee, mois) SELECT a.mois, a.n, b.n FROM m a JOIN m b ON a.mois = b.mois WHERE a.annee = '2024' AND b.annee = '2025';
== explication
On joint la CTE avec elle-même : même mois, années différentes.
:::
