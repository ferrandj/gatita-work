---
id: sql-54
title: 54. Moyennes mobiles et tendances
summary: Lisser une série avec une moyenne mobile : AVG(…) OVER (ROWS BETWEEN … PRECEDING AND CURRENT ROW).
---

::: cours Cours
Une **moyenne mobile** fait la moyenne de la valeur et des **n précédentes** ; elle lisse les variations pour voir la tendance.

```
AVG(total) OVER (ORDER BY mois ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
```

= moyenne du mois et des 2 mois précédents (moyenne mobile sur 3 mois). Au début de la série, il y a moins de 3 valeurs.
:::

::: sql sql-54-e1
base: boutique
ordonne: oui
niveau: 2
== question
Calcule le **total des abonnements par mois** et sa **moyenne mobile sur 3 mois** (arrondie à 2) : mois, total, moyenne mobile.
== solution
WITH t AS (SELECT mois, SUM(montant) AS total FROM abonnements GROUP BY mois) SELECT mois, total, ROUND(AVG(total) OVER (ORDER BY mois ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) FROM t ORDER BY mois;
== indice
AVG(total) OVER (ORDER BY mois ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
== explication
ROWS BETWEEN 2 PRECEDING AND CURRENT ROW = 3 lignes.
:::

::: sql sql-54-e2
base: boutique
ordonne: oui
niveau: 3
== question
Pour chaque commande (id, date, montant arrondi à 2), affiche la **moyenne mobile du montant sur les 3 dernières commandes** (arrondie à 2), dans l’ordre chronologique.
== solution
WITH m AS (SELECT c.id, c.date_commande, SUM(l.quantite * l.prix_unitaire) AS montant FROM commandes c JOIN lignes l ON l.commande_id = c.id GROUP BY c.id, c.date_commande) SELECT id, date_commande, ROUND(montant, 2), ROUND(AVG(montant) OVER (ORDER BY date_commande ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) FROM m ORDER BY date_commande;
== explication
D’abord le montant par commande, puis la fenêtre glissante.
:::
