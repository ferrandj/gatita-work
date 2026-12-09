---
id: sql-37
title: 37. Les fonctions de texte
summary: UPPER, LOWER, LENGTH, SUBSTR, REPLACE, TRIM, INSTR.
---

::: cours Cours
| Fonction | Résultat |
|---|---|
| `UPPER(t)` / `LOWER(t)` | majuscules / minuscules |
| `LENGTH(t)` | nombre de caractères |
| `SUBSTR(t, début, longueur)` | un morceau (le 1er caractère est le n° 1) |
| `REPLACE(t, a, b)` | remplace a par b |
| `TRIM(t)` | enlève les espaces au début et à la fin |
| `INSTR(t, x)` | position de x dans t (0 si absent) |

(Ailleurs : `SUBSTRING`, `LEN`, `POSITION`…)
:::

::: sql sql-37-e1
base: boutique
niveau: 1
== question
Affiche le **nom des clients en majuscules** et leur **prénom en minuscules**.
== solution
SELECT UPPER(nom), LOWER(prenom) FROM clients;
== indice
UPPER(nom), LOWER(prenom)
== explication
UPPER et LOWER.
:::

::: sql sql-37-e2
base: boutique
ordonne: oui
niveau: 2
== question
Affiche le nom de chaque produit et sa **longueur** (nombre de caractères), du plus long au plus court (à longueur égale, par nom).
== solution
SELECT nom, LENGTH(nom) FROM produits ORDER BY LENGTH(nom) DESC, nom;
== explication
LENGTH compte les caractères, accents compris.
:::

::: sql sql-37-e3
base: boutique
niveau: 2
== question
Affiche le prénom des clients et leurs **initiales** (première lettre du prénom et du nom, collées, ex. « AM »).
== solution
SELECT prenom, SUBSTR(prenom, 1, 1) || SUBSTR(nom, 1, 1) FROM clients;
== explication
SUBSTR(t, 1, 1) = première lettre ; `||` colle deux textes (leçon 38).
:::

::: sql sql-37-e4
base: boutique
niveau: 2
== question
Affiche le téléphone des clients **sans les espaces** (pour ceux qui en ont un).
== solution
SELECT REPLACE(telephone, ' ', '') FROM clients WHERE telephone IS NOT NULL;
== explication
REPLACE(t, ' ', '') supprime les espaces.
:::

::: sql sql-37-e5
base: boutique
niveau: 3
== question
Affiche l’email des clients et le **nom de domaine** (ce qui suit le @).
== solution
SELECT email, SUBSTR(email, INSTR(email, '@') + 1) FROM clients WHERE email IS NOT NULL;
== explication
INSTR trouve la position du @ ; SUBSTR sans longueur va jusqu’au bout.
:::
