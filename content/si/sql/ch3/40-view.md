---
id: sql-40
title: 40. Enregistrer une requête : les vues
summary: CREATE VIEW : une requête enregistrée qu’on interroge comme une table.
---

::: cours Cours
Une **vue** est une **requête enregistrée** avec un nom ; on l’interroge comme une table, mais elle ne stocke pas de données : elle est recalculée à chaque lecture.

```
CREATE VIEW v_commandes_livrees AS
SELECT * FROM commandes WHERE statut = 'livrée';

SELECT COUNT(*) FROM v_commandes_livrees;
```

Intérêts : simplifier des requêtes complexes, n’exposer que certaines colonnes. `DROP VIEW nom;` la supprime.
:::

::: sql sql-40-e1
base: boutique
niveau: 1
== question
Crée la vue **v_clients_paris** : l’id, le prénom et le nom des clients de **Paris**.
== solution
CREATE VIEW v_clients_paris AS SELECT id, prenom, nom FROM clients WHERE ville = 'Paris';
== verification
SELECT * FROM v_clients_paris ORDER BY id;
== indice
CREATE VIEW v_clients_paris AS SELECT …
== explication
CREATE VIEW nom AS SELECT …
:::

::: sql sql-40-e2
base: boutique
niveau: 2
== question
Crée la vue **v_ca_produit** : le nom de chaque produit vendu et son **chiffre d’affaires** (colonnes `nom`, `ca`).
== solution
CREATE VIEW v_ca_produit AS SELECT p.nom AS nom, SUM(l.quantite * l.prix_unitaire) AS ca FROM lignes l JOIN produits p ON p.id = l.produit_id GROUP BY p.nom;
== verification
SELECT nom, ROUND(ca, 2) FROM v_ca_produit ORDER BY nom;
== explication
Une vue peut contenir jointure et GROUP BY.
:::

::: sql sql-40-e3
base: boutique
niveau: 1
== question
Sans créer de vue, affiche les **commandes livrées** (id, client_id) : c’est la requête que contiendrait la vue v_commandes_livrees.
== solution
SELECT id, client_id FROM commandes WHERE statut = 'livrée';
== explication
Une vue n’est qu’un SELECT enregistré : on le met au point d’abord.
:::
