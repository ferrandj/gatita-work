---
id: sql-36
title: 36. Extraire l’année, le mois : EXTRACT
summary: Extraire une partie d’une date (année, mois, jour) pour filtrer ou regrouper.
---

::: cours Cours
En SQL standard : `EXTRACT(YEAR FROM d)`, `EXTRACT(MONTH FROM d)`. Dans l’appli (SQLite) :

- `strftime('%Y', d)` : l’année (texte) ; `'%m'` le mois ; `'%Y-%m'` année-mois ;
- ou `YEAR(d)`, `MONTH(d)` (nombres), comme dans Access.

```
SELECT strftime('%Y', date_commande) AS annee, COUNT(*) FROM commandes GROUP BY annee;
```
:::

::: sql sql-36-e1
base: boutique
niveau: 1
== question
Affiche le **nombre de commandes par année** (deux colonnes : année, nombre).
== solution
SELECT strftime('%Y', date_commande) AS annee, COUNT(*) FROM commandes GROUP BY annee;
== indice
strftime('%Y', date_commande)
== explication
On regroupe sur l’année extraite.
:::

::: sql sql-36-e2
base: boutique
niveau: 2
== question
Affiche les commandes (id, date) passées en **mars**, quelle que soit l’année.
== solution
SELECT id, date_commande FROM commandes WHERE strftime('%m', date_commande) = '03';
== explication
strftime('%m', …) donne '03' (texte) ; avec MONTH() on comparerait à 3.
:::

::: sql sql-36-e3
base: boutique
ordonne: oui
niveau: 2
== question
Affiche le **nombre de commandes par mois de 2025** (année-mois, nombre), dans l’ordre chronologique.
== solution
SELECT strftime('%Y-%m', date_commande) AS mois, COUNT(*) FROM commandes WHERE date_commande >= '2025-01-01' GROUP BY mois ORDER BY mois;
== explication
'%Y-%m' garde l’année et le mois.
:::
