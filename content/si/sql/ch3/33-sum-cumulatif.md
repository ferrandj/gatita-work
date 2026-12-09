---
id: sql-33
title: 33. Les totaux cumulés
summary: Additionner au fil des lignes : SUM(…) OVER (ORDER BY …).
---

::: cours Cours
Avec `ORDER BY` dans `OVER`, `SUM` devient un **total cumulé** : chaque ligne additionne toutes les précédentes et elle-même.

```
SELECT mois, total, SUM(total) OVER (ORDER BY mois) AS cumul FROM …;
```

Avec `PARTITION BY`, le cumul recommence dans chaque groupe.
:::

::: sql sql-33-e1
base: boutique
niveau: 1
== question
Pour chaque commande (id, date), affiche le **nombre cumulé de commandes** depuis le début (ordre chronologique).
== solution
SELECT id, date_commande, COUNT(*) OVER (ORDER BY date_commande) FROM commandes;
== indice
COUNT(*) OVER (ORDER BY date_commande)
== explication
COUNT(*) OVER (ORDER BY …) compte les lignes jusqu’à celle-ci.
:::

::: sql sql-33-e2
base: boutique
ordonne: oui
niveau: 2
== question
Calcule le **chiffre d’affaires des abonnements par mois** et son **cumul** depuis janvier (mois, total, cumul).
== solution
WITH t AS (SELECT mois, SUM(montant) AS total FROM abonnements GROUP BY mois) SELECT mois, total, SUM(total) OVER (ORDER BY mois) FROM t ORDER BY mois;
== explication
Agréger par mois, puis cumuler.
:::

::: sql sql-33-e3
base: boutique
niveau: 3
== question
Pour chaque client abonné, affiche le mois, le montant et le **cumul payé par ce client** (client_id, mois, montant, cumul).
== solution
SELECT client_id, mois, montant, SUM(montant) OVER (PARTITION BY client_id ORDER BY mois) FROM abonnements;
== explication
PARTITION BY client_id : un cumul par client.
:::
