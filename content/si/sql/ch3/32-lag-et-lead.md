---
id: sql-32
title: 32. Ligne précédente et suivante : LAG et LEAD
summary: Comparer une ligne à la précédente ou à la suivante (évolution d’un mois sur l’autre).
---

::: cours Cours
- `LAG(colonne) OVER (ORDER BY …)` : la valeur de la **ligne précédente** ;
- `LEAD(colonne) OVER (ORDER BY …)` : celle de la **ligne suivante** ;
- `LAG(colonne, 1, 0)` : décalage de 1, et 0 s’il n’y a pas de ligne précédente.

```
SELECT mois, total, total - LAG(total) OVER (ORDER BY mois) AS evolution FROM …;
```
:::

::: sql sql-32-e1
base: boutique
niveau: 1
== question
Pour chaque commande (id, date), affiche la **date de la commande précédente** (ordre chronologique).
== solution
SELECT id, date_commande, LAG(date_commande) OVER (ORDER BY date_commande) FROM commandes;
== indice
LAG(date_commande) OVER (ORDER BY date_commande)
== explication
La première commande n’a pas de précédente : NULL.
:::

::: sql sql-32-e2
base: boutique
niveau: 2
== question
Pour chaque client qui a commandé, affiche l’id de commande, la date et la **date de sa commande suivante** (par client).
== solution
SELECT client_id, id, date_commande, LEAD(date_commande) OVER (PARTITION BY client_id ORDER BY date_commande) FROM commandes;
== explication
PARTITION BY client_id : la suivante du même client.
:::

::: sql sql-32-e3
base: boutique
ordonne: oui
niveau: 3
== question
Calcule le **total des abonnements par mois** et l’**évolution** par rapport au mois précédent (mois, total, évolution), dans l’ordre des mois.
== solution
WITH t AS (SELECT mois, SUM(montant) AS total FROM abonnements GROUP BY mois) SELECT mois, total, total - LAG(total) OVER (ORDER BY mois) FROM t ORDER BY mois;
== explication
On agrège d’abord par mois (CTE), puis on compare avec LAG.
:::
