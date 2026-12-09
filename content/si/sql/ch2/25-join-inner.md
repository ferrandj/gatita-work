---
id: sql-25
title: 25. Joindre deux tables : INNER JOIN
summary: Associer les lignes de deux tables qui correspondent (clé étrangère = clé primaire).
---

::: cours Cours
Une **jointure** relie deux tables par une colonne commune (la clé étrangère et la clé primaire) :

```
SELECT e.prenom, e.nom, f.libelle
FROM etudiants e
INNER JOIN filieres f ON e.filiere = f.code;
```

`INNER JOIN` (ou simplement `JOIN`) ne garde que les lignes qui ont une **correspondance des deux côtés** : l’étudiant sans filière n’apparaît pas, la filière sans étudiant non plus. Les alias (`e`, `f`) raccourcissent l’écriture.
:::

::: sql sql-25-e1
base: ecole
niveau: 1
== question
Affiche le **prénom** de chaque étudiant et le **libellé** de sa filière.
== solution
SELECT e.prenom, f.libelle FROM etudiants e INNER JOIN filieres f ON e.filiere = f.code;
== indice
FROM etudiants e JOIN filieres f ON e.filiere = f.code
== explication
La condition ON relie etudiants.filiere à filieres.code.
:::

::: sql sql-25-e2
base: ecole
niveau: 2
== question
Affiche le **nom** de l’étudiant, l’**intitulé** du cours et la **note**, pour toutes les notes.
== solution
SELECT e.nom, c.intitule, n.note FROM notes n JOIN etudiants e ON n.etudiant_id = e.id JOIN cours c ON n.cours_id = c.id;
== explication
Trois tables : deux jointures.
:::

::: sql sql-25-e3
base: ecole
ordonne: oui
niveau: 2
== question
Affiche le prénom, le nom et la note des étudiants en **SQL** (le cours), de la meilleure note à la moins bonne.
== solution
SELECT e.prenom, e.nom, n.note FROM notes n JOIN etudiants e ON n.etudiant_id = e.id JOIN cours c ON n.cours_id = c.id WHERE c.intitule = 'SQL' ORDER BY n.note DESC;
== explication
Jointures, puis WHERE et ORDER BY comme d’habitude.
:::

::: sql sql-25-e4
base: ecole
niveau: 3
== question
Affiche le **libellé** de chaque filière et le **nombre d’étudiants** inscrits (seulement les filières qui en ont).
== solution
SELECT f.libelle, COUNT(*) FROM etudiants e JOIN filieres f ON e.filiere = f.code GROUP BY f.libelle;
== explication
Jointure puis GROUP BY.
:::
