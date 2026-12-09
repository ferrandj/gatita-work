---
id: sql-45
title: 45. Lire du JSON en SQL
summary: Extraire une valeur d’une colonne JSON : json_extract, ->> ; filtrer dessus.
---

::: cours Cours
Une colonne peut contenir du **JSON** (un texte structuré) : la colonne `fiche` des produits contient par exemple `{"marque":"Keyo","couleur":"noir","garantie":2}`.

```
SELECT nom, json_extract(fiche, '$.marque') FROM produits;
SELECT nom, fiche ->> '$.couleur' FROM produits;
```

- `$.cle` : le chemin vers la clé ;
- une clé absente donne NULL ;
- PostgreSQL écrit `fiche ->> 'marque'` (type jsonb), MySQL `JSON_EXTRACT(fiche, '$.marque')`.
:::

::: sql sql-45-e1
base: boutique
niveau: 1
== question
Affiche le nom de chaque produit et sa **marque** (lue dans la fiche JSON).
== solution
SELECT nom, json_extract(fiche, '$.marque') FROM produits;
== indice
json_extract(fiche, '$.marque')
== explication
json_extract(colonne, '$.cle').
:::

::: sql sql-45-e2
base: boutique
niveau: 1
== question
Affiche le nom des produits de **couleur noire**.
== solution
SELECT nom FROM produits WHERE json_extract(fiche, '$.couleur') = 'noir';
== explication
On filtre sur la valeur extraite.
:::

::: sql sql-45-e3
base: boutique
ordonne: oui
niveau: 2
== question
Affiche le nom et la **garantie** (en années) des produits, **de la plus longue à la plus courte**, sans les produits sans garantie.
== solution
SELECT nom, json_extract(fiche, '$.garantie') AS garantie FROM produits WHERE json_extract(fiche, '$.garantie') IS NOT NULL ORDER BY garantie DESC, nom;
== explication
Une clé absente donne NULL. À garantie égale, trie par nom.
:::

::: sql sql-45-e4
base: boutique
niveau: 2
== question
Compte les produits **par marque** (marque, nombre).
== solution
SELECT json_extract(fiche, '$.marque') AS marque, COUNT(*) FROM produits GROUP BY marque;
== explication
On regroupe sur la valeur extraite.
:::
