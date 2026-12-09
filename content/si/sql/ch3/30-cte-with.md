---
id: sql-30
title: 30. Des requêtes lisibles avec WITH (CTE)
summary: Nommer une requête intermédiaire avec WITH, puis l’utiliser comme une table.
---

::: cours Cours
Une **CTE** (Common Table Expression) donne un **nom** à une requête intermédiaire, qu’on utilise ensuite comme une table :

```
WITH ca_client AS (
  SELECT c.client_id, SUM(l.quantite * l.prix_unitaire) AS ca
  FROM commandes c JOIN lignes l ON l.commande_id = c.id
  GROUP BY c.client_id
)
SELECT * FROM ca_client WHERE ca > 300;
```

On peut enchaîner plusieurs CTE : `WITH a AS (…), b AS (…) SELECT …`. C’est plus lisible qu’une sous-requête imbriquée.
:::

::: sql sql-30-e1
base: boutique
niveau: 1
== question
Avec une CTE `ca_client` (client_id, ca), affiche les clients (client_id, ca arrondi à 2 décimales) dont le **chiffre d’affaires dépasse 300 €**.
== solution
WITH ca_client AS (SELECT c.client_id, SUM(l.quantite * l.prix_unitaire) AS ca FROM commandes c JOIN lignes l ON l.commande_id = c.id GROUP BY c.client_id) SELECT client_id, ROUND(ca, 2) FROM ca_client WHERE ca > 300;
== indice
WITH ca_client AS (SELECT …) SELECT … FROM ca_client WHERE …
== explication
La CTE calcule le CA par client ; la requête principale filtre.
:::

::: sql sql-30-e2
base: boutique
niveau: 2
== question
Avec une CTE qui calcule le **montant de chaque commande** (commande_id, montant), affiche le **montant moyen d’une commande**, arrondi à 2 décimales.
== solution
WITH montants AS (SELECT commande_id, SUM(quantite * prix_unitaire) AS montant FROM lignes GROUP BY commande_id) SELECT ROUND(AVG(montant), 2) FROM montants;
== explication
Une moyenne de sommes : impossible en une seule étape, facile avec une CTE.
:::

::: sql sql-30-e3
base: boutique
niveau: 3
== question
Avec deux CTE, affiche les **produits** (nom, quantité vendue) dont la quantité vendue est **supérieure à la moyenne** des quantités vendues par produit.
== solution
WITH ventes AS (SELECT produit_id, SUM(quantite) AS qte FROM lignes GROUP BY produit_id), moy AS (SELECT AVG(qte) AS m FROM ventes) SELECT p.nom, v.qte FROM ventes v JOIN produits p ON p.id = v.produit_id, moy WHERE v.qte > moy.m;
== explication
Deux CTE séparées par une virgule, la seconde utilise la première.
:::
