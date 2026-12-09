---
id: sql-28
title: 28. Sous-requête avec IN et EXISTS
summary: Filtrer avec une liste calculée par une sous-requête : IN, NOT IN, EXISTS.
---

::: cours Cours
Une sous-requête qui renvoie **une colonne de plusieurs valeurs** s’utilise avec `IN` :

```
SELECT nom FROM etudiants
WHERE id IN (SELECT etudiant_id FROM notes WHERE note >= 15);
```

- `NOT IN` : pas dans la liste (attention aux NULL dans la liste) ;
- `EXISTS (sous-requête)` : vrai si la sous-requête renvoie au moins une ligne.
:::

::: sql sql-28-e1
base: ecole
niveau: 1
== question
Affiche le prénom et le nom des étudiants qui ont **au moins une note supérieure ou égale à 15**.
== solution
SELECT prenom, nom FROM etudiants WHERE id IN (SELECT etudiant_id FROM notes WHERE note >= 15);
== indice
WHERE id IN (SELECT etudiant_id FROM notes WHERE …)
== explication
La sous-requête donne la liste des id.
:::

::: sql sql-28-e2
base: ecole
niveau: 2
== question
Affiche le prénom et le nom des étudiants qui **n’ont aucune note**.
== solution
SELECT prenom, nom FROM etudiants WHERE id NOT IN (SELECT etudiant_id FROM notes);
== explication
NOT IN : Adam n’a pas encore de note.
:::

::: sql sql-28-e3
base: ecole
niveau: 3
== question
Affiche l’intitulé des cours **suivis par au moins un étudiant de Paris** (utilise IN ou EXISTS).
== solution
SELECT intitule FROM cours WHERE id IN (SELECT n.cours_id FROM notes n JOIN etudiants e ON e.id = n.etudiant_id WHERE e.ville = 'Paris');
== explication
La sous-requête peut elle-même contenir une jointure.
:::
