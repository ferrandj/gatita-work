---
id: sql-46
title: 46. Les listes de valeurs (tableaux)
summary: Travailler sur une liste stockée dans une colonne : longueur, éclater en lignes, chercher une valeur, regrouper en liste.
---

::: cours Cours
PostgreSQL a un vrai type **tableau** (`ARRAY`, `unnest`, `array_length`, `ANY`). Dans l’appli, la colonne `tags` contient une **liste JSON** : `["gaming","usb"]`. Les mêmes idées s’écrivent :

| Besoin | Ici | PostgreSQL |
|---|---|---|
| nombre d’éléments | `json_array_length(tags)` | `array_length(tags, 1)` |
| une ligne par élément | `FROM produits, json_each(produits.tags)` (colonne `value`) | `unnest(tags)` |
| regrouper en liste | `json_group_array(x)` | `array_agg(x)` |
:::

::: sql sql-46-e1
base: boutique
niveau: 1
== question
Affiche le nom de chaque produit et son **nombre de tags**.
== solution
SELECT nom, json_array_length(tags) FROM produits;
== indice
json_array_length(tags)
== explication
json_array_length compte les éléments de la liste.
:::

::: sql sql-46-e2
base: boutique
niveau: 2
== question
Affiche **une ligne par produit et par tag** (nom, tag).
== solution
SELECT p.nom, t.value FROM produits p, json_each(p.tags) t;
== explication
json_each « éclate » la liste en lignes (colonne value).
:::

::: sql sql-46-e3
base: boutique
niveau: 2
== question
Affiche le nom des produits qui ont le tag **« sans-fil »**.
== solution
SELECT p.nom FROM produits p, json_each(p.tags) t WHERE t.value = 'sans-fil';
== explication
On éclate, puis on filtre sur value.
:::

::: sql sql-46-e4
base: boutique
ordonne: oui
niveau: 3
== question
Compte les produits **par tag** (tag, nombre), du tag le plus fréquent au moins fréquent (à égalité, par tag).
== solution
SELECT t.value AS tag, COUNT(*) AS n FROM produits p, json_each(p.tags) t GROUP BY tag ORDER BY n DESC, tag;
== explication
Éclater puis regrouper.
:::
