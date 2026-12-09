---
id: sql-35
title: 35. Les fonctions de date
summary: Date du jour, ajouter des jours ou des mois, écart entre deux dates (SQLite : date(), julianday()).
---

::: cours Cours
Chaque logiciel a ses fonctions de date. Dans l’appli (SQLite), les dates sont du texte **AAAA-MM-JJ** :

| Besoin | SQLite | Ailleurs |
|---|---|---|
| aujourd’hui | `date('now')` | `CURRENT_DATE`, `NOW()` |
| ajouter | `date(d, '+30 days')`, `date(d, '+1 month')` | `d + INTERVAL '30 days'`, `DATEADD` |
| écart en jours | `julianday(d2) - julianday(d1)` | `d2 - d1`, `DATEDIFF` |

L’appli connaît aussi `YEAR(d)`, `MONTH(d)`, `DAY(d)` (comme Access).
:::

::: sql sql-35-e1
base: boutique
niveau: 1
== question
Affiche l’id de chaque commande, sa date et sa **date de livraison prévue**, **7 jours** après.
== solution
SELECT id, date_commande, date(date_commande, '+7 days') FROM commandes;
== indice
date(date_commande, '+7 days')
== explication
date(d, '+7 days') ajoute 7 jours.
:::

::: sql sql-35-e2
base: boutique
niveau: 2
== question
Affiche l’id des clients et le **nombre de jours** entre leur inscription et le **31/12/2025**.
== solution
SELECT id, julianday('2025-12-31') - julianday(date_inscription) FROM clients;
== explication
julianday transforme une date en nombre de jours : on soustrait.
:::

::: sql sql-35-e3
base: boutique
niveau: 3
== question
Affiche les commandes (toutes les colonnes) passées **dans les 60 jours qui suivent le 01/02/2025** (du 01/02 au 02/04 inclus).
== solution
SELECT * FROM commandes WHERE date_commande BETWEEN '2025-02-01' AND date('2025-02-01', '+60 days');
== explication
On calcule la borne avec date().
:::
