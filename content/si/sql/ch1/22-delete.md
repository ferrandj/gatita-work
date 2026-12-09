---
id: sql-22
title: 22. Supprimer des lignes avec DELETE
summary: Supprimer avec DELETE FROM … WHERE (sans WHERE, la table est vidée).
---

::: cours Cours
```
DELETE FROM notes WHERE note < 10;
```

**Sans WHERE, toutes les lignes sont supprimées.** Bon réflexe : écrire d’abord le `SELECT * … WHERE …` pour voir ce qui sera supprimé, puis le transformer en `DELETE`.
:::

::: sql sql-22-e1
base: ecole
niveau: 1
== question
Supprime toutes les **notes inférieures à 9**.
== solution
DELETE FROM notes WHERE note < 9;
== verification
SELECT * FROM notes ORDER BY etudiant_id, cours_id;
== indice
DELETE FROM notes WHERE …;
== explication
Une seule note (8) est supprimée.
:::

::: sql sql-22-e2
base: ecole
niveau: 1
== question
Supprime le cours **Anglais**.
== solution
DELETE FROM cours WHERE intitule = 'Anglais';
== verification
SELECT * FROM cours ORDER BY id;
== explication
La condition sur le texte.
:::

::: sql sql-22-e3
base: ecole
niveau: 2
== question
Supprime toutes les notes de l’étudiant **7** au cours **4**.
== solution
DELETE FROM notes WHERE etudiant_id = 7 AND cours_id = 4;
== verification
SELECT * FROM notes ORDER BY etudiant_id, cours_id;
== explication
Deux conditions avec AND : sinon on supprimerait trop.
:::

::: qcm sql-22-e4
niveau: 1
== question
Que fait `DELETE FROM notes;` ?
== choix
- [ ] Rien, il manque le WHERE
- [x] Elle supprime toutes les notes
- [ ] Elle supprime la table notes
== explication
Sans WHERE, toutes les lignes sont supprimées (la table, vide, existe toujours ; DROP TABLE la supprimerait).
:::
