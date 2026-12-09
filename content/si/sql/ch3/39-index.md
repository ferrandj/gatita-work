---
id: sql-39
title: 39. Accélérer les recherches : les index
summary: Créer un index sur une colonne souvent filtrée ou jointe ; index unique ; contrepartie.
---

::: cours Cours
Un **index** est comme l’index d’un livre : il permet de trouver vite les lignes sans lire toute la table.

```
CREATE INDEX idx_commandes_client ON commandes(client_id);
CREATE UNIQUE INDEX idx_clients_email ON clients(email);
DROP INDEX idx_commandes_client;
```

- on indexe les colonnes souvent utilisées dans `WHERE`, `JOIN`, `ORDER BY` ;
- un index **UNIQUE** interdit les doublons ;
- contrepartie : les index prennent de la place et ralentissent un peu les INSERT/UPDATE.
:::

::: sql sql-39-e1
base: boutique
niveau: 1
== question
Crée un index nommé **idx_commandes_client** sur la colonne **client_id** de la table commandes.
== solution
CREATE INDEX idx_commandes_client ON commandes(client_id);
== verification
SELECT name, tbl_name FROM sqlite_master WHERE type = 'index' ORDER BY name;
== indice
CREATE INDEX … ON commandes(client_id);
== explication
CREATE INDEX nom ON table(colonne).
:::

::: sql sql-39-e2
base: boutique
niveau: 2
== question
Crée un index **unique** nommé **idx_produits_nom** sur le nom des produits.
== solution
CREATE UNIQUE INDEX idx_produits_nom ON produits(nom);
== verification
SELECT name, tbl_name, sql FROM sqlite_master WHERE type = 'index' ORDER BY name;
== explication
UNIQUE : deux produits ne pourront pas avoir le même nom.
:::

::: sql sql-39-e3
base: boutique
niveau: 3
== question
Crée un index nommé **idx_lignes_cmd_prod** sur **deux colonnes** de lignes : commande_id puis produit_id.
== solution
CREATE INDEX idx_lignes_cmd_prod ON lignes(commande_id, produit_id);
== verification
SELECT name, tbl_name, sql FROM sqlite_master WHERE type = 'index' ORDER BY name;
== explication
Un index composé sert aux recherches sur la première colonne, ou sur les deux.
:::

::: qcm sql-39-e4
niveau: 1
== question
Sur quelle colonne un index est-il le plus utile ?
== choix
- [x] Une colonne souvent utilisée dans WHERE ou dans les jointures
- [ ] Une colonne jamais lue
- [ ] Toutes les colonnes, toujours
== explication
Un index accélère la lecture mais coûte à chaque écriture : on le met là où on cherche souvent.
:::
