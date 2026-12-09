---
id: sql-56
title: 56. JSON : extraire et transformer des champs
summary: Opérateurs -> et ->>, valeurs imbriquées, construire du JSON (json_object), modifier (json_set).
---

::: cours Cours
- `fiche -> '$.marque'` renvoie du **JSON** (`"Keyo"` avec guillemets) ; `fiche ->> '$.marque'` renvoie la **valeur** (Keyo) ;
- `json_object('cle', valeur, …)` **construit** un objet JSON ;
- `json_set(fiche, '$.cle', valeur)` **modifie** ou ajoute une clé ;
- `json_type(fiche, '$.cle')` donne le type (integer, text…).

PostgreSQL (jsonb) : `fiche->>'marque'`, `jsonb_build_object`, `jsonb_set`.
:::

::: sql sql-56-e1
base: boutique
niveau: 1
== question
Affiche le nom et la **couleur** de chaque produit avec l’opérateur `->>`.
== solution
SELECT nom, fiche ->> '$.couleur' FROM produits;
== indice
fiche ->> '$.couleur'
== explication
->> renvoie la valeur sans guillemets.
:::

::: sql sql-56-e2
base: boutique
niveau: 2
== question
Construis pour chaque produit un **objet JSON** `{"nom": …, "prix": …}` (une colonne).
== solution
SELECT json_object('nom', nom, 'prix', prix) FROM produits;
== explication
json_object(clé, valeur, clé, valeur…).
:::

::: sql sql-56-e3
base: boutique
niveau: 3
== question
Ajoute la clé **garantie = 1** dans la fiche des produits qui **n’en ont pas** (UPDATE avec json_set).
== solution
UPDATE produits SET fiche = json_set(fiche, '$.garantie', 1) WHERE json_extract(fiche, '$.garantie') IS NULL;
== verification
SELECT id, json_extract(fiche, '$.garantie') FROM produits ORDER BY id;
== explication
json_set renvoie la fiche modifiée.
:::
