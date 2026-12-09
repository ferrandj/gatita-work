---
id: sql-58
title: 58. Les agrégats conditionnels : COUNT FILTER
summary: Compter ou additionner selon une condition, en une seule requête : FILTER (WHERE …) ou SUM(CASE …).
---

::: cours Cours
Pour calculer plusieurs comptes **dans la même requête** :

```
SELECT
  COUNT(*) FILTER (WHERE statut = 'livrée')  AS livrees,
  COUNT(*) FILTER (WHERE statut = 'annulée') AS annulees
FROM commandes;
```

`FILTER (WHERE …)` est du SQL standard (PostgreSQL, SQLite). Partout ailleurs : `SUM(CASE WHEN statut = 'livrée' THEN 1 ELSE 0 END)`.
:::

::: sql sql-58-e1
base: boutique
niveau: 1
== question
Affiche sur une ligne le nombre de commandes **livrées**, **en cours** et **annulées** (trois colonnes, avec FILTER).
== solution
SELECT COUNT(*) FILTER (WHERE statut = 'livrée'), COUNT(*) FILTER (WHERE statut = 'en cours'), COUNT(*) FILTER (WHERE statut = 'annulée') FROM commandes;
== indice
COUNT(*) FILTER (WHERE statut = '…')
== explication
Un COUNT filtré par colonne.
:::

::: sql sql-58-e2
base: boutique
niveau: 2
== question
Pour chaque **ville** de client, affiche le nombre de commandes **en 2024** et **en 2025** (ville, n2024, n2025).
== solution
SELECT cl.ville, COUNT(*) FILTER (WHERE c.date_commande < '2025-01-01'), COUNT(*) FILTER (WHERE c.date_commande >= '2025-01-01') FROM commandes c JOIN clients cl ON cl.id = c.client_id GROUP BY cl.ville;
== explication
FILTER marche avec GROUP BY : un tableau croisé.
:::

::: sql sql-58-e3
base: boutique
niveau: 3
== question
Même chose avec **SUM(CASE …)** : le **CA** des catégories **Informatique** et **Papeterie** (deux colonnes, arrondies à 2).
== solution
SELECT ROUND(SUM(CASE WHEN p.categorie = 'Informatique' THEN l.quantite * l.prix_unitaire ELSE 0 END), 2), ROUND(SUM(CASE WHEN p.categorie = 'Papeterie' THEN l.quantite * l.prix_unitaire ELSE 0 END), 2) FROM lignes l JOIN produits p ON p.id = l.produit_id;
== explication
SUM(CASE …) marche dans tous les logiciels.
:::
