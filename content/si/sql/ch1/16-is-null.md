---
id: sql-16
title: 16. Les valeurs vides : IS NULL
summary: Trouver les valeurs manquantes avec IS NULL et IS NOT NULL (et pas = NULL).
---

::: cours Cours
`NULL` veut dire **« pas de valeur »** (inconnu, vide). On ne peut pas le comparer avec `=` : `email = NULL` n’est **jamais vrai**.

```
SELECT * FROM etudiants WHERE email IS NULL;
SELECT * FROM etudiants WHERE email IS NOT NULL;
```
:::

::: sql sql-16-e1
base: ecole
niveau: 1
== question
Affiche le prénom et le nom des étudiants **sans email**.
== solution
SELECT prenom, nom FROM etudiants WHERE email IS NULL;
== indice
WHERE email IS NULL
== explication
IS NULL, jamais = NULL.
:::

::: sql sql-16-e2
base: ecole
niveau: 1
== question
Affiche le prénom, le nom et le téléphone des étudiants qui **ont un téléphone**.
== solution
SELECT prenom, nom, telephone FROM etudiants WHERE telephone IS NOT NULL;
== explication
IS NOT NULL garde les valeurs renseignées.
:::

::: sql sql-16-e3
base: ecole
niveau: 1
== question
Combien d’étudiants n’ont **pas de filière** ?
== solution
SELECT COUNT(*) FROM etudiants WHERE filiere IS NULL;
== explication
COUNT(*) compte les lignes filtrées.
:::

::: qcm sql-16-e4
niveau: 2
== question
Que renvoie `SELECT * FROM etudiants WHERE email = NULL;` ?
== choix
- [ ] Les étudiants sans email
- [x] Aucune ligne
- [ ] Une erreur
== explication
Une comparaison avec NULL donne « inconnu », jamais « vrai » : aucune ligne. Il faut IS NULL.
:::
