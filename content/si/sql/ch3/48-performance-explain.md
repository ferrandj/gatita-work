---
id: sql-48
title: 48. Comprendre les performances : EXPLAIN
summary: Lire le plan d’exécution, repérer un parcours complet, écrire des requêtes plus efficaces.
---

::: cours Cours
`EXPLAIN` (dans l’appli : `EXPLAIN QUERY PLAN`) montre **comment** le moteur va exécuter la requête :

```
EXPLAIN QUERY PLAN SELECT * FROM commandes WHERE client_id = 3;
```

- `SCAN commandes` : lecture de **toute** la table (lent sur une grosse table) ;
- `SEARCH commandes USING INDEX …` : utilisation d’un **index** (rapide).

Bonnes pratiques : ne prendre que les colonnes utiles (pas de `SELECT *`), filtrer tôt, indexer les colonnes de recherche et de jointure, éviter d’appliquer une fonction sur une colonne indexée dans le WHERE.
:::

::: sql sql-48-e1
base: boutique
niveau: 1
== question
Affiche le plan d’exécution de `SELECT * FROM commandes WHERE client_id = 3;`.
== solution
EXPLAIN QUERY PLAN SELECT * FROM commandes WHERE client_id = 3;
== indice
EXPLAIN QUERY PLAN SELECT …
== explication
Sans index sur client_id : SCAN commandes (lecture complète).
:::

::: sql sql-48-e2
base: boutique
niveau: 2
== question
Crée l’index **idx_cmd_client** sur commandes(client_id), puis affiche le plan de la même requête : le moteur doit maintenant faire un **SEARCH … USING INDEX**.
== solution
CREATE INDEX idx_cmd_client ON commandes(client_id); EXPLAIN QUERY PLAN SELECT * FROM commandes WHERE client_id = 3;
== explication
Deux requêtes à la suite ; le plan affiché est celui de la seconde.
:::

::: qcm sql-48-e3
niveau: 1
== question
Quel plan est le plus coûteux sur une table d’un million de lignes ?
== choix
- [x] SCAN commandes
- [ ] SEARCH commandes USING INDEX idx_cmd_client (client_id=?)
- [ ] Les deux se valent
== explication
SCAN lit tout ; SEARCH va directement aux lignes grâce à l’index.
:::

::: qcm sql-48-e4
niveau: 3
== question
Laquelle de ces conditions empêche d’utiliser un index sur date_commande ?
== choix
- [ ] date_commande >= '2025-01-01'
- [x] strftime('%Y', date_commande) = '2025'
- [ ] date_commande BETWEEN '2025-01-01' AND '2025-12-31'
== explication
Appliquer une fonction à la colonne oblige à la calculer pour chaque ligne : on préfère un intervalle de dates.
:::
