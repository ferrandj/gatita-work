---
id: sql-02
title: 2. Choisir des colonnes
summary: Afficher seulement certaines colonnes, dans l’ordre voulu.
---

::: cours Cours
Au lieu de `*`, on **liste les colonnes** voulues, séparées par des virgules. Elles s’affichent dans l’ordre écrit.

```
SELECT prenom, nom, ville FROM etudiants;
```

C’est plus lisible et plus rapide que `SELECT *` quand on n’a besoin que de quelques colonnes.
:::

::: sql sql-02-e1
base: ecole
niveau: 1
== question
Affiche le **prénom** et le **nom** de tous les étudiants.
== solution
SELECT prenom, nom FROM etudiants;
== indice
SELECT colonne1, colonne2 FROM …
== explication
Deux colonnes séparées par une virgule.
:::

::: sql sql-02-e2
base: ecole
niveau: 1
== question
Affiche le **nom**, la **ville** et l’**âge** des étudiants (dans cet ordre).
== solution
SELECT nom, ville, age FROM etudiants;
== explication
Les colonnes s’affichent dans l’ordre où on les écrit.
:::

::: sql sql-02-e3
base: ecole
niveau: 1
== question
Affiche l’**intitulé** et le **coefficient** de chaque cours.
== solution
SELECT intitule, coefficient FROM cours;
== explication
Table cours, deux colonnes.
:::

::: qcm sql-02-e4
niveau: 2
== question
Que fait `SELECT nom prenom FROM etudiants;` (sans virgule) ?
== choix
- [x] Elle affiche la colonne nom, renommée « prenom »
- [ ] Elle affiche nom et prenom
- [ ] Elle provoque toujours une erreur
== explication
Sans virgule, le deuxième mot est pris comme un **alias** (un nouveau nom) de la colonne : une erreur fréquente !
:::
