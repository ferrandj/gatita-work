---
id: sql-38
title: 38. Coller des textes : || et CONCAT
summary: Assembler des colonnes et du texte avec || (SQL standard) ou CONCAT().
---

::: cours Cours
Pour **concaténer** (coller) des textes :

```
SELECT prenom || ' ' || nom AS client FROM clients;
SELECT CONCAT(prenom, ' ', nom) FROM clients;
```

- `||` est le standard (PostgreSQL, Oracle, SQLite) ; `CONCAT()` existe presque partout (MySQL, SQL Server…) ;
- avec `||`, une valeur NULL rend tout le résultat NULL ; `CONCAT()` ignore les NULL ;
- `CONCAT_WS(séparateur, a, b, …)` met un séparateur entre les valeurs.
:::

::: sql sql-38-e1
base: boutique
niveau: 1
== question
Affiche le **nom complet** des clients : prénom, un espace, nom (une seule colonne).
== solution
SELECT prenom || ' ' || nom FROM clients;
== indice
prenom || ' ' || nom
== explication
On colle prénom, espace et nom.
:::

::: sql sql-38-e2
base: boutique
niveau: 2
== question
Affiche pour chaque produit une phrase : « **nom (catégorie)** », par exemple « Carnet A5 (Papeterie) ».
== solution
SELECT nom || ' (' || categorie || ')' FROM produits;
== explication
Les parenthèses sont du texte entre apostrophes.
:::

::: sql sql-38-e3
base: boutique
niveau: 2
== question
Affiche pour chaque client « **NOM, ville** » (nom en majuscules, une virgule et un espace, puis la ville).
== solution
SELECT UPPER(nom) || ', ' || ville FROM clients;
== explication
On combine fonctions de texte et concaténation.
:::

::: sql sql-38-e4
base: boutique
niveau: 3
== question
Affiche le nom complet et le **contact** des clients avec `CONCAT_WS(' / ', email, telephone)` (les valeurs vides sont sautées).
== solution
SELECT prenom || ' ' || nom, CONCAT_WS(' / ', email, telephone) FROM clients;
== explication
CONCAT_WS ignore les NULL : pas de « / » en trop.
:::
