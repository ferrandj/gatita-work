---
id: sql-50
title: 50. L’analyse de cohortes
summary: Regrouper les clients par mois de première commande et suivre leur fidélité.
---

::: cours Cours
Une **cohorte** = un groupe de clients qui ont **commencé au même moment** (ici : le mois de leur première commande). On suit ensuite ce que fait chaque cohorte.

```
WITH premiere AS (
  SELECT client_id, MIN(date_commande) AS debut FROM commandes GROUP BY client_id
)
SELECT strftime('%Y-%m', debut) AS cohorte, COUNT(*) FROM premiere GROUP BY cohorte;
```
:::

::: sql sql-50-e1
base: boutique
niveau: 1
== question
Affiche pour chaque client qui a commandé sa **date de première commande** (client_id, date).
== solution
SELECT client_id, MIN(date_commande) FROM commandes GROUP BY client_id;
== indice
MIN(date_commande) … GROUP BY client_id
== explication
MIN par client.
:::

::: sql sql-50-e2
base: boutique
ordonne: oui
niveau: 3
== question
Compte les clients **par trimestre de première commande** : cohorte au format « AAAA-T1 »… (cohorte, nombre), dans l’ordre.
== solution
WITH p AS (SELECT client_id, MIN(date_commande) AS debut FROM commandes GROUP BY client_id) SELECT strftime('%Y', debut) || '-T' || ((CAST(strftime('%m', debut) AS INTEGER) + 2) / 3) AS cohorte, COUNT(*) FROM p GROUP BY cohorte ORDER BY cohorte;
== explication
Le trimestre = (mois + 2) / 3 en division entière.
:::

::: sql sql-50-e3
base: boutique
ordonne: oui
niveau: 3
== question
Pour chaque **année de première commande**, affiche le nombre de clients et combien ont **recommandé** ensuite (cohorte, clients, fideles).
== solution
WITH p AS (SELECT client_id, MIN(date_commande) AS debut, COUNT(*) AS n FROM commandes GROUP BY client_id) SELECT strftime('%Y', debut) AS cohorte, COUNT(*), SUM(CASE WHEN n > 1 THEN 1 ELSE 0 END) FROM p GROUP BY cohorte ORDER BY cohorte;
== explication
Un client fidèle a plus d’une commande ; SUM(CASE …) compte les fidèles.
:::
