---
id: sql-51
title: 51. L’analyse de funnel (entonnoir de conversion)
summary: Compter les clients à chaque étape (visite, panier, paiement) et les taux de conversion.
---

::: cours Cours
Un **funnel** suit les étapes d’un parcours : **visite → panier → paiement**. À chaque étape, on compte les clients **distincts** et on calcule le **taux de conversion** :

```
SELECT etape, COUNT(DISTINCT client_id) FROM evenements GROUP BY etape;
```

Taux de conversion = clients à l’étape / clients à l’étape précédente (ou au départ).
:::

::: sql sql-51-e1
base: boutique
niveau: 1
== question
Compte les **clients distincts à chaque étape** (étape, nombre).
== solution
SELECT etape, COUNT(DISTINCT client_id) FROM evenements GROUP BY etape;
== indice
COUNT(DISTINCT client_id) … GROUP BY etape
== explication
COUNT(DISTINCT …) : un client compte une fois.
:::

::: sql sql-51-e2
base: boutique
niveau: 2
== question
Affiche sur une ligne les nombres de clients en **visite**, **panier**, **paiement** (trois colonnes, avec COUNT(DISTINCT CASE …)).
== solution
SELECT COUNT(DISTINCT CASE WHEN etape = 'visite' THEN client_id END), COUNT(DISTINCT CASE WHEN etape = 'panier' THEN client_id END), COUNT(DISTINCT CASE WHEN etape = 'paiement' THEN client_id END) FROM evenements;
== explication
CASE sans ELSE donne NULL, que COUNT ignore.
:::

::: sql sql-51-e3
base: boutique
niveau: 3
== question
Calcule le **taux de conversion global** (clients qui ont payé / clients qui ont visité), en %, arrondi à 1 décimale.
== solution
SELECT ROUND(100.0 * COUNT(DISTINCT CASE WHEN etape = 'paiement' THEN client_id END) / COUNT(DISTINCT CASE WHEN etape = 'visite' THEN client_id END), 1) FROM evenements;
== explication
6 paiements pour 10 visites : 60 %.
:::
