---
id: sql-49
title: 49. Traiter les données manquantes
summary: Repérer, compter, remplacer ou exclure les valeurs manquantes ; NULLIF et les divisions par zéro.
---

::: cours Cours
Avant une analyse, on fait l’**état des lieux** des valeurs manquantes :

```
SELECT COUNT(*) - COUNT(email) AS sans_email FROM clients;
```

Puis on décide : **exclure** (`WHERE x IS NOT NULL`), **remplacer** (`COALESCE(x, valeur)`), ou **signaler**. `NULLIF(a, b)` rend NULL si a = b : `x / NULLIF(y, 0)` évite une division par zéro.
:::

::: sql sql-49-e1
base: boutique
niveau: 1
== question
Affiche en une ligne le **nombre de clients sans email**, **sans téléphone** et **sans parrain** (trois colonnes).
== solution
SELECT COUNT(*) - COUNT(email), COUNT(*) - COUNT(telephone), COUNT(*) - COUNT(parrain_id) FROM clients;
== indice
COUNT(*) - COUNT(email)
== explication
COUNT(*) − COUNT(colonne) = nombre de NULL.
:::

::: sql sql-49-e2
base: boutique
niveau: 2
== question
Affiche le **pourcentage** de clients **sans email**, arrondi à 1 décimale.
== solution
SELECT ROUND(100.0 * (COUNT(*) - COUNT(email)) / COUNT(*), 1) FROM clients;
== explication
100.0 force un calcul décimal (sinon la division entière donnerait 0).
:::

::: sql sql-49-e3
base: boutique
niveau: 3
== question
Affiche le nom des produits et le **prix par unité en stock** (prix / stock, arrondi à 2), **NULL** quand le stock vaut 0 (pas d’erreur).
== solution
SELECT nom, ROUND(prix / NULLIF(stock, 0), 2) FROM produits;
== explication
NULLIF(stock, 0) transforme 0 en NULL : la division donne NULL.
:::
