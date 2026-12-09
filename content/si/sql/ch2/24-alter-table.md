---
id: sql-24
title: 24. Modifier une table avec ALTER TABLE
summary: Ajouter, renommer ou supprimer une colonne, renommer une table.
---

::: cours Cours
```
ALTER TABLE etudiants ADD COLUMN pays TEXT DEFAULT 'France';
ALTER TABLE etudiants RENAME COLUMN ville TO commune;
ALTER TABLE etudiants DROP COLUMN pays;
ALTER TABLE cours RENAME TO matieres;
```

`ALTER TABLE` change la **structure** sans perdre les données. (`DROP TABLE t;` supprime toute la table.)
:::

::: sql sql-24-e1
base: ecole
niveau: 1
== question
Ajoute à la table **etudiants** une colonne **pays** (texte), qui vaut **« France »** par défaut.
== solution
ALTER TABLE etudiants ADD COLUMN pays TEXT DEFAULT 'France';
== verification
SELECT id, pays FROM etudiants ORDER BY id;
== indice
ALTER TABLE etudiants ADD COLUMN …
== explication
Les lignes existantes reçoivent la valeur par défaut.
:::

::: sql sql-24-e2
base: ecole
niveau: 1
== question
Dans la table **cours**, renomme la colonne **intitule** en **titre**.
== solution
ALTER TABLE cours RENAME COLUMN intitule TO titre;
== verification
SELECT name FROM pragma_table_info('cours');
== explication
RENAME COLUMN ancien TO nouveau.
:::

::: sql sql-24-e3
base: ecole
niveau: 2
== question
Supprime la colonne **telephone** de la table **etudiants**.
== solution
ALTER TABLE etudiants DROP COLUMN telephone;
== verification
SELECT name FROM pragma_table_info('etudiants');
== explication
DROP COLUMN.
:::
