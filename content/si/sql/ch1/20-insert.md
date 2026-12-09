---
id: sql-20
title: 20. Ajouter des lignes avec INSERT
summary: Insérer une ou plusieurs lignes avec INSERT INTO … VALUES.
---

::: cours Cours
```
INSERT INTO filieres (code, libelle, responsable) VALUES ('MKT', 'Marketing', 'M. Blanc');
```

- on liste les **colonnes**, puis les **valeurs** dans le même ordre ;
- une colonne non citée reçoit NULL (ou sa valeur par défaut) ;
- plusieurs lignes : `VALUES (…), (…);`

L’appli exécute ta requête, puis affiche la table pour vérifier.
:::

::: sql sql-20-e1
base: ecole
niveau: 1
== question
Ajoute la filière **MKT**, « **Marketing** », responsable « **M. Faure** ».
== solution
INSERT INTO filieres (code, libelle, responsable) VALUES ('MKT', 'Marketing', 'M. Faure');
== verification
SELECT * FROM filieres ORDER BY code;
== indice
INSERT INTO filieres (code, libelle, responsable) VALUES (…);
== explication
Colonnes puis valeurs, dans le même ordre.
:::

::: sql sql-20-e2
base: ecole
niveau: 1
== question
Ajoute le cours n° **7**, « **Statistiques** », filière **GEA**, coefficient **2**.
== solution
INSERT INTO cours (id, intitule, filiere, coefficient) VALUES (7, 'Statistiques', 'GEA', 2);
== verification
SELECT * FROM cours ORDER BY id;
== explication
Les nombres sans apostrophes.
:::

::: sql sql-20-e3
base: ecole
niveau: 2
== question
En une seule requête, ajoute deux notes pour l’étudiant **11** : **14** au cours **6** et **12** au cours **3**.
== solution
INSERT INTO notes (etudiant_id, cours_id, note) VALUES (11, 6, 14), (11, 3, 12);
== verification
SELECT * FROM notes ORDER BY etudiant_id, cours_id;
== explication
Plusieurs lignes séparées par des virgules.
:::
